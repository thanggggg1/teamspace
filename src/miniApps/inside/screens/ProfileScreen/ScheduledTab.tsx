import React, {memo, useCallback} from 'react';
import {ScrollableTabView} from '@true/ui';
import {SavedItemThumbnail} from '@inside/screens/ProfileScreen/SavedItemThumbnail';
import {requestSavedItems} from '@inside/store/saved/function';
import {getSavedByQuery, useSavedByQuery} from '@inside/store/saved';

interface ScheduledTabProps {
  index: number;
}

export const ScheduledTab = memo(function (props: ScheduledTabProps) {
  const {index} = props;
  const renderItem = useCallback(
    (item: any, index?: number, isLast?: boolean) => {
      return <SavedItemThumbnail id={item} />;
    },
    [],
  );
  return (
    <ScrollableTabView.List
      itemHeight={80}
      index={index}
      renderItem={renderItem}
      requestFn={requestSavedItems}
      getItemByQuery={getSavedByQuery}
      useItemByQuery={useSavedByQuery}
    />
  );
});
