import React, {memo, useCallback} from 'react';
import {SavedItemThumbnail} from '@inside/screens/ProfileScreen/SavedItemThumbnail';
import {requestSavedItems} from '@inside/store/saved/function';
import {useSavedByQuery} from '@inside/store/saved';
import {TabList} from '@inside/screens/ProfileScreen/TabList';

interface SavedItemTabProps {}

export const SavedItemTab = memo(function (props: SavedItemTabProps) {
  const renderItem = useCallback(({item}: {item: any}) => {
    return <SavedItemThumbnail id={item} />;
  }, []);
  return (
    <TabList
      query={'all'}
      renderItem={renderItem}
      requestFn={requestSavedItems}
      useItemByQuery={useSavedByQuery}
    />
  );
});
