import React, {memo} from 'react';
import {LeftModalHeader, ScreenWrapper} from '@true/ui';
import {IMG_COMING_SOON} from '@/assets';
import {styled} from '@true/core';

export const ReminderScreen = memo(() => {
  return (
    <ScreenWrapper>
      <LeftModalHeader title={'Reminders'} hideCloseIcon={true} />
      <SImage source={IMG_COMING_SOON} />
    </ScreenWrapper>
  );
});

const SImage = styled.Image`
  margin-top: 100px;
  align-self: center;
  height: 300px;
  width: 300px;
  tint-color: ${p => p.theme.neutral1};
`;
