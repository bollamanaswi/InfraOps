import 'dotenv/config';

export const env = {
  GOOGLE_CLOUD_PROJECT_ID: process.env.GOOGLE_CLOUD_PROJECT_ID ?? '',
  GOOGLE_CLOUD_PRIVATE_KEY: process.env.GOOGLE_CLOUD_PRIVATE_KEY ?? '',
  GOOGLE_CLOUD_CLIENT_EMAIL: process.env.GOOGLE_CLOUD_CLIENT_EMAIL ?? '',
  STORAGE_BUCKET: process.env.STORAGE_BUCKET ?? '',
  EMAIL_USER: process.env.EMAIL_USER ?? '',
  EMAIL_APP_PASSWORD: process.env.EMAIL_APP_PASSWORD ?? '',
  EMAIL_FROM: process.env.EMAIL_FROM ?? '',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? '',
  JWT_SECRET: process.env.JWT_SECRET ?? '',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '7d',
  PORT: Number(process.env.PORT ?? 3000),
};
