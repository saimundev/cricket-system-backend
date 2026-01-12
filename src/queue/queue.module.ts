import { Global, Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { redisConfig } from './queue.config';
import { EmailProcessor } from './email/email.processor';
import { EmailProducer } from './email/email.producer';
import { SmsProcessor } from './sms/sms.processor';
import { SmsProducer } from './sms/sms.producer';

@Global()
@Module({
  imports: [
    BullModule.registerQueue({
      name: 'emailQueue',
      connection: redisConfig,
    }),
    BullModule.registerQueue({
      name: 'smsQueue',
      connection: redisConfig,
    }),
  ],
  providers: [EmailProcessor, EmailProducer, SmsProcessor, SmsProducer],
  exports: [EmailProducer, SmsProducer],
})
export class QueueModule {}
