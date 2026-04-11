const ENV_API_URL = import.meta.env.VITE_API_URL;

export const API_URL = ENV_API_URL || (
  import.meta.env.MODE === 'production'
    ? 'https://audita-app.onrender.com'
    : 'http://localhost:3000'
);
