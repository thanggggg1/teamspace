import React, {memo, useCallback, useMemo} from 'react';
import {
  getUser,
  stripSpecialCharacters,
  styled,
  useMe,
  useUser,
  useUserByQuery,
} from '@true/core';
import {useChannels} from '@/store/channels';
import {DynamicHeader, UIButton, UIText} from '@true/ui';
import {EChannelType} from '@/store/channels/types';
import {
  navigateChannelDetailScreen,
  replaceToMainScreen,
} from '@/utils/navigation';
import {IC_FILLED_PHONE, Icons} from '@true/asset';
import {goBack} from '@true/core';

interface Props {
  id: string;
  getByUserId?: string;
}

export const MessageHeader = memo(function MessageHeader(props: Props) {
  const {id, getByUserId} = props;
  return (
    <DynamicHeader
      centerComponent={<CenterComp id={id} getByUserId={getByUserId} />}
      rightComponent={
        <SRow>
          {/*<SUIButton source={IC_FILLED_PHONE} />*/}
          {/*<SDivider />*/}
          {/*<SUIButton source={Icons.Filled.VIDEO} />*/}
        </SRow>
      }
      onGoBack={() => goBack() || replaceToMainScreen()}
    />
  );
});

/* -- Center component -- */
const CenterComp = memo(function MessageCenterComp(props: Props) {
  const {id, getByUserId} = props;
  // const {getByUserId} = useNavigationParams<MessageScreenProps>();
  const channel = useChannels(id);
  const user = useUser(getByUserId);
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

  /* -- get peer user -- */
  const peerUser = useMemo(() => {
    const peerId = channel?.followers.find(item => item.toString() != me?.id);
    return getUser(peerId?.toString());
  }, [channel?.followers, me?.id]);

  /* -- convert name based on metatype -- */
  const nameChannel = useMemo(() => {
    if (channel?.metatype === 'peer' || user)
      return user?.name || peerUser?.name;
    return channel?.name;
  }, [channel?.name, peerUser?.name, channel?.metatype, user]);

  const subTitle = useMemo(() => {
    if (channel?.metatype === 'peer' || user) return 'View information';
    return numberMembers + ' members . View information';
  }, [channel?.metatype, numberMembers, user]);

  const openChannelDetail = useCallback(() => {
    navigateChannelDetailScreen({channelId: id});
  }, [id]);

  return (
    <SContainer onPress={openChannelDetail}>
      <STitle numberOfLines={1}>{stripSpecialCharacters(nameChannel)}</STitle>
      <SSubTitle>{subTitle}</SSubTitle>
    </SContainer>
  );
});

const SContainer = styled(UIButton)`
  flex: 1;
`;

const STitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
  flex-shrink: 1;
`;

const SSubTitle = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;

const SRow = styled.View`
  flex-direction: row;
  margin-right: 16px;
`;

const SDivider = styled.View`
  width: 12px;
`;

const SUIButton = styled(UIButton)``;
