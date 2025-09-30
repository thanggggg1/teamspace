import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import { styled, useAsyncFn, translate, useNavigationParams, useAutoToastError } from "@true/core";
import {ToastAndroid} from 'react-native';
import {
  fetchBookmarksMessages,
  savedMessagesQueryBuilder,
} from '@/store/messages/functions';
import {useMessagesByQuery} from '@/store/messages';
import {ListMessages} from '../component/ListMessages';
import {DynamicHeader, MyKeyboardAvoidingView} from '@true/ui';
import {EmptyMessages} from '@/components/EmptyMessage';
import {SearchBar} from '@true/ui';

const Wrapper = styled.View`
  flex: 1;
  background-color: ${props => props.theme.backgroundColor};
`;

export interface SavedMessageScreenProps {
  channelId: string;
}

export const SavedMessageScreen = memo(() => {
  const {channelId} = useNavigationParams<SavedMessageScreenProps>();
  const [searchKeyword, setSearchKeyword] = useState('');
  const allMessages = useMessagesByQuery(
    savedMessagesQueryBuilder({channelId, query: ''}),
  );
  const _messages = useMessagesByQuery(
    savedMessagesQueryBuilder({channelId, query: searchKeyword}),
  );

  // Just in case when user un pin in this page,
  const messages = useMemo(() => {
    return _messages;
  }, [_messages]);

  const onRequestFn = useCallback(async () => {
    try {
      await fetchBookmarksMessages({
        channelId,
        keyword: searchKeyword,
      });
    } catch (e: any) {
      console.log(e);
      ToastAndroid.show(e?.message || 'Unknown error', ToastAndroid.SHORT);
      throw e;
    }
  }, [channelId, searchKeyword]);

  const [{loading: refreshing, error: refreshError}, refresh] =
    useAsyncFn(onRequestFn);
  const [{loading, error}, firstLoad] = useAsyncFn(onRequestFn);

  useEffect(() => {
    firstLoad();
  }, [searchKeyword]);

  const title = useMemo(() => {
    let output = translate('Saved messages');
    if (allMessages.length) {
      output += ` (${allMessages.length})`;
    }
    return output;
  }, [allMessages]);

  const ListEmptyComponent = useMemo(
    () =>
      loading ? null : (
        <EmptyMessages
          image={require('@/assets/empty/no-saved.png')}
          title={translate('No saved messages')}
        />
      ),
    [loading],
  );

  useAutoToastError(error);
  useAutoToastError(refreshError);

  return (
    <Wrapper>
      <MyKeyboardAvoidingView>
        <DynamicHeader title={title} hideSeparator={true} />

        <SSearchBar onSearchTextChange={setSearchKeyword} />

        <ListMessages
          messages={messages}
          loading={loading}
          refreshing={refreshing}
          refresh={refresh}
          ListEmptyComponent={ListEmptyComponent}
        />
      </MyKeyboardAvoidingView>
    </Wrapper>
  );
});

const SSearchBar = styled(SearchBar)`
  margin: 8px 16px;
`;
