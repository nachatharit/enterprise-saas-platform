import { Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module.js';
import { LoggerModule } from './infrastructure/logger/logger.module.js';
import { PrismaModule } from './infrastructure/prisma/prisma.module.js';
import { RedisModule } from './infrastructure/redis/redis.module.js';
import { HealthModule } from './modules/health/health.module.js';

@Module({
  imports: [AppConfigModule, LoggerModule, PrismaModule, RedisModule, HealthModule],
})
export class AppModule {}
