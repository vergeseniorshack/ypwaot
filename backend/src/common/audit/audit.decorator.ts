// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const RequestUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx
      .switchToHttp()
      .getRequest<{ user?: { userId: string; username?: string } }>();
    return request.user;
  },
);
