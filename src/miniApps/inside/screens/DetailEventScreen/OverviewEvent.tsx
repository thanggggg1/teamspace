import React, {memo} from 'react';
import {CommentPreview} from '@true/ui';
import {EventDescription} from '@inside/screens/DetailEventScreen/EventDescription';
import {useEvents} from '@inside/store/events';
import {CommentEvent} from '@inside/screens/DetailEventScreen/CommentEvent';
import {TabScrollView} from 'react-native-collapsable-tabview';
import {View} from 'react-native';
import {useTheme} from '@true/core';
import {navigateMessageScreenByUserId} from '@/utils/navigation';

interface OverviewEventProps {
  id: number;
}

export const OverviewEvent = memo(function (props: OverviewEventProps) {
  const {id} = props;
  const data = useEvents(id);
  const theme = useTheme();

  return (
    <CommentPreview.Provider
      onOpenMessage={navigateMessageScreenByUserId}
      appName={'inside'}
      type={'comment'}
      hid={data?.hid || ''}
      token={data?.token || ''}>
      <TabScrollView keyboardShouldPersistTaps="handled">
        <View style={{height: 8, backgroundColor: theme.neutral8}} />
        <EventDescription content={data?.content} attachments={data?.files} />
        <CommentEvent />
      </TabScrollView>
      <CommentPreview.Input />
    </CommentPreview.Provider>
  );
});
