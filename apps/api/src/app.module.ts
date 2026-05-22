import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { BullModule } from '@nestjs/bullmq';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AiController } from './controllers/ai.controller';
import { AiService } from './services/ai.service';
import { PostsController } from './controllers/posts.controller';
import { PostsService } from './services/posts.service';
import { AccountsController } from './controllers/accounts.controller';
import { AccountsService } from './services/accounts.service';
import { WebhookController } from './controllers/webhook.controller';
import { OAuthController } from './controllers/oauth.controller';
import { PrismaService } from './services/prisma.service';
import { PostWorker } from './workers/post.worker';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT || '6379'),
        password: process.env.REDIS_PASSWORD,
        tls: process.env.REDIS_PASSWORD ? {} : undefined,
      },
    }),
    BullModule.registerQueue({
      name: 'posts',
    }),
  ],
  controllers: [
    AppController,
    AiController,
    PostsController,
    AccountsController,
    WebhookController,
    OAuthController,
  ],
  providers: [
    AppService,
    PrismaService,
    AiService,
    PostsService,
    AccountsService,
    PostWorker,
  ],
})
export class AppModule {}
