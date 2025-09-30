import {memo, useCallback} from 'react';
import {SingleTabView} from '@true/ui';
import {HeaderTabCustom} from '@inside/screens/DetailChannelScreen/HeaderTabChannel';
import {TopicThumbnail} from '@inside/screens/DetailChannelScreen/TopicThumbnail';
import {getTopicsByQuery, useTopicsByQuery} from '@inside/store/topics';
import {
  requestMyTopicsChannel,
  requestTopicsChannel,
} from '@inside/store/topics/function';

interface TopicChannelProps {
  index: number;
  path: string;
}

export const TopicChannel = memo(function (props: TopicChannelProps) {
  const {index, path} = props;
  const renderItem = useCallback(
    (item: any, index?: number, isLast?: boolean) => {
      return <TopicThumbnail id={item} />;
    },
    [],
  );
  return (
    <SingleTabView.Provider
      index={index}
      // level={1}
      renderItem={renderItem}
      getItemByQuery={getTopicsByQuery}
      useItemByQuery={useTopicsByQuery}
      tabs={[
        {
          title: 'Topics',
          content: p => (
            <SingleTabView.List
              {...p}
              params={{path}}
              requestFn={requestTopicsChannel}
              query={path}
              // hideSeparateView={true}
            />
          ),
        },
        {
          title: 'Created by me',
          content: p => (
            <SingleTabView.List
              {...p}
              requestFn={requestMyTopicsChannel}
              params={{path}}
              query={`created_${path}`}
              // hideSeparateView={true}
            />
          ),
        },
      ]}>
      <SingleTabView.CollapsableTabBar
        hideSeparator={true}
        >
        <HeaderTabCustom title={'Topics'} />
      </SingleTabView.CollapsableTabBar>
      <SingleTabView.Content />
    </SingleTabView.Provider>
  );
});
