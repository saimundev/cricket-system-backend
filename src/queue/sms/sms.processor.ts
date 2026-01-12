import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

interface SmsJobData {
  phoneNumber: string;
  message: string;
}

@Processor('smsQueue')
export class SmsProcessor extends WorkerHost {
  async process(job: Job<SmsJobData>) {
    if (job.name === 'sendSmsNotification') {
      console.log(`📱 Sending SMS to ${job.data.message} at ${job.data.phoneNumber}`);
      await new Promise((resolve) => setTimeout(resolve, 5000));
      console.log('✅ SMS sent!');
    }
  }
}
