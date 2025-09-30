import React, {memo, useCallback} from 'react';
import CustomAvatar from '@/components/Avatar';
import {styled, useMe, useUser} from '@true/core';
import {UIButton, UIText} from '@true/ui';
import {
  navigateMessageScreenByUserId,
  openProfileModal,
} from '@/utils/navigation';

type MemberCellPropsType = {
  userId: string | number;
};

const MemberCell = memo(function MemberCell({userId}: MemberCellPropsType) {
  const user = useUser(userId as any);
  const me = useMe();

  const defaultOnPress = useCallback(() => {
    navigateMessageScreenByUserId(userId as any);
  }, [userId]);

  const onPressMenu = useCallback(() => {
    openProfileModal({id: userId});
  }, [userId]);

  return (
    <Wrapper key={user?.id}>
      <SButton onPress={defaultOnPress} onLongPress={onPressMenu}>
        <CustomAvatar userId={user?.id || '0'} size={40} />
        <StyledContext>
          <StyledTextName numberOfLines={1}>{user?.name}</StyledTextName>
          <StyledTitleText numberOfLines={1}>
            {[user?.username ? '@' + user?.username : '', user?.title]
              .filter(Boolean)
              .join(' • ')}
          </StyledTitleText>
        </StyledContext>
      </SButton>
    </Wrapper>
  );
});

const SButton = styled(UIButton)`
  flex-direction: row;
  flex: 1;
  align-items: center;
  padding: 0 16px;
`;

const Wrapper = styled.View`
  flex: 1;
  //width: 100%;
`;

const StyledContext = styled.View`
  flex: 1;
  justify-content: center;
  align-self: center;
  padding: 12px 0;
  margin-left: 12px;
  border-bottom-width: 1px;
  border-color: ${p => p.theme.neutral6};
`;

const StyledTextName = styled(UIText.BodyMedium500)`
  flex: 1;
  color: ${props => props.theme.neutral1};
  margin-bottom: 2px;
`;

const StyledTitleText = styled(UIText.CaptionMedium400)`
  color: ${props => props.theme.neutral3};
`;

export default MemberCell;
