import {
  Controller,
  Post,
  Body,
  Req,
  Res,
  RawBodyRequest,
  Get,
  BadRequestException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { Request, Response } from 'express';
import { Public } from 'src/auth/public.decorator';
import { StripeService } from './gateways/stripe/stripe.service';
import Stripe from 'stripe';
import { SubscriptionService } from 'src/subscription/subscription.service';
import { BkashService } from './gateways/bkash/bkash.service';

@Controller('payments')
export class PaymentController {
  constructor(
    private paymentService: PaymentService,
    private stripeService: StripeService,
    @Inject(forwardRef(() => SubscriptionService))
    private subscriptionService: SubscriptionService,
    private bkashService: BkashService,
  ) {}

  @Public()
  @Post('create-checkout')
  async createCheckout(
    @Body() body: { orderId: string; amount: number },
    @Res() res: Response,
  ) {
    const session = await this.paymentService.checkout(
      body.orderId,
      body.amount,
      'bkash',
    );
    return res.json({ url: session });
  }

  @Public()
  @Post('stripe/webhook')
  async handleStripeWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Res() res: Response,
  ) {
    const payload = req.body;
    const signature = req.headers['stripe-signature'] as string;
    try {
      const event = this.stripeService.verifyWebhook(payload, signature);

      if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const subscriptionId = session.metadata?.orderId;
        await this.subscriptionService.activateSubscription(subscriptionId!);
      }
    } catch (err) {
      return new BadRequestException(`Webhook Error: ${err.message}`);
    }
  }

  @Public()
  @Post('sslcommerz/sucess-webhook')
  async handleSslCommerzWebhook(@Req() req: Request, @Res() res: Response) {
    const data = req.body;

    res.status(200).send('Received');
  }

  @Public()
  @Post('sslcommerz/fail-webhook')
  async handleSslCommerzFailWebhook(@Req() req: Request, @Res() res: Response) {
    const data = req.body;

    res.status(200).send('Received');
  }

  @Public()
  @Post('sslcommerz/cancel-webhook')
  async handleSslCommerzCancelWebhook(
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const data = req.body;
    console.log('SSLCommerz Cancel Webhook Data:', data);

    res.status(200).send('Received');
  }

  @Public()
  @Post('sslcommerz/ipn-webhook')
  async handleSslCommerzIpnWebhook(@Req() req: Request, @Res() res: Response) {
    const data = req.body;
    if (data.status === 'VALID' || data.status === 'VALIDATED') {
      const subscriptionId = data.value_a;
      await this.subscriptionService.activateSubscription(subscriptionId);
    }

    res.status(200).send('Received');
  }

  @Public()
  @Get('bkash/callback')
  async executeBkashPayment(
    @Body() body: { paymentID: string; orderId: string },
    @Res() res: Response,
  ) {
    console.log('body data ==========>', body);
    const result = await this.bkashService.execute(
      body.paymentID,
      body.orderId,
    );
    return res.json(result);
  }
}
