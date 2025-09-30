import React, {memo} from 'react';
import FastImage from 'react-native-fast-image';
import {
  ImageRequireSource,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import {styled} from '@true/core';
import {Fonts} from '@true/core';
import {UIBottomButton, UIText} from '@true/ui';
import {globalStyles} from '@inside/utils/globalStyle';
import Metrics from '@inside/assets/Metrics';
import {flatStyles} from '@true/core';
import {IMAGE_EMPTY_SEARCH} from '@true/asset';
import {FlexCenter} from '@inside/utils/helper';

interface EmptySearchProps {
  style?: ViewStyle;
  image: ImageRequireSource;
  size?: number;
  buttons?: IButton[];
  title?: string;
  subTitle?: string;
}

interface IButton extends TouchableOpacityProps {
  title: string;
  onPress?: () => void;
  textColor?: string;
  backgroundColor?: string;
  loading?: boolean;
}

export const EmptySearchView = memo(
  ({style, image, size, title, subTitle, buttons}: EmptySearchProps) => {
    return (
      <SContainer
        style={flatStyles(style, {
          height: (Metrics.screen.height * 2) / 3,
          ...style,
        })}>
        <SImageView>
          <SImage source={image} size={size} />
          {title && <UIText.BodyLarge500>{title}</UIText.BodyLarge500>}
          {subTitle && <SSubText>{subTitle}</SSubText>}
          <STextGrey>Please try again by:</STextGrey>
          <SWhiteBox>
            <FlexCenter>
              <SDot />
              <STextGrey>Check your spelling</STextGrey>
            </FlexCenter>
            <FlexCenter>
              <SDot />
              <STextGrey>Try again by other keywords</STextGrey>
            </FlexCenter>
            <FlexCenter>
              <SDot />
              <STextGrey>Try again with shorter keywords</STextGrey>
            </FlexCenter>
            <FlexCenter>
              <SDot />
              <STextGrey>Try again with more general keywords </STextGrey>
            </FlexCenter>
          </SWhiteBox>
        </SImageView>

        {buttons && buttons.length > 0 && (
          <UIBottomButton
            style={{marginHorizontal: 16, marginTop: 40}}
            // @ts-ignore
            buttons={buttons}
          />
        )}
      </SContainer>
    );
  },
);

interface EmptyViewProps {
  style?: ViewStyle;
  image?: ImageRequireSource;
  size?: number;
  text?: string;
}

export const EmptyView = memo(({image, style, size, text}: EmptyViewProps) => {
  return (
    <SContainer style={flatStyles(style)}>
      <SImage source={image || IMAGE_EMPTY_SEARCH} size={size} />
      <STextBlack style={globalStyles.mt16}>{text || 'No data'}</STextBlack>
    </SContainer>
  );
});

const SContainer = styled.View`
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const SImageView = styled.View`
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 0 16px;
`;

const SImage = styled(FastImage)<{size?: number}>`
  width: ${p => p.size || 120}px;
  height: ${p => p.size || 120}px;
`;

const SSubText = styled.Text`
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;
  font-family: ${Fonts.Regular};
  text-align: center;
  color: ${p => p.theme.neutral2};
`;

const STextBold = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 24px;
  line-height: 32px;
  font-family: ${Fonts.Bold};
  margin-top: 12px;
  margin-bottom: 4px;
`;

const STextBlack = styled(SSubText)`
  font-size: 16px;
  line-height: 24px;
  font-family: ${Fonts.Medium};
`;
const SWhiteBox = styled.View`
  display: flex;
  padding: 12px;
  width: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 4px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.neutral5};
  background-color: #fff;
`;
const SDot = styled.View`
  background-color: ${p => p.theme.neutral2};
  width: 4px;
  height: 4px;
  border-radius: 2px;
  margin: 0 8px;
`;
const STextGrey = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral2};
`;
