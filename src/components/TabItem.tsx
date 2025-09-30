import React, {memo} from 'react';
import {IRenderTabBarItem} from 'react-native-collapsable-tabview';
import {Fonts, styled, useTheme} from '@true/core';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {TouchableOpacity} from 'react-native';
import {UITextStyle} from '@true/ui';

const TabItem = memo(function TabItem({
  item,
  active,
  is2,
  ...props
}: IRenderTabBarItem & {is2?: boolean}) {
  const theme = useTheme();

  const animatedStyle = useAnimatedStyle(
    () => ({
      color: interpolateColor(
        active.value,
        [0, 1],
        [theme.neutral3, theme.neutral1],
      ),
    }),
    [theme],
  );

  return (
    <TouchableOpacity
      {...props}
      style={{
        paddingVertical: 12,
        paddingHorizontal: is2 ? 24 : 16,
        flex: 1,
        alignItems: 'center',
      }}>
      <Animated.Text style={[UITextStyle.body_medium_500, animatedStyle]}>
        {item}
      </Animated.Text>
    </TouchableOpacity>
  );
});

export const renderTabItem = (props: IRenderTabBarItem) => {
  return <TabItem {...props} />;
};

export const render2TabItem = (props: IRenderTabBarItem) => {
  return <TabItem {...props} is2={true} />;
};

export const STabBarDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
`;
