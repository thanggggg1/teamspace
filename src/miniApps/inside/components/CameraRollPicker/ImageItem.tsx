import React, {memo, useCallback, useMemo} from 'react';
import {Image, ImageProps, Platform, TouchableOpacity} from 'react-native';
import {styled} from '@true/core';
import FastImage from 'react-native-fast-image';
import {ImageDTO} from '@inside/components/CameraRollPicker/useGallery';
import Animated, {SharedValue, useAnimatedStyle} from 'react-native-reanimated';
import {Icons} from '@true/asset';

export interface ImageItemProps {
  item: ImageDTO;
  selected: number;
  imageMargin: number;
  onPress: (image: ImageDTO) => void;
  imageSize: SharedValue<number>;
  isMarked?: boolean;
}

const FImage = Platform.OS === 'android' ? FastImage : Image;

const AnimatedFImage = Animated.createAnimatedComponent(
  FImage as any,
) as typeof Image;

export const CachedImage = memo((props: ImageProps) => {
  return (
    // @ts-ignore
    <AnimatedFImage {...props} />
  );
});

const ImageItem = function ImageItem({
  item,
  selected = -1,
  imageMargin,
  onPress,
  imageSize,
  isMarked,
}: ImageItemProps) {
  const _onPress = useCallback(async () => {
    onPress?.(item);
  }, [onPress, item]);

  const animatedStyle = useAnimatedStyle(
    () => ({
      width: imageSize.value,
      height: imageSize.value,
    }),
    [],
  );

  return (
    <>
      <TouchableOpacity
        style={{marginBottom: imageMargin, marginRight: 2}}
        onPress={_onPress}>
        {item?.type?.includes('video') ? (
          <VideoMarker playableDuration={item.playableDuration || 20} />
        ) : null}
        <CachedImage source={{uri: item.url}} style={animatedStyle} />
        {isMarked ? (
          selected >= 0 ? (
            <Marker text={(selected + 1).toString()} active={true} />
          ) : (
            <Marker active={false} text={''} />
          )
        ) : null}
      </TouchableOpacity>
    </>
  );
};

const Marker = ({text, active}: {text: string; active: boolean}) => (
  <SMarkerWrapper active={active}>
    <SMarkerText>{text}</SMarkerText>
  </SMarkerWrapper>
);

const SMarkerWrapper = styled.View<{active: boolean}>`
  background-color: ${p =>
    p.active ? p.theme.primaryColor : 'rgba(240, 240, 240, 0.5)'};
  height: 24px;
  min-width: 24px;
  padding: 0 6px;
  position: absolute;
  top: 8px;
  right: 8px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  border: ${p => (p.active ? 'none' : '1.5px solid rgba(255, 255, 255, 1)')};
`;
const SMarkerText = styled.Text`
  font-size: 14px;
  color: #fff;
  line-height: 24px;
  text-align: center;
`;

const VideoMarker = ({playableDuration}: {playableDuration: number}) => {
  const duration = useMemo(() => {
    if (duration === null) return '';
    return `${Math.floor(playableDuration / 60)
      .toString()
      .padStart(2, '0')}:${Math.floor(playableDuration % 60)
      .toString()
      .padStart(2, '0')}`;
  }, [playableDuration]);

  return (
    <VideoMarkerWrapper>
      <Image source={Icons.Outlined.CIRCLE} style={{width: 20}} />
      <_VideoLengthText>{duration}</_VideoLengthText>
    </VideoMarkerWrapper>
  );
};

const VideoMarkerWrapper = styled.View`
  position: absolute;
  bottom: 0;
  left: 0;
  background-color: rgba(171, 169, 169, 0.5);
  flex-direction: row;
  width: 100%;
  padding: 4px 8px;
  z-index: 1;
`;

const _VideoLengthText = styled.Text`
  color: #fff;
  font-size: 14px;
  margin-left: 8px;
`;

export default ImageItem;
