import { Controller, Post, Body, Get, Query, UseGuards } from '@nestjs/common';
import { AiService } from '../services/ai.service';
import { AuthGuard } from '../guards/auth.guard';

@Controller('ai')
@UseGuards(AuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-caption')
  async generateCaption(@Body() body: { topic: string; platform?: string }) {
    const caption = await this.aiService.generateCaption(body.topic, body.platform);
    return { success: true, caption };
  }

  @Post('generate-hashtags')
  async generateHashtags(@Body() body: { topic: string; count?: number }) {
    const hashtags = await this.aiService.generateHashtags(body.topic, body.count);
    return { success: true, hashtags };
  }

  @Post('rewrite')
  async rewriteInTone(@Body() body: { content: string; tone: string }) {
    const rewritten = await this.aiService.rewriteInTone(body.content, body.tone);
    return { success: true, rewritten };
  }

  @Post('chat')
  async chat(@Body() body: { messages: { role: 'user' | 'assistant'; content: string }[] }) {
    const reply = await this.aiService.chat(body.messages);
    return { success: true, reply };
  }

  @Get('best-time')
  async suggestBestTime(@Query('platform') platform: string) {
    const suggestions = await this.aiService.suggestBestTime(platform || 'general');
    return { success: true, suggestions };
  }
}
