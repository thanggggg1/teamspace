import React, {memo, useCallback} from 'react';
import {useEventsByQuery} from '@inside/store/events';
import {EventThumbnail} from '../EventScreen/EventThumbnail';
import {requestEventsProfile} from '@inside/store/events/function';
import {TabList} from '@inside/screens/ProfileScreen/TabList';

interface EventProfileProps {
  username: string;
}

export const EventProfile = memo(function (props: EventProfileProps) {
  const {username} = props;
  const renderItem = useCallback(
    ({item}: {item: any}) => {
      return <EventThumbnail id={item} />;
    },
    [username],
  );
  return (
    <TabList
      params={{username}}
      renderItem={renderItem}
      requestFn={requestEventsProfile}
      useItemByQuery={useEventsByQuery}
      query={username}
    />
  );
});
