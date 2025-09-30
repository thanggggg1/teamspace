import React, {memo, useCallback, useRef} from 'react';
import {UIUserPickerProps} from './types';
import {
  IFlashItem,
  MyKeyboardAvoidingView,
  SearchBar,
  UIFlashList,
} from '@true/ui';
import {UserPickerProvider, useUserPicker} from './provider';
import {FlashList} from '@shopify/flash-list';
import {Item} from './components/Item';
import {
  BottomUserRow,
  TopUserRow,
} from '@/components/UIUserPicker/components/BottomUserRow';
import {View} from 'react-native';
import {Fonts, styled} from '@true/core';
import {IMG_NO_DATA} from '@/assets';
import {ReText} from 'react-native-redash';
import {useDerivedValue} from 'react-native-reanimated';

interface UIUserPicker {
  onClearValue: () => void;
}

const _UIUserPicker = memo((props: UIUserPickerProps) => {
  const {type, multiple, isTopUserRow, noBottomSpace} = props;

  const {data, onItemPress, selectedIds, onSearchChange} = useUserPicker();

  const renderItem = useCallback(
    (p: IFlashItem<string>) => {
      return (
        <Item
          type={type}
          {...p}
          onPress={onItemPress}
          selectedIds={selectedIds}
          multiple={multiple}
        />
      );
    },
    [type, onItemPress, selectedIds, multiple],
  );

  const scrollRef = useRef<FlashList<any>>(null);

  const countStr = useDerivedValue(
    () => 'Selected: ' + (selectedIds.value.length || 0).toString(),
    [],
  );

  return (
    <MyKeyboardAvoidingView>
      <View style={{flex: 1}}>
        <SSearchBar onSearchTextChange={onSearchChange} />
        <SDivider />
        {multiple && isTopUserRow ? (
          <TopUserRow
            type={type}
            ids={selectedIds}
            onClearPress={onItemPress}
            onItemPress={id => {
              scrollRef.current?.scrollToItem({item: id, animated: true});
            }}
          />
        ) : null}
        <STitleView>
          <STitle>List users</STitle>
          <SCount text={countStr} />
        </STitleView>
        {!multiple ? (
          <Item
            type={type}
            item={selectedIds.value[0]}
            onPress={onItemPress}
            selectedIds={selectedIds}
            multiple={multiple}
            isHeaderItem={true}
            index={0}
            rawIndex={0}
          />
        ) : null}
        <UIFlashList
          ref={scrollRef}
          data={data}
          renderItem={renderItem}
          estimatedItemSize={50}
          keyboardShouldPersistTaps={'handled'}
          ListEmptyComponent={<SEmptyView source={IMG_NO_DATA} />}
        />
        {multiple && !isTopUserRow ? (
          <BottomUserRow
            type={type}
            ids={selectedIds}
            onClearPress={onItemPress}
            noBottomSpace={noBottomSpace}
            onItemPress={id => {
              scrollRef.current?.scrollToItem({item: id, animated: true});
            }}
          />
        ) : null}
      </View>
    </MyKeyboardAvoidingView>
  );
});

const SEmptyView = styled.Image`
  height: 300px;
  width: 300px;
  justify-self: center;
`;

const SSearchBar = styled(SearchBar)`
  margin: 8px 16px;
`;
const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
`;
const STitleView = styled.View`
  margin: 16px 16px 4px 16px;
  flex-direction: row;
  justify-content: space-between;
`;

const STitle = styled.Text`
  color: ${p => p.theme.neutral1};
  font-family: ${Fonts.Bold};
  font-size: 16px;
  line-height: 24px;
`;

const SCount = styled(ReText)`
  color: ${p => p.theme.neutral2};
  font-size: 14px;
  line-height: 20px;
  margin: 0;
  padding: 0;
  text-align: right;
`;

export const UIUserPicker = memo((props: UIUserPickerProps) => {
  return (
    <UserPickerProvider {...props}>
      <_UIUserPicker {...props} />
    </UserPickerProvider>
  );
});
