import {useChannels} from '@/store/channels';
import {getUser, stripSpecialCharacters, useMe} from '@true/core';
import {useMemo} from 'react';

export const useChannelName = (channelId: string) => {
  const channel = useChannels(channelId);
  const me = useMe();

  /* -- get peer user -- */
  const peerUser = useMemo(() => {
    const peerId = channel?.followers?.find(item => item.toString() != me?.id);
    return getUser(peerId || '');
  }, [channel?.followers, me?.id]);

  /* -- convert name based on metatype -- */
  return useMemo(() => {
    if (!channel) return '';
    if (channel?.metatype === 'peer')
      return stripSpecialCharacters(peerUser?.name);
    return stripSpecialCharacters(channel?.name);
  }, [channel?.name, peerUser?.name, channel?.metatype]);
};
