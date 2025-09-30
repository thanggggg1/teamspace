import React, {memo, useCallback, useRef, useState} from 'react';
import {AppInfo, IC_CAMERA, styled} from '@true/core';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {UIButton} from '@true/ui';
import Animated, {
  runOnJS,
  SharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';
import {BottomSheetImagePicker} from '@/screens/CreateConversationScreen/screens/CreateChannelScreen/components/BottomSheetImagePicker';
import FastImage from 'react-native-fast-image';
import {
  IC_DEFAULT_AVATAR,
  IC_DEFAULT_IMAGE,
  IC_FILLED_PHOTOCAMERA_32PX,
} from '@/assets';
import {Keyboard} from 'react-native';

interface Props {
  params: SharedValue<any>;
}

export const AvatarPicker = memo(({params}: Props) => {
  const bottomSheetRef = useRef<BottomSheetModal | null>(null);
  const [uri, setUri] = useState('');

  const onSetUri = useCallback((path: string) => {
    setUri(path);
  }, []);

  useAnimatedReaction(
    () => params.value,
    obj => {
      runOnJS(onSetUri)(obj.file?.uri || '');
    },
    [onSetUri],
  );

  return (
    <>
      <BtnPickerImage
        onPress={() => {
          bottomSheetRef.current?.present();
          Keyboard.dismiss();
        }}>
        {uri ? (
          <SAvatarWrapper>
            <SDefaultAvatar resizeMode={'contain'} source={IC_DEFAULT_IMAGE} />
            <SAvatar source={{uri}} />
          </SAvatarWrapper>
        ) : (
          <ViewChannelImage>
            <Icon
              source={IC_FILLED_PHOTOCAMERA_32PX}
              color={AppInfo.primaryColor}
            />
          </ViewChannelImage>
        )}
      </BtnPickerImage>
      <BottomSheetImagePicker ref={bottomSheetRef} uri={uri} params={params} />
    </>
  );
});

const AVATAR_SIZE = 58;

const BtnPickerImage = styled(UIButton)`
  align-items: center;
  justify-content: center;
`;

const ViewChannelImage = styled.View`
  width: ${AVATAR_SIZE}px;
  height: ${AVATAR_SIZE}px;
  border-radius: ${AVATAR_SIZE / 2}px;
  background-color: ${p => p.theme.primaryColor}20;
  align-items: center;
  justify-content: center;
`;

const Icon = styled.Image<{size?: number; color?: string}>`
  width: ${p => p.size || 24}px;
  height: ${p => p.size || 24}px;
  tint-color: ${p => p.color || p.theme.neutral1};
`;

const SAvatar = styled(FastImage)`
  width: ${AVATAR_SIZE}px;
  height: ${AVATAR_SIZE}px;
  border-radius: ${AVATAR_SIZE / 2}px;
  align-items: center;
  justify-content: center;
`;

const SDefaultAvatar = styled.Image`
  position: absolute;
  width: ${AVATAR_SIZE}px;
  height: ${AVATAR_SIZE}px;
  border-radius: ${AVATAR_SIZE / 2}px;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
`;

const SAvatarWrapper = styled.View`
  width: ${AVATAR_SIZE}px;
  height: ${AVATAR_SIZE}px;
  border-radius: ${AVATAR_SIZE / 2}px;
  align-items: center;
  justify-content: center;
`;
