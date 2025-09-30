import React, {memo, useCallback, useMemo, useRef} from 'react';
import {Clipboard, StyleSheet, ViewStyle} from 'react-native';
import ParsedText from 'react-native-parsed-text';
import SimpleToast from 'react-native-simple-toast';
import {
  Colors,
  Fonts,
  getMe,
  getUser,
  interactManager,
  styled,
  styledValue,
  translate,
  useBoolean,
  useLinkPress,
  useStatusBarStackEntry,
  useTheme,
} from '@true/core';
import {ProfileLightBox, UITextStyle} from '@true/ui';
import {MESSAGE_POPUP_LONG_PRESS_DELAY} from '@/components/Message/constants';
import {IMessage} from '@/store/messages/types';
import {ChatMessagePosition} from '@/global';
import Link from '@/utils/Link';
import {HTMLRenderer} from '@true/ui';
import {StyledWrapper} from './StyledWrapper';
import {MessageInputBottomSheetRef} from '@/screens/MessageScreen/ref';
import {TextInputRef} from '@/screens/MessageScreen/component/Input';
import {navigateMessageScreenByUserId} from '@/utils/navigation';

const MENTION_PATTERN = /@(\w+)/;

// const StyledWrapper = styled.View<{pos: 'left' | 'right'}>`
//   position: relative;
//   max-width: 88%;
//   //align-items: ${p => (p.pos === 'left' ? 'flex-start' : 'flex-end')};
// `;

// margin-right: ${props =>
//     props.pos === 'left' ? (props.noPadding ? 15 : 50) : 0}px;
// margin-left: ${props =>
//     props.pos === 'left' ? 0 : props.noPadding ? 15 : 70}px;

const StyledContainer = styled.View<{
  pos: 'left' | 'right';
  noPadding: boolean;
}>`
  overflow: hidden;
`;

const StyledTouchableInside = styled.TouchableOpacity<{
  pos: 'left' | 'right';
  isPinned?: boolean;
}>`
  padding: 8px 12px;
  border-radius: 12px;
  overflow: hidden;
  background-color: ${props => {
    if (props.pos === 'right') {
      return styledValue.primaryColor;
    }

    if (props.isPinned) return props.theme.primaryColor + 10;

    return styledValue.neutral8;
  }};
  flex: 0;
`;

const style = StyleSheet.create({
  link: {
    textDecorationLine: 'underline',
  },
  linkBlue: {
    textDecorationLine: 'underline',
    color: Colors.blue1,
  },
  mentionDefault: {
    color: Colors.blue1,
  },
  mentionMe: {
    //my mention, in light mode
    fontFamily: Fonts.Medium,
    paddingHorizontal: 2,
    color: '#fff',
  },
  mentionDark: {
    color: Colors.blue1,
  },
});

const StyledText = styled(ParsedText).attrs((props: any) => {
  return {
    parse: [
      {
        type: 'url',
        style: props.pos === 'left' ? style.linkBlue : style.link,
        onPress: props.onUrlPress,
        onLongPress: props.onLongPress,
        delayLongPress: MESSAGE_POPUP_LONG_PRESS_DELAY,
      },
      // {
      //     pattern: /(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+/,
      //     style: props.pos === "left" ? style.linkBlue : style.link,
      //     onPress: props.onUrlPress,
      //     onLongPress: props.onLongPress,
      //     delayLongPress: MESSAGE_POPUP_LONG_PRESS_DELAY,
      // },
      {
        type: 'phone',
        style: props.pos === 'left' ? style.linkBlue : style.link,
        onPress: props.onPhonePress,
        onLongPress: props.onLongPress,
        delayLongPress: MESSAGE_POPUP_LONG_PRESS_DELAY,
      },
      {
        pattern: /(\d{5}\d+)/,
        style: props.pos === 'left' ? style.linkBlue : style.link,
        onPress: props.onNumberPress,
        onLongPress: props.onLongPress,
        delayLongPress: MESSAGE_POPUP_LONG_PRESS_DELAY,
      },
      {
        type: 'email',
        style: props.pos === 'left' ? style.linkBlue : style.link,
        onPress: props.onEmailPress,
        onLongPress: props.onLongPress,
        delayLongPress: MESSAGE_POPUP_LONG_PRESS_DELAY,
      },
      {
        pattern: /@(\w+)/,
        style: props.pos === 'left' ? style.mentionDefault : style.mentionMe,
        onPress: props.onMentionPress,
        renderText: props.renderMentionText,
        onLongPress: props.onLongPress,
        delayLongPress: MESSAGE_POPUP_LONG_PRESS_DELAY,
      },
      {
        pattern: /#(\w+)/,
        style: props.pos === 'left' ? style.mentionDefault : style.mentionMe,
        renderText: props.renderTag,
      },
    ],
  };
})<{pos: string}>`
  color: ${props => (props.pos === 'right' ? '#fff' : props.theme.neutral1)};
`;

export const TextMessageContent = memo(
  ({
    message,
    position,
    containerStyle,
  }: {
    message: IMessage;
    position: ChatMessagePosition;
    containerStyle?: ViewStyle;
  }) => {
    const theme = useTheme();
    const onLinkPress = useLinkPress();
    const [visible, show, hide] = useBoolean();
    const userId = useRef('');

    const onMentionPress = useCallback((matchingString: string) => {
      // blurMessageInput();
      MessageInputBottomSheetRef.current?.onKeepKeyboardAvoidingView();
      const matches = matchingString.match(MENTION_PATTERN);

      if (!matches || !matches[1]) {
        return;
      }

      const user = getUser(matches[1]);
      if (!user) return;

      userId.current = user.id;
      return show();
      // return openProfileModal({profileId: user.id});
    }, []);

    const onEmailPress = useCallback((email: string) => Link.email(email), []);
    const _onLinkPress = useCallback((href: string) => {
      // onLinkPress?.(href);
      // currentUsername.current = href.replace("about:///", "");
      // showProfile();
    }, []);
    const onPhonePress = useCallback((phone: string) => {
      Link.phone(phone).then();
    }, []);

    const onNumberPress = useCallback((number: string) => {
      Clipboard.setString(number || '');
      SimpleToast.show(translate('post/content_copied'), 0.5);
    }, []);

    const onUrlPress = useCallback((url: string) => {
      onLinkPress(url).then();
      // UrlHandler({url}).autoOpen();
    }, []);

    const renderMentionText = useCallback(
      (matchingString: string, matches?: string[]) => {
        if (matches && matches[1]) {
          // @ts-ignore
          const user = getUser(matches[1]);
          if (!user) return '@' + matches[1];
          return `@${user.name}`;
        }
        return `@${matchingString}`;
      },
      [],
    );

    const renderTag = useCallback(
      (matchingString: string, matches?: string[]) => {
        return matchingString;
      },
      [],
    );

    // useStatusBarStackEntry(visible);

    if (!message?.content) {
      return null;
    }

    return (
      <>
        <StyledText
          pos={position}
          //@ts-ignore
          onUrlPress={onUrlPress}
          onPhonePress={onPhonePress}
          onNumberPress={onNumberPress}
          onEmailPress={onEmailPress}
          onMentionPress={onMentionPress}
          renderTag={renderTag}
          renderMentionText={renderMentionText}
          style={{...containerStyle, ...UITextStyle.body_medium_400}}>
          {message?.displayContent}
        </StyledText>
        <ProfileLightBox
          useNativeDriverForBackdrop={true}
          backdropTransitionInTiming={300}
          backdropTransitionOutTiming={300}
          statusBarTranslucent={true}
          isVisible={visible}
          onOpenMessage={navigateMessageScreenByUserId}
          onCloseRequest={() => {
            hide();
            interactManager(() => {
              if (
                MessageInputBottomSheetRef.current?.currentIndex.value === -1
              ) {
                TextInputRef.current?.focus();
              }
            }, 100);
          }}
          userKey={userId.current}
        />
      </>
    );
  },
);

const TextMessage = memo(
  ({
    message,
    position: positionProps,
    isPinned,
    isFirst,
    isMe,
    isReply,
    isInModal,
  }: {
    message?: IMessage;
    position?: ChatMessagePosition;
    isPinned?: boolean;
    isFirst?: boolean;
    isMe?: boolean;
    isReply?: boolean;
    isInModal?: boolean;
  }) => {
    const pos = useMemo(() => {
      return positionProps || message?.position;
    }, [positionProps, message]);

    if (!message) {
      return null;
    }

    if (
      !message?.content ||
      message?.intent === 'file' ||
      message?.intent === 'files'
    ) {
      return null;
    }

    return (
      <StyledWrapper
        isReply={isReply}
        isMe={isMe}
        pinned={isPinned}
        isFirst={isFirst}
        pos={pos || ChatMessagePosition.LEFT}
        isInModal={isInModal}
        renderToHardwareTextureAndroid>
        <TextMessageContent
          position={
            isMe ? ChatMessagePosition.RIGHT : pos || ChatMessagePosition.LEFT
          }
          message={message}
        />
      </StyledWrapper>
    );
  },
);
export default TextMessage;
