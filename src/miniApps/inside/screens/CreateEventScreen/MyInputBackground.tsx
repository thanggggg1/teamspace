import {memo, useCallback, useMemo, useState} from 'react';
import {Fonts, styled} from '@true/core';
import {openCameraRollScreen} from '@inside/utils';
import {ImageDTO} from '@inside/components/CameraRollPicker/useGallery';
import {Icons} from '@true/asset';
import {BG_TEMPLATE} from '@inside/components/PostThumbnail/type';
import {getTemplateImage} from '@inside/services/BgTemplateService';
import {SharedValue} from 'react-native-reanimated';

interface MyInputLogoProps {
  onSelectedImage: (image: ImageDTO) => void;
  image: string | undefined;
}

export const MyInputBackground = memo(function (props: MyInputLogoProps) {
  const {onSelectedImage, image} = props;
  const [imageUri, setImageUri] = useState('');

  const onSelect = useCallback(
    (image: ImageDTO) => {
      setImageUri(image.url);
      onSelectedImage(image);
    },
    [onSelectedImage],
  );
  const onPress = useCallback(() => {
    openCameraRollScreen({
      onSubmit: onSelect,
    });
  }, []);

  const source = useMemo(() => {
    const _image = imageUri ? imageUri : image;

    return Object.values(BG_TEMPLATE).includes(_image as BG_TEMPLATE)
      ? getTemplateImage(_image as BG_TEMPLATE)
      : {uri: _image};
  }, [imageUri, image]);

  return (
    <SContainer>
      <STitle>Background</STitle>
      <SBackgroundWrapper resizeMode={'cover'} source={source}>
        {imageUri || image ? (
          <SButtonAction hasImage={imageUri || image} onPress={onPress}>
            <STextAction hasImage={imageUri || image}>Change</STextAction>
          </SButtonAction>
        ) : (
          <>
            <SIconPhoto>
              <SImageGallery source={Icons.Outlined.PHOTO} />
              <SText>Upload your background</SText>
            </SIconPhoto>
            <SButtonAction hasImage={imageUri || image} onPress={onPress}>
              <STextAction>Choose file</STextAction>
            </SButtonAction>
          </>
        )}
      </SBackgroundWrapper>
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity`
  justify-content: center;
  border-radius: 4px;
  border: 1px solid #ebebeb;
  padding: 0 16px 12px 16px;
`;

const STitle = styled.Text`
  font-family: ${Fonts.Regular};
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.theme.neutral2};
  margin-top: 8px;
  margin-bottom: 4px;
`;

const SBackgroundWrapper = styled.ImageBackground`
  background-color: ${p => p.theme.neutral9};
  min-height: 180px;
  border-radius: 8px;
`;

const SText = styled.Text`
  font-family: ${Fonts.Regular};
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.theme.neutral2};
`;

const SButtonAction = styled.TouchableOpacity<{hasImage?: string}>`
  width: 120px;
  height: 40px;
  padding: 4px 16px;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: ${p => (p.hasImage ? 'rgba(0, 0, 0, 0.65)' : '#EAEAEA')};
  margin-top: ${p => (p.hasImage ? 68 : 12)}px;
  align-self: center;
`;
const SIconPhoto = styled.View`
  align-items: center;
  justify-content: center;
  margin-right: 4px;
  margin-top: 36px;
`;
const SImageGallery = styled.Image`
  width: 32px;
  height: 32px;
  tint-color: ${p => p.theme.neutral2};
`;
const STextAction = styled.Text<{hasImage?: string}>`
  font-family: ${Fonts.Medium};
  font-size: 14px;
  line-height: 24px;
  color: ${p => (p.hasImage ? p.theme.white : p.theme.neutral2)};
`;
