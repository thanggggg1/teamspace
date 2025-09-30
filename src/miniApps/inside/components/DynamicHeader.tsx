import React, {memo, ReactElement, useCallback} from 'react';
import {
  ImageSourcePropType,
  StyleSheet,
  TextProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {styled} from '@true/core';
import {IC_OUTLINED_BACKWARD} from '@true/asset';
import {Fonts, goBack} from '@true/core';

const StyledWrapper = styled.View<{withDivider?: boolean}>`
  background-color: ${p => p.theme.backgroundColor};
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
  position: relative;
  border-bottom-width: ${p => (p.withDivider ? '1px' : 0)};
  border-bottom-color: #ebebeb;
  width: 100%;
`;

export const TitleText = styled.Text<{color?: string}>`
  font-size: 18px;
  color: ${p => p.color || p.theme.grey1};
  text-align: center;
  font-family: ${Fonts.Bold};
`;

const style = StyleSheet.create({
  middleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: '100%',
  },
  icon: {
    width: 24,
    height: 24,
    paddingHorizontal: 16,
    marginRight: 12,
  },
  rightBtn: {
    width: 60,
    height: '100%',
    paddingRight: 16,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
});

const BtnBack = styled.TouchableOpacity`
  width: 60px;
  height: 100%;
  justify-content: center;
  padding-left: 16px;
`;

const IconBack = styled.Image`
  width: 24px;
  height: 24px;
  tint-color: ${p => p.theme.grey2};
`;

const RightView = styled.View`
  width: 60px;
  height: 100%;
  flex-direction: row;
  align-items: center;
`;
interface Props {
  renderLeftComponent?: ReactElement | null;
  renderMiddleComponent?: ReactElement | null;
  renderRightComponent?: ReactElement | null;
  title?: string;
  titleProps?: TextProps;
  withDivider?: boolean;
  icon?: ImageSourcePropType;
  contentContainerStyle?: ViewStyle;
  onBack?: () => void;
}

export const DynamicHeader = memo(function DynamicHeader(props: Props) {
  const {
    renderLeftComponent,
    renderMiddleComponent,
    renderRightComponent,
    title,
    titleProps = {},
    withDivider = true,
    icon,
    contentContainerStyle,
    onBack,
  } = props;

  const sRenderLeftComponent = useCallback(() => {
    return renderLeftComponent ? (
      renderLeftComponent
    ) : (
      <BtnBack onPress={onBack || goBack}>
        <IconBack source={icon || IC_OUTLINED_BACKWARD} />
      </BtnBack>
    );
  }, [renderLeftComponent, onBack, icon]);

  const sRenderMiddleComponent = useCallback(() => {
    if (title) {
      return (
        <TitleText {...titleProps} numberOfLines={1}>
          {title}
        </TitleText>
      );
    }

    return renderMiddleComponent ? renderMiddleComponent : null;
  }, [renderMiddleComponent, title, titleProps]);

  const sRenderRightComponent = useCallback(() => {
    return renderRightComponent ? renderRightComponent : <RightView />;
  }, [renderRightComponent]);

  return (
    <>
      <StyledWrapper withDivider={withDivider} style={contentContainerStyle}>
        {sRenderLeftComponent()}
        <View style={style.middleWrapper}>{sRenderMiddleComponent()}</View>
        {sRenderRightComponent()}
      </StyledWrapper>
    </>
  );
});

export const DynamicHeaderModal = memo(
  ({
    renderLeftComponent,
    renderMiddleComponent,
    renderRightComponent,
    title,
    titleProps = {},
    withDivider = true,
    icon,
    iconRight,
    rightPress,
    contentContainerStyle,
  }: {
    renderLeftComponent?: ReactElement | null;
    renderMiddleComponent?: ReactElement | null;
    renderRightComponent?: ReactElement | null;
    title?: string;
    titleProps?: TextProps;
    withDivider?: boolean;
    icon?: ImageSourcePropType;
    iconRight?: ImageSourcePropType;
    rightPress?: () => void;
    contentContainerStyle?: ViewStyle;
  }) => {
    const sRenderLeftComponent = useCallback(() => {
      return renderLeftComponent ? (
        renderLeftComponent
      ) : icon ? (
        <BtnBack onPress={goBack}>
          <IconBack source={icon} />
        </BtnBack>
      ) : (
        <BtnBack />
      );
    }, [renderLeftComponent, icon]);

    const sRenderMiddleComponent = useCallback(() => {
      if (title) {
        return (
          <TitleText {...titleProps} numberOfLines={1}>
            {title}
          </TitleText>
        );
      }

      return renderMiddleComponent ? renderMiddleComponent : null;
    }, [renderMiddleComponent, title, titleProps]);

    const sRenderRightComponent = useCallback(() => {
      return renderRightComponent ? (
        renderRightComponent
      ) : iconRight ? (
        <TouchableOpacity style={style.rightBtn} onPress={rightPress}>
          <IconBack source={iconRight} />
        </TouchableOpacity>
      ) : (
        <BtnBack />
      );
    }, [renderRightComponent]);

    return (
      <>
        <StyledWrapper withDivider={withDivider} style={contentContainerStyle}>
          {sRenderLeftComponent()}
          <View style={style.middleWrapper}>{sRenderMiddleComponent()}</View>
          {sRenderRightComponent()}
        </StyledWrapper>
      </>
    );
  },
);
