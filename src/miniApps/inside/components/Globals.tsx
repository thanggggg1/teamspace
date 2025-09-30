import { Colors } from "@true/core";
import {styled} from "@true/core";

export const Icon = styled.Image<{ size?: number, color?: string }>`
  width: ${p => (p.size || 24)}px;
  height: ${p => (p.size || 24)}px;
  tint-color: ${p => p.color || p.theme.grey1}
`;

export const IconGrey2 = styled(Icon)`
  tint-color: ${p => p.color || p.theme.grey2}
`;

export const IconGrey3 = styled(Icon)`
  tint-color: ${p => p.color || p.theme.grey3}
`;

export const IconGrey4 = styled(Icon)`
  tint-color: ${p => p.color || p.theme.grey4}
`;

export const IconGrey5 = styled(Icon)`
  tint-color: ${p => p.color || p.theme.grey5}
`;

export const Container = styled.View`
  flex: 1;
  background-color: ${p=>p.theme.backgroundColor};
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
