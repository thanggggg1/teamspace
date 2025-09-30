import React, {memo, useCallback} from 'react';
import {Fonts, styled} from '@true/core';
import {Icons} from '@true/asset';

const Border = styled.View`
  flex-direction: row;
  margin-bottom: 8px;
  border: 1px solid ${p => p.theme.neutral5};
  border-radius: 8px;
  padding: 0 16px;
  align-items: center;
`;

const STextInput = styled.TextInput.attrs(props => ({
  placeholderTextColor: props.theme.neutral3,
}))`
  flex: 1;
  font-size: 16px;
  color: ${p => p.theme.neutral1};
  margin: 0;
  padding: 12px 2px 12px 0;
  font-family: ${Fonts.Regular};
  line-height: 22px;
`;
export const SimplePollOption = memo(function SimplePollOption({
  index,
  onChange,
  onDelete,
  value,
  autoFocus,
}: {
  value: string;
  index: number;
  onChange: (value: string, index: number) => any;
  onDelete: (index: number) => any;
  autoFocus: boolean;
}) {
  const onDeleteCB = useCallback(() => {
    onDelete && onDelete(index);
  }, [index, onDelete]);

  return (
    <Border>
      <STextInput
        value={value}
        placeholder={index + 1 + '. ' + 'Option name'}
        onChangeText={value1 => {
          onChange(value1, index);
        }}
        autoFocus={autoFocus}
      />
      <BtnClear hitSlop={8} onPress={onDeleteCB}>
        <SIconClose source={Icons.Filled.X_MARK_CIRCLE} />
      </BtnClear>
    </Border>
  );
});

const BtnClear = styled.TouchableOpacity`
  width: 24px;
  height: 24px;
  align-items: flex-end;
  justify-content: center;
`;

const SIconClose = styled.Image`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral3};
`;
