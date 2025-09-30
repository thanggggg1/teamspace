import React, {memo, useEffect} from 'react';
import {HeaderEvent} from '@inside/screens/DetailEventScreen/HeaderEvent';
import {CoverInfoEvent} from '@inside/screens/DetailEventScreen/CoverInfoEvent';
import {ScreenWrapper} from '@true/ui';
import {OverviewEvent} from '@inside/screens/DetailEventScreen/OverviewEvent';
import {AttendeesEvent} from '@inside/screens/DetailEventScreen/AttendeesEvent';
import {OtherEvents} from '@inside/screens/DetailEventScreen/OtherEvents';
import {useEvents} from '@inside/store/events';
import {
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
  useTheme,
} from '@true/core';
import {requestEvent} from '@inside/store/events/function';
import {EventInformation} from '@inside/screens/DetailEventScreen/EventInformation';
import {
  TabBar,
  TabHeader,
  TabPager,
  TabRoot,
  TabView,
} from 'react-native-collapsable-tabview';
import {renderTabItem} from '@/components/TabItem';
import {useSharedValue} from 'react-native-reanimated';
import {View} from 'react-native';

export interface DetailEventScreenParams {
  id: number;
}

export const DetailEventScreen = memo(function () {
  const {id} = useNavigationParams<DetailEventScreenParams>();
  const data = useEvents(id);

  const theme = useTheme();

  const animatedOffset = useSharedValue(0);

  const [{error: firstError}, loadFirst] = useAsyncFn(
    () => requestEvent({event_id: id}),
    [id],
  );

  useEffect(() => {
    loadFirst().then();
  }, []);

  useAutoToastError(firstError);

  return (
    <ScreenWrapper isGrey={true}>
      <HeaderEvent animatedOffset={animatedOffset} id={id} />
      <TabRoot
        initialHeight={{
          header: 368,
        }}>
        <TabHeader
          pointerEvents={'box-none'}
          onCollapse={offset => {
            'worklet';
            animatedOffset.value = offset;
          }}
          style={{backgroundColor: theme.backgroundColor}}
          HeaderComponent={
            <>
              <View
                pointerEvents={'box-none'}
                style={{height: 150, backgroundColor: theme.backgroundColor}}
              />
              <CoverInfoEvent id={id} />
            </>
          }>
          <TabBar
            initialTabs={['Overview', 'Attendees', 'Detail', 'Other events']}
            renderItem={renderTabItem}
          />
        </TabHeader>
        <TabPager>
          <TabView label={'Overview'}>
            <OverviewEvent id={id} />
          </TabView>
          <TabView label={'Attendees'}>
            <AttendeesEvent data={data} />
          </TabView>
          <TabView label={'Detail'}>
            <EventInformation id={id} />
          </TabView>
          <TabView label={'Other events'}>
            <OtherEvents id={id} />
          </TabView>
        </TabPager>
      </TabRoot>
    </ScreenWrapper>
  );
});
export default DetailEventScreen;
