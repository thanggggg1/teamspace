import React, {memo, useMemo} from 'react';
import Link from './Link';
import {ChatMessagePosition, RawAttachmentLink} from '@/global';
import {StyleSheet} from 'react-native';
import {styled} from '@true/core';
import { IMessage } from "@/store/messages";
import {TextMessageContent} from '@/components/Message/Types/TextMessage';
import {BaseVideo} from '@/components/Message/components/Links/BaseVideo';
import fakeMessage from '@/components/Message/mock';
import {StyledWrapper} from '@/components/Message/Types/StyledWrapper';

// margin: ${p =>
//     p.pos === ChatMessagePosition.LEFT ? '2px 20px 0 0' : '2px 0 0 20px'};

const ViewLink = styled.View<{pos: ChatMessagePosition}>`
  position: relative;
  margin-top: 2px;
  width: 80%;
  border-radius: 12px;
  overflow: hidden;
  background-color: ${p => p.theme.neutral8};
`;

const ViewContent = styled.View<{pos: ChatMessagePosition}>`
  background-color: ${props =>
    props.pos === 'right' ? props.theme.primaryColor : props.theme.neutral8};
`;

const Links = memo(function Links({
  message,
  isFirst,
  isMe,
  isReply,
  isInModal,
}: {
  message?: IMessage;
  isFirst?: boolean;
  isMe?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
}) {

  const files = useMemo(() => {
    return (message?.attachments || [])?.filter((attachment: any) => {
      if (['link'].indexOf(attachment.metatype) > -1) return attachment;
      return false;
    }) as unknown as RawAttachmentLink[];
  }, [message?.attachments]);

  const isBaseVideo = useMemo(() => {
    return (message?.attachments || [])?.find(att => {
      return /^https:\/\/video.((\w.?)+)\/video\/\w+/.test(
        'url' in att ? att.url : '',
      );
    });
  }, [message]);

  if (files.length) {
    return (
      <StyledWrapper
        isReply={isReply}
        isMe={isMe}
        isFirst={isFirst}
        noPadding={true}
        pos={message?.position || ChatMessagePosition.LEFT}
        pinned={!!message?.pin?.id || !!message?.bookmarked}
        isInModal={isInModal}>
        {!isBaseVideo ? (
          // <ViewContent pos={message?.position || ChatMessagePosition.LEFT}>
          <TextMessageContent
            message={message || fakeMessage}
            position={message?.position || ChatMessagePosition.LEFT}
            containerStyle={styles.content}
          />
        ) : // </ViewContent>
        null}
        {files.map((file, index) => {
          if (/^https:\/\/video.((\w.?)+)\/video\/\w+/.test(file.url)) {
            return (
              <BaseVideo
                key={file.url + index}
                link={file}
                containerStyle={{
                  width: '100%',
                }}
                position={message?.position || ChatMessagePosition.LEFT}
              />
            );
          }
          return <Link key={file.url + index} attachment={file} />;
        })}
      </StyledWrapper>
    );
  }
  return null;
});

export default Links;

const styles = StyleSheet.create({
  content: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
