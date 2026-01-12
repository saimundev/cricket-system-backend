export enum PermissionResource {
  VENUE = 'venue',
  PLAYER = 'player',
  TEAM = 'team',
  TOURNAMENT = 'tournament',
  MATCH = 'match',
  USER = 'user',
  ROLE = 'role',
}

export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  MANAGE = 'manage', // for * wildcard
}

export const Permission = (
  resource: PermissionResource,
  action: PermissionAction,
) => {
  return `${resource}.${action}`;
};
