import React, {memo} from 'react';
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors, goBack} from '@true/core';
import {Icons} from '@true/asset';
import {DynamicHeader, UI, UIButton} from '@true/ui';
import {useEvents} from '@inside/store/events';
import {PostImage} from '@inside/components/PostThumbnail/PostImage';
import {StyleSheet, View} from 'react-native';
import {useSetStatusBar} from '@inside/hooks/useSetStatusBar';
import {hexToRgbA} from '@inside/utils';
import LinearGradient from 'react-native-linear-gradient';
import {IEvent} from '@inside/store/events/type';

interface HeaderEventProps {
  id: number;
  animatedOffset: SharedValue<number>;
}

export const HeaderEvent = memo(function (props: HeaderEventProps) {
  const {id, animatedOffset} = props;
  const data = useEvents(id);

  const headerStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedOffset.value,
    };
  }, []);

  // useSetStatusBar();

  return (
    <View pointerEvents={'box-none'} style={{zIndex: 1}}>
      <Animated.View pointerEvents={'box-none'} style={headerStyle}>
        <DynamicHeader hideSeparator={true} title={data?.name || ''} />
      </Animated.View>
      <AbsoluteHeader animatedOffset={animatedOffset} data={data} />
    </View>
  );
});

const AbsoluteHeader = memo(function AbsoluteHeader({
  data,
  animatedOffset,
}: {
  data: IEvent | undefined;
  animatedOffset: SharedValue<number>;
}) {
  const {aTop} = useAnimatedSafeAreaInsets();
  const animatedStyle = useAnimatedStyle(() => ({
    paddingTop: aTop.value,
  }));

  const headerStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(animatedOffset.value, [0, 1], [1, 0]),
      height: 200 + aTop.value,
    };
  }, []);

  return (
    <Animated.View
      pointerEvents={'none'}
      style={[
        {width: '100%', position: 'absolute', overflow: 'hidden'},
        headerStyle,
      ]}>
      <PostImage isInDetail={true} image={data?.cover} />
      <Animated.View style={StyleSheet.absoluteFillObject}>
        <Animated.View style={animatedStyle}>
          <Animated.View style={StyleSheet.absoluteFillObject}>
            <LinearGradient
              colors={[hexToRgbA('#ffffff', 0), hexToRgbA('#ffffff', 1)]}
              style={{
                height: '100%',
                width: '100%',
                zIndex: 1,
                transform: [{rotateZ: '180deg'}],
              }}
            />
          </Animated.View>
          <UIButton
            source={Icons.Outlined.CHEVRON_LEFT}
            style={{
              height: UI.headerHeight,
              marginLeft: 16,
              justifyContent: 'center',
            }}
            imageStyle={{
              tintColor: Colors.neutral1,
            }}
            onPress={goBack}
          />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
});
