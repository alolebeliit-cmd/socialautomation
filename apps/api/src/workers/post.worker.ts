import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../services/prisma.service';

@Processor('posts')
@Injectable()
export class PostWorker extends WorkerHost {
  private readonly logger = new Logger(PostWorker.name);

  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing post job: ${job.id}`);
    
    const { postId, platform, content } = job.data;
    
    try {
      // Simulate posting to platform
      this.logger.log(`Publishing post ${postId} to ${platform}...`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      this.logger.log(`Post ${postId} published successfully.`);
      
      try {
        await this.prisma.post.update({
          where: { id: postId },
          data: { status: 'PUBLISHED' as any },
        });
      } catch (e) {
        this.logger.warn(`Could not update DB for post ${postId}`);
      }
      
      return { success: true };
    } catch (error) {
      this.logger.error(`Failed to publish post ${postId}`, error);
      try {
        await this.prisma.post.update({
          where: { id: postId },
          data: { status: 'FAILED' as any },
        });
      } catch (e) {
        // Ignore DB offline errors
      }
      throw error;
    }
  }
}
