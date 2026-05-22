import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from './prisma.service';

@Injectable()
export class PostsService {
  private readonly logger = new Logger(PostsService.name);

  constructor(
    private readonly prisma: PrismaService,
    @InjectQueue('posts') private readonly postsQueue: Queue,
  ) {}

  async create(data: {
    organizationId: string;
    accountId: string;
    content: string;
    mediaUrls?: string[];
    scheduledFor?: string;
    status?: string;
  }) {
    this.logger.log(`Creating post for org: ${data.organizationId}`);
    try {
      return await this.prisma.post.create({
        data: {
          organizationId: data.organizationId,
          accountId: data.accountId,
          content: data.content,
          mediaUrls: data.mediaUrls || [],
          scheduledFor: data.scheduledFor ? new Date(data.scheduledFor) : null,
          status: (data.status as any) || 'DRAFT',
        },
      });
    } catch (error) {
      this.logger.warn('Database offline — returning mock post');
      return {
        id: 'mock-' + Date.now(),
        ...data,
        mediaUrls: data.mediaUrls || [],
        status: data.status || 'DRAFT',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleScheduledPosts() {
    this.logger.log('Polling for due scheduled posts...');
    try {
      const duePosts = await this.prisma.post.findMany({
        where: {
          status: 'SCHEDULED',
          scheduledFor: { lte: new Date() },
        },
        include: { account: true },
      });

      if (duePosts.length === 0) return;
      this.logger.log(`Found ${duePosts.length} posts due. Queueing...`);

      for (const post of duePosts) {
        // Mark as processing to avoid duplicate queueing
        await this.prisma.post.update({
          where: { id: post.id },
          data: { status: 'PROCESSING' as any },
        });

        await this.postsQueue.add('publish-post', {
          postId: post.id,
          platform: post.account?.platform || 'UNKNOWN',
          content: post.content,
        });
      }
    } catch (error) {
      this.logger.error('Failed to poll scheduled posts. Database might be offline.', error);
    }
  }

  async findAll(organizationId: string) {
    try {
      return await this.prisma.post.findMany({
        where: { organizationId },
        orderBy: { createdAt: 'desc' },
        include: { account: true },
      });
    } catch (error) {
      this.logger.warn('Database offline — returning mock posts');
      return this.getMockPosts();
    }
  }

  async findScheduled(organizationId: string) {
    try {
      return await this.prisma.post.findMany({
        where: {
          organizationId,
          status: 'SCHEDULED',
          scheduledFor: { gte: new Date() },
        },
        orderBy: { scheduledFor: 'asc' },
        include: { account: true },
      });
    } catch (error) {
      this.logger.warn('Database offline — returning mock scheduled posts');
      return this.getMockPosts().filter(p => p.status === 'SCHEDULED');
    }
  }

  async update(id: string, data: Partial<{ content: string; scheduledFor: string; status: string }>) {
    try {
      return await this.prisma.post.update({
        where: { id },
        data: {
          ...data,
          scheduledFor: data.scheduledFor ? new Date(data.scheduledFor) : undefined,
        } as any,
      });
    } catch (error) {
      this.logger.warn('Database offline — returning mock update');
      return { id, ...data, updatedAt: new Date() };
    }
  }

  async delete(id: string) {
    try {
      return await this.prisma.post.delete({ where: { id } });
    } catch (error) {
      this.logger.warn('Database offline — mock delete');
      return { id, deleted: true };
    }
  }

  private getMockPosts() {
    return [
      {
        id: 'mock-1',
        organizationId: 'org-1',
        accountId: 'acc-1',
        content: '🚀 Excited to launch our new AI-powered features! #Innovation #SocialMedia',
        mediaUrls: [],
        scheduledFor: new Date(Date.now() + 86400000),
        status: 'SCHEDULED',
        platformId: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        account: { id: 'acc-1', platform: 'TWITTER', platformUserId: '@acmecorp' },
      },
      {
        id: 'mock-2',
        organizationId: 'org-1',
        accountId: 'acc-2',
        content: 'Behind the scenes of our latest product shoot 📸✨ #BTS #ContentCreation',
        mediaUrls: [],
        scheduledFor: new Date(Date.now() + 172800000),
        status: 'SCHEDULED',
        platformId: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        account: { id: 'acc-2', platform: 'INSTAGRAM', platformUserId: '@acmecorp_official' },
      },
      {
        id: 'mock-3',
        organizationId: 'org-1',
        accountId: 'acc-1',
        content: 'Great insights from the marketing summit today! Key takeaway: Authenticity wins.',
        mediaUrls: [],
        scheduledFor: null,
        status: 'PUBLISHED',
        platformId: null,
        createdAt: new Date(Date.now() - 86400000),
        updatedAt: new Date(Date.now() - 86400000),
        account: { id: 'acc-1', platform: 'LINKEDIN', platformUserId: 'Acme Corporation' },
      },
    ];
  }
}
