import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    if (
      request.user?.role === 'ADMIN' ||
      request.user?.role === 'HR'
    ) {
      return true;
    }

    return false;
  }
}