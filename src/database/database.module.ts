import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('database.uri'),
        autoIndex: config.get<boolean>('database.options.autoIndex'),

        // connection settings
        serverSelectionTimeoutMS: 5000,   // fail fast if mongo is unreachable
        socketTimeoutMS: 45000,
        family: 4,                       

        // logging (only in dev)
        ...(config.get<string>('app.env') === 'development' && {
          connectionFactory: (connection) => {
            connection.on('connected', () => {
              console.log('MongoDB connected successfully');
            });
            connection.on('error', (error) => {
              console.error(' MongoDB connection error:', error);
            });
            connection.on('disconnected', () => {
              console.warn(' MongoDB disconnected');
            });
            return connection;
          },
        }),
      }),
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}