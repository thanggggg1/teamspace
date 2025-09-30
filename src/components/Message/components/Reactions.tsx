import React, {memo, MutableRefObject, useCallback, useMemo} from 'react';
import {TouchableWithoutFeedback} from 'react-native';
import {IC_MESSAGE} from '@/assets';
import {ChatMessagePosition} from '@/global';
import {Colors, EReaction, Reaction, styled, styledValue} from '@true/core';
import {IMessage} from '@/store/messages';
import {
  navigateToCommentScreen,
  openMessageListPinnedScreen,
  openReactionList,
} from '@/utils/navigation';
import {UIText} from '@true/ui';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {GestureType, TapGestureHandler} from 'react-native-gesture-handler';
import {MessageInputBottomSheetRef} from '@/screens/MessageScreen/ref';
import {useMessageContent} from '@/screens/MessageScreen/component/List/messageProvider';
import {reanimatedSpring} from '@/utils';

const StyledWrapper = styled(Animated.View)`
  z-index: 1;
  align-self: flex-end;
  //width: 0;
  overflow: visible;
  align-items: flex-end;
`;

const SView = styled(Animated.View).attrs(p => ({
  pointerEvents: 'box-none',
}))`
  flex-direction: row;
  justify-content: flex-end;
  //width: 300px;
  overflow: visible;
`;

const StyledContainer = styled(Animated.View)`
  background-color: ${styledValue.backgroundColor};
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 2px 4px 2px 4px;
  border-radius: 11px;
  margin-top: -8px;
  border-width: 0.5px;
  overflow: visible;
  border-color: ${styledValue.neutral5};
`;

const StyledContainer2 = styled.View`
  background-color: ${styledValue.backgroundColor};
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 24px;
  width: 24px;
  border-radius: 12px;
  margin-top: -8px;
  padding-left: 4px;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
`;

const StyledReaction = styled.View<{index: number}>`
  flex-direction: row;
  align-items: center;
  margin-right: 1px;
  z-index: ${props => -props.index};
  height: 20px;
`;

const StyledReactionImage = styled.Image`
  width: 14px;
  height: 14px;
`;

const StyledReactionText = styled(UIText.CaptionMedium400)`
  line-height: 12px;
  height: 12px;
  color: ${props => props.theme.neutral2};
  margin-left: 2px;
  overflow: visible;
`;

const IconComment = styled.Image`
  width: 12px;
  height: 12px;
  tint-color: ${p => Colors.blue2};
  margin-bottom: 1px;
  margin-right: 1px;
`;

interface ReactionsNums {
  reactions: EReaction[];
  total: number;
}

const _Reactions = ({
  message,
  position: positionProps,
  tapRef,
}: {
  message?: IMessage;
  position?: ChatMessagePosition;
  tapRef?: MutableRefObject<GestureType | undefined>;
}) => {
  const reactionsNums: ReactionsNums = useMemo(() => {
    const output: ReactionsNums = {
      reactions: [],
      total: 0,
    };

    if (!message?.reactions?.length) return output;

    for (const reaction of message?.reactions) {
      if (output.reactions.indexOf(reaction.reaction) === -1) {
        output.reactions.push(reaction.reaction);
      }

      output.total++;
    }

    return output;
  }, [message?.reactions]);

  const openComment = useCallback(() => {
    if (!message) {
      return;
    }

    navigateToCommentScreen({
      title: message.plaintext,
      focus: false,
      canReply: true,
      messageId: message.id,
    });
  }, [message]);

  const openReact = useCallback(() => {
    MessageInputBottomSheetRef.current?.onKeepKeyboardAvoidingView();
    openReactionList({reactions: message?.reactions || []});
  }, [message]);

  const openPinned = useCallback(() => {
    openMessageListPinnedScreen({
      channelId: message?.channel_id || '',
    });
  }, [message]);

  const pos = useMemo(() => {
    return positionProps || message?.position;
  }, [positionProps, message]);

  const animatedStyle = useAnimatedStyle(
    () => ({
      height: reactionsNums.total ? reanimatedSpring(20) : 0,
      opacity: reactionsNums.total ? reanimatedSpring(1) : 0,
    }),
    [reactionsNums.total],
  );

  const {reactionTapRef} = useMessageContent();

  const renderReactions = useMemo(() => {
    return (
      reactionsNums.total > 0 && (
        <TapGestureHandler
          ref={reactionTapRef}
          hitSlop={8}
          onActivated={openReact}>
          <StyledContainer
            style={[
              pos === ChatMessagePosition.LEFT
                ? {
                    marginRight: 4,
                  }
                : {
                    marginLeft: 4,
                  },
              animatedStyle,
            ]}>
            {(reactionsNums?.reactions || []).map(
              (reaction: EReaction, index) => {
                return (
                  <StyledReaction
                    index={index}
                    key={index + reaction.toString()}>
                    <StyledReactionImage
                      source={Reaction.getReactionImage(reaction)}
                      resizeMode={'contain'}
                    />
                  </StyledReaction>
                );
              },
            )}
            {reactionsNums.total > 1 ? (
              <StyledReactionText>{reactionsNums.total}</StyledReactionText>
            ) : null}
          </StyledContainer>
        </TapGestureHandler>
      )
    );
  }, [reactionsNums, openReact, pos, tapRef]);

  const renderComments = useMemo(() => {
    if (message && message?.stats && message?.stats?.comments > 0) {
      return (
        <TapGestureHandler
          ref={reactionTapRef}
          hitSlop={8}
          onActivated={openComment}>
          <StyledContainer
            style={
              pos === ChatMessagePosition.LEFT
                ? {
                    marginLeft: 0,
                  }
                : {
                    marginRight: 0,
                  }
            }>
            <IconComment source={IC_MESSAGE} />
            <StyledReactionText>
              {message?.stats?.comments || 0}
            </StyledReactionText>
          </StyledContainer>
        </TapGestureHandler>
      );
    }
    return null;
  }, [message, openComment, pos]);

  if (pos === ChatMessagePosition.RIGHT) {
    return (
      <StyledWrapper>
        <SView>
          {/** day la phan binh luan cho 1 tin nhan **/}
          {renderComments}

          {renderReactions}
        </SView>
      </StyledWrapper>
    );
  }

  return (
    <StyledWrapper>
      <SView>
        {renderReactions}

        {/** day la phan binh luan cho 1 tin nhan **/}
        {renderComments}
      </SView>
    </StyledWrapper>
  );
};

const Reactions = memo(_Reactions);

export default Reactions;
