import { Injectable, Logger } from '@nestjs/common';

interface GenerateOptions {
  topic: string;
  platform?: string;
  tone?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly hasApiKey: boolean;

  constructor() {
    this.hasApiKey = !!process.env.OPENAI_API_KEY;
    if (!this.hasApiKey) {
      this.logger.warn('OPENAI_API_KEY not set — AI features will use mock responses');
    }
  }

  async generateCaption(topic: string, platform?: string): Promise<string> {
    this.logger.log(`Generating caption for: "${topic}" (platform: ${platform || 'all'})`);

    if (this.hasApiKey) {
      return this.callOpenAI(`Generate a viral social media caption about "${topic}" for ${platform || 'general social media'}. Include relevant emojis and 3-5 hashtags.`);
    }

    return this.mockCaption(topic, platform);
  }

  async generateHashtags(topic: string, count: number = 10): Promise<string[]> {
    this.logger.log(`Generating ${count} hashtags for: "${topic}"`);

    if (this.hasApiKey) {
      const result = await this.callOpenAI(`Generate ${count} trending and relevant hashtags for the topic: "${topic}". Return only the hashtags, one per line, each starting with #.`);
      return result.split('\n').filter(h => h.startsWith('#')).map(h => h.trim());
    }

    return this.mockHashtags(topic, count);
  }

  async rewriteInTone(content: string, tone: string): Promise<string> {
    this.logger.log(`Rewriting content in tone: "${tone}"`);

    if (this.hasApiKey) {
      return this.callOpenAI(`Rewrite the following social media post in a ${tone} tone. Keep the core message but change the style.\n\nOriginal:\n${content}`);
    }

    return this.mockRewrite(content, tone);
  }

  async chat(messages: ChatMessage[]): Promise<string> {
    this.logger.log(`AI Chat — ${messages.length} messages in conversation`);

    if (this.hasApiKey) {
      return this.callOpenAIChat(messages);
    }

    return this.mockChat(messages);
  }

  async suggestBestTime(platform: string): Promise<{ day: string; time: string; reason: string }[]> {
    this.logger.log(`Suggesting best posting times for: ${platform}`);

    return [
      { day: 'Tuesday', time: '10:00 AM', reason: 'Peak engagement for professional audiences' },
      { day: 'Wednesday', time: '12:00 PM', reason: 'Lunch break browsing spike' },
      { day: 'Thursday', time: '6:00 PM', reason: 'End-of-day scroll time' },
      { day: 'Friday', time: '9:00 AM', reason: 'Weekend planning mode' },
    ];
  }

  // --- OpenAI Integration (live) ---

  private async callOpenAI(prompt: string): Promise<string> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an expert social media strategist and copywriter. Generate engaging, viral content.' },
            { role: 'user', content: prompt },
          ],
          max_tokens: 500,
          temperature: 0.8,
        }),
      });

      const data = await response.json();
      return data.choices?.[0]?.message?.content || 'Unable to generate content.';
    } catch (error) {
      this.logger.error('OpenAI API call failed', error);
      return 'AI generation temporarily unavailable. Please try again.';
    }
  }

  private async callOpenAIChat(messages: ChatMessage[]): Promise<string> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an AI assistant for a social media management platform. Help users create better content, suggest strategies, and optimize their social presence.' },
            ...messages,
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      return data.choices?.[0]?.message?.content || 'Unable to respond right now.';
    } catch (error) {
      this.logger.error('OpenAI Chat API call failed', error);
      return 'AI chat is temporarily unavailable. Please try again later.';
    }
  }

  // --- Mock Responses (offline/no API key) ---

  private mockCaption(topic: string, platform?: string): string {
    const hashtags = topic.split(' ').map(w => `#${w.replace(/[^a-zA-Z0-9]/g, '')}`).join(' ');
    let caption = `🚀 Exciting news about ${topic}!\n\nWe've been working on something incredible and can't wait to share it with you. The future is here, and it's brighter than ever.\n\n${hashtags} #Innovation #Growth`;
    if (platform === 'twitter') {
      caption = caption.substring(0, 280);
    }
    return caption;
  }

  private mockHashtags(topic: string, count: number): string[] {
    const base = topic.split(' ').map(w => `#${w.replace(/[^a-zA-Z0-9]/g, '')}`);
    const extras = ['#trending', '#viral', '#socialmedia', '#growthhacking', '#contentcreator', '#marketingtips', '#brandstrategy', '#digitalmarketing'];
    return [...base, ...extras].slice(0, count);
  }

  private mockRewrite(content: string, tone: string): string {
    const toneMap: Record<string, string> = {
      professional: `We're pleased to announce: ${content}`,
      casual: `Hey folks! 👋 Just wanted to share — ${content} Pretty cool, right?`,
      humorous: `Plot twist: ${content} 😂 Who saw that coming?`,
      inspirational: `✨ Dream big. ${content} The best is yet to come. 💪`,
      urgent: `🔥 BREAKING: ${content} Don't miss out!`,
    };
    return toneMap[tone.toLowerCase()] || `[${tone} tone] ${content}`;
  }

  private mockChat(messages: ChatMessage[]): string {
    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';

    if (lastMessage.includes('hashtag')) {
      return 'Here are some trending hashtags for your niche:\n\n#SocialMediaMarketing\n#ContentCreator\n#DigitalStrategy\n#GrowthHacking\n#BrandBuilding\n\nWant me to tailor these to a specific platform?';
    }
    if (lastMessage.includes('caption') || lastMessage.includes('write') || lastMessage.includes('post')) {
      return "Here are 2 caption options:\n\n**Option 1 — Professional:**\nWe're thrilled to announce our latest innovation. Stay tuned for big things! 🚀\n\n**Option 2 — Energetic:**\nBIG news dropping soon! 🔥 You won't want to miss this. Link in bio! 👇\n\nWhich style do you prefer? I can adjust the tone further.";
    }
    if (lastMessage.includes('time') || lastMessage.includes('when') || lastMessage.includes('schedule')) {
      return '📊 Based on engagement data, here are the best times to post:\n\n• **Instagram**: Tue & Thu, 10 AM - 12 PM\n• **Twitter/X**: Wed & Fri, 9 AM - 11 AM\n• **LinkedIn**: Tue - Thu, 8 AM - 10 AM\n• **TikTok**: Mon & Sat, 7 PM - 9 PM\n\nWant me to auto-schedule your next batch?';
    }

    return "I'm your AI social media assistant! I can help you:\n\n• Generate viral captions & hashtags\n• Rewrite posts in different tones\n• Suggest the best posting times\n• Create content strategies\n\nWhat would you like to work on?";
  }
}
