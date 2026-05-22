import { Controller, Get, Post, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AccountsService } from '../services/accounts.service';
import { AuthGuard } from '../guards/auth.guard';
import { CurrentUser } from '../decorators/current-user.decorator';

@Controller('accounts')
@UseGuards(AuthGuard)
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get()
  async findAll(@CurrentUser() user: any) {
    const accounts = await this.accountsService.findAll(user.organizationId);
    return { success: true, accounts };
  }

  @Post('connect')
  async connect(
    @CurrentUser() user: any,
    @Body() body: {
      platform: string;
      platformUserId: string;
      accessToken: string;
      refreshToken?: string;
      tokenExpiresAt?: string;
    }
  ) {
    const account = await this.accountsService.connect({
      ...body,
      organizationId: user.organizationId,
    });
    return { success: true, account };
  }

  @Delete(':id')
  async disconnect(@Param('id') id: string) {
    const result = await this.accountsService.disconnect(id);
    return { success: true, result };
  }
}
