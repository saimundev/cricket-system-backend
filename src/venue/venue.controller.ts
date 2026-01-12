import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { VenueService } from './venue.service';
import { CreateVenueDto } from './dto/create-venue.dto';
import { UpdateVenueDto } from './dto/update-venue.dto';
import { Public } from 'src/auth/public.decorator';
import { AuthGuard } from 'src/auth/auth.guard';
import { PermissionsGuard } from 'src/auth/permissions.guard';
import { Permissions } from 'src/auth/permissions.decorator';
import {
  Permission,
  PermissionAction,
  PermissionResource,
} from 'src/auth/permission.enums';

@Controller('venue')
@UseGuards(AuthGuard, PermissionsGuard)
export class VenueController {
  constructor(private readonly venueService: VenueService) {}

  @Post()
  @Permissions(Permission(PermissionResource.VENUE, PermissionAction.CREATE))
  create(@Body() createVenueDto: CreateVenueDto) {
    return this.venueService.create(createVenueDto);
  }

  @Get()
  @Public() // Keeping findAll public or maybe restricted? Assuming public for now or basic auth. User didn't specify, but usually viewing venues is public.
  findAll() {
    return this.venueService.findAll();
  }

  @Get(':id')
  @Public()
  findOne(@Param('id') id: string) {
    return this.venueService.findOne(+id);
  }

  @Patch(':id')
  @Permissions(Permission(PermissionResource.VENUE, PermissionAction.UPDATE))
  update(@Param('id') id: string, @Body() updateVenueDto: UpdateVenueDto) {
    return this.venueService.update(+id, updateVenueDto);
  }

  @Delete(':id')
  @Permissions(Permission(PermissionResource.VENUE, PermissionAction.DELETE))
  remove(@Param('id') id: string) {
    return this.venueService.remove(+id);
  }
}
