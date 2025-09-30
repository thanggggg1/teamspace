import React, {memo, ReactElement} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import {styled, styledValue} from '@true/core';

const Wrapper = styled.View`
  height: 56px;
  width: 100%;
  //flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
`;

const Text = styled.Text`
  color: ${styledValue.neutral1};
  font-size: 14px;
  padding-bottom: 1px;
  width: ${(Dimensions.get('window').width * 0.9 - 16) / 4}px;
  text-align: center;
`;

export const Action = memo(
  ({
    icon,
    text,
    textStyle,
    loading,
    ...props
  }: {
    icon: ReactElement;
    text: string;
    textStyle?: TextStyle;
    loading?: boolean;
  } & TouchableOpacityProps) => {
    return (
      <TouchableOpacity activeOpacity={0.7} {...props}>
        <Wrapper>
          {loading ? (
            <ActivityIndicator style={{height: 24, width: 24}} />
          ) : (
            icon
          )}
          <Text numberOfLines={1} style={textStyle}>
            {text}
          </Text>
        </Wrapper>
      </TouchableOpacity>
    );
  },
);

export default Action;
