import React, {memo} from 'react';
import {ScreenWrapper, UIButton, UIText} from '@true/ui';
import {IC_FEEDBACK_CONGRATULATE, IC_FEEDBACK_SUCCESS} from '@/assets';
import {Colors, createReplace, Fonts, goBack, styled} from '@true/core';
import {navigation, navigationRef} from '@true/core/src/global/navigation';
import {StackActions} from '@react-navigation/native';

export const FeedbackSuccessScreen = memo(function FeedbackSuccessScreen() {
  return (
    <ScreenWrapper style={{alignItems: 'center'}}>
      <SImage source={IC_FEEDBACK_SUCCESS} />
      <STitle>Thanks for your feedbacks!</STitle>
      <SText>
        Thanks for sharing your thoughts with us. Your feedback is super
        important. We're constantly improving, and your input makes it happen!
      </SText>
      <SUIButton
        title={'Back to menu'}
        onPress={() => navigation().dispatch(StackActions.pop(2))}
      />
      <S2Image source={IC_FEEDBACK_CONGRATULATE} />
    </ScreenWrapper>
  );
});

const SImage = styled.Image`
  margin-top: 150px;
`;
const STitle = styled(UIText.HeaderMedium)`
  margin-top: 24px;
`;
const SText = styled(UIText.BodyMedium400)`
  width: 290px;
  text-align: center;
  margin-top: 8px;
`;
const SUIButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: Colors.white,
    fontFamily: Fonts.Medium,
  },
}))`
  height: 48px;
  width: 180px;
  margin-top: 16px;
  align-items: center;
  justify-content: center;
  background-color: ${p => p.theme.primaryColor};
  border-radius: 8px;
`;
const S2Image = styled.Image`
  margin-top: 80px;
`;
