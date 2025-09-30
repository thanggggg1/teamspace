import React, {memo, useCallback, useMemo} from 'react';
import { IChannel, useChannels } from "@/store/channels";
import {Colors, getUser, IM_DEFAULT_AVATAR, styled, useMe} from '@true/core';
import FastImage from 'react-native-fast-image';
import {TextAvatar} from '@/components/TextAvatar';
import {useOnlineUser} from '@/store/onlineUsers';

export const ChannelLogo = memo(
  ({size, channel}: {size?: number; channel?: IChannel}) => {
    // const channel = pChannel || useChannels(channelId);
    const me = useMe();

    /* -- get peer user -- */
    const peerUser = useMemo(() => {
      const peerId = channel?.followers.find(item => item.toString() != me?.id);
      return getUser(peerId || '');
    }, [channel?.followers, me?.id]);

    const onlineUser = useOnlineUser(peerUser?.id as any);
    const isActive = useMemo(
      () => onlineUser?.isActive,
      [onlineUser?.isActive],
    );

    /* -- render logo based on metatype -- */
    const renderLogo = useCallback(() => {
      if (channel?.metatype === 'peer')
        return (
          <SAvaView size={size}>
            <SLogo size={size} source={{uri: peerUser?.gavatar}} />
            {isActive ? <SActiveIcon /> : null}
          </SAvaView>
        );

      if (channel?.image) return <SLogo source={{uri: channel?.image}} />;
      return <TextAvatar size={size || LOGO_SIZE} text={channel?.name || ''} />;
    }, [channel?.name, channel?.image, peerUser?.gavatar, isActive]);

    return (
      <SLogoView size={size}>
        <SDefaultImg size={size} source={IM_DEFAULT_AVATAR} />
        {renderLogo()}
      </SLogoView>
    );
  },
);

const LOGO_SIZE = 48;

const SActiveIcon = styled.View`
  position: absolute;
  bottom: 0;
  right: 0;
  height: 16px;
  width: 16px;
  border-radius: 8px;
  border-width: 2px;
  border-color: ${p => p.theme.backgroundColor};
  background-color: ${Colors.green1};
`;

const SAvaView = styled.View<{size?: number}>`
  height: ${p => p.size || LOGO_SIZE}px;
  width: ${p => p.size || LOGO_SIZE}px;
`;

const SLogo = styled(FastImage)<{size?: number}>`
  height: ${p => p.size || LOGO_SIZE}px;
  width: ${p => p.size || LOGO_SIZE}px;
  border-radius: ${p => (p.size || LOGO_SIZE) / 2}px;
`;

const SDefaultImg = styled.Image<{size?: number}>`
  position: absolute;
  height: ${p => p.size || LOGO_SIZE}px;
  width: ${p => p.size || LOGO_SIZE}px;
  border-radius: ${p => (p.size || LOGO_SIZE) / 2}px;
`;

const SLogoView = styled.View<{size?: number}>`
  height: ${p => p.size || LOGO_SIZE}px;
  width: ${p => p.size || LOGO_SIZE}px;
  border-radius: ${p => (p.size || LOGO_SIZE) / 2}px;
  background-color: ${p => p.theme.neutral6};
`;

export * from './hook';
