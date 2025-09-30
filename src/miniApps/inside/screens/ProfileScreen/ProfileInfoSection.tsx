import {IUser, styled, useMe} from '@true/core';
import {Avatar, UIButton, UIText, UITextStyle} from '@true/ui';
import React, {memo, useCallback, useMemo} from 'react';
import {FlexCenter} from '@inside/utils/helper';
import {Linking} from 'react-native';
import {
  navigateMessageScreenByUserId,
  openAccountSettingScreen,
} from '@/utils/navigation';
import {openSelectTypePostScreen} from '@inside/utils';

export interface ProfileInfoSectionProps {
  data: IUser | undefined;
}

export const ProfileInfoSection = memo(function (
  props: ProfileInfoSectionProps,
) {
  const {data} = props;
  const me = useMe();
  const isMe = useMemo(() => {
    return data?.id.toString() == me?.id.toString();
  }, [data?.id, me?.id]);
  const userId = useMemo(() => {
    return data?.id || 0;
  }, [data?.id]);
  const defaultOnPress = useCallback(() => {
    if (userId == me?.id) return;

    navigateMessageScreenByUserId(userId as any);
  }, [me?.id, userId]);
  const onCall = useCallback(() => {
    if (data) {
      Linking.openURL(`tel:${data.phone}`).then();
    }
  }, [data]);
  const onOpenAccountSetting = useCallback(() => {
    openAccountSettingScreen({
      me,
    });
  }, [me?.id]);
  return (
    <SContainer>
      <SInfoWrapper>
        <SRowSection>
          <SAvatarWrapper>
            <Avatar size={64} userKey={data?.id || '0'} />
          </SAvatarWrapper>
          <SInformationView>
            <SUsername>{data?.name}</SUsername>
            <STextTitle>{`@${data?.title}`}</STextTitle>
            <STagView>
              <STextTag>{`@${data?.username}`}</STextTag>
            </STagView>
          </SInformationView>
        </SRowSection>
        {isMe ? (
          <FlexCenter gap={8}>
            {/*leader add action navigate to message account*/}
            <SMessageButton
              title={'Edit profile'}
              onPress={onOpenAccountSetting}
            />
            <SOutlinedButton
              title={'Create update'}
              onPress={openSelectTypePostScreen}
            />
          </FlexCenter>
        ) : (
          <FlexCenter gap={8}>
            {/*leader add action navigate to message account*/}
            <SMessageButton title={'Message'} onPress={defaultOnPress} />
            <SOutlinedButton title={'Call'} onPress={onCall} />
          </FlexCenter>
        )}
      </SInfoWrapper>
    </SContainer>
  );
});
const SContainer = styled.View`
  background-color: white;
`;
const SAvatarWrapper = styled.View`
  width: 72px;
  height: 72px;
  align-items: center;
  justify-content: center;
  background-color: white;
  border-radius: 36px;
  border: 1px solid ${p => p.theme.blue2};
`;
const SRowSection = styled.View`
  flex-direction: row;
  gap: 16px;
`;
const STextTitle = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral2};
`;
const SInfoWrapper = styled.View`
  padding: 16px;
  gap: 16px;
`;
const STagView = styled.View`
  //display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 200px;
  background: ${p => p.theme.neutral8};
`;
const STextTag = styled(UIText.CaptionMedium400)`
  width: fit-content;
  color: ${p => p.theme.blue1};
`;
const SInformationView = styled.View`
  gap: 8px;
  align-items: flex-start;
`;
const SMessageButton = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_medium,
    color: '#fff',
  },
}))`
  flex: 1;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: #0fa03a;
`;
const SOutlinedButton = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_medium,
    color: '#0fa03a',
  },
}))`
  flex: 1;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid #0fa03a;
`;

const SUsername = styled(UIText.HeaderLarge)`
  color: ${p => p.theme.neutral1};
`;
