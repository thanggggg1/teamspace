import React, {memo, useEffect, useRef} from 'react';
import { styled } from '@true/core';
import {TextInput, TextInputProps, ViewProps} from 'react-native';
import {SearchBar} from "@true/ui";

const Wrapper = styled.View`
  height: 56px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  margin-bottom: 4px;
`;

export interface DynamicSearchBarProps extends TextInputProps {
  wrapperProps?: ViewProps;
}

export const DynamicSearchBar = memo(function DynamicSearchBar2({
   wrapperProps,
   ...props
 }: DynamicSearchBarProps) {

  const inputRef = useRef<TextInput>(null);


  useEffect(() => {
    if (props.autoFocus) {
      inputRef.current?.focus();
    }
  }, [props.autoFocus]);

  return (
    <Wrapper {...wrapperProps}>
      <SearchBar
        onSearchTextChange={props.onChangeText}
      />
    </Wrapper>
  );
});

