import React, {memo, useCallback, useEffect, useMemo} from 'react';
import {
  createBottomSheetNavigator,
  createHoldMenuNavigator,
  DrawerStack,
  DrawStackComponent,
  MainStack,
  MainStackComponent,
  ModalStack,
  ModalStackComponent,
  RichTextEditorScreen,
  TabBarIcon,
  TabBarStack,
  TabBarStackComponent,
  WebViewScreen,
  UserPickerScreen,
  SelectorScreen,
} from '@true/ui';
import {interactManager, lazily} from '@true/core';
import {HomeScreen} from '@/screens/HomeScreen';
import {
  getNotiLinkStack,
  setNotiLinkStack,
  useConnectMSSocket,
  useLiveSocketHandler,
  useMSSocketHandler,
  useNotiPress,
} from '@/components/Socket';
import {LoadingModalScreen} from '@/components/LoadingModal';
import {Dimensions, Platform, StyleSheet} from 'react-native';
import {MyAnimatedReaction} from '@/components/Message/components/MyAnimationReaction';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {Icons} from '@true/asset';
import SplashScreen from 'react-native-splash-screen';
import {
  syncNewChannels,
  syncNewComments,
  syncSocketChannel,
  syncUpdateChannels,
} from '@/store/channels/socket';
import {
  onSocketUserOffline,
  onSocketUserOnline,
} from '@/store/onlineUsers/socket';
import {MessageScreen} from '@/screens/MessageScreen';
import {useAppProvider} from '@/contexts/AppContext';
import {} from '@true/ui/src/components/UIInput/UIUserPickerInput/BottomSheet/UserPickerScreen';

const {ChannelFileScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/ChannelFileScreen'),
);

const {SearchMessageScreen} = lazily(
  () => import('@/screens/HomeScreen/screens/SearchMessageScreen'),
);

const {AvatarBottomSheet} = lazily(
  () => import('@/screens/ProfileScreen/AvatarBottomSheet'),
);

const {AccountSettingScreen} = lazily(
  () => import('@/screens/ProfileScreen/screens/AccountSettingScreen'),
);

const {PreviewMessageScreen} = lazily(
  () => import('@/screens/HomeScreen/screens/PreviewMessageScreen'),
);

const {CustomDrawer} = lazily(() => import('@inside/components/CustomDrawer'));

const {MainInsideRouter} = lazily(
  () => import('@/miniApps/inside/InsideRoutes'),
);
const {AvatarListBottomSheet} = lazily(
  () => import('@inside/screens/EventScreen/AvatarListBottomSheet'),
);
const {CreateChannelRoute} = lazily(
  () => import('@/screens/CreateConversationScreen/routes'),
);

const {CreatePollScreen} = lazily(
  () => import('@/components/CreatePollScreen'),
);
const {CommentScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/CommentScreen'),
);
const {MessageListPinnedScreen} = lazily(
  () =>
    import('@/screens/MessageScreen/screens/PinnedScreen/PinnedMessageScreen'),
);
const {NotiScreen} = lazily(() => import('./screens/NotiScreen'));
const {ProfileScreen} = lazily(() => import('@/screens/ProfileScreen'));
const {ProfileScreen: InsideProfileScreen} = lazily(
  () => import('@inside/screens/ProfileScreen'),
);
const {InviteMembersScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/InviteMembersScreen'),
);
const {FeedbackScreen} = lazily(
  () => import('@/screens/ProfileScreen/screens/FeedbackScreen'),
);
const {FeedbackSuccessScreen} = lazily(
  () => import('@/screens/ProfileScreen/screens/FeedbackSuccessScreen'),
);
const {UserSelectorScreen} = lazily(
  () => import('@/screens/CreateConversationScreen/screens/UserSelectorScreen'),
);
const {ChannelMembersScreen} = lazily(
  () =>
    import('@/screens/CreateConversationScreen/screens/ChannelMembersScreen'),
);
const {ProfileModal} = lazily(
  () => import('@/screens/CreateConversationScreen/modal/ProfileModal'),
);
const {ReactionsListBottomSheet} = lazily(
  () =>
    import(
      '@/components/Message/components/ReactionsBottom/ReactionsListBottomSheet'
    ),
);
const {UsersModal} = lazily(
  () => import('@/screens/CreateConversationScreen/modal/UsersModal'),
);
const {GroupsScreen} = lazily(
  () => import('@/screens/CreateConversationScreen/screens/GroupsScreen'),
);
const {MessageActionScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/MessageAction'),
);
const {CreateChannelScreen} = lazily(
  () =>
    import('@/screens/CreateConversationScreen/screens/CreateChannelScreen'),
);

const {SearchScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/SearchScreen'),
);
const {SavedMessageScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/SavedMessageScreen'),
);

const {MemberScreen} = lazily(() => import('@/screens/MemberScreen'));

const {InsideRoutes} = lazily(() => import('@/miniApps/inside/InsideRoutes'));

const {ChannelActionScreen} = lazily(
  () => import('@inside/screens/ChannelScreen/screens/ChannelAction'),
);
const {SelectTypePostScreen} = lazily(
  () => import('@inside/screens/SelectTypePostScreen'),
);

const {ActionPostScreen} = lazily(
  () => import('@inside/components/PostThumbnail/BottomSheet/ActionPostScreen'),
);

const {ChannelDetailScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/ChannelDetailScreen'),
);
const {AdditionalInfoScreen} = lazily(
  () =>
    import(
      '@/screens/MessageScreen/screens/ChannelDetailScreen/screens/AdditionalInfoScreen'
    ),
);
const {PollDetailScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/PollDetailScreen'),
);
const {BotCommandScreen} = lazily(
  () => import('@/screens/MessageScreen/screens/BotCommandScreen'),
);
const {ForwardScreen} = lazily(
  () =>
    import(
      '@/screens/MessageScreen/screens/ForwardScreen/MessageForwardScreen'
    ),
);
const {CreateConversationScreen} = lazily(
  () => import('@/screens/CreateConversationScreen'),
);
const {CreateGroupChatScreen} = lazily(
  () =>
    import('@/screens/CreateConversationScreen/screens/CreateGroupChatScreen'),
);

const BottomSheetStack = createBottomSheetNavigator();
const HoldMenuStack = createHoldMenuNavigator();

const Tab = memo(() => {
  return (
    <TabBarStackComponent>
      <TabBarStack.Screen
        name={'Messages'}
        component={HomeScreen}
        options={{
          title: 'Messages',
          tabBarIcon: ({focused}) => (
            <TabBarIcon
              isFocused={focused}
              icon={
                focused
                  ? Icons.Filled.CHAT_BUBBLE_LEFT_RIGHT
                  : Icons.Outlined.CHAT_BUBBLE_LEFT_RIGHT
              }
            />
          ),
        }}
      />
      <TabBarStack.Screen
        name={'Inside'}
        component={InsideRoutes}
        options={{
          title: 'Inside',
          tabBarIcon: ({focused}) => (
            <TabBarIcon
              isFocused={focused}
              icon={focused ? Icons.Filled.NEWSPAPER : Icons.Outlined.NEWSPAPER}
            />
          ),
        }}
      />
      <TabBarStack.Screen
        name={'People'}
        component={MemberScreen}
        options={{
          title: 'People',
          tabBarIcon: ({focused}) => (
            <TabBarIcon
              isFocused={focused}
              icon={focused ? Icons.Filled.USERS : Icons.Outlined.USERS}
            />
          ),
        }}
      />
      <TabBarStack.Screen
        name={'Notifications'}
        component={NotiScreen}
        options={{
          title: 'Notifications',
          tabBarIcon: ({focused}) => (
            <TabBarIcon
              isFocused={focused}
              icon={focused ? Icons.Filled.BELL : Icons.Outlined.BELL}
            />
          ),
        }}
      />

      <TabBarStack.Screen
        name={'Menu'}
        component={ProfileScreen}
        options={{
          title: 'Menu',
          tabBarIcon: ({focused}) => (
            <TabBarIcon
              isFocused={focused}
              icon={focused ? Icons.Filled.BARS_3 : Icons.Outlined.BARS_3}
            />
          ),
        }}
      />
    </TabBarStackComponent>
  );
});

const Main = memo(() => {
  const notiParams = useMemo(() => {
    const link = getNotiLinkStack();

    if (link.startsWith('base-m://channel/')) {
      const array = link.split('base-m://channel/')[1].split('/');

      const messageId = array.indexOf('comment') !== -1 ? array[2] : undefined;
      const invited = array.indexOf('invited') !== -1;

      let initialRouteName = 'MessageScreen';
      if (messageId !== undefined) initialRouteName = 'CommentScreen';
      if (invited) initialRouteName = 'InviteMembersScreen';

      setNotiLinkStack('');

      return {
        channelId: array[0],
        messageId,
        invited,
        initialRouteName,
      };
    }

    return undefined;
  }, []);

  return (
    <MainStackComponent
      screenOptions={{
        animation: Platform.OS == 'ios' ? 'slide_from_left' : 'fade',
      }}
      initialRouteName={notiParams?.initialRouteName}>
      <MainStack.Screen name={'Tab'} component={Tab} />

      <MainStack.Screen
        initialParams={{channelId: notiParams?.channelId}}
        name={'MessageScreen'}
        component={MessageScreen}
      />

      <MainStack.Screen
        initialParams={{messageId: notiParams?.messageId}}
        name={'CommentScreen'}
        component={CommentScreen}
      />

      <MainStack.Group
        screenOptions={{
          animation: 'fade',
        }}>
        <MainStack.Screen
          initialParams={{channelId: notiParams?.channelId}}
          name={'InviteMembersScreen'}
          component={InviteMembersScreen}
        />
        <MainStack.Screen
          name={'ChannelMembersScreen'}
          component={ChannelMembersScreen}
        />
        <MainStack.Screen
          name={'UserSelectorScreen'}
          component={UserSelectorScreen}
        />
        <MainStack.Screen
          name={'MessageListPinnedScreen'}
          component={MessageListPinnedScreen}
        />
        <MainStack.Screen name={'SearchScreen'} component={SearchScreen} />
        <MainStack.Screen
          name={'SavedMessageScreen'}
          component={SavedMessageScreen}
        />
        <MainStack.Screen
          name={'ChannelFileScreen'}
          component={ChannelFileScreen}
        />

        <MainStack.Screen name={'ForwardScreen'} component={ForwardScreen} />
        <MainStack.Screen
          name={'PollDetailScreen'}
          component={PollDetailScreen}
        />
        <MainStack.Screen
          name={'BotCommandScreen'}
          component={BotCommandScreen}
        />

        <MainStack.Screen
          name={'ChannelDetailScreen'}
          component={ChannelDetailScreen}
        />
        <MainStack.Screen
          name={'AdditionalInfoScreen'}
          component={AdditionalInfoScreen}
        />

        {/*<MainStack.Screen*/}
        {/*  name={'CreateConversationScreen'}*/}
        {/*  component={CreateConversationScreen}*/}
        {/*/>*/}
        <MainStack.Screen
          name={'CreateGroupChatScreen'}
          component={CreateGroupChatScreen}
        />
        <MainStack.Screen
          name={'CreateChannelScreen'}
          component={CreateChannelScreen}
        />
      </MainStack.Group>

      <MainStack.Screen
        name={'MainInsideRouter'}
        component={MainInsideRouter}
      />

      <MainStack.Screen
        name={'CreateChannelScreenFromMessage'}
        component={CreateChannelScreen}
      />

      <MainStack.Screen name={'FeedbackScreen'} component={FeedbackScreen} />
      <MainStack.Screen
        name={'FeedbackSuccessScreen'}
        component={FeedbackSuccessScreen}
      />

      <MainStack.Screen
        name={'InsideProfileScreen'}
        component={InsideProfileScreen}
      />
      <MainStack.Screen name={'ProfileScreen'} component={ProfileScreen} />
      <MainStack.Screen
        name={'AccountSettingScreen'}
        component={AccountSettingScreen}
      />

      {/* -- Modal stack -- */}
      <MainStack.Group
        screenOptions={{
          animation: Platform.OS == 'ios' ? 'slide_from_bottom' : 'fade',
        }}>
        <MainStack.Screen name={'Main'} component={Main} />
        <MainStack.Screen
          name={'CreateConversationScreen'}
          component={CreateChannelRoute}
        />
        <MainStack.Screen name={'GroupsScreen'} component={GroupsScreen} />
        <MainStack.Screen
          name={'CreatePollScreen'}
          component={CreatePollScreen}
        />
        <MainStack.Screen
          name={'RichTextEditorScreen'}
          component={RichTextEditorScreen}
        />
        <MainStack.Screen name={'WebViewScreen'} component={WebViewScreen} />
        <MainStack.Screen
          name={'SearchMessageScreen'}
          component={SearchMessageScreen}
        />
      </MainStack.Group>
    </MainStackComponent>
  );
});

const Drawer = memo(function Drawer() {
  return (
    <DrawStackComponent
      screenOptions={{
        swipeEnabled: false,
        drawerStyle: {
          width: Dimensions.get('window').width * 0.8,
          overflow: 'hidden',
        },
      }}
      drawerContent={props => <CustomDrawer {...props} />}>
      <DrawerStack.Screen name="Main" component={Main} />
    </DrawStackComponent>
  );
});

const BottomSheet = memo(() => {
  const onDismiss = useCallback(() => {
    dimsissBottomSheet(true);
  }, []);

  return (
    <BottomSheetStack.Navigator>
      <BottomSheetStack.Screen name={'Drawer'} component={Drawer} />
      <BottomSheetStack.Screen
        name={'ProfileModal'}
        component={ProfileModal}
        options={{
          snapPoints: [450, 600],
          onDismiss,
        }}
      />
      <BottomSheetStack.Screen
        name={'UsersModal'}
        component={UsersModal}
        options={{
          snapPoints: ['50%', '90%'],
          onDismiss,
        }}
      />
      <BottomSheetStack.Screen
        name={'ReactionsListBottomSheet'}
        component={ReactionsListBottomSheet}
        options={{
          snapPoints: ['50%', '90%'],
          onDismiss,
        }}
      />
      <BottomSheetStack.Screen
        name={'AvatarBottomSheet'}
        component={AvatarBottomSheet}
        options={{onDismiss}}
      />
      <BottomSheetStack.Screen
        name={'PreviewMessageScreen'}
        component={PreviewMessageScreen}
        options={{
          snapPoints: ['95%'],
          detached: true,
          backgroundStyle: styles.modal,
        }}
      />

      {/* -- Inside Bottom sheet screens -- */}
      <BottomSheetStack.Screen
        name={'ChannelActionScreen'}
        component={ChannelActionScreen}
      />
      <BottomSheetStack.Screen
        name={'SelectTypePostScreen'}
        component={SelectTypePostScreen}
      />
      <BottomSheetStack.Screen
        name={'ActionPostScreen'}
        component={ActionPostScreen}
      />
      <BottomSheetStack.Screen
        name={'AvatarListBottomSheet'}
        component={AvatarListBottomSheet}
        options={{
          snapPoints: ['50%', '90%'],
        }}
      />
      <BottomSheetStack.Screen
        name={'UserPickerScreen'}
        component={UserPickerScreen}
        options={{
          snapPoints: ['100%'],
        }}
      />
      <BottomSheetStack.Screen
        name={'SelectorScreen'}
        component={SelectorScreen}
      />
    </BottomSheetStack.Navigator>
  );
});

export const Routes = memo(() => {
  useNotiPress();
  useConnectMSSocket?.();
  const {scrollOffset} = useAppProvider();
  useMSSocketHandler(
    {
      onMessageReceived: e => syncNewChannels(e, scrollOffset.value < 100),
      onMessageUpdated: syncUpdateChannels,
      onChannel: syncSocketChannel,
    },
    [],
  );

  useLiveSocketHandler({
    onNotification: syncNewComments,
    onUserOffline: onSocketUserOffline,
    onUserOnline: onSocketUserOnline,
  });

  useEffect(() => {
    interactManager(
      () => {
        SplashScreen.hide();
      },
      Platform.OS === 'ios' ? 1 : 150,
    );
  }, []);

  const onDismiss = useCallback(() => {
    dimsissBottomSheet(true);
  }, []);

  return (
    <>
      <HoldMenuStack.Navigator>
        <HoldMenuStack.Screen name={'BottomSheet'} component={BottomSheet} />
        <HoldMenuStack.Screen
          name={'MessageActionScreen'}
          component={MessageActionScreen}
          options={{
            onDismiss: onDismiss,
            menuAnchorPosition: 'top-center',
            safeAreaInsets: {top: 0, left: 10, right: 10, bottom: 50},
            isFullScreenMenu: true,
          }}
        />
      </HoldMenuStack.Navigator>
      <LoadingModalScreen />
      <MyAnimatedReaction />
    </>
  );
});

const styles = StyleSheet.create({
  modal: {
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginHorizontal: 12,
  },
});
