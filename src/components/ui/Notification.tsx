import notifee, {AndroidImportance} from '@notifee/react-native';
import {Colors} from '../../utils/colors';

async function onDisplayNotification(data: any) {
  await notifee.requestPermission();
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    vibration: true,
    importance: AndroidImportance.HIGH,
  });

  await notifee.displayNotification({
    title: `${data?.notification.title} `,
    body: data?.notification.body,
    subtitle: 'Notification',
    android: {
      channelId,
      // smallIcon: 'ic_stat_logolocal',
      color: Colors.primary,
      timestamp: Date.now(),
      showTimestamp: true,
      pressAction: {
        id: 'default',
      },
    },
  });
}

export default onDisplayNotification;
