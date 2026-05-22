import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';

@Controller('auth')
export class OAuthController {
  
  @Get('facebook')
  // @UseGuards(FacebookAuthGuard)
  async facebookAuth() {
    // Initiates the Facebook OAuth flow
  }

  @Get('facebook/callback')
  // @UseGuards(FacebookAuthGuard)
  async facebookAuthCallback(@Req() req: any, @Res() res: any) {
    // Handle Facebook callback and save tokens
    const { user } = req;
    
    // Encrypt token and save to DB
    // await this.tokenService.saveToken(user);
    
    res.redirect('http://localhost:3000/dashboard?platform=facebook&success=true');
  }

  @Get('linkedin')
  async linkedinAuth() {
    // Initiates LinkedIn OAuth flow
  }
}
