import React, {memo, PropsWithChildren, useCallback, useMemo} from 'react';
import {Platform, View} from 'react-native';
import {Colors, styled, useAnimatedWindow, useAutoToastError} from '@true/core';
import {IC_BELL_FILLED, IC_BELL_MUTE, IC_STAR, IC_STAR_FILL} from '@/assets';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {UIButton, UIText} from '@true/ui';
import {EChannelType, IChannel, useStarredChannels} from '@/store/channels';
import {
  requestFavChannel,
  requestToggleChannelNotification,
} from '@/store/channels/functions';
import {useAsyncFn} from '@/hooks';
import SimpleToast from 'react-native-simple-toast';
import {HoldItem} from 'react-native-hold-menu';
import {trigger} from 'react-native-haptic-feedback';
import {openPreviewMessageScreen} from '@/utils/navigation';
import {Icons} from '@true/asset';

const TOUCH_SLOP_X = Platform.OS == 'ios' ? 6 : 30;
const TOUCH_SLOP_Y = Platform.OS == 'ios' ? 10 : 50;
const WIDTH_BUTTON = 72;

interface Props {
  channelId?: string;
  channel?: IChannel;
}
export const SlideButton = memo(function SlideButton(
  props: Props & PropsWithChildren,
) {
  const {width} = useAnimatedWindow();
  const translateX = useSharedValue(0);
  const prevTranslateX = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(
    () => ({
      width: width.value,
      transform: [{translateX: translateX.value}],
    }),
    [],
  );

  const touchStart = useSharedValue({x: 0, y: 0});

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-10, 10])
    .onChange(event => {
      prevTranslateX.value = translateX.value;

      if (translateX.value >= 0 || translateX.value < -WIDTH_BUTTON * 2) {
        translateX.value += event.changeX / 3;
        return;
      }

      translateX.value += event.changeX;
    })
    .onFinalize(event => {
      const direct = translateX.value - prevTranslateX.value < 0;

      if (direct) {
        translateX.value = withSpring(-WIDTH_BUTTON * 2, {
          duration: 300,
          dampingRatio: 0.8,
        });
        return;
      }
      translateX.value = withSpring(0, {duration: 300, dampingRatio: 0.8});
    });

  const onLongPress = useCallback(() => {
    trigger('impactLight');
    if (props.channelId)
      openPreviewMessageScreen({
        name: 'channel-' + props.channelId,
        children: <View />,
        channelId: props.channelId,
      });
  }, [props.channelId]);

  const longPressGesture = Gesture.LongPress().onStart(() => {
    runOnJS(onLongPress)();
  });

  const compose = Gesture.Exclusive(longPressGesture, pan);

  /* buttons handler */
  const channel = props.channel;
  const starredChannel = useStarredChannels(props.channelId || '');

  const [{loading: starLoading, error: starError}, onStarPress] =
    useAsyncFn(async () => {
      await requestFavChannel({
        id: props.channelId as any,
        action: starredChannel?.starred ? 'unfav' : 'fav',
      });
    }, [props.channelId, starredChannel?.starred]);

  const [{loading: muteLoaing}, onMutePress] = useAsyncFn(async () => {
    if (channel?.metatype === EChannelType.company) {
      SimpleToast.show(
        'Notification is disable by default by a company-wide channel',
      );
      return;
    }
    await requestToggleChannelNotification({id: channel?.id || ''});
  }, [channel]);

  const isNotify = useMemo(() => {
    return channel?.notis_opt === 'on' || channel?.metatype === 'company';
  }, [channel]);

  useAutoToastError(starError);

  return (
    <GestureDetector key={props.channelId} gesture={compose}>
      <HoldItem isVisibleWhenShown={true} name={'channel-' + props.channelId}>
        <SAnimatedView style={animatedStyle}>{props.children}</SAnimatedView>
        <SButtonView>
          <SStarButton
            source={
              !starredChannel?.starred ? Icons.Filled.STAR : Icons.Outlined.STAR
            }
            loading={starLoading}
            onPress={onStarPress}>
            <SBtnText>{!starredChannel?.starred ? 'Star' : 'Unstar'}</SBtnText>
          </SStarButton>
          <SMuteButton
            source={isNotify ? Icons.Filled.BELL : Icons.Filled.BELL_SLASH}
            onPress={onMutePress}
            loading={muteLoaing}>
            <SBtnText>{channel?.notis_opt ? 'Mute' : 'Unmute'}</SBtnText>
          </SMuteButton>
        </SButtonView>
      </HoldItem>
    </GestureDetector>
  );
});

const SAnimatedView = styled(Animated.View)`
  background-color: ${p => p.theme.backgroundColor};
  z-index: 2;
  overflow: hidden;
`;

const SButtonView = styled.View`
  position: absolute;
  right: 0;
  background-color: #aabbcc;
  height: 100%;
  flex-direction: row;
  width: ${WIDTH_BUTTON * 2}px;
  z-index: 0;
`;

const SStarButton = styled(UIButton).attrs(p => ({
  imageSize: 20,
  imageStyle: {
    tintColor: Colors.white,
  },
}))`
  flex: 1;
  background-color: ${Colors.orange1};
  align-items: center;
  justify-content: center;
`;

const SMuteButton = styled(SStarButton)`
  background-color: ${Colors.blue1};
`;

const SBtnText = styled(UIText.BodyMedium400)`
  color: ${Colors.white};
`;

const SProgressBar = styled(Animated.View)`
  position: absolute;
  height: 100%;
  background-color: ${Colors.blue3};
  z-index: 0;
  border-top-right-radius: 100px;
  border-bottom-right-radius: 100px;
`;
