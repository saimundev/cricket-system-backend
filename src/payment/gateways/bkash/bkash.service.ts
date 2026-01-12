import {
  BadRequestException,
  Injectable,
  Inject,
  forwardRef,
} from '@nestjs/common';
import axios from 'axios';
import { SubscriptionService } from 'src/subscription/subscription.service';

@Injectable()
export class BkashService {
  constructor(
    @Inject(forwardRef(() => SubscriptionService))
    private readonly subscriptionService: SubscriptionService,
  ) {}

  // ✅ GET TOKEN
  private async getToken(): Promise<string> {
    try {
      const response = await axios.post(
        process.env.BKASH_TOKEN_URL!,
        {
          app_key: process.env.BKASH_APP_KEY,
          app_secret: process.env.BKASH_APP_SECRET,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            username: process.env.BKASH_USERNAME!,
            password: process.env.BKASH_PASSWORD!,
          },
        },
      );

      if (!response?.data?.id_token) {
        console.error('Token response:', response.data);
        throw new BadRequestException('bKash token not found');
      }

      return response.data.id_token;
    } catch (error) {
      console.error(
        'bKash Token Error:',
        error?.response?.data || error.message,
      );
      throw new BadRequestException('Failed to get bKash token');
    }
  }

  // ✅ CREATE PAYMENT
  async pay(orderId: string, amount: number) {
    const token = await this.getToken();
    const customerNumber = '01770618575';
    try {
      const { data } = await axios.post(
        process.env.BKASH_CREATE_URL!,
        {
          mode: '0011',
          payerReference: customerNumber,
          callbackURL: process.env.BKASH_CALLBACK_URL,
          amount: amount.toString(),
          currency: 'BDT',
          intent: 'sale',
          merchantInvoiceNumber: orderId,
        },
        {
          headers: {
            Authorization: token,
            'X-APP-Key': process.env.BKASH_APP_KEY!,
            'Content-Type': 'application/json',
          },
        },
      );

      console.log('data =========>', data);

      return {
        paymentURL: data.bkashURL,
        paymentID: data.paymentID,
      };
    } catch (error) {
      console.error(
        'bKash CREATE Error:',
        error?.response?.data || error.message,
      );
      throw new BadRequestException('Failed to create bKash payment');
    }
  }

  // ✅ EXECUTE PAYMENT
  async execute(paymentID: string, orderId: string) {
    const token = await this.getToken();

    try {
      const { data } = await axios.post(
        process.env.BKASH_EXECUTE_URL!,
        { paymentID },
        {
          headers: {
            Authorization: token,
            'X-APP-Key': process.env.BKASH_APP_KEY!,
            'Content-Type': 'application/json',
          },
        },
      );

      if (data.statusCode === '0000') {
        await this.subscriptionService.activateSubscription(orderId);
        return { message: 'Payment success & subscription activated' };
      }

      throw new BadRequestException('bKash payment failed');
    } catch (error) {
      console.error(
        'bKash EXECUTE Error:',
        error?.response?.data || error.message,
      );
      throw new BadRequestException('Failed to execute bKash payment');
    }
  }
}
