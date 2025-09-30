import React, {memo} from 'react';
import {DynamicHeader, ScreenWrapper, UIButton} from '@true/ui';
import {UIUserPickerProps} from '@/components/UIUserPicker/types';
import {UIUserPicker} from '@/components/UIUserPicker';
import Animated, {
  interpolateColor,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {
  Fonts,
  goBack,
  styled,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
  useTheme,
} from '@true/core';
import LoadingModal from '@/components/LoadingModal';

export interface UserSelectorScreenProps {
  title: string;
  onSelected?: (values: (string | number)[]) => Promise<void>;
  defaultUsers?: string[];
}

export const UserSelectorScreen = memo(() => {
  const params = useSharedValue({
    members: [],
  });
  const theme = useTheme();
  const {title, onSelected, defaultUsers} =
    useNavigationParams<UserSelectorScreenProps>();

  const animatedBtnStyle = useAnimatedStyle(() => {
    const active = params.value.members.length > 0 ? 1 : 0;

    return {
      backgroundColor: interpolateColor(
        active ? 1 : 0,
        [0, 1],
        [theme.neutral4, theme.primaryColor],
      ),
    };
  }, [theme]);

  const animatedProps = useAnimatedProps(() => {
    const active = params.value.members.length > 0 ? 1 : 0;

    return {
      pointerEvents: active ? 'auto' : 'none',
    };
  }, []) as any;

  const [{loading, error}, onSave] = useAsyncFn(async () => {
    await onSelected?.(params.value.members);
    // goBack();
  }, [onSelected]);

  useAutoToastError(error);

  return (
    <ScreenWrapper>
      <LoadingModal isVisible={loading} />
      <DynamicHeader
        hideSeparator={true}
        title={title}
        rightComponent={
          <Animated.View animatedProps={animatedProps}>
            <SSaveBtn onPress={onSave} style={animatedBtnStyle} />
          </Animated.View>
        }
      />
      <UIUserPicker
        type={'user'}
        isTopUserRow={false}
        keyName={'members'}
        multiple={true}
        title={'label'}
        params={params}
        defaultUsers={defaultUsers}
      />
    </ScreenWrapper>
  );
});

const SSaveBtn = styled(UIButton).attrs(p => ({
  title: 'Done',
  textStyle: {
    fontFamily: Fonts.Medium,
    fontSize: 16,
    lineHeight: 24,
    color: p.theme.backgroundColor,
  },
}))`
  margin-right: 16px;
  width: 80px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
`;
