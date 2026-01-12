import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from './permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requiredPermissions) {
      return true;
    }
    const { user } = context.switchToHttp().getRequest();
    // If user has no permissions in token, deny access
    if (!user.permissions || !Array.isArray(user.permissions)) {
      return false;
    }

    const userPermissions = user.permissions as string[];

    // Check if user has global wildcard
    if (userPermissions.includes('*')) {
      return true;
    }

    return requiredPermissions.some((requiredPermission) => {
      const [resource, action] = requiredPermission.split('.');

      // Check for exact match
      if (userPermissions.includes(requiredPermission)) {
        return true;
      }

      // Check for resource wildcard (e.g., "venue.*")
      if (userPermissions.includes(`${resource}.*`)) {
        return true;
      }

      return false;
    });
  }
}
