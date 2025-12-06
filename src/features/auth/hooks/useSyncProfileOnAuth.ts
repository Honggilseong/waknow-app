import { useEffect, useMemo, useRef } from 'react';
import { Session } from '@supabase/supabase-js';

import { useUpsertProfileMutation } from '@/features/profile/hooks/useUpsertProfileMutation';
import { ProfileRecord } from '@/features/profile/api/profileApi';

const resolveSignupProvider = (session: Session) => {
  const providers = session.user.app_metadata?.providers as
    | string[]
    | undefined;

  if (providers?.length) {
    return providers[providers.length - 1];
  }

  return (
    (session.user.app_metadata?.provider as string | undefined) ?? 'unknown'
  );
};

const buildProfilePayload = (session: Session): ProfileRecord => {
  return {
    id: session.user.id,
    email: session.user.email ?? undefined,
    signup_provider: resolveSignupProvider(session),
    signup_at: session.user.created_at ?? undefined,
    last_sign_in_at: session.user.last_sign_in_at ?? undefined,
  };
};

export const useSyncProfileOnAuth = (session: Session | null) => {
  const { mutate, isPending } = useUpsertProfileMutation();
  const lastSyncedKeyRef = useRef<string | null>(null);

  const syncKey = useMemo(() => {
    if (!session?.user) {
      return null;
    }

    const lastSignInAt = session.user.last_sign_in_at ?? '';
    return `${session.user.id}:${lastSignInAt}`;
  }, [session]);

  useEffect(() => {
    if (!session?.user || !syncKey) {
      lastSyncedKeyRef.current = null;
      return;
    }

    if (lastSyncedKeyRef.current === syncKey || isPending) {
      return;
    }

    lastSyncedKeyRef.current = syncKey;

    mutate(buildProfilePayload(session), {
      onError: () => {
        lastSyncedKeyRef.current = null;
      },
    });
  }, [isPending, mutate, session, syncKey]);
};
