import {Fonts, styled, useTheme} from '@true/core';
import React, {memo, useCallback} from 'react';
import {EventThumbnail} from '@inside/screens/EventScreen/EventThumbnail';
import {useEventsByQuery} from '@inside/store/events';
import {EmptyView} from '@inside/components/EmptyView';
import {TabFlashList} from 'react-native-collapsable-tabview';
import {View} from 'react-native';

interface OtherEventsProps {
  id: number;
}

export const OtherEvents = memo(function (props: OtherEventsProps) {
  const {id} = props;
  const listOtherEvents = useEventsByQuery('all').filter(item => {
    return item.toString() != id.toString();
  });
  const renderItem = useCallback(({item}: any) => {
    return <EventThumbnail id={item} />;
  }, []);

  const theme = useTheme();

  return (
    <TabFlashList
      data={listOtherEvents}
      ListEmptyComponent={
        <EmptyView style={{top: 50}} text="No event was found" />
      }
      ListHeaderComponent={
        <>
          <View style={{height: 8, backgroundColor: theme.neutral8}} />
          <SHeader>
            <STitle>Other events</STitle>
          </SHeader>
        </>
      }
      renderItem={renderItem}
      estimatedItemSize={100}
    />
  );
});
const SHeader = styled.View`
  padding: 8px 16px;
`;
const STitle = styled.Text`
  font-family: ${Fonts.Bold};
  font-size: 16px;
  color: #242424;
`;
