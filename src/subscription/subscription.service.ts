import {
  BadRequestException,
  Injectable,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { successResponse } from 'src/utils/success-response.util';
import { addDays, formatISO } from 'date-fns';
import { SUBSCRIPTION_STATUS } from 'src/utils/subscriptionStatus';
import { PaymentService } from 'src/payment/payment.service';

@Injectable()
export class SubscriptionService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(forwardRef(() => PaymentService))
    private readonly paymentService: PaymentService,
  ) {}

  async create(createSubscriptionDto: CreateSubscriptionDto) {
    const isSubscript = await this.prisma.subscription.findFirst({
      where: { userId: createSubscriptionDto.userId },
    });

    if (isSubscript)
      return new BadRequestException('User already has a subscription');

    const startDate = new Date();
    const expireDate = addDays(startDate, 30);

    const subscription = await this.prisma.subscription.create({
      data: {
        ...createSubscriptionDto,
        status: SUBSCRIPTION_STATUS.PENDING,
        startAt: formatISO(startDate),
        expireAt: formatISO(expireDate),
      },
    });

    const checkoutURL = await this.paymentService.checkout(
      subscription.id.toString(),
      createSubscriptionDto.price,
      'stripe',
    );

    return successResponse(
      checkoutURL,
      'Subscription created successfully',
      201,
    );
  }

  async activateSubscription(subscriptionId: string) {
    const startDate = new Date();
    const expireDate = addDays(startDate, 30);

    const successSubscription = await this.prisma.subscription.update({
      where: { id: +subscriptionId },
      data: {
        status: SUBSCRIPTION_STATUS.ACTIVE,
        startAt: formatISO(startDate),
        expireAt: formatISO(expireDate),
      },
    });

    return successResponse(
      successSubscription,
      'Subscription activated successfully',
      200,
    );
  }

  findAll() {
    return `This action returns all subscription`;
  }

  findOne(id: number) {
    return `This action returns a #${id} subscription`;
  }

  update(id: number, updateSubscriptionDto: UpdateSubscriptionDto) {
    return `This action updates a #${id} subscription`;
  }

  remove(id: number) {
    return `This action removes a #${id} subscription`;
  }
}
