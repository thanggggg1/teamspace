import React, {memo} from 'react';
import {BottomSheetView, UIText, useBottomSheetNavigator} from '@true/ui';
import {Icons} from '@true/asset';
import {TypePostThumbnail} from '@inside/screens/SelectTypePostScreen/TypePostThumbnail';
import {styled} from '@true/core';

export const SelectTypePostScreen = memo(function () {
  const {onViewLayout} = useBottomSheetNavigator();
  return (
    <>
      <BottomSheetView onLayout={onViewLayout('type-post')}>
        <SHeader>
          <STextView>
            <UIText.HeaderLarge>Select update type</UIText.HeaderLarge>
          </STextView>
        </SHeader>
        <TypePostThumbnail
          icon={Icons.Filled.CHAT_BUBBLE_BOTTOM_CENTER_TEXT}
          text={'Quick update'}
          type={'update'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.SPARKLES}
          text={'Styled update'}
          type={'styled'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.SPEAKER_WAVE}
          text={'Announcement'}
          type={'announcement'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.USER_HEART}
          text={'Welcome'}
          type={'welcome'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.LIGHT_BULB}
          text={'Idea'}
          type={'idea'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.BAR_CHART}
          text={'Poll'}
          type={'polls'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.CHAT_BUBBLE_LEFT_RIGHT}
          text={'Topic'}
          type={'topics'}
        />
        <TypePostThumbnail
          icon={Icons.Filled.CALENDAR_DAY}
          text={'Event'}
          type={'events'}
        />
      </BottomSheetView>
    </>
  );
});
const SHeader = styled.View`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral4};
`;
const STextView = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 64px;
`;
