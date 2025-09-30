import React, {memo, useMemo} from 'react';
import {
  styled,
  changeAcc,
  BasicProjectSInfo,
  getUser,
  IC_ARROW,
} from '@true/core';
import {UIButton, UserAvatar} from '@true/ui';
import {unregisterNotification} from '@/components/Socket';
import {Icons} from '@true/asset';

interface Props {
  email: string;
}

export const AccountItem = memo((props: Props) => {
  const {email} = props;
  const {
    data: {byEmail},
  } = BasicProjectSInfo.useStore();

  const user = useMemo(
    () => getUser(byEmail[email].user_id) || byEmail[email].user,
    [email],
  );

  return (
    <SContainer onPress={() => changeAcc(email).then()}>
      <UserAvatar size={44} gavatar={user?.gavatar || ''} />
      <STextView>
        <SText numberOfLines={1}>{user?.name}</SText>
        <STitle numberOfLines={1}>{user?.email}</STitle>
      </STextView>
      <LeftBtn />
    </SContainer>
  );
});

const SContainer = styled.TouchableOpacity`
  padding: 12px 16px;
  flex-direction: row;
  align-items: center;
  border-bottom-width: 1px;
  border-color: ${p => p.theme.neutral5};
  background-color: ${p => p.theme.backgroundColor};
`;

const STextView = styled.View`
  margin-left: 16px;
  flex: 1;
`;

const SText = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 16px;
  line-height: 22px;
  flex: 1;
`;
const STitle = styled.Text`
  color: ${p => p.theme.neutral3};
  font-size: 14px;
  line-height: 20px;
  flex: 1;
`;

const LeftBtn = styled(UIButton).attrs(p => ({
  source: Icons.Filled.FORWARD,
}))``;
