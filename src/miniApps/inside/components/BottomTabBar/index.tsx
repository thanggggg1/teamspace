import React, { memo, useCallback } from "react";
import { TabBarStack, TabBarStackComponent } from "@true/ui";
import { styled } from "@true/core";
import ListAppScreen from "@multiple-platform/applist";

import { IC_FILLED_GRID_VIEW, IC_FILLED_HOME, IC_OUTLINED_GRID_VIEW, IC_OUTLINED_HOME, Icons } from "@true/asset";
import HomeScreen, { homeScreenRef } from "@inside/screens/HomeScreen";
import { UpdateTypesScreen } from "@inside/screens/UpdateTypesScreen";
import ChannelScreen from "@inside/screens/ChannelScreen";
import { MenuScreen } from "@inside/screens/MenuScreen";

// const {MenuScreen} = lazily(() => import('@inside/screens/MenuScreen'));
// const {UpdateTypesScreen} = lazily(() => import('@inside/screens/UpdateTypesScreen'));
// const {ChannelScreen} = lazily(() => import('@inside/screens/ChannelScreen'));

const TabIcon = styled.Image<{ active: boolean }>`
  width: 24px;
  height: 24px;
  tint-color: ${p => (p.active ? p.theme.primaryColor : "#666666")};
`;
const HomeIcon = memo(({ focused }: { focused: boolean }) => {
  return (
    <TabIcon
      source={focused ? IC_FILLED_HOME : IC_OUTLINED_HOME}
      active={focused}
    />
  );
});

const UpdateTypesIcon = memo(({ focused }: { focused: boolean }) => {
  return (
    <TabIcon
      source={focused ? Icons.Filled.NEWSPAPER : Icons.Outlined.NEWSPAPER}
      active={focused}
    />
  );
});

const ChannelsIcon = memo(({ focused }: { focused: boolean }) => {
  return <TabIcon source={Icons.Outlined.GLOBAL} active={focused} />;
});
const ApplicationIcon = memo(({ focused }: { focused: boolean }) => {
  return (
    <TabIcon
      source={focused ? IC_FILLED_GRID_VIEW : IC_OUTLINED_GRID_VIEW}
      active={focused}
    />
  );
});
const MenuIcon = memo(({ focused }: { focused: boolean }) => {
  return (
    <TabIcon
      source={focused ? Icons.Filled.BARS_3 : Icons.Outlined.BARS_3}
      active={focused}
    />
  );
});

export const BottomTabBar = memo(function() {
  const scrollToTop = useCallback(() => {
    homeScreenRef.current?.scrollToOffset({ animated: true, offset: 0 });
  }, []);

  return (
    <TabBarStackComponent>
      <TabBarStack.Screen
        name={"Home"}
        component={HomeScreen}
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => <HomeIcon focused={focused} />
        }}
      />
      <TabBarStack.Screen
        name={"UpdateTypesScreen"}
        component={UpdateTypesScreen}
        options={{
          title: "Types",
          tabBarIcon: ({ focused }) => <UpdateTypesIcon focused={focused} />
        }}
      />
      <TabBarStack.Screen
        name={"ChannelsScreen"}
        component={ChannelScreen}
        options={{
          title: "Channels",
          tabBarIcon: ({ focused }) => <ChannelsIcon focused={focused} />
        }}
      />
      <TabBarStack.Screen
        name={"ApplicationScreen"}
        component={ListAppScreen}
        options={{
          title: "Platform",
          tabBarIcon: ({ focused }) => <ApplicationIcon focused={focused} />
        }}
      />
      <TabBarStack.Screen
        name={"MenuScreen"}
        component={MenuScreen}
        options={{
          title: "Menu",
          tabBarIcon: ({ focused }) => <MenuIcon focused={focused} />
        }}
      />
    </TabBarStackComponent>
  );
});
