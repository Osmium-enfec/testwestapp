import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';

export const initializeNotificationRouting = async () => {
  const last = await Notifications.getLastNotificationResponseAsync();
  const target = last?.notification.request.content.data?.target as string | undefined;
  if (target) router.push(target as never);
};
