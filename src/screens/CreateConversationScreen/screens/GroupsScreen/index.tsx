import {memo, useCallback, useMemo} from 'react';
import {
  goBack,
  styled,
  useNavigationParams,
  useUser,
  getUserGroup,
} from '@true/core';
import {
  DynamicHeader,
  ScreenWrapper,
  SearchBar,
  UIButton,
  UIFlashList,
} from '@true/ui';
import {StyleSheet, View} from 'react-native';
import {IC_CLOSE} from '@/assets';
import {GroupRow} from '@/screens/CreateConversationScreen/screens/GroupsScreen/GroupRow';

export interface GroupsScreenProps {
  userId: string | number;
}

const keyExtractor = (item: any, index: number) => `${index}`;

export const GroupsScreen = memo(() => {
  const {userId} = useNavigationParams<GroupsScreenProps>();
  const user = useUser(userId);

  const groupIds = useMemo(() => {
    return (user?.user_groups || []).filter(id => {
      const metaType = getUserGroup(id)?.metatype;

      return metaType === 'group';
    });
  }, [user]);

  const renderItem = useCallback(
    ({item, index}: {item: number | string; index?: number}) => {
      return <GroupRow id={item} key={index} />;
    },
    [],
  );

  return (
    <ScreenWrapper>
      <DynamicHeader
        hideSeparator
        title={'Groups of ' + user?.last_name}
        leftComponent={<View />}
        rightComponent={<SCloseButton onPress={goBack} />}
      />
      <SSearchContainer>
        <SearchBar
          containerStyle={[styles.searchBarInput, {flex: 1}]}
          // onSearchTextChange={onSearchBoxChangeText}
          // autoFocus={true}
          // onEndEditing={onEndEditing}
        />
      </SSearchContainer>
      <UIFlashList
        // ref={ref}
        // renderScrollComponent={ScrollView}
        scrollEventThrottle={100}
        removeClippedSubviews
        data={groupIds}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={{
          flex: 1,
          overflow: 'visible',
        }}
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
      />
    </ScreenWrapper>
  );
});

const SCloseButton = styled(UIButton).attrs(p => ({
  source: IC_CLOSE,
  imageSize: 24,
  imageStyle: {
    tintColor: p.theme.neutral2,
  },
}))`
  padding-right: 16px;
`;

const SSearchContainer = styled.View`
  height: 56px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  margin-bottom: 4px;
`;

const styles = StyleSheet.create({
  searchBarInput: {
    height: 40,
    marginTop: 0,
    marginBottom: 0,
  },
});
