import React, {memo, useMemo} from 'react';
import {
  getUser,
  goBack,
  stripSpecialCharacters,
  styled,
  useMe,
  useMounted,
  useNavigationParams,
  useUserByQuery,
} from '@true/core';
import {Dimensions, View} from 'react-native';
import {MessageListPinned} from '@/screens/MessageScreen/screens/PinnedScreen/MessageListPinned';
import {MessagesList} from '@/screens/MessageScreen/component/List/MessageList';
import {InputKeyboardAvoidingView} from '@/screens/MessageScreen/component/Input';
import {MessageProvider} from '@/screens/MessageScreen/provider';
import {ChannelLogo} from '@/components/ChannelLogo';
import {ButtonProps, UIButton, UIText} from '@true/ui';
import {EChannelType, useChannels, useStarredChannels} from '@/store/channels';
import {IC_FILLED_STAR, IC_OUTLINED_STAR, Icons} from '@true/asset';
import {useAsyncFn} from '@/hooks';
import {
  requestFavChannel,
  requestToggleChannelNotification,
} from '@/store/channels/functions';
import SimpleToast from 'react-native-simple-toast';

export interface PreviewMessageScreenProps {
  name: string;
  children: JSX.Element;
  channelId: string;
}

export const PreviewMessageScreen = memo(function PreviewMessageScreen() {
  const {channelId} = useNavigationParams<PreviewMessageScreenProps>();

  const channel = useChannels(channelId);

  const me = useMe();

  const guestIds = useUserByQuery('guestId');
  const userIds = useUserByQuery('allIds');

  const numberMembers = useMemo(() => {
    if (channel?.metatype === EChannelType.company) {
      return channel.config.guest
        ? userIds.length
        : userIds.length - guestIds.length;
    }

    return channel?.followers.length || 0;
  }, [guestIds, userIds, channel]);

  const peerUser = useMemo(() => {
    const peerId = channel?.followers.find(item => item.toString() != me?.id);
    return getUser(peerId || '');
  }, [channel?.followers, me?.id]);

  const nameChannel = useMemo(() => {
    if (channel?.metatype === 'peer') return peerUser?.name;
    return channel?.name;
  }, [channel?.name, peerUser?.name, channel?.metatype]);

  const subTitle = useMemo(() => {
    if (channel?.metatype === 'peer') return peerUser?.title;
    return numberMembers + ' members';
  }, [channel?.metatype, numberMembers]);

  const starredChannel = useStarredChannels(channelId || '');

  const [{loading: starLoading, error: starError}, onStarPress] =
    useAsyncFn(async () => {
      await requestFavChannel({
        id: channelId as any,
        action: starredChannel?.starred ? 'unfav' : 'fav',
      });
    }, [channelId, starredChannel?.starred]);

  const [{loading: muteLoaing}, onMutePress] = useAsyncFn(async () => {
    if (channel?.metatype === EChannelType.company) {
      SimpleToast.show(
        'Notification is disable by default by a company-wide channel',
      );
      return;
    }
    await requestToggleChannelNotification({id: channel?.id || ''});
  }, [channel]);

  const isNotify = useMemo(() => {
    return channel?.notis_opt === 'on' || channel?.metatype === 'company';
  }, [channel]);

  const mounted = useMounted();

  return (
    <>
      <SContainer pointerEvents={'none'}>
        <MessageProvider>
          <InputKeyboardAvoidingView>
            <SHeaderView>
              <ChannelLogo size={40} channel={channel} />
              <SInfoView>
                <STitle numberOfLines={1}>
                  {stripSpecialCharacters(nameChannel)}
                </STitle>
                <SSubTitle>{subTitle}</SSubTitle>
              </SInfoView>
            </SHeaderView>
            {mounted ? (
              <>
                <MessageListPinned channelId={channelId} />
                <MessagesList isPreview={true} channelId={channelId} />
              </>
            ) : (
              <View style={{flex: 1}} />
            )}
          </InputKeyboardAvoidingView>
        </MessageProvider>
      </SContainer>
      <SView activeOpacity={1} onPress={goBack}>
        <SMenuView>
          <Item
            title={!starredChannel?.starred ? 'Star channel' : 'Unstar channel'}
            icon={!starredChannel?.starred ? IC_FILLED_STAR : IC_OUTLINED_STAR}
            loading={starLoading}
            onPress={onStarPress}
          />
          <Item
            title={isNotify ? 'Mute channel' : 'Unmute channel'}
            icon={isNotify ? Icons.Filled.BELL_SLASH : Icons.Filled.BELL}
            noDivider={true}
            onPress={onMutePress}
            loading={muteLoaing}
          />
        </SMenuView>
      </SView>
    </>
  );
});

const SContainer = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  flex: 1;
  border-radius: 8px;
  margin: 0 16px;
`;

const SHeaderView = styled.View`
  padding: 12px 16px;
  flex-direction: row;
`;
const SInfoView = styled.View`
  margin-left: 8px;
`;

const STitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;

const SSubTitle = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;

const SView = styled.TouchableOpacity`
  margin: 0 16px 50px;
`;
const SMenuView = styled.View`
  margin-top: 12px;
  background-color: ${p => p.theme.backgroundColor};
  width: 200px;
  border-radius: 8px;
`;

const Item = memo(
  ({
    title,
    icon,
    noDivider,
    ...rest
  }: {
    title: string;
    icon: any;
    noDivider?: boolean;
  } & ButtonProps) => {
    return (
      <SItemBtn {...rest}>
        <SItemRow>
          <SItemText>{title}</SItemText>
          <SItemIcon source={icon} />
        </SItemRow>
        {noDivider ? null : <SItemDivider />}
      </SItemBtn>
    );
  },
);

const SItemBtn = styled(UIButton)`
  padding: 0 16px;
`;

const SItemText = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
  flex: 1;
`;
const SItemIcon = styled.Image`
  color: ${p => p.theme.neutral1};
`;

const SItemRow = styled.View`
  padding: 12px 0;
  flex-direction: row;
  align-items: center;
`;
const SItemDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
`;
