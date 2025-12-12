// Setup type definitions for built-in Supabase Runtime APIs
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';

import { createClient } from 'jsr:@supabase/supabase-js@2';
import OpenAI from 'npm:openai'; // JSR + Functions runtime 완전 지원됨

// ----------------------------------------------
// Constants
// ----------------------------------------------
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', // SERVICE ROLE KEY 반드시!
);

const openai = new OpenAI({
  apiKey: Deno.env.get('OPENAI_API_KEY') ?? '',
});

// ----------------------------------------------
// Main handler
// ----------------------------------------------
Deno.serve(async req => {
  try {
    const { user_id, image_url, raw_text } = await req.json();

    if (!user_id || !image_url || !raw_text) {
      return jsonRes({ error: 'Missing required fields' }, 400);
    }

    // 사용자 알러지 목록 조회
    const { data: userAllergyRows, error: userAllergyErr } = await supabase
      .from<{ code: string }>('user_allergies')
      .select('code')
      .eq('user_id', user_id);

    if (userAllergyErr) throw userAllergyErr;

    const userAllergies = (userAllergyRows ?? []).map(row => row.code);

    // ----------------------------------------------
    // 1) GPT 분석
    // ----------------------------------------------
    const prompt = `
Extract ingredients from this text and classify them as:
- danger (harmful or allergen)
- warning (possible irritation)
- safe (normal)

User allergies: ${userAllergies.length ? userAllergies.join(', ') : 'none'}

Return ONLY a JSON array:
[
  { "name": "...", "type": "danger", "reason": "...", "matched_allergies": ["..."] },
  { "name": "...", "type": "safe", "matched_allergies": [] }
]

Rules:
- If an ingredient matches any user allergy, set type="danger" and include those codes in matched_allergies.
- matched_allergies must always be an array (possibly empty).

Text:
${raw_text}
    `;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    const parsed = JSON.parse(completion.choices[0].message.content);
    const ingredients = parsed.ingredients ?? parsed;
    const normalizedIngredients = ingredients.map((i: any) => ({
      ...i,
      matched_allergies: Array.isArray(i.matched_allergies)
        ? i.matched_allergies
        : [],
    }));

    // ----------------------------------------------
    // 2) 위험도 계산
    // ----------------------------------------------
    const dangerCount = normalizedIngredients.filter(i => i.type === 'danger').length;
    const warningCount = normalizedIngredients.filter(i => i.type === 'warning').length;

    const score = Math.max(0, 100 - dangerCount * 20 - warningCount * 10);

    // ----------------------------------------------
    // 3) 분석 세션 생성
    // ----------------------------------------------
    const { data: session, error: sessionErr } = await supabase
      .from('analysis_sessions')
      .insert({
        user_id,
        raw_text,
        edited_text: raw_text,
        image_url,
        score,
        allergy_count: dangerCount,
        warning_count: warningCount,
      })
      .select()
      .single();

    if (sessionErr) throw sessionErr;

    // ----------------------------------------------
    // 4) 성분 저장
    // ----------------------------------------------
    const ingredientRows = normalizedIngredients.map((i: any) => ({
      session_id: session.id,
      name: i.name,
      type: i.type,
      reason: i.reason ?? null,
    }));

    const { error: ingErr } = await supabase
      .from('analysis_ingredients')
      .insert(ingredientRows);

    if (ingErr) throw ingErr;

    // ----------------------------------------------
    // 5) 응답 반환
    // ----------------------------------------------
    return jsonRes({
      success: true,
      session,
      ingredients: normalizedIngredients,
    });
  } catch (err) {
    return jsonRes({ error: err.message }, 500);
  }
});

// ----------------------------------------------
// Helper: JSON Response with CORS
// ----------------------------------------------
function jsonRes(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
