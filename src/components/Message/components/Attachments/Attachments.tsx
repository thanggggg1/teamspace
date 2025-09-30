import React, {memo, useMemo} from 'react';
import {ChatMessagePosition} from '@/global';
import Attachment from './Attachment';
import AttachmentImage from './AttachmentImage';
import AttachmentLocation from './AttachmentLocation';
import Poll from './Poll';
import moment, {Moment} from 'moment';
import {IMessage, RawMessageAttachment} from '@/store/messages/types';
import {useChannels} from '@/store/channels';
import {ImageGrids} from '@/components/Message/components/Attachments/ImageGrids';
import AttachmentBaseVideo from '@/components/Message/components/Attachments/AttachmentBaseVideo';
import {AttachmentAudio} from '@/components/Message/components/Attachments/AttachmentAudio';
import {EXTENSION} from '@true/core';

const Attachments = memo(function Attachments({
  message,
  isSmall = false,
  messageTime,
  pos,
  isFirst,
  isPinned,
  isMe,
  isInModal,
  imageTapHandlerWaitFor,
}: {
  message: IMessage;
  isSmall?: boolean;
  messageTime?: Moment;
  pos?: ChatMessagePosition;
  isPinned?: boolean;
  isFirst?: boolean;
  isMe?: boolean;
  isInModal?: boolean;
  imageTapHandlerWaitFor?: React.Ref<unknown> | React.Ref<unknown>[];
}) {
  const channel = useChannels(message?.channel_id || '');

  const files = useMemo<any[]>(() => {
    return (message?.attachments || []).filter((attachment: any) => {
      if (
        ![
          'file',
          'base',
          'location',
          'poll',
          'base-video',
          'video',
          'screenshot',
          'upload',
        ].includes(attachment.metatype || attachment.poll.metatype)
      ) {
        return false;
      }
      return attachment;
    }) as unknown as RawMessageAttachment[];
  }, [message?.attachments]);

  const imageFiles = files.filter(
    (item: any) => Boolean(item.tfile?.is_image) && item.metatype !== 'video',
  ) as RawMessageAttachment[];

  const normalFiles = files.filter(
    item => !Boolean(item?.tfile?.is_image) || item?.metatype === 'video',
  ) as RawMessageAttachment[];

  const renderImages = useMemo(() => {
    if (!channel?.id) {
      return null;
    }
    if (imageFiles.length > 1) {
      return (
        <ImageGrids
          images={imageFiles}
          canView={!isSmall}
          pos={pos || message?.position || ChatMessagePosition.LEFT}
        />
      );
    }

    return imageFiles.map((attachment, index) => {
      if ('tfile' in attachment) {
        if (!attachment.tfile.preview && !attachment.tfile.src) {
          return null;
        }
        return (
          <AttachmentImage
            messageId={message.id}
            attachment={attachment}
            fileId={attachment.id.toString()}
            key={'AttachmentImage ' + attachment.id}
            imageUrl={
              attachment.tfile.preview ||
              attachment.tfile.thumb ||
              attachment.tfile.src
            }
            attachmentType={attachment?.type || ''}
            attachmentUrl={attachment?.tfile.src || ''}
            channelId={channel?.id}
            isSmall={isSmall}
            canView={!isSmall}
            waitFor={imageTapHandlerWaitFor}
          />
        );
      }
    });
  }, [
    imageFiles,
    channel?.id,
    message?.displayContent,
    message?.position,
    pos,
    isSmall,
    message.id,
    imageTapHandlerWaitFor,
  ]);

  const renderNormalFiles = useMemo(() => {
    if (normalFiles?.length) {
      return (
        <>
          {normalFiles.map((attachment, index) => {
            if (attachment?.metatype === 'location')
              return (
                <AttachmentLocation
                  key={index}
                  attachment={attachment}
                  message={message}
                />
              );

            if ('poll' in attachment && attachment?.poll?.metatype === 'poll') {
              return (
                <Poll
                  key={index}
                  attachment={attachment}
                  messageId={message.id}
                  unpressable={true}
                  tapWaitFor={imageTapHandlerWaitFor}
                />
              );
            }

            if (
              attachment?.metatype === 'base-video' ||
              attachment?.metatype === 'video' ||
              EXTENSION.VIDEO.indexOf((attachment as any)?.tfile?.ext) !== -1
            ) {
              return (
                <AttachmentBaseVideo
                  key={index}
                  position={pos || message.position}
                  attachment={attachment}
                  message={message}
                />
              );
            }

            if (/\.mp3|\.m4a/g.test((attachment as any)?.src)) {
              return (
                <AttachmentAudio
                  position={pos || message.position}
                  id={(attachment as any)?.id}
                  url={(attachment as any)?.download}
                />
              );
            }

            if ('tfile' in attachment && attachment.tfile) {
              return (
                <Attachment
                  pos={pos || message.position}
                  key={index}
                  attachment={attachment}
                  messageTime={messageTime || moment()}
                  isPinned={isPinned}
                  isFirst={isFirst}
                  isMe={isMe}
                  isInModal={isInModal}
                />
              );
            }
          })}
        </>
      );
    }
    return null;
  }, [normalFiles, imageTapHandlerWaitFor]);

  if (!channel) {
    return null;
  }

  return (
    <>
      {renderImages}
      {renderNormalFiles}
    </>
  );
});

export default Attachments;
