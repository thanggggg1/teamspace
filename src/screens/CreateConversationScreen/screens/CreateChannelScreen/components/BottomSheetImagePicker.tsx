import {RefObject, useCallback} from 'react';
import {File, Fonts, IC_CAMERA, memoForwardRef, styled} from '@true/core';
import {AnimatedBottomSpace, BottomSheetTemplate, UIButton} from '@true/ui';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {IC_PHOTO_OUTLINE, IC_TRASH} from '@/assets';
import ImagePicker from 'react-native-image-crop-picker';
import {SharedValue} from 'react-native-reanimated';

interface Props {
  params: SharedValue<{
    [key: string]: any;
  }>;
  uri: string;
}

export const BottomSheetImagePicker = memoForwardRef(
  ({params, uri}: Props, ref: RefObject<BottomSheetModal>) => {
    const onOpenLib = useCallback(() => {
      ref.current?.dismiss();
      File.pickImage({
        multiple: false,
        mediaType: 'photo',
      }).then(value => {
        params.value = {
          ...params.value,
          file: value[0],
        };
      });
    }, [params]);

    const onOpenCamera = useCallback(() => {
      ref.current?.dismiss();
      File.takeCamera({
        multiple: false,
        mediaType: 'photo',
      }).then(value => {
        params.value = {
          ...params.value,
          file: value[0],
        };
      });
    }, [params]);

    const onDelete = useCallback(() => {
      ref.current?.dismiss();
      params.value = {
        ...params.value,
        file: null,
      };
    }, [params]);

    return (
      <BottomSheetTemplate
        ref={ref}
        title={'Take or add photo'}
        keyName={'image'}
        withDivider>
        <Wrapper>
          <SButton source={IC_CAMERA} onPress={onOpenCamera}>
            <STitleButton>Take photo</STitleButton>
          </SButton>
          <SButton source={IC_PHOTO_OUTLINE} onPress={onOpenLib}>
            <STitleButton>Library</STitleButton>
          </SButton>
          {uri ? (
            <SButton source={IC_TRASH} highlight onPress={onDelete}>
              <STitleButton highlight>Remove</STitleButton>
            </SButton>
          ) : null}
        </Wrapper>
        <AnimatedBottomSpace />
      </BottomSheetTemplate>
    );
  },
);

const Wrapper = styled.View`
  flex: 1;
  padding: 8px 16px;
`;

const SButton = styled(UIButton).attrs<{highlight?: boolean}>(p => ({
  imageSize: 24,
  imageStyle: {
    tintColor: p.highlight ? p.theme.red1 : p.theme.neutral1,
    marginRight: 12,
  },
}))<{highlight?: boolean}>`
  flex-direction: row;
  align-items: center;
  margin-bottom: 16px;
`;

const STitleButton = styled.Text<{highlight?: boolean}>`
  font-size: 16px;
  color: ${p => (p.highlight ? p.theme.red1 : p.theme.neutral1)};
  line-height: 20px;
  font-family: ${Fonts.Regular};
`;
