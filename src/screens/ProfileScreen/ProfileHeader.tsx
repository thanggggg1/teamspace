import React, {memo, useCallback, useMemo} from 'react';
import {UIText} from '@true/ui';
import {AvatarButton} from '@/components/AvatarButton';
import {
  BasicProjectSInfo,
  styled,
  useAsyncFn,
  useAutoToastError,
  useUser,
} from '@true/core';
import {
  navigateToInsideProfileScreen,
  openAvatarBottomSheet,
} from '@/utils/navigation';
import {requestEditAvatar} from '@/store/config/funtions';
import {TouchableOpacity} from 'react-native';
import {navigateToProfileScreen} from '@inside/utils';

export const ProfileHeader = memo(() => {
  // const me = useMe();
  const {
    data: {currentEmail, allEmails, byEmail},
  } = BasicProjectSInfo.useStore();

  const userId = useMemo(
    () => byEmail?.[currentEmail]?.user_id || '',
    [currentEmail],
  );

  // const me = useMemo(() => getUser(userId), [userId]);
  const me = useUser(userId);

  const [{error, loading}, onEditAvatar] = useAsyncFn(requestEditAvatar);

  const onNavigateToProfile = useCallback(() => {
    navigateToInsideProfileScreen({
      username: me?.username || '',
      user_id: me?.id,
    });
  }, [me]);

  const onPressAvatar = useCallback(() => {
    openAvatarBottomSheet({
      onPickImage: image => {
        if (image) {
          onEditAvatar({image}).then();
        }
      },
    });
  }, [onEditAvatar]);

  useAutoToastError(error);

  return (
    <>
      <SView>
        <AvatarButton
          loading={loading}
          uri={me?.gavatar}
          size={64}
          onPress={onPressAvatar}
        />
        <SUsername>{me?.name}</SUsername>
        <TouchableOpacity onPress={onNavigateToProfile}>
          <STextViewProfile>View profile</STextViewProfile>
        </TouchableOpacity>
      </SView>
      <SDivider />
    </>
  );
});

const SView = styled.View`
  align-items: center;
  padding: 0 16px 16px 16px;
`;

const SUsername = styled(UIText.HeaderXLarge)`
  margin-top: 8px;
  color: ${p => p.theme.neutral1};
`;
const STextViewProfile = styled(UIText.BodyMedium500)`
  color: ${p => p.theme.blue1};
`;

const SDivider = styled.View`
  height: 8px;
  background-color: ${p => p.theme.neutral8};
`;
