const RANDOM_CHAR_POOL =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const NONCE_LENGTH = 32;
const STATE_LENGTH = 16;

const createRandomString = (length: number) =>
  Array.from({ length }, () =>
    RANDOM_CHAR_POOL.charAt(Math.floor(Math.random() * RANDOM_CHAR_POOL.length)),
  ).join('');

export const createAuthNonce = () => createRandomString(NONCE_LENGTH);

export const createAuthState = () => createRandomString(STATE_LENGTH);
