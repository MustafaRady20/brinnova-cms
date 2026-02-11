import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    NestConfigModule.forRoot({  
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),
        PORT: Joi.number().default(3000),
        APP_NAME: Joi.string().default('NestJS App'),
        API_PREFIX: Joi.string().default('api'),
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRES_IN: Joi.string().default('7d'),

        
        MONGODB_URI: Joi.string().required(),
        MONGODB_NAME: Joi.string().required(),
      }),
      validationOptions: {
        abortEarly: true,   
      },
    }),
  ],
})
export class ConfigModule {}