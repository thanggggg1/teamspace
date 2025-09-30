import React, {memo} from 'react';
import {styled} from '@true/core';
import {ChatMessagePosition} from '@/global';
import {Dimensions, ViewProps} from 'react-native';

interface Props extends ViewProps {
  pos?: ChatMessagePosition;
  pinned?: boolean;
  noPadding?: boolean;
  isFirst?: boolean;
  isMe?: boolean;
  fixedWidth?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
}
export const StyledWrapper = memo(
  ({
    children,
    pos,
    pinned,
    noPadding,
    isFirst,
    isMe,
    fixedWidth,
    isReply,
    isInModal,
    ...rest
  }: Props) => {
    return (
      <SWrapper
        {...rest}
        isReply={isReply}
        fixedWidth={fixedWidth}
        pinned={pinned}
        isFirst={isFirst}
        pos={pos || ChatMessagePosition.LEFT}
        isMe={isMe}
        isInModal={isInModal}
        noPadding={noPadding}>
        {children}
      </SWrapper>
    );
  },
);

const SWrapper = styled.View<{
  pos: ChatMessagePosition;
  pinned?: boolean;
  noPadding?: boolean;
  isFirst?: boolean;
  isMe?: boolean;
  fixedWidth?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
}>`
  overflow: hidden;
  padding: ${p => (p.noPadding ? 0 : '8px 12px')};
  border-radius: 12px;
  border-width: ${p => (p.isReply ? 1 : 0)}px;
  border-color: ${p => p.theme.neutral5};
  background-color: ${p => {
    if (p.isReply) return p.theme.backgroundColor;
    if (p.isMe === true) return p.theme.primaryColor;
    return p.pos === ChatMessagePosition.LEFT
      ? p.pinned
        ? '#E6F4ED'
        : p.theme.neutral8
      : p.theme.primaryColor;
  }};
  ${p =>
    !p.fixedWidth
      ? `max-width: ${p.isInModal ? 100 : p.isReply ? 62 : 70}%;`
      : `width: ${
          Dimensions.get('window').width * (p.isReply ? 0.62 : 0.7)
        }px;`}
  border-top-left-radius: ${p =>
    !p.isReply && p.isFirst && p.pos === ChatMessagePosition.LEFT ? 4 : 12}px;
  border-top-right-radius: ${p =>
    !p.isReply && p.isFirst && p.pos === ChatMessagePosition.RIGHT ? 4 : 12}px;
  ${p => (p.isReply ? 'max-height: 200px' : '')}
`;
