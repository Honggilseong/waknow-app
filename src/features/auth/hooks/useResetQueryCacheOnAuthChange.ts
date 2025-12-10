import { useEffect, useRef } from 'react';
import { Session } from '@supabase/supabase-js';

import { queryClient } from '@/libs/react-query';

export const useResetQueryCacheOnAuthChange = (
  session: Session | null,
) => {
  const previousUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    const currentUserId = session?.user?.id ?? null;
    const previousUserId = previousUserIdRef.current;

    if (previousUserId && previousUserId !== currentUserId) {
      queryClient.clear();
    }

    previousUserIdRef.current = currentUserId;
  }, [session]);
};
