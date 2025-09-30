import {styled, useTheme} from '@true/core';
import {UserAvatar} from '@true/ui';
import React, {memo, useCallback, useMemo} from 'react';
import {navigateToAvatarListBottomSheet} from '@/utils/navigation';

interface Props {
  ids?: (number | string)[];
  maxUsers?: number;
  size: number;
}

export const AttendeeAvatarList = memo(({ids, maxUsers = 6, size}: Props) => {
  if (!ids?.length) return null;

  const theme = useTheme();

  const visibleIds = useMemo(() => ids.slice(0, maxUsers), [ids.length]);

  const count = useMemo(
    () => Math.min(100, Math.max(0, ids.length - maxUsers)).toString(),
    [ids.length, maxUsers],
  );

  const onPress = useCallback(() => {
    navigateToAvatarListBottomSheet({data: ids as string[]});
  }, [ids]);

  return (
    <SContainer
      hitSlop={{
        top: 8,
        bottom: 8,
        left: 8,
        right: 8,
      }}
      onPress={onPress}>
      {visibleIds?.map(id => (
        <SAvatarView disabled={true} size={size} key={id.toString()}>
          <UserAvatar userKey={id || ''} size={size} />
        </SAvatarView>
      ))}
      {count !== '0' && (
        <SView
          size={size}
          style={{
            marginRight: -size / 3,
            borderWidth: 1,
            borderColor: theme.backgroundColor,
            backgroundColor: theme.neutral3,
            zIndex: -1,
          }}>
          <SText style={{fontSize: size / 3, lineHeight: size / 3 + 2}}>
            {count == '100' ? '+99' : `+${count}`}
          </SText>
        </SView>
      )}
    </SContainer>
  );
});

const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`;

const SText = styled.Text`
  color: #fff;
`;

const SView = styled.View<{size: number}>`
  justify-content: center;
  align-items: center;
  background-color: ${p => p.theme.neutral2};
  border-radius: ${p => p.size / 2 + 1}px;
  width: ${p => p.size + 2}px;
  height: ${p => p.size + 2}px;
  margin-left: -${props => props.size / 3}px;
`;

const SAvatarView = styled.TouchableOpacity<{size: number}>`
  margin-left: -${props => props.size / 3}px;
  border-width: 2px;
  border-color: #fff;
  border-radius: ${props => (props.size + 4) / 2};
`;
