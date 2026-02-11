import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  env: process.env.NODE_ENV || 'development',
  name: process.env.APP_NAME || 'brinnova',
  port: parseInt(process.env.PORT ?? '3000', 10),
  apiPrefix: process.env.API_PREFIX || 'api',
  fallbackLanguage: process.env.APP_FALLBACK_LANGUAGE || 'en',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  google_client_id:String(process.env.GOOGLE_CLIENT_ID )|| "",
  clientSecret:String(process.env.GOOGLE_CLIENT_SECRET)||"",
  callbackURL:String(process.env.GOOGLE_CALLBACK_URL)||"http://localhost:3000"
}));