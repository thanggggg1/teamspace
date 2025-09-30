import {memo, useCallback} from 'react';
import {
  Fonts,
  stripSpecialCharacters,
  styled,
  useUserByQuery,
  useUserGroup,
} from '@true/core';
import {TextAvatar} from '@/components/TextAvatar';
import {UIButton} from '@true/ui';
import {openUsersModal} from '@/utils/navigation';

interface Props {
  id: string | number;
}

export const GroupRow = memo(({id}: Props) => {
  const group = useUserGroup(id);
  const followerIds = useUserByQuery(`userGroup/${id}`);

  const onPress = useCallback(() => {
    openUsersModal({userIds: followerIds, titleHeader: group?.name || ''});
  }, [followerIds, group]);

  return (
    <SButton onPress={onPress}>
      <TextAvatar size={32} text={group?.name || ''} />
      <SInfoView>
        <STitle>{stripSpecialCharacters(group?.name || '')}</STitle>
        <SSubTitle>{(followerIds || []).length} Members</SSubTitle>
      </SInfoView>
    </SButton>
  );
});

const SButton = styled(UIButton)`
  width: 100%;
  flex-direction: row;
`;

const SInfoView = styled.View`
  flex: 1;
  margin-left: 12px;
`;

const STitle = styled.Text`
  font-size: 16px;
  font-family: ${Fonts.Medium};
  color: ${p => p.theme.neutral1};
`;

const SSubTitle = styled.Text`
  font-size: 12px;
  font-family: ${Fonts.Medium};
  color: ${p => p.theme.neutral2};
  margin-top: 2px;
`;
