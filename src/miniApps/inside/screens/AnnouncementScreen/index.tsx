import React, {memo, useCallback, useState} from 'react';
import {navigateToCreatePostScreen} from '@inside/utils';
import {ScreenWrapper, ScrollableTabView} from '@true/ui';
import {AnnouncementThumbnail} from '@inside/screens/AnnouncementScreen/AnnouncementThumbnail';
import {
  requestAllAnnouncements,
  requestCreatedAnnouncements,
} from '@inside/store/announcements/function';
import {
  getAnnouncementsByQuery,
  useAnnouncementsByQuery,
} from '@inside/store/announcements';
import {FilterAnnouncement} from '@inside/screens/AnnouncementScreen/FilterAnnouncement';
import {AnnouncementHeader} from '@inside/screens/AnnouncementScreen/AnnouncementHeader';
import {IFilterParams} from '@inside/screens/SearchScreen/type';

export const AnnouncementScreen = memo(function () {
  const [params, setParams] = useState<IFilterParams>({});
  const [value, setValue] = useState('');

  const onChangeText = useCallback(
    async (q: string) => {
      setValue(q);
    },
    [params],
  );
  const renderItem = useCallback(
    (item: any, index?: number, isLast?: boolean) => {
      return <AnnouncementThumbnail id={item} key={index} />;
    },
    [],
  );
  const onCreate = useCallback(() => {
    navigateToCreatePostScreen({
      type: 'announcement',
    });
  }, []);
  return (
    <ScreenWrapper isGrey={true}>
      <AnnouncementHeader
        title={'Announcements'}
        isSearch
        onChangeText={onChangeText}
        isBack
        onCreate={onCreate}
      />
      <ScrollableTabView.Provider
        params={{}}
        renderItem={renderItem}
        getItemByQuery={getAnnouncementsByQuery}
        useItemByQuery={useAnnouncementsByQuery}
        tabs={[
          {
            title: 'All',
            content: p => (
              <ScrollableTabView.List
                index={p.index}
                params={{q: value}}
                ListHeaderComponent={<FilterAnnouncement />}
                requestFn={requestAllAnnouncements}
              />
            ),
          },
          {
            title: 'Created by me',
            content: p => (
              <ScrollableTabView.List
                index={p.index}
                params={{q: value}}
                ListHeaderComponent={<FilterAnnouncement />}
                requestFn={requestCreatedAnnouncements}
                query={'created'}
              />
            ),
          },
        ]}>
        <ScrollableTabView.TabBar />
        <ScrollableTabView.Content />
      </ScrollableTabView.Provider>
    </ScreenWrapper>
  );
});
