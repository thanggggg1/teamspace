import React, {
  memo,
  RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
} from 'react';
import {
  translate,
  useUser,
  styled,
  useNavigationParams,
  Fonts,
  interactManager,
  memoForwardRef,
} from '@true/core';
import {ReplyView as _ReplyView} from '@true/ui';
import striptags from 'striptags';
import {useReplyStore} from '@/screens/MessageScreen/component/Input/replyStore';
import {getMessages} from '@/store/messages';
import Animated, {
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const timing = (value: number) => {
  'worklet';
  return withTiming(value, {duration: 200});
};

export const getStrippedTagContent = (content: string | undefined) => {
  const strippedContent =
    typeof content !== 'undefined'
      ? striptags(content, [], ' ').replace(/\s+/g, ' ').trim()
      : undefined;
  return strippedContent;
};

const Wrapper = styled(Animated.View)`
  align-items: center;
  flex-direction: row;
`;

const TextContainer = styled.View`
  flex: 1;
  padding: 0 12px 8px 0;
  justify-content: center;
`;

const Title = styled.Text`
  font-size: 12px;
  color: ${props => props.theme.neutral1};
`;

const Bold = styled.Text`
  font-family: ${Fonts.Bold};
  color: ${props => props.theme.neutral1};
`;

const Content = styled.Text`
  font-size: 12px;
  color: ${props => props.theme.neutral2};
  padding-top: 2px;
`;

const CloseTouchable = styled.TouchableOpacity`
  //margin-right: 16px;
  //margin-top: 12px;
  width: 20px;
`;

const CloseIcon = styled.Image`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral2};
`;

export interface ReplyingMessageContent {
  clear: () => void;
}

const ReplyingMessageContent = memoForwardRef(
  (
    {messageId, clear}: {messageId?: string; clear: () => any},
    ref: RefObject<ReplyingMessageContent>,
  ) => {
    const visible = useSharedValue(false);

    const message = useMemo(() => {
      if (!!messageId) visible.value = true;
      return getMessages(messageId || '');
    }, [messageId]);

    const user = useUser(message ? message.user.id : '');
    const firstAttachment: any = useMemo(
      () => message?.attachments[0] || null,
      [message?.attachments],
    );

    const content = useMemo(() => {
      // @ts-ignore
      return (
        getStrippedTagContent(message?.displayContent || '') ||
        firstAttachment?.name ||
        ''
      );
    }, [message?.displayContent, firstAttachment]);

    const _clear = useCallback(() => {
      clear();
      visible.value = false;
    }, []);

    useImperativeHandle(ref, () => ({
      clear: _clear,
    }));

    return (
      <_ReplyView
        username={user ? user.name : message?.user.username || ''}
        visible={visible}
        attachment={{
          uri: firstAttachment?.image,
          name: firstAttachment?.name,
          isImage:
            firstAttachment?.metatype === 'file' && !!firstAttachment?.image,
        }}
        onClose={_clear}
        content={getStrippedTagContent(message?.displayContent || '')}
      />
    );
    // return (
    //
    //   <Wrapper style={animatedStyle}>
    //     {firstAttachment?.metatype === 'file' && !!firstAttachment?.image && (
    //       <Photo
    //         source={{uri: ImageHelper.uriSize(firstAttachment?.image, 1)}}
    //         resizeMode={'contain'}
    //       />
    //     )}
    //
    //     <TextContainer>
    //       <Title numberOfLines={1}>
    //         <>
    //           {translate('Replying')}{' '}
    //           <Bold>{user ? user.name : message?.user.username}</Bold>:
    //         </>
    //       </Title>
    //       <Content numberOfLines={1}>{content}</Content>
    //     </TextContainer>
    //     <CloseTouchable onPress={_clear} hitSlop={8}>
    //       <CloseIcon source={IC_CLOSE} />
    //     </CloseTouchable>
    //   </Wrapper>
    // );
  },
);

export const ReplyView = memoForwardRef(
  ({}, ref: RefObject<ReplyingMessageContent>) => {
    // const navigation = useNavigation()
    // const params = useNavigationParams<MessageScreenProps>();

    const {replyId} = useReplyStore();

    // const replyingMessage: IMessage | undefined = params?.replyingMessage;

    const clearReplyingMessage = useCallback(() => {
      interactManager(() => useReplyStore.setState({replyId: ''}), 200);
    }, []);

    useEffect(() => {
      return () => clearReplyingMessage();
    }, []);

    return (
      <ReplyingMessageContent
        ref={ref}
        messageId={replyId}
        clear={clearReplyingMessage}
      />
    );
  },
);

const Photo = styled.Image`
  width: 36px;
  height: 36px;
  margin-left: 16px;
  margin-top: 8px;
  border-radius: 4px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
`;
