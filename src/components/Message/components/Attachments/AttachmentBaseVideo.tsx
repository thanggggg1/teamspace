import React, {memo} from 'react';
import BaseVideoView from '../Links/BaseVideoView';
import {ChatMessagePosition, RawAttachmentBaseVideo} from '@/global';
import {IMessage} from '@/store/messages/types';

export const AttachmentBaseVideo = memo(function AttachmentBaseVideo({
  attachment,
  message,
  position,
}: {
  attachment: RawAttachmentBaseVideo | any;
  message: IMessage;
  position: ChatMessagePosition;
}) {
  return (
    <BaseVideoView
      link={attachment.url || attachment?.tfile.src}
      footer={attachment?.footer || ''}
      title={attachment?.name || attachment?.title || ''}
      content={attachment?.text || ''}
      imageUrl={attachment?.image || attachment?.tfile.src}
      message={message}
      position={position}
      fileId={attachment?.id}
    />
  );
});

export default AttachmentBaseVideo;
