import {Colors, styledValue} from "@true/core";
import {styled} from "@true/core";

export const Icon = styled.Image<{ size?: number, color?: string }>`
  width: ${p => (p.size || 24)}px;
  height: ${p => (p.size || 24)}px;
  tint-color: ${p => p.color || styledValue.neutral1}
`;

export const IconGrey2 = styled(Icon)`
  tint-color: ${p => p.color || styledValue.neutral2}
`;

export const IconGrey3 = styled(Icon)`
  tint-color: ${p => p.color || styledValue.neutral3}
`;

export const IconGrey4 = styled(Icon)`
  tint-color: ${p => p.color || styledValue.neutral6}
`;

export const IconGrey5 = styled(Icon)`
  tint-color: ${p => p.color || styledValue.neutral5}
`;

export const Container = styled.View`
  flex: 1;
  background-color: ${styledValue.backgroundColor};
`;

export const ContentContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const RequireText = styled.Text`
  color: ${Colors.red1}
`;

export const ActivityIndicatorPrimary = styled.ActivityIndicator.attrs(props => ({
    color: props.theme.primaryColor
}))``;
