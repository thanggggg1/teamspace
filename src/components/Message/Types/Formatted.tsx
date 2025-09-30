import React, {memo} from 'react';
import {styled} from '@true/core';
import {ChatMessagePosition} from '@/global';
import {HTMLRenderer} from '@true/ui';
import {StyledWrapper} from './StyledWrapper';
import {useMessageContent} from '@/screens/MessageScreen/component/List/messageProvider';

const SHTML = styled(HTMLRenderer).attrs<{
  pos: ChatMessagePosition;
  isReply?: boolean;
}>(props => ({
  baseFont: {
    color: props.isReply
      ? props.theme.neutral2
      : props.pos === ChatMessagePosition.LEFT
      ? props.theme.neutral1
      : '#fff',
    p: {
      color: props.isReply
        ? props.theme.neutral2
        : props.pos === ChatMessagePosition.LEFT
        ? props.theme.neutral1
        : '#fff',
    },
    div: {
      color: props.isReply
        ? props.theme.neutral2
        : props.pos === ChatMessagePosition.LEFT
        ? props.theme.neutral1
        : '#fff',
    },
  },

  containerStyle: {
    color: props.isReply
      ? props.theme.neutral2
      : props.pos === ChatMessagePosition.LEFT
      ? props.theme.neutral1
      : '#fff',
    fontSize: props.isReply ? '90%' : '100%',
  },
}))``;
export const Formatted = memo(function Formatted({
  content,
  position,
  isPinned,
  isFirst,
  isMe,
  isReply,
  isInModal,
  imageTapHandlerWaitFor,
}: {
  content: string;
  position: ChatMessagePosition;
  isPinned?: boolean;
  isFirst?: boolean;
  isMe?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
  imageTapHandlerWaitFor?: React.Ref<unknown> | React.Ref<unknown>[];
}) {
  const {isImageTaping} = useMessageContent();

  if (!content) {
    return null;
  }
  return (
    <StyledWrapper
      pinned={isPinned}
      isFirst={isFirst}
      isMe={isMe}
      fixedWidth={true}
      pos={position || ChatMessagePosition.LEFT}
      isReply={isReply}
      isInModal={isInModal}>
      <SHTML
        // @ts-ignore
        pos={
          isMe
            ? ChatMessagePosition.RIGHT
            : position || ChatMessagePosition.LEFT
        }
        htmlContent={content}
        isOpenScreen={true}
        isReply={isReply}
        imageProps={{
          scale: isReply ? 0.7 * 0.5 : 0.7,
          opacity: isReply ? 0.6 : 1,
          tapHandlerWaitFor: imageTapHandlerWaitFor,
          isTapping: isImageTaping,
        }}
      />
    </StyledWrapper>
  );
});

export default Formatted;
