-- =========================================
-- PROFILES TABLE (clean version for RN apps)
-- =========================================

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  email text,
  signup_provider text NOT NULL DEFAULT 'unknown',
  signup_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  last_sign_in_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

-- =========================================
-- updated_at trigger
-- =========================================

CREATE OR REPLACE FUNCTION public.set_profiles_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;

CREATE TRIGGER set_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.set_profiles_updated_at();


-- =========================================
-- create_profile_for_new_user (signup only)
-- =========================================

CREATE OR REPLACE FUNCTION public.create_profile_for_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  provider text := COALESCE(
    NEW.raw_app_meta_data ->> 'provider',
    (NEW.raw_app_meta_data -> 'providers') ->> 0,
    'unknown'
  );
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    signup_provider,
    signup_at,
    last_sign_in_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    provider,
    NEW.created_at,
    NEW.last_sign_in_at
  )
  ON CONFLICT (id) DO UPDATE
    SET email = EXCLUDED.email,
        signup_provider = EXCLUDED.signup_provider,
        signup_at = EXCLUDED.signup_at,
        last_sign_in_at = EXCLUDED.last_sign_in_at,
        updated_at = timezone('utc', now());

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS create_profile_on_signup ON auth.users;

CREATE TRIGGER create_profile_on_signup
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.create_profile_for_new_user();
