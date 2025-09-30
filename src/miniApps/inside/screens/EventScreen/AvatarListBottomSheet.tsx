import React, {memo} from 'react';
import {goBack, styled, useNavigationParams} from '@true/core';
import {BottomMenuHeader, BottomSheetFlashList} from '@true/ui';
import {DynamicUserRow} from '@/components/DynamicUserRow/DynamicUserRow';
import {BottomSheetView} from '@gorhom/bottom-sheet';

const renderItem = ({item}: {item: string}) => {
  return <DynamicUserRow userId={item} />;
};

export interface AvatarListBottomSheetProps {
  data: string[];
}

export const AvatarListBottomSheet = memo(function AvatarListBottomSheet() {
  const {data} = useNavigationParams<AvatarListBottomSheetProps>();

  return (
    <SContainer>
      <BottomSheetView>
        <BottomMenuHeader title={'Attendees'} onClose={goBack} />
      </BottomSheetView>
      <BottomSheetFlashList
        style={{flex: 1}}
        renderItem={renderItem}
        data={data}
        estimatedItemSize={50}
        showsVerticalScrollIndicator={true}
      />
    </SContainer>
  );
});

const SContainer = styled.View`
  flex: 1;
`;
