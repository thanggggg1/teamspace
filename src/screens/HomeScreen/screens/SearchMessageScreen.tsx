import React, {memo, useCallback, useState} from 'react';
import {Fonts, goBack, normalizeStringForSearch, styled} from '@true/core';
import {AnimatedStatusBar, ScreenWrapper, SearchBar, UIButton} from '@true/ui';
import Animated from 'react-native-reanimated';
import {ChannelList} from '@/screens/HomeScreen/ChannelList';
import {getChannels} from '@/store/channels';

export const SearchMessageScreen = memo(() => {
  const [text, setText] = useState('');
  /* set data based on search text */
  const searchedChannel = useCallback(
    (prev: (string | number)[]) => {
      if (!text) return [];

      return (prev || []).filter(
        item =>
          normalizeStringForSearch(
            getChannels(item as string)?.name || '',
          ).indexOf(text) != -1,
      );
    },
    [text],
  );

  return (
    <ScreenWrapper>
      <Header onSearchTextChange={setText} />
      <ChannelList setData={searchedChannel} isSearch={true} />
    </ScreenWrapper>
  );
});

export const Header = memo(
  ({onSearchTextChange}: {onSearchTextChange?: (text: string) => void}) => {
    return (
      <SHeaderContainer>
        <AnimatedStatusBar />
        <SRowView>
          <SSearchView sharedTransitionTag={'search_home'}>
            <SSearchBar
              autoFocus={true}
              onSearchTextChange={onSearchTextChange}
              placeholder={'Search for conversations'}
            />
          </SSearchView>
          <SButton title={'Cancel'} onPress={goBack} />
        </SRowView>
      </SHeaderContainer>
    );
  },
);

const SHeaderContainer = styled.View`
  padding-top: 8px;
  border-bottom-width: 1px;
  border-color: ${p => p.theme.neutral4};
`;

const SSearchBar = styled(SearchBar).attrs(p => ({
  containerStyle: {
    flex: 1,
  },
}))``;

const SRowView = styled.View`
  flex-direction: row;
`;

const SButton = styled(UIButton).attrs(p => ({
  textStyle: {
    fontFamily: Fonts.Medium,
    color: p.theme.neutral2,
  },
}))`
  margin-right: 16px;
  align-items: center;
  justify-content: center;
`;

const SSearchView = styled(Animated.View)`
  flex: 1;
  height: 40px;
  margin-horizontal: 16;
  margin-vertical: 8;
`;
