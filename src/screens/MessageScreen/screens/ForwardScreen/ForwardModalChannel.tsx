import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Colors,
  Fetch,
  getUser,
  styled,
  styledValue,
  translate,
  useAsyncFn,
  useTheme,
  wait,
} from '@true/core';
import SimpleToast from 'react-native-simple-toast';
import {EChannelType, useChannels} from '@/store/channels';
import {ChannelLogo, useChannelName} from '@/components/ChannelLogo';
import {ActivityIndicator} from 'react-native';
import {getMessages, IMessage} from '@/store/messages';
import {UIText} from '@true/ui';
import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated';
import {removeMessage} from '@/store/messages/functions';

const StyledWrapper = styled.View`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding: 8px 16px;
`;

const StyledName = styled(UIText.BodyMedium500)`
  color: ${props => props.theme.neutral1};
`;
const ViewSend = styled.View<{status: SendButtonStatusEnum}>`
  opacity: ${p => (p.status === SendButtonStatusEnum.SENT ? '0.4' : 1)};
`;

const BtnSend = styled.TouchableOpacity`
  width: 70px;
  height: 32px;
  background-color: ${styledValue.neutral7};
  border-radius: 50px;
  overflow: hidden;
`;

const SBtnView = styled.View`
  padding: 4px 0;
  width: 70px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border-radius: 50px;
  overflow: hidden;
`;

const TextSend = styled(UIText.ButtonMedium)`
  color: ${p => p.theme.neutral1};
`;

export enum SendButtonStatusEnum {
  DEFAULT = 0,
  SENT = 1,
  FAILED = -1,
  SENDING = 2,
  UNDO = 3,
  REMOVE = 4,
  REMOVING = 5,
}

interface SendButtonProps {
  status: SendButtonStatusEnum;
  onPress: () => any;
}

const SendButton = memo(({status, onPress}: SendButtonProps) => {
  const theme = useTheme();
  const animatedStyle = useAnimatedStyle(
    () => ({
      width:
        status === SendButtonStatusEnum.SENDING
          ? withTiming(70, {duration: 3000})
          : withTiming(0, {duration: 200}),
    }),
    [status],
  );

  return (
    <ViewSend status={status}>
      <BtnSend
        onPress={status !== SendButtonStatusEnum.SENT ? onPress : undefined}>
        <SAnimatedBg style={animatedStyle} />
        <SBtnView>
          {status === SendButtonStatusEnum.SENDING ? (
            <TextSend>{translate('Undo')}</TextSend>
          ) : status === SendButtonStatusEnum.SENT ? (
            <TextSend>{translate('Sent')}</TextSend>
          ) : status === SendButtonStatusEnum.REMOVE ? (
            <TextSend style={{color: Colors.red1}}>
              {translate('Remove')}
            </TextSend>
          ) : status === SendButtonStatusEnum.REMOVING ? (
            <ActivityIndicator color={theme.neutral1} />
          ) : (
            <TextSend>{translate('Send')}</TextSend>
          )}
        </SBtnView>
      </BtnSend>
    </ViewSend>
  );
});

const SAnimatedBg = styled(Animated.View)`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: ${Colors.blue2};
`;

interface Props {
  channelId: string;
  message?: IMessage;
  fileId?: string;
}

export const ForwardModalChannel = ({channelId, message, fileId}: Props) => {
  const channel = useChannels(channelId);

  const [forwardState, setForwardState] = useState<SendButtonStatusEnum>(
    SendButtonStatusEnum.DEFAULT,
  );

  const _fileId = useMemo<string>(() => {
    if (fileId) return fileId;
    return (
      // @ts-ignore
      message?.attachments?.[0]?.cache?.id || message?.attachments?.[0]?.id
    );
  }, [fileId, message]);

  const [{error, value: _message}, forward] = useAsyncFn(async () => {
    if (message) {
      const value = await requestForwardMessage(message.id, channelId, _fileId);
      setForwardState(SendButtonStatusEnum.SENT);
      SimpleToast.show(translate('Forward successfully'));

      return value;
    }
  }, [_fileId, message?.id, channel?.id]);

  useEffect(() => {
    if (!error) return;
    SimpleToast.show(error.message);
    setForwardState(SendButtonStatusEnum.FAILED);
  }, [error]);

  const timeout = useRef<any>(null);

  const onForward = useCallback(() => {
    /* remove forwarded message */
    if (forwardState === SendButtonStatusEnum.REMOVE && _message) {
      setForwardState(SendButtonStatusEnum.REMOVING);
      return removeMessage({message: _message}).then(() => {
        setForwardState(SendButtonStatusEnum.DEFAULT);
        SimpleToast.show(translate('Remove forwarded message successfully'));
      });
    }

    setForwardState(SendButtonStatusEnum.SENDING);

    /* undo while sending */
    if (forwardState === SendButtonStatusEnum.SENDING) {
      clearTimeout(timeout.current);
      return setForwardState(SendButtonStatusEnum.UNDO);
    }

    /* set state is remove when forwarded message sent */
    timeout.current = setTimeout(() => {
      forward().then(() => {
        setTimeout(() => {
          setForwardState(SendButtonStatusEnum.REMOVE);
        }, 2000);
      });
    }, 3000);
  }, [forwardState, _message]);

  const channelName = useChannelName(channelId);
  const subStr = useMemo(() => {
    if (channel?.metatype == EChannelType.peer)
      return (getUser(channel?.user_id || '')?.title || '') + '';
    return channel?.followers.length + ' members';
  }, []);

  return (
    <>
      <StyledWrapper>
        <ChannelLogo channel={channel} />
        <SItemSection>
          <StyledName numberOfLines={1}>{channelName}</StyledName>
          <SSubText numberOfLines={1}>{subStr}</SSubText>
        </SItemSection>

        <SendButton status={forwardState} onPress={onForward} />
      </StyledWrapper>
      <SDivider />
    </>
  );
};

const SItemSection = styled.View`
  flex: 1;
  justify-content: center;
  margin: 0 12px;
`;

const SSubText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;

const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
  margin: 0 16px 0 76px;
`;

export const requestForwardMessage = async (
  messageId: string,
  channelId: string,
  fileId?: string,
) => {
  const message = getMessages(messageId);

  if (!message) return;

  const _fileId =
    fileId ||
    // @ts-ignore
    message?.attachments?.[0]?.cache?.id ||
    // @ts-ignore
    message?.attachments?.[0]?.id;

  if (!_fileId) {
    const {data} = await Fetch.postWithToken<{msg: IMessage}>(
      '@true/m/ajax/api/message/forward/textmsg',
      {
        msg_id: message?.id || '',
        channel_id: channelId,
      },
    );
    return data?.msg;
  }

  const {data} = await Fetch.postWithToken<{msg: IMessage}>(
    '@true/m/ajax/api/message/forward/file',
    {
      id: _fileId,
      channel_id: channelId,
    },
  );
  return data?.msg;
};
