import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import DeviceInfo from 'react-native-device-info';
import {check, PERMISSIONS, request} from 'react-native-permissions';
import notifee, {
  AndroidGroupAlertBehavior,
  AndroidImportance,
  AndroidStyle,
  Event,
  Notification,
} from '@notifee/react-native';
import {AppState, Linking, Platform} from 'react-native';
import {AppInfo, Core, Fetch, openURL} from '@true/core';
import {IExtData} from '@/components/Socket/types/noti';
import {UserId} from '@/components/Socket/store/user';
import {
  getActiveChannel,
  getMessageMap,
  setMessageMap,
  setNotiLinkStack,
} from '@/components/Socket';
import {
  IMessage,
  resetMessages,
  setMessagesQuery,
  syncMessages,
} from '@/store/messages';
import {IChannel, resetChannels, syncChannels} from '@/store/channels';
import PushNotificationIOS, {
  PushNotification,
} from '@react-native-community/push-notification-ios';
import {convertLastSeen} from '@/store/messages/sendFunctions';
import {convertMessage} from '@/store/messages/functions';

// @ts-ignore
// import IncomingCall from "react-native-incoming-call";

enum ENotiType {
  invited = 'invited',
}

/* -- setup notification when boot the app -- */
export const setupNotification = async () => {
  try {
    /* request notification permission */
    if (Platform.OS === 'android') {
      const checkNoti = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
      let isNotiGranted =
        checkNoti === 'granted' || checkNoti === 'unavailable';
      if (!isNotiGranted) {
        isNotiGranted = await request(
          PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
        ).then(res => res === 'granted');
      }
      if (!isNotiGranted) return;
      // await IncomingCall.getExtrasFromHeadlessMode();
    }

    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      // const is = messaging().isDeviceRegisteredForRemoteMessages;
      //
      // console.log('is', is);
      // if (is) return;

      await messaging().registerDeviceForRemoteMessages();

      // Get the token
      const token = await messaging().getToken();
      const deviceId = DeviceInfo.getDeviceId();
      const deviceName = await DeviceInfo.getDeviceName();

      const {data: _data} = await Fetch.postWithToken(
        '@true/api/ajax/api/device/register',
        {
          // __sysUrl: Core.sysUrl,
          access_token: Core.accessToken,
          client_key: Core.clientKey,
          token: token,
          name: deviceName,
          os: Platform.OS,
          version: DeviceInfo.getSystemVersion(),
          uuid: deviceId,
        },
      );

      /* delete all notification channels */
      if (Platform.OS === 'android') {
        notifee.getChannels().then(channels => {
          for (let i of channels) {
            notifee.deleteChannel(i.id).then();
          }
          console.log('delete channels');
        });
      }

      // console.log('register fcm success', Platform.OS, token);
    }
  } catch (e: any) {
    console.log('setup notification err:', e?.message);
    if (
      e?.message?.indexOf(
        'No APNS token specified before fetching FCM Token',
      ) !== -1
    )
      setupNotification().then();
  }
};

export const unregisterNotification = async () => {
  resetChannels();
  resetMessages();
  try {
    await messaging().deleteToken();
    await messaging().unregisterDeviceForRemoteMessages();
  } catch (e) {
    console.log('unregisterNotification', e);
  }
};

const ID = 'calling';

/* -- on receive notification -- */
export const onNotification = () => {
  /* on FCM receive */
  const onMessageReceived = async (
    message: FirebaseMessagingTypes.RemoteMessage,
  ) => {
    const extraData: IExtData | null = message.data?.extdata
      ? JSON.parse(message.data?.extdata as string)
      : null;

    const title = message.data?.title.toString() || '';
    const body = message.data?.text.toString() || '';
    const ts = message.sentTime || 0;
    const appScheme = extraData?.url.split('://')[0];

    const activeChannelId = getActiveChannel();
    const comingChannelId =
      extraData?.url
        ?.split('base-m://channel/')?.[1]
        ?.split('/')?.[0]
        ?.split('?')[0] || '';

    const meUsername = UserId.getName();
    const userMap = UserId.getUsers();
    const channelMap = UserId.getChannels();

    const threadId = comingChannelId || title;

    /* -- onReceive android noti--*/
    if (Platform.OS == 'android') {
      /* get messages from background fetch */
      syncNotiMessage({
        username: extraData?.username,
        message: extraData?.message,
        channel: extraData?.channel,
      });

      // const ID = message.data?.android_channel_id || 'default_channel';
      const MESSAGE_CHANNEL_ID = 'message_channel';
      const DEFAULT_CHANNEL_ID = 'default_channel';

      let messageChannelId = await notifee
        .getChannel(MESSAGE_CHANNEL_ID)
        .then(res => res?.id);
      let defaultChannelId = await notifee
        .getChannel(DEFAULT_CHANNEL_ID)
        .then(res => res?.id);

      /* create channel if nothing found */
      if (!messageChannelId) {
        messageChannelId = await notifee.createChannel({
          id: MESSAGE_CHANNEL_ID,
          name: MESSAGE_CHANNEL_ID,
          importance: AndroidImportance.HIGH,
          vibration: true,
          vibrationPattern: [10, 100],
        });
      }
      if (!defaultChannelId) {
        defaultChannelId = await notifee.createChannel({
          id: DEFAULT_CHANNEL_ID,
          name: DEFAULT_CHANNEL_ID,
          importance: AndroidImportance.HIGH,
        });
      }

      /* [default style] fire default noti if it's not message app */
      if (appScheme !== 'base-m') {
        return notifee.displayNotification({
          title: title,
          body: body,
          android: {
            smallIcon: 'ic_notification',
            color: AppInfo.primaryColor,
            channelId: defaultChannelId,
            pressAction: {id: 'default'},
          },
          data: message.data,
        });
      }

      /* [default style] fire default noti if it's commented noti */
      const isComment = extraData?.url?.indexOf('show=message') !== -1;
      if (isComment) {
        let _title = title;
        let _body = body;

        if (channelMap[threadId] != undefined) {
          _title = channelMap[threadId].name;
          _body = title + ':' + body;
        }

        await notifee.displayNotification({
          id: threadId,
          android: {
            smallIcon: 'ic_notification',
            color: AppInfo.primaryColor,
            channelId: defaultChannelId,
            groupSummary: true,
            tag: threadId,
            groupId: threadId,
            groupAlertBehavior: AndroidGroupAlertBehavior.SUMMARY,
          },
        });

        return notifee.displayNotification({
          title: _title,
          body: _body,
          android: {
            smallIcon: 'ic_notification',
            color: AppInfo.primaryColor,
            channelId: defaultChannelId,
            tag: threadId,
            pressAction: {id: 'default'},
            groupId: threadId,
            groupAlertBehavior: AndroidGroupAlertBehavior.SUMMARY,
          },
          data: message.data,
        });
      }

      /* [default style] fire message noti but there no username of ':' in body */
      if (!extraData?.username && body.indexOf(':') === -1) {
        let subData = {
          ...message.data,
        };

        if (
          body.indexOf('invited') !== -1 &&
          body.indexOf('Please accept or reject') !== -1
        ) {
          subData['type'] = ENotiType.invited;
        }

        await notifee.displayNotification({
          id: threadId,
          android: {
            smallIcon: 'ic_notification',
            color: AppInfo.primaryColor,
            channelId: defaultChannelId,
            groupSummary: true,
            tag: threadId,
            groupId: threadId,
            groupAlertBehavior: AndroidGroupAlertBehavior.SUMMARY,
          },
        });

        return notifee.displayNotification({
          title: title,
          body: body,
          android: {
            smallIcon: 'ic_notification',
            color: AppInfo.primaryColor,
            channelId: defaultChannelId,
            tag: threadId,
            pressAction: {id: 'default'},
            groupId: threadId,
            groupAlertBehavior: AndroidGroupAlertBehavior.SUMMARY,
          },
          data: subData,
        });
      }

      /* [message style] no fire noti when channel is active -- */
      if (
        activeChannelId &&
        comingChannelId &&
        activeChannelId == comingChannelId
      )
        return;

      /* [message style] no fire noti when same user is active -- */
      if (meUsername == extraData?.username) return;

      /* [message style] set temp notis by channel title */
      if (body) {
        let _user = '';
        let _content = '';
        let avatar = '';

        if (extraData?.username) {
          avatar = userMap[extraData?.username]?.avatar || '';
        }

        if (body.indexOf(':') !== -1) {
          const [__user, ...rest] = body.split(':');
          const __content = rest.join(':');

          _user = __user;
          _content = __content;
        } else {
          if (extraData?.username) {
            _user = userMap[extraData?.username].name;
            const [__user, ...rest] = body.split(_user);
            _content = rest.join(_user);
          }
        }

        setMessageMap(prev => {
          const max = 10;
          const prevMessage = prev[threadId] || [];
          const newMessage =
            prevMessage.length < max
              ? prevMessage
              : prevMessage.slice(prevMessage.length - max, prevMessage.length);
          return {
            ...prev,
            [threadId]: [
              ...newMessage,
              {
                user: _user,
                text: _content,
                avatar: avatar,
                ts: ts,
              },
            ],
          };
        });
      }

      const messageMap = getMessageMap();

      return notifee.displayNotification({
        id: threadId,
        title: title,
        body: body,
        android: {
          vibrationPattern: [10, 100],
          smallIcon: 'ic_notification',
          color: AppInfo.primaryColor,
          channelId: messageChannelId,
          importance: AndroidImportance.HIGH,
          pressAction: {
            id: 'default',
          },
          style: {
            type: AndroidStyle.MESSAGING,
            title: title,
            messages: messageMap[threadId].map(item => {
              return {
                text: item.text,
                timestamp: item.ts,
                person: {
                  name: item.user,
                  icon: item.avatar,
                },
              };
            }),
            person: {
              name: title,
            },
          },
        },
        data: {...message.data, isMessage: 1},
      });
    }

    /* [message style] no fire noti when same user is active -- */
    if (meUsername == extraData?.username) return;
    /* [message style] no fire noti when channel is active -- */
    if (
      extraData?.url.startsWith('base-m://channel') &&
      activeChannelId &&
      comingChannelId &&
      activeChannelId == comingChannelId
    )
      return;
  };

  const onPressNotification = (extraData: IExtData, type: ENotiType) => {
    if (extraData.url.indexOf('show=message&id=') !== -1) {
      // const commentId = extraData.url.split('?show=message&id=')[1]
      const link = extraData.url.replace('?show=message&id=', '/comment/');
      openURL(link).then();
      return setNotiLinkStack(link);
    }

    if (type == ENotiType.invited) {
      const link = extraData.url + '/invited';
      openURL(link).then();
      return setNotiLinkStack(link);
    }

    openURL(extraData?.url).then();
    setNotiLinkStack(extraData?.url);
  };

  /* Android Notification handler ---------------------------------- */
  if (Platform.OS === 'android') {
    const onPressAndroidNotification = (notification: Notification) => {
      const extraData: IExtData | null = notification?.data?.extdata
        ? JSON.parse(notification?.data?.extdata as any)
        : null;

      const type = notification?.data?.type as ENotiType;

      if (extraData?.url) {
        onPressNotification(extraData, type);
      }

      if (Platform.OS === 'android') {
        /* -- clear noti store when press noti -- */
        const id = notification?.id || '';
        if (id)
          setMessageMap(prev => {
            const newData = {...prev};
            delete newData[id];

            return newData;
          });
      }
    };
    const onNotifee = async (event: Event) => {
      if (event.type === 0) {
        if (Platform.OS === 'android') {
          /* -- clear noti store when cancel noti -- */
          const id = event.detail.notification?.id || '';
          const isMessage = event.detail.notification?.data?.isMessage as 1 | 0;

          if (isMessage && id)
            setMessageMap(prev => {
              const newData = {...prev};
              delete newData[id];
              return newData;
            });
        }
        return;
      }

      if (event.type === 1) {
        /* -- press noti handler --  */
        if (
          event.detail.pressAction?.id === 'default' &&
          event.detail.notification
        ) {
          onPressAndroidNotification(event.detail.notification);
          return;
        }
      }

      if (event.detail.pressAction?.id === 'hangup') {
        return notifee.cancelDisplayedNotification(ID);
      }

      if (event.detail.pressAction?.id === 'answer') {
        await notifee.cancelDisplayedNotification(ID);
        return Linking.openURL('teamspace://calling');
      }
    };

    notifee.onForegroundEvent(onNotifee);
    notifee.onBackgroundEvent(onNotifee);
    notifee.getInitialNotification().then(event => {
      if (event?.notification) onPressAndroidNotification(event.notification);
    });
  }

  /* IOS Notification handler -------------------------------------- */
  if (Platform.OS === 'ios') {
    const onPressIOSNotification = (notification: PushNotification) => {
      const isClicked = notification.getData().userInteraction === 1;
      const extraData: IExtData | null = notification?.getData()?.extdata
        ? JSON.parse(notification?.getData()?.extdata as any)
        : null;

      syncNotiMessage({
        username: extraData?.username,
        message: extraData?.message,
        channel: extraData?.channel,
      });

      const type = notification?.getData()?.type as ENotiType;

      if (isClicked && extraData) {
        onPressNotification(extraData, type);
      }
      const result = PushNotificationIOS.FetchResult.NoData;
      notification.finish(result);
    };

    PushNotificationIOS.addEventListener(
      'localNotification',
      onPressIOSNotification,
    );
    PushNotificationIOS.getInitialNotification().then(e => {
      if (e?.getData().userInteraction) {
        onPressIOSNotification(e);
      }
    });
  }
  /* -------------------------------------------------------------------- */

  messaging().onMessage(onMessageReceived);
  messaging().setBackgroundMessageHandler(onMessageReceived);
};

const syncNotiMessage = ({
  username,
  message,
  channel,
}: {
  username?: string;
  message?: IMessage;
  channel?: IChannel;
}) => {
  if (
    AppState.currentState === 'background' &&
    username &&
    UserId.getName() !== username &&
    message &&
    channel
  ) {
    syncMessages(prev => [convertMessage({...prev[message.id], ...message})]);
    setMessagesQuery(prev => ({
      ...prev,
      [channel.id]: [...new Set([message.id, ...(prev?.[channel.id] || [])])],
    }));
    syncChannels(prev => {
      const prevChannel = prev[channel.id];
      return [
        {
          ...prevChannel,
          latest: convertLastSeen(message),
        },
      ];
    });
  }
};

// if (message.notification) {
/* get channel */
//   let channelId = await notifee.getChannel(ID).then(res => res?.id)
//
//   /* create channel if nothing found */
//   if (!channelId) {
//     channelId = await notifee.createChannel({
//       id: ID,
//       name: 'Default Channel',
//       importance: AndroidImportance.HIGH,
//     });
//   }
//
//   /* display notification as incoming call */
//   await notifee.displayNotification({
//     id: ID,
//     title: message.notification.title,
//     body: message.notification.body,
//     android: {
//       channelId,
//       importance: AndroidImportance.HIGH,
//       category: AndroidCategory.CALL,
//       visibility: AndroidVisibility.PUBLIC,
//       ongoing: true,
//       autoCancel: false,
//       fullScreenAction: {
//         id: "fullscreen",
//         launchActivity: "com.incomingcall.UnlockScreenActivity"
//       }, // <- this keep noti always on
//       loopSound: true,
//       showChronometer: true,
//       timeoutAfter: 10000,
//       actions: [
//         {pressAction: {id: "hangup"}, title: "Hang up"},
//         {pressAction: {id: "answer"}, title: "Answer"},
//       ]
//     },
//   });
// }

// Listen to headless action events
// DeviceEventEmitter.addListener('endCall', payload => {
//   // End call action here
//   // console.log('endCall', payload);
//   return notifee.cancelDisplayedNotification(ID);
// });
// DeviceEventEmitter.addListener('answerCall', payload => {
//   // console.log('answerCall', payload);
//   return Linking.openURL('teamspace://calling');
// });
