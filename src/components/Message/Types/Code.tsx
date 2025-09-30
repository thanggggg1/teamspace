import React, {memo, useMemo} from 'react';
import {styled} from '@true/core';
import {Buffer} from 'buffer';
import {ScrollView, Text} from 'react-native';
import {styledValue} from '@true/core';
import MarkdownView from './MarkdownView';
import {StyledWrapper} from './StyledWrapper';

export const Code = memo(function Code({
  content,
  isPinned,
  isFirst,
  isReply,
  isInModal,
}: {
  content: string;
  isPinned?: boolean;
  isFirst?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
}) {
  const decodedContent = useMemo(() => {
    return Buffer.from(content || '', 'base64').toString('utf-8');
  }, [content]);

  return (
    <StyledWrapper
      pinned={isPinned}
      isFirst={isFirst}
      isReply={isReply}
      isInModal={isInModal}>
      {/*<Text>Code Message</Text>*/}
      <MarkdownView>{decodedContent}</MarkdownView>
    </StyledWrapper>
  );
});

export default Code;
