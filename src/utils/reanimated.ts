import {
  withDelay,
  withSpring,
  withTiming,
  WithSpringConfig,
} from 'react-native-reanimated';

export const reanimatedDelay = <T extends number>(value: T, ms: number) => {
  'worklet';
  return withDelay(ms, withTiming(value, {duration: 0}));
};

export const reanimatedSpring = (value: number, config?: WithSpringConfig) => {
  'worklet';
  return withSpring(value, {
    damping: 200,
    mass: 1,
    stiffness: 300,
    overshootClamping: true,
    restSpeedThreshold: 100,
    restDisplacementThreshold: 0.5,
    ...config,
  } as WithSpringConfig);
};
