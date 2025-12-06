-- ============================================
-- allergy_items (고정 알러지 목록)
-- ============================================

CREATE TABLE IF NOT EXISTS public.allergy_items (
  code text PRIMARY KEY,                     -- 예: 'milk', 'peanut'
  created_at timestamptz DEFAULT now()
);

-- 기본 알러지 목록 삽입 (중복 삽입 방지)
INSERT INTO public.allergy_items (code) VALUES
  ('egg'),
  ('milk'),
  ('peanut'),
  ('wheat'),
  ('potato'),
  ('shellfish'),
  ('soy'),
  ('fish'),
  ('sesame'),
  ('buckwheat')
ON CONFLICT (code) DO NOTHING;


-- ============================================
-- user_allergies (유저별 알러지 선택)
-- ============================================

CREATE TABLE IF NOT EXISTS public.user_allergies (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  code text NOT NULL REFERENCES public.allergy_items(code) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, code)
);


-- ============================================
-- RLS 정책
-- ============================================

-- allergy_items: 모두 조회 가능
ALTER TABLE public.allergy_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_allergy_items"
ON public.allergy_items
FOR SELECT
USING (true);


-- user_allergies: 본인 데이터만 접근 가능
ALTER TABLE public.user_allergies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_own_user_allergies"
ON public.user_allergies
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "insert_own_user_allergies"
ON public.user_allergies
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "delete_own_user_allergies"
ON public.user_allergies
FOR DELETE
USING (auth.uid() = user_id);
