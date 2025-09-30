import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {styled} from '@true/core';
// import FastImage from 'react-native-fast-image';
import {Keyboard} from 'react-native';
import {styledValue} from '@true/core';
import {ChatMessagePosition} from '@/global';
import {useDimensions} from '@react-native-community/hooks';
import {isTablet} from 'react-native-device-info';
import {RawMessageAttachment} from '@/store/messages/types';

const ViewAttrs = styled.View<{pos: ChatMessagePosition}>`
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: ${p => (p.pos === 'left' ? 'flex-start' : 'flex-end')};
`;

const ImagePreview = styled.Image<{size: number}>`
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-radius: 8px;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
`;
const BtnImage = styled.TouchableOpacity<{size: number}>`
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-radius: 4px;
  margin: 2px;
`;
const ViewImage = styled.View<{size: number}>`
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-radius: 4px;
  margin: 2px;
`;

interface Props {
  images: RawMessageAttachment[];
  canView?: boolean;
  pos?: ChatMessagePosition;
}

export const ImageGrids = memo(function ImageGrids({
  images,
  canView = true,
  pos,
}: Props) {
  const dimension = useDimensions();
  const [size, setSize] = useState(0);

  useEffect(() => {
    let _width = dimension.window.width;

    if (_width >= 800 || isTablet()) {
      _width = 0.6 * _width;
    }

    setSize(Math.max(85, (0.8 * _width) / 3 - 12));
  }, [dimension]);

  const onImagePress = useCallback(
    (_index: number) => {
      Keyboard.dismiss();
      // openPhotoViewScreen({
      //     images: images.map(
      //         item => item?.preview || item?.src || item?.image || '',
      //     ),
      //     initialIndex: _index < 0 ? 0 : _index,
      // });
    },
    [images],
  );

  const BImage = useMemo(() => {
    return canView ? BtnImage : ViewImage;
  }, [canView]);

  return (
    <ViewAttrs pos={pos || ChatMessagePosition.LEFT}>
      {images.map((attachment, index) => {
        if ('tfile' in attachment) {
          return (
            // @ts-ignore
            <BImage
              key={'image_grid' + index + attachment.tfile.src}
              size={size}
              activeOpacity={0.85}
              onPress={() => {
                onImagePress(index);
              }}>
              <ImagePreview
                size={size}
                source={{
                  uri:
                    attachment?.tfile.preview ||
                    attachment?.tfile.src ||
                    attachment?.tfile.thumb,
                }}
              />
            </BImage>
          );
        }
      })}
    </ViewAttrs>
  );
});
