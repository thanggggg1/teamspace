import {useZustand} from '@true/core';

export const [, getNotiLinkStack, setNotiLinkStack, subscribeNotiLinkStack] =
  useZustand('');

export const [, getActiveChannel, setActiveChannel] = useZustand('');

export const [, getMessageMap, setMessageMap] = useZustand<
  Record<string, {user: string; text: string; avatar: string; ts: number}[]>
>({});
