import React, {memo, useCallback, useMemo} from 'react';
import {Fonts, styled} from '@true/core';
import {useUpdates} from '@inside/store/updates';
import {ReactionList} from '@inside/components/ReactionList';
import {TouchableOpacity, View} from 'react-native';
import {ETypeUpdate} from '@inside/store/updates/type';
import {navigateToDetailPostScreen, openDetailEventScreen} from '@inside/utils';

interface Props {
  id: number;
  type: string;
}

export const PostStats = memo(({id, type}: Props) => {
  const dataPost = useUpdates(id);

  const stats = useMemo(
    () =>
      dataPost?.attachment
        ? {
            likes: dataPost.attachment?.reactions?.length || 0,
            comments: dataPost.attachment?.comments?.length || 0,
          }
        : dataPost?.stats,
    [dataPost],
  );

  const reactions = useMemo(
    () =>
      dataPost?.attachment
        ? dataPost?.attachment.reactions
        : dataPost?.reactions,
    [dataPost],
  );

  const onNavigateToDetail = useCallback(() => {
    if (
      type == ETypeUpdate.ANNOUNCEMENT ||
      type === ETypeUpdate.UPDATE ||
      type === ETypeUpdate.IDEA ||
      type === ETypeUpdate.TOPIC ||
      type === ETypeUpdate.POLL
    ) {
      navigateToDetailPostScreen({
        id: id || 0,
      });
      return;
    }
    if (type === ETypeUpdate.EVENT) {
      openDetailEventScreen({
        id: dataPost?.attachment.id,
      });
      return;
    }
    if (dataPost?.attachment) {
      navigateToDetailPostScreen({
        id: dataPost?.attachment.id || 0,
      });
      return;
    }
    return;
  }, [dataPost?.attachment, id, type]);

  if (stats?.likes > 0 || stats?.comments > 0) {
    return (
      <SSectionWrapper>
        {stats?.likes > 0 ? (
          <ReactionList
            withNumber={false}
            likes={stats?.likes}
            reactions={reactions}
          />
        ) : (
          <View />
        )}
        {stats?.comments > 0 ? (
          <TouchableOpacity hitSlop={8} onPress={onNavigateToDetail}>
            <STextComments>{`${stats?.comments} comments`}</STextComments>
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </SSectionWrapper>
    );
  }

  return <SSectionWrapper />;
});

const SSectionWrapper = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  padding: 8px 16px;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
`;

const STextComments = styled.Text`
  font-family: ${Fonts.Regular};
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.theme.neutral2};
`;
