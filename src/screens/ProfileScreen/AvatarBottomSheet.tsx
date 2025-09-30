import React, {memo, useCallback, useState} from 'react';
import {BottomSheetView} from '@gorhom/bottom-sheet';
import {
  AnimatedBottomSpace,
  BottomMenuHeader,
  UIButton,
  useBottomSheetNavigator,
} from '@true/ui';
import {
  File,
  FileType,
  Fonts,
  goBack,
  IC_CAMERA,
  styled,
  useNavigationParams,
} from '@true/core';
import {IC_PHOTO_OUTLINE, IC_TRASH} from '@/assets';

export interface AvatarBottomSheetProps {
  onPickImage: (image: FileType | null) => void;
}

export const AvatarBottomSheet = memo(() => {
  const {onPickImage: _onPickImage} =
    useNavigationParams<AvatarBottomSheetProps>();
  // const [uri, setUri] = useState('');

  const onPickImage = useCallback(
    (value: FileType | null) => {
      _onPickImage(value);
      // setUri(value?.uri || '');
    },
    [_onPickImage],
  );

  const onOpenLib = useCallback(() => {
    File.pickImage({
      multiple: false,
      mediaType: 'photo',
    }).then(value => {
      onPickImage(value[0]);
      goBack();
    });
  }, [onPickImage]);

  const onOpenCamera = useCallback(() => {
    File.takeCamera({
      multiple: false,
      mediaType: 'photo',
    }).then(value => {
      onPickImage?.(value[0]);
      goBack();
    });
  }, [onPickImage]);

  const onDelete = useCallback(() => {
    goBack();
    onPickImage?.(null);
  }, [onPickImage]);

  const {onViewLayout} = useBottomSheetNavigator();

  return (
    <BottomSheetView onLayout={onViewLayout('avatarBottomSheet')}>
      <BottomMenuHeader title={'Select avatar'} onClose={goBack} />
      <SButton source={IC_CAMERA} onPress={onOpenCamera}>
        <STitleButton>Take photo</STitleButton>
      </SButton>
      <SButton source={IC_PHOTO_OUTLINE} onPress={onOpenLib}>
        <STitleButton>Library</STitleButton>
      </SButton>
      {/*{uri ? (*/}
      {/*  <SButton source={IC_TRASH} highlight onPress={onDelete}>*/}
      {/*    <STitleButton highlight>Remove</STitleButton>*/}
      {/*  </SButton>*/}
      {/*) : null}*/}
      <AnimatedBottomSpace />
    </BottomSheetView>
  );
});

const SButton = styled(UIButton).attrs<{highlight?: boolean}>(p => ({
  imageSize: 24,
  imageStyle: {
    tintColor: p.highlight ? p.theme.red1 : p.theme.neutral1,
    marginRight: 12,
  },
}))<{highlight?: boolean}>`
  flex-direction: row;
  align-items: center;
  padding: 12px 16px;
`;

const STitleButton = styled.Text<{highlight?: boolean}>`
  font-size: 16px;
  color: ${p => (p.highlight ? p.theme.red1 : p.theme.neutral1)};
  line-height: 20px;
  font-family: ${Fonts.Regular};
`;
