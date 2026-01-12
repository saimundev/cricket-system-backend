import { createZodDto } from "nestjs-zod";
import { z } from "zod";

export const subscriptionSchema = z.object({
  userId: z.number(),
  planName: z.enum(["FREE", "PRO", "PREMIUM"]),
  price: z.number(),
});


export class CreateSubscriptionDto extends createZodDto(subscriptionSchema) {}
