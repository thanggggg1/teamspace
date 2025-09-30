import React, {memo, useCallback} from 'react';
import ImageItem from './ImageItem';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import {styled} from '@true/core';
import ImagePicker from 'react-native-image-crop-picker';
import SimpleToast from 'react-native-simple-toast/index';
import {ImageDTO} from '@inside/components/CameraRollPicker/useGallery';
import Animated, {SharedValue, useAnimatedStyle} from 'react-native-reanimated';
import {TouchableOpacity} from 'react-native';
import { IC_CAMERA } from '@true/core';

interface RowProps {
  photo: ImageDTO;
  isSelected: number; // -1/0/1/2/3/4/5
  onSelectItem: (item: ImageDTO) => void;
  itemMargin?: number;
  imageSize: SharedValue<number>;
  isMarked?: boolean;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

const Row = memo(function Row(props: RowProps) {
  const {
    photo,
    isSelected,
    onSelectItem,
    itemMargin = 2,
    imageSize,
    isMarked,
  } = props;
  const onPressCamera = useCallback(async () => {
    try {
      const photo = await ImagePicker.openCamera({
        waitAnimationEnd: true,
        mediaType: 'any',
      });

      const output = await CameraRoll.save(photo.path, {
        type: 'auto',
      });

      const fileNameSplit = photo.path.split('/');
      const fileName = fileNameSplit[fileNameSplit.length - 1];

      const photoIdentifier: ImageDTO = {
        url: output,
        fileName: fileName,
        playableDuration: 0,
        type: 'image',
        date: new Date(),
      };
      onSelectItem(photoIdentifier);
    } catch (e) {
      // @ts-ignore
      if (e.message?.includes('cancel')) return;
      // @ts-ignore
      SimpleToast.show(e.message);
    }
  }, [onSelectItem]);

  const animatedStyle = useAnimatedStyle(
    () => ({
      width: imageSize.value,
      height: imageSize.value,
    }),
    [],
  );

  if (toBoolean(photo.isButton)) {
    return (
      <ButtonAddCamera
        style={animatedStyle}
        key="addMedia"
        itemMargin={itemMargin}
        // imageSize={imageSize}
        onPress={onPressCamera}>
        <IconImage source={IC_CAMERA} resizeMode={'contain'} />
        <TextAddCamera>Add Camera</TextAddCamera>
      </ButtonAddCamera>
    );
  }

  return (
    <ImageItem
      isMarked={isMarked}
      onPress={onSelectItem}
      imageMargin={itemMargin}
      item={photo}
      selected={isSelected}
      imageSize={imageSize}
    />
  );
});

export const toBoolean = (value: any) => {
  return value === '0' ? false : !!value;
};

const ButtonAddCamera = styled(AnimatedTouchableOpacity)<{
  itemMargin: number;
  // imageSize: number;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${p => p.itemMargin}px;
  background-color: ${p => p.theme.grey5};
`;
const TextAddCamera = styled.Text`
  
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
  color: ${p => p.theme.grey3};
  margin-top: 4px;
`;

const IconImage = styled.Image`
  tint-color: ${p => p.theme.grey3};
  width: 24px;
  height: 24px;
`;

export default Row;
