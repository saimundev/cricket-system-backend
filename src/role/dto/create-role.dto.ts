import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const createRoleDtoSchema = z.object({
  name: z.string(),
  description: z.string(),
  status: z.enum(['ACTIVE', 'INACTIVE']),
  permissions: z.array(z.string()),
});

export class CreateRoleDto extends createZodDto(createRoleDtoSchema) {}
