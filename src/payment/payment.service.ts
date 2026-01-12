import { BadRequestException, Injectable } from '@nestjs/common';
import { StripeService } from './gateways/stripe/stripe.service';
import { SslCommerzService } from './gateways/sslcommerz/sslcommerz.service';
import { BkashService } from './gateways/bkash/bkash.service';

@Injectable()
export class PaymentService {
  constructor(
    private stripeService: StripeService,
    private sslCommerzService: SslCommerzService,
    private bkashService: BkashService,
  ) {}

  async checkout(orderId: string, amount: number, method: string ) {
    switch (method) {
      case 'stripe':
        return this.stripeService.pay(orderId, amount);

      case 'sslcommerz':
        return this.sslCommerzService.pay(orderId,amount);

      case 'bkash':
        return this.bkashService.pay(orderId,amount);

      default:
        throw new BadRequestException('Invalid payment method');
    }
  }

}
