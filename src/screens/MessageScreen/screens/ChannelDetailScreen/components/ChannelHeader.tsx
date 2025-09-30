import React, {memo, useCallback, useMemo} from 'react';
import {
  Colors,
  Fonts,
  getUser,
  getUserByQuery,
  styled,
  useMe,
  useNavigationParams,
} from '@true/core';
import {useAsyncFn} from '@/hooks';
import {ChannelDetailScreenProps} from '../index';
import {useChannels} from '@/store/channels';
import {TextAvatar} from '@/components/TextAvatar';
import Avatar from '@/components/Avatar';
import FastImage from 'react-native-fast-image';
import {EChannelType} from '@/store/channels/types';
import {useWindowDimensions} from 'react-native';
import {toBoolean, UIButton} from '@true/ui';
import {
  requestAddChannelMembers,
  requestInviteChannelMembers,
  requestToggleChannelNotification,
} from '@/store/channels/functions';
import {
  navigateMessageScreen,
  navigateUserSelectorScreen,
  openSearchScreen,
} from '@/utils/navigation';
import SimpleToast from 'react-native-simple-toast';
import LoadingModal from '@/components/LoadingModal';
import {Icons} from '@true/asset';

export const ChannelHeader = memo(() => {
  const {channelId} = useNavigationParams<ChannelDetailScreenProps>();
  const channel = useChannels(channelId as string);
  const me = useMe();
  const windowDimensions = useWindowDimensions();

  const isAdmin = useMemo(() => {
    if (!channel || !me) {
      return false;
    }

    return (
      channel?.admins?.includes(me?.id) ||
      channel?.user_id.toString() === me?.id.toString() ||
      toBoolean(channel.config.mam)
    );
  }, [channel, me]);

  const itemSize = useMemo(() => {
    return (windowDimensions.width - 40 - 12 * 3) / 4;
  }, [windowDimensions.width]);

  /* -- get peer user -- */
  const peerUser = useMemo(() => {
    const peerId = channel?.followers.find(item => item.toString() != me?.id);
    return getUser((peerId || '') as any);
  }, [channel?.followers, me?.id]);

  /* -- render logo based on metatype -- */
  const renderLogo = useCallback(() => {
    if (channel?.image) return <SLogo source={{uri: channel?.image}} />;

    if (channel?.metatype === EChannelType.peer)
      return <Avatar userId={peerUser?.id || ''} />;
    return <TextAvatar size={56} text={channel?.name || ''} />;
  }, [channel, peerUser]);

  const name = useMemo(() => {
    if (channel?.metatype === EChannelType.peer) return peerUser?.name;

    return channel?.name;
  }, [channel, peerUser]);

  const desc = useMemo(() => {
    if (channel?.metatype === EChannelType.peer)
      return peerUser?.title || 'No title';

    return channel?.content || 'No information';
  }, [channel, peerUser]);

  const isNotify = useMemo(() => {
    return channel?.notis_opt === 'on' || channel?.metatype === 'company';
  }, [channel]);

  const onAddUser = useCallback(async () => {
    navigateUserSelectorScreen({
      title: 'Member',
      defaultUsers: getUserByQuery('allIds').filter(
        _userId =>
          channel?.followers.indexOf(_userId as unknown as number) === -1,
      ),
      onSelected: async (values: (string | number)[]) => {
        const params = {
          id: channelId,
          users: values.join(','),
        };
        if (isAdmin) {
          await requestAddChannelMembers(params);
        } else {
          await requestInviteChannelMembers(params);
        }
        if (channelId) navigateMessageScreen({channelId: channelId as string});
      },
    });
  }, [channelId, isAdmin]);

  const [{loading: toggling}, onToggleNoti] = useAsyncFn(async () => {
    if (channel?.metatype === EChannelType.company) {
      SimpleToast.show(
        'Notification is disable by default by a company-wide channel',
      );
      return;
    }
    await requestToggleChannelNotification({id: channel?.id || ''});
  }, [channel]);

  const addable = useMemo(
    () => isAdmin || channel?.config.mam == 1,
    [channel?.config.mam, isAdmin],
  );

  return (
    <>
      <LoadingModal isVisible={toggling} />
      <SWrapper>
        {renderLogo()}
        <SName numberOfLines={2}>{name}</SName>
        <SDescription>{desc}</SDescription>
        <SStatusView>
          <SStatus>
            {channel?.followers?.length || 0} members .{' '}
            {channel?.stats?.messages || 0} messages .{' '}
            {channel?.stats?.files || 0} files
          </SStatus>
        </SStatusView>
        <SActionsContainer>
          <SAddButton
            source={Icons.Filled.USER_PLUS}
            title={addable ? 'Add' : 'Invite'}
            imageSize={20}
            size={itemSize}
            onPress={onAddUser}
          />
          <SDivider />
          {/*<SButton source={IC_VIDEO_CALL} imageSize={20} size={itemSize}>*/}
          {/*  <STitleAction>Video</STitleAction>*/}
          {/*</SButton>*/}
          <SButton
            source={Icons.Filled.MAGNIFYING_GLASS}
            title={'Search'}
            imageSize={20}
            size={itemSize}
            onPress={() =>
              channelId && openSearchScreen({channelId: channelId as string})
            }
          />
          <SDivider />

          <SButton
            source={isNotify ? Icons.Filled.BELL : Icons.Filled.BELL_SLASH}
            title={isNotify ? 'Mute' : 'Unmute'}
            imageSize={20}
            size={itemSize}
            onPress={onToggleNoti}
          />
        </SActionsContainer>
      </SWrapper>
    </>
  );
});

const SWrapper = styled.View`
  align-items: flex-start;
  margin: 0 16px 16px 16px;
`;

const SLogo = styled(FastImage)`
  width: 56px;
  height: 56px;
  border-radius: 36px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
`;

const SName = styled.Text`
  color: ${p => p.theme.neutral1};
  font-family: ${Fonts.Medium};
  font-size: 20px;
  line-height: 22px;
  margin-top: 12px;
`;

const SDescription = styled.Text`
  font-size: 14px;
  color: ${p => p.theme.neutral2};
  margin-top: 2px;
`;

const SActionsContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  margin-top: 20px;
`;

const SButton = styled(UIButton).attrs(p => ({
  imageStyle: {
    tintColor: p.theme.primaryColor,
    marginRight: 8,
  },
  imageSize: 20,
  textStyle: {
    color: p.theme.primaryColor,
    fontFamily: Fonts.Medium,
    fontSize: 16,
  },
}))<{size: number}>`
  //width: ${p => p.size}px;
  padding: 8px 16px;
  background-color: ${p => p.theme.backgroundColor};
  border-radius: 8px;
  border-width: 1px;
  border-color: ${p => p.theme.primaryColor};
  align-items: center;
  justify-content: center;
  flex: 1;
`;

const SAddButton = styled(SButton).attrs(p => ({
  imageStyle: {
    tintColor: Colors.white,
    marginRight: 8,
  },
  imageSize: 20,
  textStyle: {
    color: Colors.white,
    fontFamily: Fonts.Medium,
    fontSize: 16,
  },
}))<{size: number}>`
  background-color: ${p => p.theme.primaryColor};
`;

const STitleAction = styled.Text`
  font-size: 11px;
  color: ${p => p.theme.neutral1};
  margin-top: 2px;
`;

const SStatusView = styled.View`
  margin-top: 20px;
`;
const SStatus = styled.Text`
  color: ${p => p.theme.neutral2};
`;

const SDivider = styled.View`
  width: 8px;
`;
