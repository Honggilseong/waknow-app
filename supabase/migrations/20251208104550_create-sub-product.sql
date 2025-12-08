-- ============================================================
--  EXTENSIONS
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";



-- ============================================================
-- 1) PRODUCTS TABLE (App Store / Play Store 상품 메타)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.products (
  id text PRIMARY KEY,                                    -- ex: "pro_monthly"
  platform text NOT NULL CHECK (platform IN ('ios', 'android')),
  store_product_id text NOT NULL,                         -- ex: com.app.product.monthly
  type text NOT NULL CHECK (type IN ('subscription', 'consumable')),
  name text NOT NULL,
  price int NOT NULL,                                     -- minor currency (KRW = 9900)
  currency text NOT NULL DEFAULT 'KRW',
  interval text CHECK (interval IN ('monthly', 'yearly')),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),

  UNIQUE (platform, store_product_id)
);

COMMENT ON TABLE public.products IS 'App Store / Google Play 상품 메타데이터';



-- ============================================================
-- 2) USER SUBSCRIPTIONS TABLE (스토어 검증 결과 캐시)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.user_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id text NOT NULL REFERENCES public.products(id),

  platform text NOT NULL CHECK (platform IN ('ios', 'android')),

  -- App Store / Play Store에서 제공하는 고유 영수증 ID
  original_transaction_id text NOT NULL,

  -- 최신 영수증/구매 token (재검증용)
  latest_receipt text,

  -- 구독 상태
  status text NOT NULL CHECK (
    status IN ('active', 'expired', 'canceled', 'grace_period')
  ),

  -- 개발/테스트 여부
  is_sandbox boolean DEFAULT false,

  started_at timestamptz DEFAULT now(),

  -- active 상태에서는 NOT NULL이어야 함
  expires_at timestamptz,
  canceled_at timestamptz,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),

  -- status 가 active 라면 expires_at MUST NOT BE NULL
  CHECK (
    status != 'active'
    OR expires_at IS NOT NULL
  )
);

COMMENT ON TABLE public.user_subscriptions IS '스토어 영수증을 검증한 후 서버가 저장하는 실제 구독 상태';



-- ============================================================
-- INDEXES
-- ============================================================

-- 1) 유저별 active 구독은 플랫폼당 하나만 유지되도록 강제 (매우 중요)
CREATE UNIQUE INDEX IF NOT EXISTS user_one_active_subscription_per_platform
ON public.user_subscriptions (user_id, platform)
WHERE status = 'active';

-- 2) original_transaction_id 조회 최적화 (Webhook/Verification)
CREATE INDEX IF NOT EXISTS idx_subscriptions_original_tx
ON public.user_subscriptions (original_transaction_id);

-- 3) user_id 조회 최적화
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id
ON public.user_subscriptions (user_id);



-- ============================================================
-- RLS (Row Level Security)
-- ============================================================
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_subscriptions ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------
-- PRODUCTS TABLE POLICIES
-- ------------------------------------------------------------

-- 누구나 읽기 가능
CREATE POLICY public_can_read_products
ON public.products
FOR SELECT
USING (true);

-- 일반 유저는 절대 INSERT/UPDATE/DELETE 불가
CREATE POLICY deny_write_products
ON public.products
FOR ALL
TO public
USING (false)
WITH CHECK (false);



-- ------------------------------------------------------------
-- USER SUBSCRIPTIONS POLICIES
-- ------------------------------------------------------------

-- 유저는 자기 구독만 읽기 가능
CREATE POLICY user_can_read_own_subscription
ON public.user_subscriptions
FOR SELECT
USING (auth.uid() = user_id);

-- 일반 유저는 INSERT/UPDATE/DELETE 절대 불가
CREATE POLICY deny_user_write_subscription
ON public.user_subscriptions
FOR ALL
TO public
USING (false)
WITH CHECK (false);

-- 서버(Service Role)만 INSERT 가능
CREATE POLICY service_can_insert_subscription
ON public.user_subscriptions
FOR INSERT
TO service_role
WITH CHECK (true);

-- 서버(Service Role)만 UPDATE 가능
CREATE POLICY service_can_update_subscription
ON public.user_subscriptions
FOR UPDATE
TO service_role
USING (true)
WITH CHECK (true);

-- 서버(Service Role)만 DELETE 가능 (보통 삭제는 안하지만 옵션 제공)
CREATE POLICY service_can_delete_subscription
ON public.user_subscriptions
FOR DELETE
TO service_role
USING (true);



-- ============================================================
-- OPTIONAL SEED DEFAULT PRODUCTS
-- ============================================================
INSERT INTO public.products (id, platform, store_product_id, type, name, price, currency, interval)
VALUES
  ('pro_monthly_ios', 'ios', 'yourapp.pro.monthly', 'subscription', 'Pro Monthly (iOS)', 9900, 'KRW', 'monthly'),
  ('pro_monthly_android', 'android', 'yourapp.pro.monthly', 'subscription', 'Pro Monthly (Android)', 9900, 'KRW', 'monthly')
ON CONFLICT (id) DO NOTHING;



-- ============================================================
-- DONE
-- ============================================================