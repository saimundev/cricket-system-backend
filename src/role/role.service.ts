import { Injectable } from '@nestjs/common';
import { CreateRoleDto, createRoleDtoSchema } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { successResponse } from 'src/utils/success-response.util';
import { parseAndValidate } from 'src/utils/parse-and-validate.util';

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createRoleDto: CreateRoleDto) {
    const roles = parseAndValidate(createRoleDtoSchema, createRoleDto);
    const role = await this.prisma.roles.create({
      data: roles,
    });
    return successResponse(role, 'Role created successfully', 201);
  }

  async findAll() {
    const roles = await this.prisma.roles.findMany();
    return successResponse(roles, 'Roles fetched successfully', 200);
  }

  findOne(id: number) {
    return `This action returns a #${id} role`;
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    return `This action updates a #${id} role`;
  }

  remove(id: number) {
    return `This action removes a #${id} role`;
  }
}
