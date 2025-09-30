import React, {memo, useCallback, useRef} from 'react';
import {Fonts, interactManager, styled} from '@true/core';
import {UITextInput} from '@true/ui';
import {Icons} from '@true/asset';
import {
  AnimatedCollapseItem,
  AnimatedCollapseItemMethod,
} from '@inside/components/AnimatedCollapseList/AnimatedCollapseItem';
import {useWorkletCallback} from 'react-native-reanimated';

export const SimplePollOption = memo(function SimplePollOption({
  index,
  onChange,
  onDelete,
  value,
  autoFocus,
  isMultipleSelection,
  id,
}: {
  value: string;
  id: string;
  index: number;
  onChange: (value: string, id: string) => any;
  onDelete: (id: string) => any;
  autoFocus: boolean;
  isMultipleSelection: boolean;
}) {
  const refItem = useRef<AnimatedCollapseItemMethod | null>(null);
  const onDeleteCB = useCallback(() => {
    onDelete && onDelete(id);
  }, [id, onDelete]);

  const _onRemove = useWorkletCallback(async () => {
    interactManager(async () => {
      refItem?.current?.remove();
    }, 100);
  }, []);

  const onChangeText = useCallback(
    (value1: string) => {
      onChange && onChange(value1, id);
    },
    [onChange, id],
  );

  return (
    <AnimatedCollapseItem ref={refItem} onRemoveItem={onDeleteCB}>
      <Border>
        <BtnSelect isMultipleSelection={isMultipleSelection} />
        <ViewInput>
          <STextInput
            value={value}
            placeholder={index + 1 + '. ' + 'Option name'}
            onChangeText={onChangeText}
            autoFocus={autoFocus}
          />
          <BtnClear onPress={_onRemove}>
            <SIconClose source={Icons.Filled.X_MARK_CIRCLE} />
          </BtnClear>
        </ViewInput>
      </Border>
    </AnimatedCollapseItem>
  );
});

const BtnClear = styled.TouchableOpacity`
  width: 24px;
  height: 24px;
  align-items: flex-end;
  justify-content: center;
`;

const Border = styled.View`
  flex-direction: row;
  margin-top: 8px;
  border: 1px solid #ebebeb;
  border-radius: 8px;
  padding: 16px;
  align-items: center;
`;

const ViewInput = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  align-items: center;
  flex: 1;
  flex-direction: row;
  justify-content: space-between;
`;

const STextInput = styled.TextInput.attrs(props => ({
  placeholderTextColor: props.theme.grey4,
}))`
  flex: 1;
  font-size: 14px;
  color: ${p => p.theme.neutral1};
  margin: 0;
  font-family: ${Fonts.Regular};
  line-height: 20px;
  padding-bottom: 4px;
  justify-content: center;
  align-self: center;
  align-items: center;
`;

const BtnSelect = styled.View<{isMultipleSelection?: boolean}>`
  width: 20px;
  height: 20px;
  border-radius: ${p => (p.isMultipleSelection ? 4 : 24)}px;
  border-color: ${p => p.theme.neutral2};
  border-width: 1px;
  margin-right: 8px;
`;

const SIconClose = styled.Image`
  width: 24px;
  height: 24px;
  tint-color: ${p => p.theme.neutral3};
`;
