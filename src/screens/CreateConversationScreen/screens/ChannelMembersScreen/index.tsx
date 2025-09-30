import {memo, useCallback, useMemo, useState} from 'react';
import {
  DynamicHeader,
  ScreenWrapper,
  SearchBar,
  toBoolean,
  UIButton,
  UIFlashList,
} from '@true/ui';
import {
  getUser,
  goBack,
  styled,
  useMe,
  useNavigationParams,
  useUserByQuery,
} from '@true/core';
import {IC_ADD_USER} from '@/assets';
import {useChannels} from '@/store/channels';
import {EChannelType} from '@/store/channels/types';
import {StyleSheet} from 'react-native';
import {MemberRow} from '@/screens/CreateConversationScreen/screens/ChannelMembersScreen/MemberRow';
import {vietnameseToRawLatin} from '@/utils/string';
import {navigateUserSelectorScreen} from '@/utils/navigation';
import {requestAddChannelMembers} from '@/store/channels/functions';

export interface ChannelMembersScreenProps {
  channelId: string | number;
}

const keyExtractor = (item: any, index: number) => `${index}`;

export const ChannelMembersScreen = memo(() => {
  const {channelId} = useNavigationParams<ChannelMembersScreenProps>();
  const channel = useChannels(channelId as any);
  const me = useMe();
  const allIds = useUserByQuery('allIds');
  const [searchText, setSearchText] = useState('');

  const isPeer = useMemo(() => {
    return channel?.metatype === EChannelType.peer;
  }, [channel]);

  const memberIds = useMemo(() => {
    let ids: any = [];
    let guest = false;
    if (channel?.metatype === EChannelType.company) {
      ids = allIds;
      if (channel?.config?.guest) {
        guest = true;
        // return allIds;
      }

      // ids = allIds
      //   .map(id => {
      //     const user = getUser(id);
      //
      //     if (user?.metatype !== 'guest') {
      //       return id;
      //     }
      //   })
      //   .filter(Boolean);
    } else {
      ids = channel?.followers || [];
    }

    return (ids || [])
      .map((id: string | number) => {
        const user = getUser(id);

        if (guest && user?.metatype !== 'guest') {
          if (searchText) {
            const latinKeyword = vietnameseToRawLatin(searchText);
            const keyword = vietnameseToRawLatin(
              (user?.name || '') + (user?.username || ''),
            );

            if (keyword.includes(latinKeyword)) {
              return id;
            }
          } else {
            return id;
          }
        }

        if (searchText) {
          const latinKeyword = vietnameseToRawLatin(searchText);
          const keyword = vietnameseToRawLatin(
            (user?.name || '') + (user?.username || ''),
          );

          if (keyword.includes(latinKeyword)) {
            return id;
          }
        } else {
          return id;
        }
      })
      .filter(Boolean);
  }, [channel, allIds, searchText]);

  const isAdmin = useMemo(() => {
    if (!channel || !me) {
      return false;
    }
    return (
      channel?.admins?.includes(me?.id) ||
      (channel?.user_id.toString() === me?.id.toString() &&
        channel.admin_mode == 0) ||
      toBoolean(channel.config.mam)
    );
  }, [channel, me]);

  const renderItem = useCallback(
    ({item, index}: {item: number | string; index?: number}) => {
      if (!getUser(item)?.id) return null;
      return <MemberRow id={item} channelId={channelId} key={index} />;
    },
    [channelId],
  );

  const onAdd = useCallback(() => {
    navigateUserSelectorScreen({
      title: 'Members',
      onSelected: async (values: (string | number)[]) => {
        await requestAddChannelMembers({
          id: channelId,
          users: values.join(','),
        });
        goBack();
      },
    });
  }, [channelId]);

  return (
    <ScreenWrapper>
      <DynamicHeader
        title={'Members list'}
        hideSeparator={true}
        rightComponent={
          isAdmin && channel?.metatype !== EChannelType.company && !isPeer ? (
            <SAddButton onPress={onAdd} />
          ) : null
        }
      />

      <SSearchContainer>
        <SearchBar
          containerStyle={[styles.searchBarInput, {flex: 1}]}
          onSearchTextChange={setSearchText}
          // autoFocus={true}
          // onEndEditing={onEndEditing}
        />
      </SSearchContainer>
      <UIFlashList
        // ref={ref}
        // renderScrollComponent={ScrollView}
        scrollEventThrottle={100}
        removeClippedSubviews
        data={memberIds || []}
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

const SAddButton = styled(UIButton).attrs(p => ({
  source: IC_ADD_USER,
  imageSize: 24,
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
    marginHorizontal: 16,
  },
});
