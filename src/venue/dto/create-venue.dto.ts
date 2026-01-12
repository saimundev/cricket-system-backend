import { createZodDto } from "nestjs-zod";
import { z } from "zod";

export const venueSchema = z.object({
  name: z.string(),
  city: z.string(),
  country: z.string(),
  pitchType: z.string(),
  establishedYear: z.string(),
  homeTeam: z.string(),
  matchHosted: z.number().min(0),
  capacity: z.number().min(10000),
  imageUrl: z.string().url(),
});


export class CreateVenueDto extends createZodDto(venueSchema) {}
