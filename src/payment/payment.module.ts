import { Module, forwardRef } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { StripeService } from './gateways/stripe/stripe.service';
import { SslCommerzService } from './gateways/sslcommerz/sslcommerz.service';
import { BkashService } from './gateways/bkash/bkash.service';
import { SubscriptionModule } from 'src/subscription/subscription.module';

@Module({
  imports: [forwardRef(() => SubscriptionModule)],
  providers: [PaymentService, StripeService, SslCommerzService, BkashService],
  controllers: [PaymentController],
  exports: [PaymentService],
})
export class PaymentModule {}
