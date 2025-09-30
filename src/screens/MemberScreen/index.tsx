import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  LeftModalHeader,
  ScreenWrapper,
  ScrollableTabView,
  SearchBar,
  UIFlashList,
} from '@true/ui';
import {
  AllMemberContent,
  renderItem,
} from '@/screens/MemberScreen/AllMemberContent';
import {
  getUser,
  getUserByQuery,
  normalizeStringForSearch,
  styled,
  useAsyncFn,
  useAutoToastError,
  useUserByQuery,
} from '@true/core';
import {IC_SEARCH_EMPTY_CHANNEL, IMG_COMING_SOON} from '@/assets';
import {LiveEmit} from '@/components/Socket';
import {setOnlineUsersQuery, syncOnlineUsers} from '@/store/onlineUsers';
import {ListEmpty} from '@/components/ListEmpty';

export const MemberScreen = memo(function MemberScreen() {
  const rawUsers = useUserByQuery('allIds');

  const [text, setText] = useState('');

  const users = useMemo(
    () =>
      rawUsers.filter(item => {
        const user = getUser(item);
        if (!user) return false;

        const _text = normalizeStringForSearch(text);
        const name = normalizeStringForSearch(user.name);
        const username = normalizeStringForSearch(user.username);

        return name.indexOf(_text) !== -1 || username.indexOf(_text) !== -1;
      }),
    [text, rawUsers],
  );

  const _syncOnlineUsers = useCallback(async () => {
    const onlineUsers = await LiveEmit.systemGetOnline();

    const onlineIds = onlineUsers.map(item => item.id.toString()).reverse();

    syncOnlineUsers(onlineUsers?.map(item => ({id: item.id, isActive: 1})));
    setOnlineUsersQuery(prev => ({
      ...prev,
      online: onlineIds,
      offline: getUserByQuery('allIds').filter(
        id => onlineIds.indexOf(id.toString()) == -1,
      ),
    }));
  }, []);

  const [{loading, error}, firstLoad] = useAsyncFn(_syncOnlineUsers);
  const [{loading: refreshing, error: refreshError}, refresh] =
    useAsyncFn(_syncOnlineUsers);

  useEffect(() => {
    firstLoad().then();
  }, []);

  useAutoToastError(refreshError);
  useAutoToastError(error);

  return (
    <ScreenWrapper>
      <LeftModalHeader
        title={'Members'}
        hideCloseIcon={true}
        hideSeparator={true}
      />
      <SearchBar
        onSearchTextChange={setText}
        style={{marginVertical: 8, marginHorizontal: 16}}
      />
      <SDivider />
      <UIFlashList
        data={users}
        renderItem={renderItem}
        estimatedItemSize={50}
        onRefresh={refresh}
        refreshing={refreshing}
        refreshable={true}
        keyboardDismissMode={'on-drag'}
        ListEmptyComponent={
          <ListEmpty image={IC_SEARCH_EMPTY_CHANNEL} text={'No user found'} />
        }
      />
    </ScreenWrapper>
  );
});

const SImage = styled.Image`
  align-self: center;
  margin-top: 100px;
  width: 300px;
  height: 300px;
`;

const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral6};
`;
