import {goBack, useNavigationParams} from '@true/core';
import {memo, useCallback} from 'react';
import {
  BottomSheetFlashList,
  BottomSheetView,
  useAnimatedSnapPoints,
  useBottomSpace,
} from '@true/ui';
import BottomSheetHeader from '@/components/BottomSheetHeader';
import Animated from 'react-native-reanimated';
import MemberCell from '@/components/Member/MemberCell';

export interface UsersModalProps {
  userIds: (string | number)[];
  titleHeader: string;
}

export const UsersModal = memo(() => {
  const {userIds, titleHeader} = useNavigationParams<UsersModalProps>();
  const {animatedStyles} = useBottomSpace();

  const {onViewLayout, onListContentSize} = useAnimatedSnapPoints();

  const renderItem = useCallback(
    ({item, index}: {item: string | number; index: number}) => {
      return <MemberCell key={index} userId={item} />;
    },
    [],
  );

  return (
    <>
      <BottomSheetView onLayout={onViewLayout('headers')}>
        <BottomSheetHeader title={titleHeader} onPress={goBack} />
      </BottomSheetView>
      <BottomSheetFlashList
        data={userIds}
        estimatedItemSize={40}
        renderItem={renderItem}
        onContentSizeChange={onListContentSize}
        style={{flex: 1}}
        ListFooterComponent={<Animated.View style={animatedStyles} />}
      />
    </>
  );
});
