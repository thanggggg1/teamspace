import React, {memo} from 'react';
import {styled} from '@true/core';
import {TouchableOpacityProps} from 'react-native';

interface Props extends TouchableOpacityProps {
  icon: any;
  title: string;
  color?: string;
}

export const ActionButton = memo((props: Props) => {
  const {icon, title, color, ...rest} = props;

  return (
    <SContainer {...rest}>
      <SIcon color={color} source={icon} />
      <SText color={color}>{title}</SText>
    </SContainer>
  );
});

const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  padding: 16px;
  align-items: center;
  background-color: ${p => p.theme.backgroundColor};
`;
const SIcon = styled.Image<{color?: string}>`
  width: 24px;
  height: 24px;
  tint-color: ${p => p.color || p.theme.neutral1};
`;

const SText = styled.Text<{color?: string}>`
  font-size: 16px;
  line-height: 22px;
  margin-left: 16px;
  flex: 1;
  color: ${p => p.color || p.theme.neutral1};
`;
