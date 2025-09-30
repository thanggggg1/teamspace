import React, {memo, useMemo} from 'react';
import styled from 'styled-components/native';
import {FlatListProps, StyleSheet, View} from 'react-native';
import {EmptyMessages} from '@/components/EmptyMessage';
import {AnimatedBottomSpace, IFlashItem, UIFlashList} from '@true/ui';
import { IMessage, useMessages } from "@/store/messages";
import MessageContent from '@/components/Message/MessageContent';
import {translate} from '@true/core';
import {LoadingView} from '@/screens/MessageScreen/screens/ChannelFileScreen/ChannelFiles/ImagesPage';

interface ListMessagesProps extends Partial<FlatListProps<any>> {
  messages: string[];
  refresh?: () => Promise<any>;
  loading?: boolean;
  refreshing?: boolean;
}

export const ListMessages = memo(function ListMessages({
  messages,
  refresh,
  refreshing,
  loading,
  ...props
}: ListMessagesProps) {
  // const ListEmpty = useMemo(
  //   () =>
  //     !loadError ? <EmptyMessages title={translate('Empty data')} /> : null,
  //   [loadError, refresh],
  // );

  const data = useMemo(() => {
    return messages.map(
      (message, index) => `${message}___${messages[index + 1] || ''}`,
    );
  }, [messages]);

  return (
    <View style={{flex: 1}}>
      {loading ? <LoadingView /> : null}
      {/*@ts-ignore*/}
      <UIFlashList
        {...props}
        data={data}
        keyExtractor={keyExtractor as any}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={refresh}
        ListEmptyComponent={props.ListEmptyComponent}
        refreshable={true}
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        estimatedItemSize={50}
        removeClippedSubviews={true}
        ListFooterComponent={
          <>
            {props.ListFooterComponent}
            <View style={{height: 16}} />
            <AnimatedBottomSpace />
          </>
        }
      />
    </View>
    // @ts-ignore
  );
});

const keyExtractor: FlatListProps<IMessage | undefined>['keyExtractor'] = (
  item,
  index,
) => item?.id || index + '';

const MessageWrapper = styled.View`
  margin-top: 8px;
`;

const RawMessage = memo(({item}: {item: string}) => {
  const [current, prev] = useMemo(() => {
    return item.split('___');
  }, [item]);

  const message = useMessages(current)
  const prevMessage = useMessages(prev)

  return (
    <MessageContent
      message={message}
      previousMessage={prevMessage}
      position={undefined}
    />
  );
});

const renderItem = ({item}: IFlashItem<string>) => {
  if (!item) return null;

  return <RawMessage item={item} />;
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 16,
    flexGrow: 1,
  },
});
