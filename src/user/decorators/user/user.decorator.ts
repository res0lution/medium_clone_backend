import { ExpressRequest } from '@app/types/expressRequest.interface';
import { Users } from '@app/user/user.entity';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Custom Param Decorator
export const User = createParamDecorator(
  (data: keyof Users, ctx: ExecutionContext) => {
    // ctx is an ExecutionContext object that contains the request object
    const request: ExpressRequest = ctx.switchToHttp().getRequest();

    // if there is no user object on the request object, return null
    if (!request.user) {
      return null;
    }

    // if data is provided, return the user data from the user object
    if (data) {
      return request.user[data];
    }

    return request.user;
  },
);
