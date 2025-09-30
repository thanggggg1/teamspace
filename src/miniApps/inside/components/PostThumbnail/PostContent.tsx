import React, {memo} from 'react';
import {useUpdates} from '@inside/store/updates';
import {AnnouncementPost} from '@inside/components/PostThumbnail/AnnouncementPost';
import {EventPost} from '@inside/components/PostThumbnail/EventPost';
import {QuickUpdatePost} from '@inside/components/PostThumbnail/QuickUpdatePost';
import {IdeaPost} from '@inside/components/PostThumbnail/IdeaPost';
import {TopicPost} from '@inside/components/PostThumbnail/TopicPost';
import {PollPost} from '@inside/components/PostThumbnail/PollPost';
import {StyledPost} from '@inside/components/PostThumbnail/StyledPost';
import {WelcomePost} from '@inside/components/PostThumbnail/WelcomePost';
import {LetterPost} from '@inside/components/PostThumbnail/LetterPost';
import {CoreValuePost} from '@inside/components/PostThumbnail/CoreValuePost';
import {ETypePost} from '@inside/components/PostThumbnail/type';
import {styled} from '@true/core';

interface Props {
  id: number;
  isInFeed: boolean;
  isPin?: boolean;
}

export const PostContent = memo(({id, isInFeed, isPin}: Props) => {
  const dataPost = useUpdates(id);

  switch (dataPost?.truetype) {
    case ETypePost.announcement:
      return <AnnouncementPost isInFeed={isInFeed} id={id} isPin={isPin} />;
    case ETypePost.event:
      return <EventPost id={id} isInFeed={isInFeed} isPin={isPin} />;
    case ETypePost.update:
      return (
        <SWrapper>
          <QuickUpdatePost isInFeed={isInFeed} id={id} />
        </SWrapper>
      );
    case ETypePost.idea:
      return <IdeaPost isInFeed={isInFeed} id={id} />;
    case ETypePost.topic:
      return (
        <SWrapper>
          <TopicPost isInFeed={isInFeed} id={id} />
        </SWrapper>
      );
    case ETypePost.poll:
      return (
        <SWrapper>
          <PollPost isInFeed={isInFeed} id={id} />
        </SWrapper>
      );
    case ETypePost.styled:
      return <StyledPost isInFeed={isInFeed} id={id} />;
    case ETypePost.welcome:
      return <WelcomePost isInFeed={isInFeed} id={id} isPin={isPin} />;
    case ETypePost.company_letter:
      return (
        <LetterPost
          isInFeed={isInFeed}
          id={id}
          title={dataPost?.attachment.name}
          content={dataPost?.attachment.content}
          isPin={isPin}
        />
      );
    case ETypePost.company_core_values:
      return (
        <SWrapper>
          <CoreValuePost isInFeed={isInFeed} id={id} />
        </SWrapper>
      );
    default:
      return null;
  }
});

const SWrapper = styled.View<{isPin?: boolean}>`
  padding-left: ${p => (p.isPin ? 12 : 16)}px;
  padding-right: ${p => (p.isPin ? 12 : 16)}px;
  padding-top: ${p => (p.isPin ? 8 : 12)}px;
`;
