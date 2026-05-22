import { Controller, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';

@Controller('webhooks')
export class WebhookController {
  @Post('stripe')
  async handleStripeWebhook(@Req() req: any, @Res() res: any) {
    const signature = req.headers['stripe-signature'];
    
    try {
      // Validate signature and process webhook
      // const event = stripe.webhooks.constructEvent(req.rawBody, signature, endpointSecret);
      
      console.log('Received Stripe webhook');
      res.status(200).send();
    } catch (err) {
      res.status(400).send(`Webhook Error: ${err.message}`);
    }
  }
}
