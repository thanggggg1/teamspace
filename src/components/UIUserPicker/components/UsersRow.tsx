import {styled, useTheme} from '@true/core';
import React, {memo, useMemo, useState} from 'react';
import Animated, {
  runOnJS,
  SharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';
import {UserAvatarItem} from './UserAvatarItem';
import {ReText} from 'react-native-redash';
import {CONTENT_FONT_SIZE, CONTENT_LINE_HEIGHT} from '../constant';
import {Platform, TouchableOpacity, ViewStyle} from 'react-native';
import {ClearIcon} from './ClearIcon';

interface Props {
  ids: SharedValue<string[]>;
  maxUsers?: number;
  size: number;
  isSticky?: boolean;
  type: 'user' | 'group';
  placeholder?: string;
  hasClearBtn?: boolean;
  onClearPress?: (id: string) => void;
  onItemPress?: (id: string) => void;
}

export const UsersRow = memo(
  ({
    ids: propsIds,
    maxUsers,
    size,
    isSticky,
    type,
    placeholder,
    hasClearBtn,
    onClearPress,
    onItemPress,
  }: Props) => {
    const [ids, _setIds] = useState(propsIds.value || []);

    useAnimatedReaction(
      () => propsIds.value,
      _ids => {
        runOnJS(_setIds)(_ids);
      },
      [],
    );

    const theme = useTheme();

    const visibleIds = useMemo(
      () => (maxUsers ? ids.slice(0, maxUsers) : ids),
      [ids],
    );

    const count = useMemo(
      () =>
        maxUsers
          ? Math.min(100, Math.max(0, ids.length - maxUsers)).toString()
          : '',
      [ids.length, maxUsers],
    );

    if (!ids?.length && placeholder)
      return <SPlaceholder text={'' as any} placeholder={placeholder} />;

    return (
      <SContainer
        hitSlop={{
          top: 8,
          bottom: 8,
          left: 8,
          right: 8,
        }}>
        {visibleIds?.map(id => (
          <Item
            onItemPress={onItemPress}
            onClearPress={onClearPress}
            style={{marginRight: isSticky ? -size / 3 : size / 3}}
            size={size}
            type={type}
            id={id}
            hasClearBtn={hasClearBtn}
          />
        ))}
        {count && count !== '0' && (
          <SView
            size={size}
            style={{
              marginRight: isSticky ? -size / 3 : size / 3,
              borderWidth: 1,
              borderColor: theme.backgroundColor,
            }}>
            <SText style={{fontSize: size / 3, lineHeight: size / 3 + 2}}>
              {count == '100' ? '+99' : count}
            </SText>
          </SView>
        )}
      </SContainer>
    );
  },
);

const Item = memo(
  ({
    id,
    size,
    type,
    hasClearBtn,
    onClearPress,
    onItemPress,
    style,
  }: {
    id: string;
    size: number;
    type: 'user' | 'group';
    hasClearBtn?: boolean;
    onClearPress?: (id: string) => void;
    onItemPress?: (id: string) => void;
    style?: ViewStyle[] | ViewStyle;
  }) => {
    return (
      <Animated.View style={style as any}>
        <TouchableOpacity
          disabled={!onItemPress}
          onPress={() => onItemPress?.(id)}>
          <UserAvatarItem id={id} size={size} type={type} />
        </TouchableOpacity>
        {hasClearBtn ? (
          <ClearIcon
            onPress={() => onClearPress?.(id)}
            size={(size * 14) / 40}
            style={{position: 'absolute', right: 0}}
          />
        ) : null}
      </Animated.View>
    );
  },
);

// const S;

const SContainer = styled.View`
  flex-direction: row;
  margin-top: 4px;
  margin-bottom: ${Platform.OS == 'android' ? 0 : -4}px;
`;

const SText = styled.Text`
  color: ${p => p.theme.backgroundColor};
`;

const SView = styled.View<{size: number}>`
  justify-content: center;
  align-items: center;
  background-color: ${p => p.theme.neutral2};
  border-radius: ${p => p.size / 2}px;
  width: ${p => p.size}px;
  height: ${p => p.size}px;
`;

const SPlaceholder = styled(ReText).attrs(p => ({
  placeholderTextColor: p.theme.neutral3,
}))`
  color: ${p => p.theme.neutral3};
  font-size: ${CONTENT_FONT_SIZE}px;
  line-height: ${CONTENT_LINE_HEIGHT}px;
  padding: 0;
`;
