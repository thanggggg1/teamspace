import {DynamicHeader, ScreenWrapper} from '@true/ui';
import React, {memo} from 'react';
import {getUser, styled, useMe, useNavigationParams} from '@true/core';
import {ProfileInfoSection} from '@inside/screens/ProfileScreen/ProfileInfoSection';
import {ChannelProfile} from '@inside/screens/ProfileScreen/ChannelProfile';
import {EventProfile} from '@inside/screens/ProfileScreen/EventProfile';
import {HomeProfile} from '@inside/screens/ProfileScreen/HomeProfile';
import {SavedItemTab} from '@inside/screens/ProfileScreen/SavedItemTab';
import {
  TabBar,
  TabHeader,
  TabPager,
  TabRoot,
  TabView,
} from 'react-native-collapsable-tabview';
import {renderTabItem, STabBarDivider} from '@/components/TabItem';
import {useSharedValue} from 'react-native-reanimated';

export interface ProfileScreenParams {
  username: string;
  user_id: string | number | undefined;
}

export const ProfileScreen = memo(function () {
  const {username, user_id} = useNavigationParams<ProfileScreenParams>();
  const me = useMe();
  const user = getUser(user_id as string);

  const animatedOffset = useSharedValue(0);

  return (
    <ScreenWrapper isGrey>
      <DynamicHeader
        title={user?.name || ''}
        hideSeparator={true}
        animatedCollapseIndex={animatedOffset}
      />
      <TabRoot>
        <STabHeader
          onCollapse={(offset: number) => {
            'worklet';
            animatedOffset.value = offset;
          }}
          HeaderComponent={<ProfileInfoSection data={user} />}>
          <TabBar
            display={'minWindowWidth'}
            initialTabs={['Home', 'Joined event', 'Joined channels']}
            renderItem={renderTabItem}
          />
          <STabBarDivider />
        </STabHeader>
        <TabPager>
          <TabView label={'Home'}>
            <HomeProfile username={username} />
          </TabView>
          <TabView label={'Joined event'}>
            <EventProfile username={username} />
          </TabView>
          <TabView label={'Joined channels'}>
            <ChannelProfile username={username} />
          </TabView>
          {username === me?.username ? (
            <TabView label={'Saved items'}>
              <SavedItemTab />
            </TabView>
          ) : null}
          {username === me?.username ? (
            <TabView label={'Scheduled items'}>
              <SavedItemTab />
            </TabView>
          ) : null}
        </TabPager>
      </TabRoot>
    </ScreenWrapper>
  );
});

const STabHeader = styled(TabHeader)`
  background-color: ${p => p.theme.backgroundColor};
`;
export default ProfileScreen;
