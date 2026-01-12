import { isBefore } from 'date-fns';

export const  isSubscriptionActive = (subscription: { expireAt: string }) => {
  const now = new Date() 
  const expireAt = new Date(subscription.expireAt);

  return isBefore(now, expireAt); 
}

