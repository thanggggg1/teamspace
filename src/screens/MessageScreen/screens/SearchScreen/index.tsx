import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  IMessage,
  setMessagesQuery,
  syncMessages,
  useMessagesByQuery,
} from '@/store/messages';
import {EmptyMessages} from '@/components/EmptyMessage';
import {
  Fetch,
  styled,
  styledValue,
  translate,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
} from '@true/core';
import {ListMessages} from '../../component/ListMessages';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import {
  DynamicHeader,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  SearchBar,
} from '@true/ui';
import {convertMessagesArray} from '@/store/messages/functions';
import {IC_EMPTY_CHANNEL} from '@/assets';

const Container = styled.View`
  flex: 1;
  background-color: ${styledValue.backgroundColor};
`;

const Header = styled.View`
  height: ${56 + getStatusBarHeight()}px;
  padding-top: ${getStatusBarHeight()}px;
  flex-direction: row;
  align-items: center;
`;

const BtnGoback = styled.TouchableOpacity`
  height: 100%;
  padding-left: 16px;
  width: 40px;
  flex-direction: row;
  align-items: center;
`;

export interface SearchMessageScreenProps {
  channelId: string;
}

export const SearchScreen = memo(function SearchMessages() {
  const {channelId} = useNavigationParams<SearchMessageScreenProps>();

  const [searchText, setSearchText] = useState('');
  const messages = useMessagesByQuery(`search_${channelId}_${searchText}`);

  const onRequestFn = useCallback(async () => {
    if (!searchText) return;

    const {
      data: {messages},
    } = await Fetch.postWithToken<{
      messages: IMessage[];
      page_token: string; // number
    }>('@true/m/ajax/api/channel/messages/search', {
      q: searchText,
      id: channelId,
    });
    syncMessages(convertMessagesArray(messages));
    setMessagesQuery(prev => ({
      ...prev,
      [`search_${channelId}_${searchText}`]: messages.map(item => item.id.toString()),
    }));
  }, [searchText, channelId]);

  const [{loading: refreshing, error: refreshError}, refresh] =
    useAsyncFn(onRequestFn);
  const [{loading, error}, firstLoad] = useAsyncFn(onRequestFn);

  useEffect(() => {
    firstLoad().then();
  }, [searchText]);

  const ListEmptyComponent = useMemo(
    () =>
      loading ? null : (
        <EmptyMessages
          image={IC_EMPTY_CHANNEL}
          title={translate(
            !searchText ? 'Please type something' : 'empty_data',
          )}
        />
      ),
    [loading, searchText],
  );

  useAutoToastError(error);
  useAutoToastError(refreshError);

  return (
    <ScreenWrapper>
      <MyKeyboardAvoidingView>
        <DynamicHeader title={'Search messages'} hideSeparator={true} />
        <SView>
          <SearchBar
            placeholder={translate('Enter keyword...')}
            onSearchTextChange={setSearchText}
            autoFocus={true}
          />
        </SView>

        <ListMessages
          messages={messages}
          refresh={refresh}
          loading={loading}
          refreshing={refreshing}
          ListEmptyComponent={ListEmptyComponent}
        />
      </MyKeyboardAvoidingView>
    </ScreenWrapper>
  );
});

const SView = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  margin: 8px 16px;
`;
