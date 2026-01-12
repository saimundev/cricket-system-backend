import { Injectable } from "@nestjs/common";
const SSLCommerz = require('sslcommerz-lts');
@Injectable()
export class SslCommerzService {
    private store_id = process.env.SSLCOMMERZ_STORE_ID;
    private store_passwd = process.env.SSLCOMMERZ_STORE_PASS;
    private is_live = false; 
 async pay(orderId: string, amount: number) {
   const sslcz = new SSLCommerz(this.store_id, this.store_passwd, this.is_live);
    const data = {
      total_amount: amount,
      currency: 'BDT',
      tran_id: orderId,
      success_url: `${process.env.BACKEND_URL}/payments/sslcommerz/sucess-webhook`,
      fail_url: `${process.env.BACKEND_URL}/payments/ssl/sslcommerz/fail-webhook`,
      cancel_url: `${process.env.BACKEND_URL}/payments/sslcommerz/cancel-webhook`,
      ipn_url: `${process.env.BACKEND_URL}/payments/sslcommerz/ipn-webhook`,
      cus_name: 'Customer',
      cus_email: 'customer@email.com',
      cus_add1: 'Dhaka',
      cus_phone: '01700000000',
      cus_city: 'Dhaka',
      cus_country: 'Bangladesh',
      shipping_method: 'NO',
      product_name: 'Subscription',
      product_category: 'Subscription',
      product_profile: 'digital',
      value_a: orderId
    };
    const response = await sslcz.init(data)

    return { url: response.GatewayPageURL };
  }
}
