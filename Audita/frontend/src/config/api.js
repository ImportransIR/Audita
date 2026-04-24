const DEFAULT_PROD_API_URL = 'https://audita-app.onrender.com';
const DEFAULT_DEV_API_URL = 'http://localhost:3000';
const isProduction = import.meta.env.MODE === 'production';

const ENV_API_URL = String(import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

function isLocalApi(url) {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url);
}

const safeEnvApiUrl = ENV_API_URL && !(isProduction && isLocalApi(ENV_API_URL))
  ? ENV_API_URL
  : '';

export const API_URL = safeEnvApiUrl || (isProduction ? DEFAULT_PROD_API_URL : DEFAULT_DEV_API_URL);
