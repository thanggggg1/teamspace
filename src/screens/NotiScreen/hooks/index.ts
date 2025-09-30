import {INotification} from '@/store/notifications/types';
import {useCallback} from 'react';
import {LiveEmit} from '@/components/Socket';
import {useLinkPress} from '@true/core';
import {syncNotifications} from '@/store/notifications';
import qs from 'querystring';

export const useNotificationActions = (notification: INotification) => {
  const markAsRead = useCallback(() => {
    LiveEmit.notificationMarkRead({notis_id: notification.id}).then(res => {
      syncNotifications(prev => [
        {
          ...prev[notification.id],
          last_clicked: Date.now(),
        },
      ]);
    });
  }, [notification]);

  const onLinkPress = useLinkPress();

  const openLink = useCallback(() => {
    markAsRead();

    if (!notification.link) return;

    const [rawUrl, ...paramsArray] = notification.link.split('?');
    const paramString = paramsArray.join('?');
    const params = qs.parse(paramString);

    /* -- convert base-m link to react navigation deep link template -- */
    if (
      notification.link.startsWith('base-m://') &&
      notification.link.indexOf('?show=message&id=') !== -1 &&
      params?.id
    ) {
      const newLink = rawUrl + '/comment/' + params?.id;
      return onLinkPress(newLink).then();
    }

    /* inside notifications */
    if (notification.link.startsWith('base-inside://')) {
      return onLinkPress(notification.link).then();
    }

    onLinkPress(notification.link).then();
  }, [notification, markAsRead]);

  return {
    markAsRead,
    openLink,
  };
};
