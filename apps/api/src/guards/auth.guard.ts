import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(request);
    
    if (!token) {
      throw new UnauthorizedException('Authentication token is missing');
    }

    try {
      const secret = process.env.JWT_SECRET || 'super_secret_jwt_key';
      const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });
      
      // Attach the decoded token payload to the request object
      // so it can be accessed in controllers
      (request as any)['user'] = payload;
    } catch (error) {
      console.error('JWT Verification Error:', error);
      throw new UnauthorizedException('Invalid or expired authentication token');
    }
    
    return true;
  }

  private extractToken(request: Request): string | undefined {
    // 1. Try to get token from Authorization header
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type === 'Bearer' && token) {
      return token;
    }
    
    // 2. Try to get token from cookies
    // NextAuth stores the token in 'next-auth.session-token' (or __Secure-... in prod)
    if (request.headers.cookie) {
      const cookies = request.headers.cookie.split(';');
      for (const cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'next-auth.session-token' || name === '__Secure-next-auth.session-token') {
          return value;
        }
      }
    }
    
    return undefined;
  }
}
