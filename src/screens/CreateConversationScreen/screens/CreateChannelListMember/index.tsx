import {memo, useCallback, useMemo, useState} from 'react';
import {ScreenWrapper, UIFlashList, UIText} from '@true/ui';
import {Platform, StyleSheet} from 'react-native';
import {styled, useMounted, useUsersByKeyword} from '@true/core';
import MemberCell from '@/components/Member/MemberCell';
import {
  runOnJS,
  SharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';
import {IC_SEARCH_EMPTY_CHANNEL} from '@/assets';

const keyExtractor = (item: any, index: number) => `${index}`;

interface Props {
  searchTextValue: SharedValue<string>;
  Header: JSX.Element;
}
export const CreateChannelListMember = memo(
  ({searchTextValue, Header}: Props) => {
    const [searchText, setSearchText] = useState('');

    useAnimatedReaction(
      () => searchTextValue.value,
      value => {
        runOnJS(setSearchText)(value);
      },
      [],
    );

    const users = useUsersByKeyword(searchText, {includingMe: false});
    const sortedMembers = useMemo(() => {
      const list = [...users].map(user => user.id);
      if (!list.length) return ['empty'];
      return list;
    }, [users]);

    const renderItem = useCallback(
      ({item, index}: {item: number | string; index?: number}) => {
        if (index === 0) {
          return (
            <STitleView>
              <STitle>Direct message</STitle>
            </STitleView>
          );
        }

        if (item === 'empty') {
          return (
            <SEmptyView>
              <SEmptyImage source={IC_SEARCH_EMPTY_CHANNEL} />
              <SEmptyText>User not found</SEmptyText>
            </SEmptyView>
          );
        }

        return (
          // <SItemContainer>
          <MemberCell userId={item} key={index} />
          // </SItemContainer>
        );
      },
      [],
    );

    const mounted = useMounted(1, Platform.OS !== 'android');

    return (
      <ScreenWrapper>
        {mounted ? (
          <UIFlashList
            scrollEventThrottle={100}
            removeClippedSubviews
            nestedScrollEnabled
            data={['header', ...sortedMembers]}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            ListHeaderComponent={Header}
            stickyHeaderIndices={[0]}
          />
        ) : null}
      </ScreenWrapper>
    );
  },
);

const SSearchContainer = styled.View`
  height: 56px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  margin-bottom: 4px;
`;

const SItemContainer = styled.View`
  padding: 0 16px;
`;

const STitleView = styled.View`
  padding: 4px 16px;
  background-color: ${p => p.theme.backgroundColor};
`;

const STitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;

const styles = StyleSheet.create({
  searchBarInput: {
    height: 40,
    marginTop: 0,
    marginBottom: 0,
  },
});

const SEmptyView = styled.View`
  align-items: center;
  padding-top: 50px;
`;

const SEmptyText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 16px;
  line-height: 24px;
`;
const SEmptyImage = styled.Image`
  width: 120px;
  height: 120px;
`;
