import {
  ICHANNEL,
  ICHANNEL_USER_ACTIVE,
  IMESSAGE_RECEIVED,
  IMESSAGE_UPDATED,
  INOTIFICATION,
  ITYPINGS,
  IUSER_OFLLINE,
  IUSER_ONLINE,
} from '../types';
import {useEffect} from 'react';
import {setupSocket} from '../setup/socket';
import { Core, ToastService, useMe, getMMKVAuthKey, IUser } from "@true/core";
import {ELIVE_ON, EMS_ON} from '../events';
import {create} from 'zustand';
import {UserId} from '@/components/Socket';
import {requestChannels} from '@/store/channels/functions';
import {requestConfig} from '@/store/config/funtions';

interface ISocketState {
  state:
    | 'AUTHENTICATED'
    | 'DISCONNECT'
    | 'CONNECT'
    | 'NULL'
    | 'CONNECTING'
    | 'ERROR';
  loadingChannel: boolean;
}

export const useSocketState = create<ISocketState>(set => ({
  state: 'NULL',
  loadingChannel: false,
}));

const setSocketState = (value: Partial<ISocketState>) => {
  useSocketState.setState(prev => ({
    ...prev,
    ...value,
  }));
};

// https://socket-hq.truelab.dev:443
// wss://socket-z1.true-cdn.com:445

export let MSSocket: ReturnType<typeof setupSocket>;
export let LiveSocket: ReturnType<typeof setupSocket>;

export const connectSocket = (me?: IUser) => {
  const authToken = getMMKVAuthKey();

  MSSocket = setupSocket(Core.socketUrl + ':445', {
    id: me?.id || '',
    ns: me?.system_id || '',
    access_token: Core.accessToken || authToken.accessToken || '',
    client_key: Core.clientKey || authToken.clientKey || '',
    type: 'access_token',
  });
  LiveSocket = setupSocket(Core.socketUrl, {
    id: me?.id || '',
    ns: me?.system_id || '',
    access_token: Core.accessToken || authToken.accessToken || '',
    client_key: Core.clientKey || authToken.clientKey || '',
    type: 'access_token',
  });
}

export const useConnectMSSocket = () => {
  const me = useMe();

  useEffect(() => {
    if (!me?.id) {
      MSSocket?.disconnect();
      LiveSocket?.disconnect();
      return;
    }
    // if (authStage !== EAuthStage.SIGNED) return;
    /* set me name for notification */
    UserId.setName(me.username);
    UserId.setId(me.id);


    connectSocket(me)
    setSocketState({state: 'CONNECTING', loadingChannel: true});

    if (!MSSocket) return;
    if (!LiveSocket) return;

    MSSocket.on('connect', () => {});
    LiveSocket.on('connect', () => {});
    MSSocket.on('disconnect', () => {
      setSocketState({state: 'DISCONNECT', loadingChannel: false});
    });
    LiveSocket.on('disconnect', () => {});
    MSSocket.on('authenticated', async m => {
      console.log('MS_SOCKET/AUTHENTICATED');

      requestChannels().then(() => {
        setSocketState({loadingChannel: false});
      });
      requestConfig().then();

      setSocketState({state: 'AUTHENTICATED'});
    });
    LiveSocket.on('authenticated', async m => {
      console.log('LIVE_SOCKET/AUTHENTICATED');
    });
    MSSocket.on('authentication.error', function (msg) {
      ToastService.simpleShow('ms_authentication.error: ' + msg);
      setSocketState({state: 'ERROR', loadingChannel: false});
    });
    LiveSocket.on('authentication.error', function (msg) {
      ToastService.simpleShow('live_authentication.error: ' + msg);
      setSocketState({state: 'ERROR', loadingChannel: false});
    });
    MSSocket.on('connect_error', function (e) {
      ToastService.simpleShow('ms_connect_error: ' + e.message);
      setSocketState({state: 'ERROR', loadingChannel: false});
    });
    LiveSocket.on('connect_error', function (e) {
      ToastService.simpleShow('live_connect_error: ' + e.message);
      setSocketState({state: 'ERROR', loadingChannel: false});
    });
    MSSocket.on('error', function (e) {
      ToastService.simpleShow('ms_error: ' + e);
      setSocketState({state: 'ERROR', loadingChannel: false});
    });
    LiveSocket.on('error', function (e) {
      ToastService.simpleShow('live_error: ' + e);
      setSocketState({state: 'ERROR', loadingChannel: false});
    });

    return () => {
      MSSocket?.disconnect();
      LiveSocket?.disconnect();
    };
  }, [me?.id]);
};

interface IMS {
  onChannel: (e: ICHANNEL) => void;
  onChannelUserActive: (e: ICHANNEL_USER_ACTIVE) => void;
  onTypings: (e: ITYPINGS) => void;
  onMessageUpdated: (e: IMESSAGE_UPDATED) => void;
  onMessageReceived: (e: IMESSAGE_RECEIVED) => void;
}

export const useMSSocketHandler = (
  handlers: Partial<IMS>,
  deps: any[] = [],
) => {
  const {
    onChannel,
    onChannelUserActive,
    onTypings,
    onMessageUpdated,
    onMessageReceived,
  } = handlers;

  const me = useMe();
  const {state} = useSocketState();

  useEffect(() => {
    if (!me?.id) return;
    if (state !== 'AUTHENTICATED') return;
    if (!MSSocket) return;

    MSSocket.on(EMS_ON.CHANNEL_CLOSED, e => {
      console.log(EMS_ON.CHANNEL_CLOSED, e);
    });
    MSSocket.on(EMS_ON.CHANNEL_OPENED, e => {
      console.log(EMS_ON.CHANNEL_OPENED, e);
    });
    MSSocket.on(EMS_ON.CHANNEL_REMOVED, e => {
      console.log(EMS_ON.CHANNEL_REMOVED, e);
    });
    if (onChannel) MSSocket.on(EMS_ON.CHANNEL, onChannel);
    if (onChannelUserActive)
      MSSocket.on(EMS_ON.CHANNEL_USER_ACTIVE, onChannelUserActive);
    if (onTypings) MSSocket.on(EMS_ON.TYPINGS, onTypings);
    if (onMessageUpdated) MSSocket.on(EMS_ON.MESSAGE_UPDATED, onMessageUpdated);
    if (onMessageReceived)
      MSSocket.on(EMS_ON.MESSAGE_RECEIVED, onMessageReceived);
    MSSocket.on(EMS_ON.MESSAGE_DELETED, e => {
      console.log(EMS_ON.MESSAGE_DELETED, e);
    });
    return () => {
      if (!MSSocket) return;
      if (onChannel) MSSocket.off(EMS_ON.CHANNEL, onChannel);
      if (onChannelUserActive)
        MSSocket.off(EMS_ON.CHANNEL_USER_ACTIVE, onChannelUserActive);
      if (onTypings) MSSocket.off(EMS_ON.TYPINGS, onTypings);
      if (onMessageUpdated)
        MSSocket.off(EMS_ON.MESSAGE_UPDATED, onMessageUpdated);
      if (onMessageReceived)
        MSSocket.off(EMS_ON.MESSAGE_RECEIVED, onMessageReceived);
    };
  }, [me?.id, state, ...deps]);
};

interface ILive {
  onUserOnline: (e: IUSER_ONLINE) => void;
  onUserOffline: (e: IUSER_OFLLINE) => void;
  onNotification: (e: INOTIFICATION) => void;
}

export const useLiveSocketHandler = (
  handlers: Partial<ILive>,
  deps: any[] = [],
) => {
  const {onUserOnline, onUserOffline, onNotification} = handlers;

  const me = useMe();
  const {state} = useSocketState();

  useEffect(() => {
    if (!me?.id) return;
    if (state !== 'AUTHENTICATED') return;
    if (!LiveSocket) return;

    if (onUserOnline) LiveSocket.on(ELIVE_ON.USER_ONLINE, onUserOnline);
    if (onUserOffline) LiveSocket.on(ELIVE_ON.USER_OFFLINE, onUserOffline);
    if (onNotification) LiveSocket.on(ELIVE_ON.NOTIFICATION, onNotification);

    return () => {
      if (!LiveSocket) return;
      if (onUserOnline) LiveSocket.off(ELIVE_ON.USER_ONLINE, onUserOnline);
      if (onUserOffline) LiveSocket.off(ELIVE_ON.USER_OFFLINE, onUserOffline);
      if (onNotification) LiveSocket.off(ELIVE_ON.NOTIFICATION, onNotification);
    };
  }, [me?.id, state, ...deps]);
};
