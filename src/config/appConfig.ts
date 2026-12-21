export const AppConfig = {
  env: (import.meta.env.VITE_ENV as string) || 'dev',
  apiBaseUrl:
    (import.meta.env.VITE_API_BASE_URL as string) ||
    'https://jsonplaceholder.typicode.com',
  get isProd(): boolean {
    return this.env === 'prod';
  },
};