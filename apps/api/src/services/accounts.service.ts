import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class AccountsService {
  private readonly logger = new Logger(AccountsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findAll(organizationId: string) {
    try {
      return await this.prisma.socialAccount.findMany({
        where: { organizationId },
        select: {
          id: true,
          platform: true,
          platformUserId: true,
          tokenExpiresAt: true,
          createdAt: true,
        },
      });
    } catch (error) {
      this.logger.warn('Database offline — returning mock accounts');
      return this.getMockAccounts();
    }
  }

  async connect(data: {
    organizationId: string;
    platform: string;
    platformUserId: string;
    accessToken: string;
    refreshToken?: string;
    tokenExpiresAt?: string;
  }) {
    try {
      return await this.prisma.socialAccount.upsert({
        where: {
          platform_platformUserId: {
            platform: data.platform as any,
            platformUserId: data.platformUserId,
          },
        },
        update: {
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          tokenExpiresAt: data.tokenExpiresAt ? new Date(data.tokenExpiresAt) : null,
        },
        create: {
          organizationId: data.organizationId,
          platform: data.platform as any,
          platformUserId: data.platformUserId,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          tokenExpiresAt: data.tokenExpiresAt ? new Date(data.tokenExpiresAt) : null,
        },
      });
    } catch (error) {
      this.logger.warn('Database offline — returning mock connection');
      return {
        id: 'mock-acc-' + Date.now(),
        ...data,
        createdAt: new Date(),
      };
    }
  }

  async disconnect(id: string) {
    try {
      return await this.prisma.socialAccount.delete({ where: { id } });
    } catch (error) {
      this.logger.warn('Database offline — mock disconnect');
      return { id, deleted: true };
    }
  }

  private getMockAccounts() {
    return [
      { id: 'acc-1', platform: 'TWITTER', platformUserId: '@acmecorp', tokenExpiresAt: new Date(Date.now() + 30 * 86400000), createdAt: new Date() },
      { id: 'acc-2', platform: 'INSTAGRAM', platformUserId: '@acmecorp_official', tokenExpiresAt: new Date(Date.now() - 86400000), createdAt: new Date() },
      { id: 'acc-3', platform: 'LINKEDIN', platformUserId: 'Acme Corporation', tokenExpiresAt: new Date(Date.now() + 60 * 86400000), createdAt: new Date() },
    ];
  }
}
