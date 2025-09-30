import React, {memo, useCallback} from 'react';
import {styled} from '@true/core';
import {IC_FILLED_BOOKMARK, IC_FILLED_PIN} from '@true/asset';
import {UIText} from '@true/ui';
import {View} from 'react-native';
import {
  openMessageListPinnedScreen,
  openSavedMessageScreen,
} from '@/utils/navigation';

interface Props {
  isPinned: boolean;
  isBookmarked: boolean;
  pinnedUser?: string;
  channelId?: string;
}

export const PinnedView = memo(function PinnedView(props: Props) {
  const {isPinned, isBookmarked, pinnedUser, channelId} = props;

  const openBookmark = useCallback(() => {
    if (channelId) openSavedMessageScreen({channelId});
  }, [channelId]);

  const openPin = useCallback(() => {
    openMessageListPinnedScreen({channelId: channelId as string});
  }, [channelId]);

  return (
    <SContainer>
      {isPinned ? (
        <>
          <Item onPress={openPin} type={'Pinned'} pinnedUser={pinnedUser} />
          <View style={{width: 8}} />
        </>
      ) : null}
      {isBookmarked && !pinnedUser ? (
        <Item onPress={openBookmark} type={'Bookmarked'} />
      ) : null}
    </SContainer>
  );
});

const Item = memo(
  ({
    type,
    onPress,
    pinnedUser,
  }: {
    type: 'Pinned' | 'Bookmarked';
    onPress: () => void;
    pinnedUser?: string;
  }) => {
    return (
      <SItemContainer hitSlop={12} onPress={onPress}>
        <SImage
          source={type == 'Pinned' ? IC_FILLED_PIN : IC_FILLED_BOOKMARK}
        />
        <SText>{type + (pinnedUser ? ' by ' + pinnedUser : '')}</SText>
      </SItemContainer>
    );
  },
);

const SContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;
const SItemContainer = styled.TouchableOpacity`
  flex-direction: row;
  margin-bottom: 4px;
  align-items: center;
`;
const SImage = styled.Image.attrs(p => ({
  tintColor: p.theme.neutral3,
}))`
  height: 16px;
  width: 16px;
`;
const SText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral3};
`;
