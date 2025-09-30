import {memo, useMemo} from 'react';
import {styled} from '@true/core';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import FastImage from 'react-native-fast-image';
import {Dimensions, Image, ViewStyle} from 'react-native';
import {IBase64} from '@inside/utils/helper';
import {Buffer} from 'buffer';
import {BG_TEMPLATE} from '@inside/components/PostThumbnail/type';
import {getTemplateImage} from '@inside/services/BgTemplateService';
import {usePostImage} from '@inside/components/PostThumbnail/postImageProvider';

// @ts-ignore
const {width: DWidth} = Dimensions.get('screen');

interface Props {
  image?: string;
  imageWidth?: SharedValue<number>;
  style?: ViewStyle;
  isInDetail?: boolean;
}

export const PostImage = memo(
  ({image, imageWidth, style, isInDetail}: Props) => {
    const imageSize = {
      width: useSharedValue(1),
      height: useSharedValue(1),
    };
    const {imageLayout} = usePostImage();

    const coverImage = useMemo(() => {
      const str = Buffer.from(image || '', 'base64').toString('utf-8');
      if (str) {
        const _image: IBase64 = JSON.parse(str);

        if (_image && _image.image) {
          if (
            !imageLayout.value[_image.image] ||
            !imageLayout.value[_image.image]?.w ||
            !imageLayout.value[_image.image]?.h
          ) {
            if (
              Object.values(BG_TEMPLATE).includes(_image.image as BG_TEMPLATE)
            ) {
              const size = Image.resolveAssetSource(
                getTemplateImage(_image.image as BG_TEMPLATE),
              );
              imageSize.height.value = size.height;
              imageSize.width.value = size.width;
              imageLayout.value = {
                ...imageLayout.value,
                [_image.image]: {
                  w: size.width,
                  h: size.height,
                },
              };
            } else {
              Image.getSize(_image.image, (width, height) => {
                imageSize.height.value = height;
                imageSize.width.value = width;
                imageLayout.value = {
                  ...imageLayout.value,
                  [_image.image]: {
                    w: width,
                    h: height,
                  },
                };
              });
            }
          }

          return _image;
        }
      }

      return null;
    }, [image, imageLayout, imageSize.height, imageSize.width]);

    const animatedImageStyle = useAnimatedStyle(() => {
      const _width =
        imageWidth && imageWidth.value > 0 ? imageWidth.value : DWidth;

      return {
        width: _width,
        height:
          ((imageLayout.value[coverImage?.image || '']?.h || 1) * _width) /
          (imageLayout.value[coverImage?.image || '']?.w || 1),
      };
    }, [coverImage]);

    const source = useMemo(
      () =>
        Object.values(BG_TEMPLATE).includes(coverImage?.image as BG_TEMPLATE)
          ? getTemplateImage(coverImage?.image as BG_TEMPLATE)
          : {uri: coverImage?.image},
      [coverImage],
    );

    if (!coverImage || !coverImage?.image || !image) {
      return null;
    }

    return (
      <SImageView
        style={[
          isInDetail ? {width: '100%', height: '100%'} : animatedImageStyle,
          style,
        ]}
        bgColor={coverImage?.color}>
        <SImage source={source} resizeMode={isInDetail ? 'cover' : 'contain'} />
      </SImageView>
    );
  },
);

const SImage = styled(FastImage)`
  overflow: hidden;
  width: 100%;
  height: 100%;
`;

const SImageView = styled(Animated.View)<{bgColor?: string}>`
  overflow: hidden;
  background-color: ${p => p.bgColor || 'transparent'};
  align-items: center;
  justify-content: center;
`;
