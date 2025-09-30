import {memo, useCallback, useMemo, useRef} from 'react';
import CustomAvatar from '@/components/Avatar';
import {Fonts, styled, useAsyncFn, useMe, useUser} from '@true/core';
import {
  AnimatedBottomSpace,
  BottomSheetTemplate,
  UIButton,
  UIText,
} from '@true/ui';
import {hexToRgbA} from '@/utils';
import {openProfileModal} from '@/utils/navigation';
import {useChannels} from '@/store/channels';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {IC_TRASH} from '@/assets';
import {Alert} from 'react-native';
import SimpleToast from 'react-native-simple-toast';
import {requestRemoveChannelMember} from '@/store/channels/functions';
import LoadingModal from '@/components/LoadingModal';
import {EChannelType} from '@/store/channels/types';

interface Props {
  id: string | number;
  channelId: string | number;
}

export const MemberRow = memo(({id, channelId}: Props) => {
  const user = useUser(id);
  const me = useMe();
  const channel = useChannels((channelId || '') as any);
  const bottomSheetRef = useRef<BottomSheetModal | null>(null);

  const isAdmin = useMemo(() => {
    return (
      channel?.admins?.includes(id) ||
      (channel?.user_id === id && channel.admin_mode == 0)
    );
  }, [channel, id]);

  const disabled = useMemo(() => me?.id == user?.id, [me, user]);

  const onPress = useCallback(() => {
    openProfileModal({id});
    // openProfileBottomSheet(userId);
  }, [id]);

  const onLongPress = useCallback(() => {
    if (me?.id.toString() === id.toString()) {
      return;
    }

    if (channel?.metatype === EChannelType.peer) {
      return;
    }

    if (
      channel?.admins?.includes(me?.id) ||
      (channel?.user_id === me?.id && channel?.admin_mode === 0)
    ) {
      bottomSheetRef.current?.present();
    }
  }, [channel, id, me]);

  const [{loading: deleting}, onRemoveMember] = useAsyncFn(async () => {
    if (!user) return null;

    await requestRemoveChannelMember({
      id: channelId,
      username: user.username || '',
    });
    SimpleToast.show('Removed successfully');
  }, [channelId, user]);
  const onRemove = useCallback(() => {
    bottomSheetRef.current?.dismiss();
    Alert.alert('Remove member', 'Confirm to remove this person?', [
      {
        text: 'Remove member',
        style: 'destructive',
        onPress: onRemoveMember,
      },
      {
        style: 'cancel',
        text: 'cancel',
      },
    ]);
  }, [onRemoveMember]);

  return (
    <>
      <LoadingModal isVisible={deleting} />
      <BottomSheetTemplate keyName={'action'} title={''} ref={bottomSheetRef}>
        <SRemoveBtn onPress={onRemove}>
          <SRemoveText>Remove</SRemoveText>
        </SRemoveBtn>
        <AnimatedBottomSpace />
      </BottomSheetTemplate>
      <SButton disabled={disabled} onPress={onPress} onLongPress={onLongPress}>
        <CustomAvatar userId={user?.id || '0'} size={40} />
        <StyledContext>
          <StyledTextName numberOfLines={1}>{user?.name}</StyledTextName>
          <StyledTitleText numberOfLines={1}>
            {[user?.username ? '@' + user?.username : '', user?.title]
              .filter(Boolean)
              .join(' • ')}
          </StyledTitleText>
        </StyledContext>
        {isAdmin ? (
          <ViewAdmin>
            <Administrator>Admin</Administrator>
          </ViewAdmin>
        ) : null}
      </SButton>
    </>
  );
});

const SButton = styled(UIButton)`
  flex-direction: row;
  flex: 1;
  align-items: center;
  padding: 10px 16px 10px 0;
`;

const Wrapper = styled.View`
  flex: 1;
  width: 100%;
`;

const StyledContext = styled.View`
  flex: 1;
  justify-content: center;
  align-self: center;
`;

const StyledTextName = styled(UIText.BodyMedium500)`
  margin-left: 14px;
  flex: 1;
  color: ${props => props.theme.neutral1};
  margin-bottom: 2px;
`;

const StyledTitleText = styled(UIText.CaptionMedium400)`
  color: ${props => props.theme.neutral2};
  margin-left: 14px;
`;

const ViewAdmin = styled.View`
  border-radius: 20px;
  padding: 2px 8px;
  background-color: ${p => hexToRgbA(p.theme.primaryColor, 0.1)};
`;

const Administrator = styled.Text`
  font-size: 12px;
  color: ${p => p.theme.primaryColor};
  line-height: 20px;
`;

const SRemoveBtn = styled(UIButton).attrs(p => ({
  source: IC_TRASH,
  imageStyle: {
    tintColor: p.theme.neutral1,
  },
}))`
  flex: 1;
  flex-direction: row;
  padding: 16px;
  align-items: center;
`;

const SRemoveText = styled.Text`
  font-size: 16px;
  line-height: 18px;
  color: ${p => p.theme.neutral1};
  margin-left: 12px;
`;
