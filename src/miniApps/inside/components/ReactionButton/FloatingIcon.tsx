import {memo, useEffect, useRef} from 'react';
import {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {Dimensions} from 'react-native';
import Animated from 'react-native-reanimated';
import Reaction, {EReaction} from '@inside/utils/Reaction';

const widthScreen = Dimensions.get('window').width;

const getRandomSignedNumber = () => (Math.random() < 0.5 ? -1 : 1);

const getRandomXOutPut = () => {
  return getRandomSignedNumber() < 0
    ? -Math.random() * widthScreen * 0.7
    : Math.random() * 10;
};

interface FloatingIconProps {
  id: string;
  onCompleteAnimation: (id: string, keyName: string) => void;
  type: EReaction;
  leftPosition: number;
  onChangeType: (keyName: string) => void;
  scroll_x: SharedValue<number>;
}
export const FloatingIcon = memo((props: FloatingIconProps) => {
  const {id, onCompleteAnimation, type, leftPosition, onChangeType, scroll_x} =
    props;
  const animatedValueY = useSharedValue(0);
  const randomXOutput = useRef(getRandomXOutPut()).current;
  // const randomRotateOutput = useRef(getRandomRotateOutput()).current
  useEffect(() => {
    animatedValueY.value = withTiming(-widthScreen, {
      duration: 3000,
    });
  }, [animatedValueY, id, type, onCompleteAnimation]);

  //clear reaction cu
  useEffect(() => {
    onChangeType(type);
  }, [type]);

  const stylesAnimated = useAnimatedStyle(() => {
    const opacity_animated = interpolate(
      animatedValueY.value,
      [-widthScreen * 0.7, 0],
      [0, 1],
    );
    const translateY_animated = interpolate(
      animatedValueY.value,
      [-widthScreen, -10, 0],
      [-widthScreen, -50, 0],
    );
    const translateX_animated = interpolate(
      animatedValueY.value,
      [-widthScreen, 0],
      [randomXOutput, 0],
    );
    const scale_animated = interpolate(
      animatedValueY.value,
      [-50, 0],
      [1, 0.5],
      {extrapolateRight: Extrapolation.CLAMP},
    );
    // const rotate_animated = interpolate(animatedValueY.value,[-widthScreen,0],randomRotateOutput)
    return {
      opacity: opacity_animated,
      transform: [
        {
          translateY: translateY_animated,
        },
        {
          translateX: translateX_animated,
        },
        {
          scale: scale_animated,
        },
      ],
      left: leftPosition - scroll_x.value + 16,
    };
  });

  return (
    <Animated.Image
      source={Reaction.getReactionImage(type)}
      style={[
        {
          width: 24,
          height: 24,
          position: 'absolute',
        },
        stylesAnimated,
      ]}
    />
  );
});
