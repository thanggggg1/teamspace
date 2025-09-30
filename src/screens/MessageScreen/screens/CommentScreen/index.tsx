import React, {memo, useEffect, useMemo, useState} from 'react';
import {StyleSheet} from 'react-native';
import {Comment, DynamicHeader, FullScreenWrapper} from '@true/ui';
import {HeaderMessage} from './HeaderMessage';
import {
  Fetch,
  goBack,
  translate,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
} from '@true/core';
import {IMessage, syncMessages} from '@/store/messages';
import {convertMessage} from '@/store/messages/functions';
import {
  navigateMessageScreenByUserId,
  replaceToMainScreen,
} from '@/utils/navigation';
import {useBackHandler} from '@/hooks/useBackHandler';

export interface CommentScreenParams {
  title?: string;
  messageId?: string;
  numberComment?: string;
  domain?: string;
  updateData?: (allIds: string[], numberCmt?: string) => void;
  focus?: boolean;
  canReply?: boolean;
}

export const CommentScreen = memo(function CommentModal() {
  const {
    title: propsTitle,
    domain,
    messageId,
  } = useNavigationParams<CommentScreenParams>();
  const [hid, setHid] = useState('');
  const [token, setToken] = useState('');
  const [title, setTitle] = useState(propsTitle);

  const [{loading, error}, onRefresh] = useAsyncFn(async () => {
    const {
      data: {msg},
    } = await Fetch.postWithToken<{
      msg: IMessage;
    }>('@true/m/ajax/api/message/load/get', {
      id: messageId || '',
    });

    if (msg && messageId !== undefined) {
      setToken(msg?.token || '');
      setHid(msg?.hid || '');
      setTitle(msg.plaintext);
      syncMessages(prev => [
        convertMessage({...prev?.[messageId || 'undefined'], ...msg}),
      ]);
    }
  }, [hid, token, messageId, domain]);

  useEffect(() => {
    onRefresh().then();
  }, [messageId]);

  useAutoToastError(error);

  const renderHeader = useMemo(() => {
    return messageId ? <HeaderMessage messageId={messageId} /> : undefined;
  }, [messageId]);

  useBackHandler();

  return (
    <FullScreenWrapper>
      <Comment.Provider
        isAnimatedKeyboard={false}
        appName={'m'}
        type={'comment'}
        hid={hid || ''}
        token={token || ''}
        onOpenMessage={navigateMessageScreenByUserId}>
        <DynamicHeader
          title={title || translate('Comments')}
          onGoBack={() => goBack() || replaceToMainScreen()}
        />
        <Comment.List ListHeaderComponent={renderHeader} loading={loading} />
        <Comment.Input />
        <Comment.BottomSheet />
      </Comment.Provider>
    </FullScreenWrapper>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderTopWidth: 0.5,
  },
});
