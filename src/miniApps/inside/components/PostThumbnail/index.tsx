import React, {RefObject} from 'react';
import {HeaderPost} from '@inside/components/PostThumbnail/HeaderPost';
import {memoForwardRef, styled} from '@true/core';
import {ActionPostSection} from '@inside/components/PostThumbnail/ActionPostSection';
import {useUpdates} from '@inside/store/updates';
import {CommentPreview, PreviewCommentList} from '@true/ui';
import {PostStats} from '@inside/components/PostThumbnail/PostStats';
import {PostContent} from '@inside/components/PostThumbnail/PostContent';
import {AttachmentFilePost} from '@inside/components/PostThumbnail/AttachmentFilePost';

interface PostThumbnailProps {
  isInFeed: boolean;
  id: number;
}

export const MAX_HEIGHT_POST = 400;

export const PostThumbnail = memoForwardRef(function (
  props: PostThumbnailProps,
  ref: RefObject<PreviewCommentList>,
) {
  const {isInFeed, id} = props;
  const dataPost = useUpdates(id);
  return (
    <SContainer>
      <HeaderPost
        type={dataPost?.truetype}
        user_id={dataPost?.user_id}
        channel_id={dataPost?.channel_id}
        time={dataPost?.since}
        isInFeed={isInFeed}
        id={id}
        hid={dataPost?.hid || ''}
      />
      <PostContent id={id} isInFeed={isInFeed} />
      <AttachmentFilePost
        files={
          dataPost?.attachment ? dataPost.attachment.files : dataPost?.files
        }
      />
      <PostStats id={id} type={dataPost?.truetype || 'update'} />
      <ActionPostSection
        listSeens={dataPost?.seens}
        reactions={
          dataPost?.attachment
            ? dataPost?.attachment.reactions
            : dataPost?.reactions
        }
        isPinned={dataPost?.pinned == 1}
        id={dataPost?.id || 0}
        type={dataPost?.truetype || 'update'}
      />
    </SContainer>
  );
});
const SContainer = styled.View`
  padding-top: 12px;
  background-color: white;
  margin-bottom: 8px;
`;
