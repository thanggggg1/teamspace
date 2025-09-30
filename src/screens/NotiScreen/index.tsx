import {ScreenWrapper, LeftModalHeader, ScrollableTabView, UIText} from '@true/ui';
import React, {memo, useCallback} from 'react';
import {Fonts, ignoreWarnings, styled, translate, useTheme} from '@true/core';
import {
  getNotification,
  getNotificationsByQuery,
  setNotificationsQuery,
  syncNotifications,
  useNotificationsByQuery,
} from '@/store/notifications';
import NotificationRow from '@/screens/NotiScreen/components/NotificationRow';
import {ListEmpty} from '@/components/ListEmpty';
import {LiveEmit} from '@/components/Socket';
import Animated, {SharedValue, useAnimatedStyle} from 'react-native-reanimated';
import moment from 'moment';

ignoreWarnings(['']);

export const NotiScreen = memo(() => {
  const requestFn = useCallback(async (params: any, query?: string) => {
    const {rows} = await LiveEmit.notificationsGet({
      last_update: 0,
      tab: params.tab || 'all',
    });
    syncNotifications(rows);
    setNotificationsQuery(prev => ({
      ...prev,
      [query || 'all']: rows.map(item => item.id),
    }));
  }, []);

  return (
    <ScreenWrapper>
      <LeftModalHeader
        title={'Notification'}
        hideCloseIcon={true}
        hideSeparator={true}
      />
      <ScrollableTabView.Provider
        itemHeight={100}
        useItemByQuery={useNotificationsByQuery}
        getItemByQuery={getNotificationsByQuery}
        requestFn={requestFn}
        renderItem={renderItem}
        renderSection={renderSection}
        ListEmptyComponent={<Empty />}
        setMap={setMap}
        tabs={[
          {
            title: 'All',
            content: p => <ScrollableTabView.List {...p} />,
          },
          {
            title: 'Mentioned',
            content: p => <ScrollableTabView.List {...p} tab={'mentioned'} />,
          },
          {
            title: 'Priority',
            content: p => <ScrollableTabView.List {...p} tab={'priority'} />,
          },
          {
            title: 'Archived',
            content: p => <ScrollableTabView.List {...p} tab={'archived'} />,
          },
        ]}>
        <ScrollableTabView.TabBar renderTab={props => <TabItem {...props} />} />
        <ScrollableTabView.Content />
      </ScrollableTabView.Provider>
    </ScreenWrapper>
  );
});

const renderItem = (id: number | string) => {
  return <NotificationRow id={id as number} />;
};

const renderSection = (title: string | number) => (
  <SSectionText>{title}</SSectionText>
);

const SSectionText = styled(UIText.CaptionMedium500)`
  color: ${p => p.theme.neutral2};
  padding: 12px 16px 4px;
`;

const setMap = (data: (string | number)[]) => {
  let map: any = {};
  let _data = [];
  for (let id of data) {
    const notification = getNotification(id as number);

    const diff = moment().diff(
      moment(notification?.since, 'X').startOf('day'),
      'days',
    );

    const date = moment(notification?.since, 'X').format('DD/MM/YYYY');

    const dateStr = diff == 0 ? 'Today' : diff == 1 ? ' Yesterday' : date;

    map = {...map, [dateStr]: [...(map?.[dateStr] || []), id]};
    _data.push(dateStr);
  }

  _data = [...new Set(_data)];

  return {
    map: map,
    data: _data,
  };
};

const TabItem = memo(
  ({
    title,
    isActive,
    query,
  }: {
    title: string;
    isActive: SharedValue<boolean>;
    query: string;
  }) => {
    const theme = useTheme();

    const textStyle = useAnimatedStyle(
      () => ({
        color: isActive.value ? theme.neutral1 : theme.neutral2,
        fontFamily: isActive.value ? Fonts.Bold : Fonts.Normal,
      }),
      [],
    );

    // const count = getNotificationsByQuery(query);

    return (
      <STabContainer>
        <STabText style={textStyle}>{title}</STabText>
      </STabContainer>
    );
  },
);

const STabContainer = styled.View`
  align-items: center;
  padding: 12px 16px;
`;
const STabText = styled(Animated.Text)``;

const Empty = memo(() => {
  return (
    <ListEmpty
      image={require('@/assets/empty/no-notifications.png')}
      text={translate('You have no notifications')}
      size={70}
    />
  );
});

const ImageEmpty = styled.Image`
  width: 70px;
  height: 70px;
`;
