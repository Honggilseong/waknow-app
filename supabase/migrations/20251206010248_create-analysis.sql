-- ============================================================
--   ANALYSIS SESSION + INGREDIENT TABLE SCHEMA (FINAL VERSION)
-- ============================================================

-- UUID 확장을 위한 설정 (Supabase 기본 enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ========================================
-- 1) analysis_sessions 테이블
-- ========================================

CREATE TABLE public.analysis_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,

  -- 제품명 (없으면 서버에서 자동 생성)
  product_name text,

  -- 원본 OCR 텍스트
  raw_text text NOT NULL,

  -- 유저가 직접 수정한 텍스트
  edited_text text,

  -- 이미지 URL
  image_url text,

  -- 분석 점수 관련
  score int,
  allergy_count int DEFAULT 0,
  warning_count int DEFAULT 0,

  -- Soft delete (세션 전체 삭제)
  is_deleted boolean DEFAULT false,
  deleted_at timestamptz,

  created_at timestamptz DEFAULT now()
);


-- ========================================
-- 2) analysis_ingredients 테이블
-- ========================================

CREATE TABLE public.analysis_ingredients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.analysis_sessions (id) ON DELETE CASCADE,

  name text NOT NULL,
  type text CHECK (type IN ('danger', 'warning', 'safe')) NOT NULL,
  reason text,

  created_at timestamptz DEFAULT now()
);


-- ========================================
-- 3) 자동 product_name 생성용 함수 및 트리거
--    product_name이 null이면 "YYYY-MM-DD 분석" 자동 생성
-- ========================================

CREATE OR REPLACE FUNCTION auto_generate_product_name()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.product_name IS NULL OR NEW.product_name = '' THEN
    NEW.product_name := to_char(now(), 'YYYY-MM-DD HH24:MI:SS');
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_auto_product_name
BEFORE INSERT ON public.analysis_sessions
FOR EACH ROW
EXECUTE FUNCTION auto_generate_product_name();


-- ========================================
-- 4) RLS(행 수준 보안) 활성화
-- ========================================

ALTER TABLE public.analysis_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analysis_ingredients ENABLE ROW LEVEL SECURITY;


-- ========================================
-- 5) analysis_sessions RLS 정책
-- ========================================

-- 세션 읽기: 본인 것만
CREATE POLICY "Users can SELECT their own analysis sessions"
ON public.analysis_sessions
FOR SELECT
USING (auth.uid() = user_id AND is_deleted = false);

-- 세션 생성: 모든 로그인 유저 허용
CREATE POLICY "Users can INSERT analysis sessions"
ON public.analysis_sessions
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- 세션 soft-delete(실제 삭제 X)
CREATE POLICY "Users can UPDATE (soft delete) their sessions"
ON public.analysis_sessions
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 세션 완전 삭제(원하면 유지 / 비활성도 가능)
-- 주의: 필요할 경우만 활성화
-- CREATE POLICY "Users can DELETE their analysis sessions"
-- ON public.analysis_sessions
-- FOR DELETE
-- USING (auth.uid() = user_id);


-- ========================================
-- 6) analysis_ingredients RLS 정책
-- ========================================

-- 성분 읽기: 본인이 소유한 세션에 한해 허용
CREATE POLICY "Users can SELECT ingredients belonging to their sessions"
ON public.analysis_ingredients
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.analysis_sessions s
    WHERE s.id = analysis_ingredients.session_id
    AND s.user_id = auth.uid()
    AND s.is_deleted = false
  )
);

-- 성분 생성: 본인이 소유한 세션에만 추가 가능
CREATE POLICY "Users can INSERT ingredients into their sessions"
ON public.analysis_ingredients
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.analysis_sessions s
    WHERE s.id = session_id
    AND s.user_id = auth.uid()
  )
);


-- ========================================
-- ✔ 요약
-- - analysis_sessions = 분석 1회 결과
-- - analysis_ingredients = 해당 분석의 성분 목록
-- - 세션 삭제 = soft delete
-- - 성분 삭제 기능 없음 (CASCADE 때문에 session만 삭제 가능)
-- - product_name 자동 생성
-- - 유저 별 접근 제한 완료
-- ========================================