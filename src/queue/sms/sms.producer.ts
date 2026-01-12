import { InjectQueue } from "@nestjs/bullmq";
import { Injectable } from "@nestjs/common";
import { Queue } from "bullmq";


@Injectable()
export class SmsProducer {
    constructor(@InjectQueue('smsQueue') private readonly smsQueue: Queue) {}
    async sendSmsNotification(data: any) {
        await this.smsQueue.add('sendSmsNotification', data);
    }
}