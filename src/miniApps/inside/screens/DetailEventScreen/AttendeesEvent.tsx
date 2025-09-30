import React, {memo} from 'react';
import {styled, useTheme} from '@true/core';
import {UIButton, UIText} from '@true/ui';
import {IEvent} from '@inside/store/events/type';
import {AttendeeItem} from '@inside/screens/DetailEventScreen/AttendeeItem';
import {
  TabBar,
  TabFlashList,
  TabHeader,
  TabPager,
  TabView,
} from 'react-native-collapsable-tabview';
import {render2TabItem} from '@/components/TabItem';
import {EmptyView} from '@inside/components/EmptyView';
import {View} from 'react-native';
import {FlexCenter} from '@inside/utils/helper';

interface AttendeesEventProps {
  data: IEvent | undefined;
}

const renderItem = ({item}: {item: number}) => {
  return <AttendeeItem id={item} />;
};

export const AttendeesEvent = memo(function (props: AttendeesEventProps) {
  const {data} = props;

  const theme = useTheme();

  return (
    <>
      <TabHeader
        style={{
          backgroundColor: theme.backgroundColor,
        }}>
        <View style={{height: 8, backgroundColor: theme.neutral8}} />

        <FlexCenter>
          <UIText.HeaderMedium
            style={{
              paddingVertical: 12,
              paddingHorizontal: 16,
              flex: 1,
            }}>
            Attendees
          </UIText.HeaderMedium>
          {/*<UIButton source={IC_OUTLINED_PERSON_ADD}/>*/}
          {/*<SUIButton source={Icons.Outlined.MAGNIFYING_GLASS} onPress={} />*/}
        </FlexCenter>
        <TabBar
          verticalGap={8}
          horizontalGap={8}
          underlineStyle={{backgroundColor: theme.neutral7}}
          initialTabs={['All attendees', 'Guests', 'Pending approvals']}
          renderItem={render2TabItem}
        />
      </TabHeader>
      <TabPager>
        <TabView label={'All attendees'}>
          <TabFlashList
            estimatedItemSize={50}
            renderItem={renderItem}
            data={data?.attendees || []}
            ListEmptyComponent={<EmptyView />}
          />
        </TabView>
        <TabView label={'Guests'}>
          <TabFlashList
            estimatedItemSize={50}
            renderItem={renderItem}
            data={data?.followers || []}
            ListEmptyComponent={<EmptyView />}
          />
        </TabView>
        <TabView label={'Pending approvals'}>
          <TabFlashList
            estimatedItemSize={50}
            renderItem={renderItem}
            data={data?.invites || []}
            ListEmptyComponent={<EmptyView />}
          />
        </TabView>
      </TabPager>
    </>
    // <SingleTabView.Provider
    //   index={index}
    //   tabs={[
    //     {
    //       title: 'All attendees',
    //       content: p => (
    //         <ScrollableList
    //           data={data?.attendees || []}
    //           ListEmptyComponent={<EmptyView text="No attendee was found" />}
    //           loading={false}
    //           renderItem={({item}: any) => {
    //             return <AttendeeItem id={item} />;
    //           }}
    //           singleListIndex={p.singleListIndex}
    //           index={index}
    //         />
    //       ),
    //     },
    //     {
    //       title: 'Guests',
    //       content: p => (
    //         <ScrollableList
    //           data={data?.followers || []}
    //           ListEmptyComponent={<EmptyView text="No guest was found" />}
    //           loading={false}
    //           renderItem={({item}: any) => {
    //             return <AttendeeItem id={item} />;
    //           }}
    //           singleListIndex={p.singleListIndex}
    //           index={index}
    //         />
    //       ),
    //     },
    //     {
    //       title: 'Pending approvals',
    //       content: p => (
    //         <ScrollableList
    //           data={data?.invites || []}
    //           ListEmptyComponent={<EmptyView text="No pending approvals" />}
    //           loading={false}
    //           renderItem={({item}: any) => {
    //             return <AttendeeItem id={item} />;
    //           }}
    //           singleListIndex={p.singleListIndex}
    //           index={index}
    //         />
    //       ),
    //     },
    //   ]}>
    //   <SingleTabView.CollapsableTabBar hideSeparator>
    //     <SContainer>
    //       <FlexSpaceBetween>
    //         <UIText.HeaderMedium>Attendees</UIText.HeaderMedium>
    //         {/*<FlexCenter>*/}
    //         {/*  /!*<UIButton source={IC_OUTLINED_PERSON_ADD}/>*!/*/}
    //         {/*  <UIButton source={Icons.Outlined.MAGNIFYING_GLASS} />*/}
    //         {/*</FlexCenter>*/}
    //       </FlexSpaceBetween>
    //     </SContainer>
    //   </SingleTabView.CollapsableTabBar>
    //   <View
    //     style={{
    //       flex: 1,
    //       backgroundColor: 'transparent',
    //     }}>
    //     <SingleTabView.Content />
    //   </View>
    // </SingleTabView.Provider>
  );
});
const SContainer = styled.View`
  padding: 8px 16px;
  background-color: white;
`;
const SUIButton = styled(UIButton)`
  margin-right: 16px;
`;
