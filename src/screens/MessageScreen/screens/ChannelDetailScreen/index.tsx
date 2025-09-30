import {memo, useCallback, useMemo} from 'react';
import {
  Fonts,
  styled,
  translate,
  useAsyncFn,
  useAutoToastError,
  useMe,
  useNavigationParams,
  useUserByQuery,
} from '@true/core';
import {
  AnimatedBottomSpace,
  DynamicHeader,
  ScreenWrapper,
  UIButton,
} from '@true/ui';
import {useChannels} from '@/store/channels';
import {ChannelHeader} from './components/ChannelHeader';
import {EChannelType, EManageChannel} from '@/store/channels/types';
import {
  navigateChannelMembersScreen,
  navigateCreateChannelScreenFromMessage,
  navigateInviteMembersScreen,
  navigateToMainScreen,
  openAdditionalInfoScreen,
  openChannelFileScreen,
  openMessageListPinnedScreen,
  openSavedMessageScreen,
} from '@/utils/navigation';
import {requestManageChannel} from '@/store/channels/functions';
import {Alert, TouchableOpacity} from 'react-native';
import LoadingModal from '@/components/LoadingModal';
import SimpleToast from 'react-native-simple-toast';
import {ChannelDetailItem} from './components/ChannelDetailItem';
import {InfoUserChannel} from './components/InfoUserChannel';
import {FilesBlock} from '@/screens/MessageScreen/screens/ChannelDetailScreen/components/FileBlock';
import {useMessagesByQuery} from '@/store/messages';
import {Icons} from '@true/asset';

export interface ChannelDetailScreenProps {
  channelId: string | number;
}

export const ChannelDetailScreen = memo(() => {
  const {channelId} = useNavigationParams<ChannelDetailScreenProps>();
  const channel = useChannels(channelId as string);
  const guestIds = useUserByQuery('guestId');
  const userIds = useUserByQuery('allIds');
  const me = useMe();

  const numberMembers = useMemo(() => {
    if (channel?.metatype === EChannelType.company) {
      return channel.config.guest
        ? userIds.length
        : userIds.length - guestIds.length;
    }

    return channel?.followers.length || 0;
  }, [guestIds, userIds, channel]);

  const numberInvites = useMemo(() => {
    return channel?.invites.length ? ' (' + channel.invites.length + ')' : '';
  }, [channel]);

  const isPeer = useMemo(() => {
    return channel?.metatype === EChannelType.peer;
  }, [channel]);

  const isOwner = useMemo(() => {
    if (me?.role === '13') {
      return true;
    }
    if (channel?.user_id === me?.id) {
      return true;
    }
    if (!channel?.admin_mode) {
      return false;
    }
    return channel?.admin_mode && channel?.admins.indexOf(me?.id) > -1;
  }, [channel, me]);

  const navToChannelMembersScreen = useCallback(() => {
    navigateChannelMembersScreen({channelId});
  }, [channelId]);

  const navToInviteMembersScreen = useCallback(() => {
    navigateInviteMembersScreen({channelId});
  }, [channelId]);

  const [{loading, error}, onManageChannel] = useAsyncFn(
    async (type: EManageChannel) => {
      await requestManageChannel({id: channelId}, type);
      if (type === EManageChannel.REOPEN || type === EManageChannel.CLOSE) {
        return SimpleToast.show(
          channel?.config?.closed
            ? 'Reopened successfully'
            : 'Closed successfully',
        );
      }

      if (type === EManageChannel.REMOVE) {
        SimpleToast.show('Channel delete successfully');
        return navigateToMainScreen();
      }

      if (type === EManageChannel.LEAVE) {
        SimpleToast.show('Leave channel successfully');
        return navigateToMainScreen();
      }
    },
    [channelId],
  );

  const onAlertToggleChannel = useCallback(() => {
    Alert.alert(
      channel?.config?.closed
        ? 'Open this channel' + '?'
        : 'Close this channel' + '?',
      channel?.config?.closed
        ? 'After reopen, all members can send new messages to this channel.'
        : 'After close, all members cannot send new messages to this channel.',
      [
        {
          text: channel?.config?.closed
            ? 'Open this channel'
            : 'Close this channel',
          style: channel?.config?.closed ? 'default' : 'destructive',
          onPress: () => {
            const type = channel?.config?.closed
              ? EManageChannel.REOPEN
              : EManageChannel.CLOSE;
            onManageChannel(type).then(() => {});
          },
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
    );
  }, [onManageChannel, channel]);

  const onAlertRemove = useCallback(() => {
    Alert.alert(
      'Delete chat channel',
      "Are you sure to delete this channel? All messages could be removed too.\nYou can't delete channel if there're more than 100 messages in the channel.",
      [
        {
          text: 'Delete chat channel',
          style: 'destructive',
          onPress: () => {
            onManageChannel(EManageChannel.REMOVE).then();
          },
        },
        {
          style: 'cancel',
          text: 'Cancel',
        },
      ],
    );
  }, [onManageChannel]);

  const onAlertLeave = useCallback(() => {
    Alert.alert(
      'Leave chat channel',
      'Are you sure to leave this channel? You can not rejoin this channel until another member re-invite you. This action will be logged in as a chat message.',
      [
        {
          text: 'Leave chat channel',
          style: 'destructive',
          onPress: () => {
            onManageChannel(EManageChannel.LEAVE).then();
          },
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
    );
  }, []);

  const onEditPress = useCallback(() => {
    if (!channel) return null;
    navigateCreateChannelScreenFromMessage({
      channelType: channel.metatype,
      channelId,
    });
  }, [channel, channelId]);

  const renderRightComponent = useMemo(() => {
    if (isPeer || !isOwner) {
      return null;
    }
    return <SEditButton onPress={onEditPress} />;
  }, [isPeer, isOwner, onEditPress]);

  const openFile = useCallback(() => {
    openChannelFileScreen({channelId: channelId as string});
  }, [channelId]);

  const openSaved = useCallback(() => {
    openSavedMessageScreen({channelId: channelId as string});
  }, [channelId]);

  const openPinned = useCallback(() => {
    openMessageListPinnedScreen({channelId: channelId as string});
  }, [channelId]);

  const pins = useMessagesByQuery(`pins_${channelId}`);

  useAutoToastError(error);

  return (
    <ScreenWrapper>
      <LoadingModal isVisible={loading} />
      <DynamicHeader
        hideSeparator={true}
        rightComponent={renderRightComponent}
      />
      <SScrollView>
        <ChannelHeader />
        {isPeer ? <InfoUserChannel channelId={channelId} /> : null}

        <Divider />
        <SGroupView>
          <STitle>General</STitle>
          <ChannelDetailItem
            onPress={() =>
              openAdditionalInfoScreen({channelId: channelId as any})
            }
            source={Icons.Filled.INFORMATION_CIRCLE}
            title={'Additional information'}
          />
          <ChannelDetailItem
            source={Icons.Filled.USERS}
            onPress={navToChannelMembersScreen}
            title={`Members (${numberMembers})`}
            divider={false}
          />
          {!isPeer && isOwner ? (
            <ChannelDetailItem
              source={Icons.Filled.USER_PLUS}
              onPress={navToInviteMembersScreen}
              title={`Invites${numberInvites}`}
            />
          ) : null}
        </SGroupView>

        <Divider />
        <SGroupView>
          <STitle>Message</STitle>
          <ChannelDetailItem
            onPress={openSaved}
            source={Icons.Filled.BOOKMARK_SQUARE}
            title={translate('Saved messages')}
          />
          <ChannelDetailItem
            onPress={openPinned}
            source={Icons.Filled.PIN}
            title={`${translate('Pined messages')} (${pins?.length || 0})`}
          />
        </SGroupView>

        <TouchableOpacity onPress={openFile}>
          <ChannelDetailItem
            source={Icons.Filled.PHOTO}
            title={`${translate('Media and files')} (${
              channel?.stats?.files || 0
            })`}
            canPress={false}
          />
          {channel ? <FilesBlock channel={channel} /> : null}
        </TouchableOpacity>

        {!isPeer ? (
          <>
            {isOwner ? (
              <>
                <Divider />
                <SGroupView>
                  <STitle>Setting</STitle>
                  <ChannelDetailItem
                    source={Icons.Filled.X_MARK_CIRCLE}
                    title={
                      channel?.config?.closed
                        ? 'Open this channel'
                        : 'Close this channel'
                    }
                    hideIconRight
                    // highlight
                    onPress={onAlertToggleChannel}
                  />
                  <ChannelDetailItem
                    source={Icons.Filled.TRASH}
                    title={'Delete this channel'}
                    hideIconRight
                    // highlight
                    onPress={onAlertRemove}
                  />
                </SGroupView>
              </>
            ) : null}

            <Divider />
            <ChannelDetailItem
              source={Icons.Filled.ARROW_RIGHT_ON_RECTANGLE}
              title={'Leave channel'}
              hideIconRight
              highlight
              onPress={onAlertLeave}
            />
          </>
        ) : null}
        <AnimatedBottomSpace />
      </SScrollView>
    </ScreenWrapper>
  );
});

const SScrollView = styled.ScrollView.attrs(() => ({
  contentContainerStyle: {
    paddingVertical: 16,
  },
}))`
  //flex: 1;
  //padding: 16px 0;
`;

const Divider = styled.View`
  width: 100%;
  border-top-width: 8px;
  border-top-color: ${p => p.theme.neutral8};
`;

const SEditButton = styled(UIButton).attrs(p => ({
  hitSlop: 8,
  source: Icons.Filled.PENCIL,
  // title: 'Edit',
  textStyle: {
    fontSize: 16,
    color: p.theme.primaryColor,
    fontFamily: Fonts.Bold,
  },
}))`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-right: 16px;
`;

const STitle = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 16px;
  font-family: ${Fonts.Medium};
  padding: 12px 16px 4px;
`;

const SGroupView = styled.View``;
