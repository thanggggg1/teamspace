import React, {memo, useCallback, useMemo, useState} from 'react';
import {FlatList, FlatListProps, View} from 'react-native';
import {
  normalizeStringForSearch,
  styled,
  translate,
  useNavigationParams,
} from '@true/core';
import {getChannelMap, IChannel} from '@/store/channels';
import {ForwardModalChannel} from './ForwardModalChannel';
import {
  AnimatedBottomSpace,
  LeftModalHeader,
  MyKeyboardAvoidingView,
  SearchBar,
  UIText,
} from '@true/ui';
import {Container} from '@/components/Globals';
import {IMessage} from '@/store/messages';
import {CreateGroupSection} from '@/screens/CreateConversationScreen';

const WrapSearch = styled.View`
  padding: 8px 16px;
`;

export interface MessageForwardScreenProps {
  message?: IMessage;
  fileId?: string;
}
// @ts-ignore
const getItemLayout: FlatListProps<IChannel>['getItemLayout'] = (
  item,
  index: number,
) => ({length: 60, offset: index * 60, index});

const keyExtractor = (channel: IChannel) =>
  channel?.id?.toString() || channel?.toString();

export const ForwardScreen = memo(() => {
  const {message, fileId} = useNavigationParams<MessageForwardScreenProps>();
  const _channels = getChannelMap();
  const [keyword, setKeyword] = useState('');

  const channels = useMemo(() => {
    let result = [];
    const channelArr = Object.values(_channels).sort(
      (left, right) => right.last_update - left.last_update,
    );
    for (let i = 0; i < channelArr.length; i++) {
      const _channel: IChannel = channelArr[i];
      if (!keyword) {
        result.push(_channel.id);
        continue;
      }
      if (
        normalizeStringForSearch(_channel.name).includes(
          normalizeStringForSearch(keyword),
        )
      ) {
        result.push(_channel.id);
      }
    }
    return result;
  }, [keyword, _channels]);

  const rowRenderer = useCallback(
    ({item, index}: {item: string; index: number}) => {
      if (index === 0) {
        return (
          <SHeaderView>
            <SHeaderText>Or direct message</SHeaderText>
          </SHeaderView>
        );
      }

      return (
        <ForwardModalChannel
          channelId={item}
          message={message}
          fileId={fileId}
        />
      );
    },
    [message, fileId],
  );

  return (
    <Container>
      <LeftModalHeader title={translate('Forward')} hideSeparator={true} />
      <WrapSearch>
        <SearchBar onSearchTextChange={setKeyword} placeholder={''} />
      </WrapSearch>

      <MyKeyboardAvoidingView>
        <FlatList
          ListHeaderComponent={
            <CreateGroupSection forwardMessageId={message?.id} />
          }
          keyboardShouldPersistTaps={'always'}
          keyboardDismissMode={'none'}
          keyExtractor={keyExtractor as any}
          stickyHeaderIndices={[1]}
          data={['header', ...channels]}
          renderItem={rowRenderer}
          getItemLayout={getItemLayout as any}
          ListFooterComponent={
            <>
              <View style={{height: 16}} />
              <AnimatedBottomSpace />
            </>
          }
        />
      </MyKeyboardAvoidingView>
    </Container>
  );
});

const SHeaderView = styled.View`
  padding: 4px 16px;
  background-color: ${p => p.theme.backgroundColor};
`;
const SHeaderText = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;
