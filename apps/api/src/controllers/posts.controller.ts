import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { PostsService } from '../services/posts.service';
import { AuthGuard } from '../guards/auth.guard';
import { CurrentUser } from '../decorators/current-user.decorator';

@Controller('posts')
@UseGuards(AuthGuard)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  async create(
    @CurrentUser() user: any,
    @Body() body: {
      accountId: string;
      content: string;
      mediaUrls?: string[];
      scheduledFor?: string;
      status?: string;
    }
  ) {
    const post = await this.postsService.create({
      ...body,
      organizationId: user.organizationId,
    });
    return { success: true, post };
  }

  @Get()
  async findAll(@CurrentUser() user: any) {
    const posts = await this.postsService.findAll(user.organizationId);
    return { success: true, posts };
  }

  @Get('scheduled')
  async findScheduled(@CurrentUser() user: any) {
    const posts = await this.postsService.findScheduled(user.organizationId);
    return { success: true, posts };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: Partial<{ content: string; scheduledFor: string; status: string }>) {
    const post = await this.postsService.update(id, body);
    return { success: true, post };
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    const result = await this.postsService.delete(id);
    return { success: true, result };
  }
}
