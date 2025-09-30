import React, {memo, useCallback, useMemo} from 'react';
import {ScrollableTabView, SingleTabView, UIText, UserAvatar} from '@true/ui';
import {LiveEmit} from '@/components/Socket';
import {
  Colors,
  getUser,
  getUserByQuery,
  styled,
  useTheme,
  useUser,
  useUserByQuery,
} from '@true/core';
import {
  getOnlineUsersByQuery,
  setOnlineUsersQuery,
  syncOnlineUsers,
  useOnlineUser,
  useOnlineUsersByQuery,
} from '@/store/onlineUsers';
import {openProfileModal} from '@/utils/navigation';
import {ListEmpty} from '@/components/ListEmpty';
import {IC_EMPTY_CHANNEL, IC_SEARCH_EMPTY_CHANNEL} from '@/assets';

export const AllMemberContent = memo(function AllMemberContent(props: any) {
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

  return (
    <SingleTabView.Provider
      {...props}
      loadMorable={false}
      renderItem={renderItem}
      ListEmptyComponent={
        <ListEmpty image={IC_SEARCH_EMPTY_CHANNEL} text={'No user found'} />
      }
      tabs={[
        {
          title: 'All',
          content: p => (
            <SingleTabView.List
              {...p}
              requestFn={async () => {}}
              tab={'allIds'}
              useItemByQuery={useUserByQuery}
              getItemByQuery={getUserByQuery}
            />
          ),
        },
        {
          title: 'Online',
          content: p => (
            <SingleTabView.List
              {...p}
              requestFn={_syncOnlineUsers}
              tab={'online'}
              useItemByQuery={useOnlineUsersByQuery}
              getItemByQuery={getOnlineUsersByQuery}
            />
          ),
        },
        {
          title: 'Offline',
          content: p => (
            <SingleTabView.List
              {...p}
              requestFn={_syncOnlineUsers}
              tab={'offline'}
              useItemByQuery={useOnlineUsersByQuery}
              getItemByQuery={getOnlineUsersByQuery}
            />
          ),
        },
        {
          title: 'Guest',
          content: p => (
            <SingleTabView.List
              {...p}
              requestFn={async () => {}}
              tab={'guestId'}
              useItemByQuery={useUserByQuery}
              getItemByQuery={getUserByQuery}
            />
          ),
        },
      ]}>
      <SingleTabView.TabBar hideSeparator={true} />
      <SingleTabView.Content />
    </SingleTabView.Provider>
  );
});

export const renderItem = ({item}: {item: number | string}) => {
  return <Item id={item} />;
};

const Item = memo(function MemberItem({id}: {id: string | number}) {
  // const user = useMemo(() => getUser(id), [id]);
  const user = useUser(id);

  const onlineUser = useOnlineUser(id as any);

  const isActive = useMemo(() => onlineUser?.isActive, [onlineUser?.isActive]);

  const onPress = useCallback(() => {
    openProfileModal({id});
  }, [id]);

  const theme = useTheme();

  return (
    <SItemContainer onPress={onPress}>
      <SAvaView>
        <UserAvatar size={40} userKey={id} />
        <SStatus
          style={{backgroundColor: isActive ? Colors.green1 : theme.neutral7}}
        />
      </SAvaView>

      <STextView>
        <SText numberOfLines={1}>{user?.name}</SText>
        <SSubText numberOfLines={1}>{user?.title}</SSubText>
      </STextView>
    </SItemContainer>
  );
});

const SItemContainer = styled.TouchableOpacity`
  flex-direction: row;
  padding: 0 16px;
  align-items: center;
`;
const STextView = styled.View`
  flex: 1;
  margin-left: 12px;
  padding: 12px 0;
  border-bottom-width: 1px;
  border-color: ${p => p.theme.neutral6};
`;

const SText = styled(UIText.BodyMedium500)`
  color: ${p => p.theme.neutral1};
  flex: 1;
`;
const SSubText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
  flex: 1;
`;

const SAvaView = styled.View`
  height: 40px;
  width: 40px;
`;

const SStatus = styled.View`
  border-color: ${p => p.theme.backgroundColor};
  border-width: 1.5px;
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 6px;
  bottom: 0;
  right: 0;
`;
