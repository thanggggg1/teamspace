import React, {memo, useCallback, useMemo} from 'react';
import {
  Colors,
  Fonts,
  getUser,
  stripSpecialCharacters,
  styled,
  useMe,
} from '@true/core';
import {useChannels} from '@/store/channels';
import {IChannel} from '@/store/channels/types';
import {navigateMessageScreen} from '@/utils/navigation';
import {InteractionManager, Keyboard} from 'react-native';
import {setActiveChannelId} from '@/zustand/channels';
import {ChannelLogo, useChannelName} from '@/components/ChannelLogo';
import {SlideButton} from '@/screens/HomeScreen/component/SlideButton';
import moment from 'moment';
import {requestFavChannel} from '@/store/channels/functions';
import {UIText} from '@true/ui';
import {getTimeText} from '@/utils/time';

interface Props {
  id: string | number;
  isInSearch?: boolean;
}

export const ChannelItem = memo(function ChannelItem(props: Props) {
  const {id, isInSearch} = props;

  const channel: IChannel | undefined = useChannels(id as string);
  const me = useMe();

  const timestamp = useMemo(
    () => (channel?.latest?.since ? getTimeText(channel?.latest?.since) : ''),
    [channel?.latest?.since],
  );

  const unreadCount = useMemo(
    () => channel?.unread_count || 0,
    [channel?.unread_count],
  );

  /* get the latest message */
  const lastContent = useMemo(() => {
    const userId = channel?.latest?.user_id || '';
    let username = '';

    if (me?.id == channel?.latest?.user_id) username = 'You';
    if (userId && getUser(userId as any)?.name)
      username = getUser(userId as any)?.name || '';
    if (channel?.latest?.bot?.name) username = channel?.latest.bot?.name;

    return username
      ? username + ' ' + channel?.latest?.content
      : getUser((channel?.user_id || '') as any)?.first_name +
          ' created channel';
  }, [channel, me?.id]);

  /* -- convert name based on metatype -- */
  const nameChannel = useChannelName(id as string);

  const onPress = useCallback(() => {
    Keyboard.dismiss();
    setActiveChannelId(id.toString());
    InteractionManager.runAfterInteractions(() => {
      navigateMessageScreen({channelId: id.toString()});
    });
  }, [id]);

  const isSeened = useMemo(() => {
    if (channel?.unread_count !== undefined && channel?.unread_count !== null)
      return channel.unread_count == 0;

    if (channel?.seens !== undefined && channel?.seens !== null)
      return (
        channel.seens.length > 0 &&
        channel.seens?.indexOf(parseInt(me?.id || '')) != -1
      );

    return true;
  }, [channel?.seens, me?.id, channel?.unread_count]);

  const render = () => (
    <SContainer onPress={onPress}>
      <ChannelLogo channel={channel} />
      <SView>
        <SRow>
          <STextView>
            <SNameView>
              <SText isSeened={isSeened} numberOfLines={1}>
                {nameChannel}
              </SText>
              <STime>{timestamp}</STime>
            </SNameView>

            <SSubView>
              <SSubText isSeened={isSeened} numberOfLines={1}>
                {stripSpecialCharacters(lastContent)}
              </SSubText>

              <SBgUnreadView>
                {unreadCount ? (
                  <SUnreadView>
                    <SUnreadText>{unreadCount}</SUnreadText>
                  </SUnreadView>
                ) : null}
              </SBgUnreadView>
            </SSubView>
          </STextView>
        </SRow>

        <SDivider />
      </SView>
    </SContainer>
  );

  if (isInSearch) return render();

  return (
    <SlideButton channelId={id as string} channel={channel}>
      {render()}
    </SlideButton>
  );
});

const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  width: 100%;
  padding-left: 16px;
`;

const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral6};
  margin-left: 16px;
`;

const SView = styled.View`
  flex: 1;
`;

const STextView = styled.View`
  flex: 1;
  margin: 16px;
`;

const SText = styled(UIText.BodyMedium500)<{isSeened: boolean}>`
  color: ${p => p.theme.neutral1};
  font-family: ${p => (!p.isSeened ? Fonts.SemiBold : Fonts.Medium)};
  flex: 1;
`;
const SSubText = styled(UIText.BodyMedium400)<{isSeened: boolean}>`
  font-family: ${p => (!p.isSeened ? Fonts.Medium : Fonts.Normal)};
  color: ${p => (!p.isSeened ? p.theme.neutral1 : p.theme.neutral2)};
  flex: 1;
`;

const SRow = styled.View`
  flex-direction: row;
`;
const SNameView = styled.View`
  flex-direction: row;
`;
const SSubView = styled.View`
  flex-direction: row;
`;
const STime = styled(UIText.CaptionMedium400)`
  min-width: 45px;
  text-align: right;
  color: ${p => p.theme.neutral2};
`;

const SUnreadView = styled.View`
  background-color: ${Colors.red1};
  border-radius: 20px;
  width: 25px;
  align-items: center;
  justify-content: center;
  margin-left: 4px;
  flex: 1;
`;
const SBgUnreadView = styled.View`
  min-width: 45px;
  align-items: flex-end;
`;
const SUnreadText = styled(UIText.CaptionSmall600)`
  color: ${Colors.white};
`;
