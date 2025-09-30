import React, {memo} from 'react';

import {
  createBottomSheetNavigator,
  MainStack,
  MainStackComponent,
  ModalStack,
  ModalStackComponent,
  RichTextEditorScreen,
  UserPickerModal,
} from '@true/ui';
import {lazily} from '@true/core';
import {CreateStyledUpdateScreen} from '@inside/screens/CreateStyledUpdateScreen';
import {TransitionPresets} from '@react-navigation/stack';
import {LoadingModalScreen} from './components/LoadingModal';
import HomeScreen from '@inside/screens/HomeScreen';
import {PostImageProvider} from '@inside/components/PostThumbnail/postImageProvider';

const {BoardLetterSetting} = lazily(
  () => import('@inside/screens/SettingScreen/BoardLetterSetting'),
);
const {CoreValueSetting} = lazily(
  () => import('@inside/screens/SettingScreen/CoreValueSetting'),
);
const {PermissionSetting} = lazily(
  () => import('@inside/screens/SettingScreen/PermissionSetting'),
);
const {EditCompanyScreen} = lazily(
  () => import('@inside/screens/SettingScreen/EditCompanyScreen'),
);
const {SettingChannel} = lazily(
  () => import('@inside/screens/SettingScreen/SettingChannel'),
);
const {FilterScreen} = lazily(() => import('@inside/screens/FilterScreen'));
const {BoardLetterScreen} = lazily(
  () => import('@inside/screens/BoardLetterScreen'),
);
const {SearchScreen} = lazily(() => import('@inside/screens/SearchScreen'));

const {AnnouncementScreen} = lazily(
  () => import('@inside/screens/AnnouncementScreen'),
);

const {AddMemberScreen} = lazily(
  () => import('@inside/screens/AddMemberScreen'),
);
const {EventScreen} = lazily(() => import('@inside/screens/EventScreen'));
const {DetailEventScreen} = lazily(
  () => import('@inside/screens/DetailEventScreen'),
);

const {CreateEventScreen} = lazily(
  () => import('@inside/screens/CreateEventScreen'),
);
const {FilteredTypeScreen} = lazily(
  () => import('@inside/screens/UpdateTypesScreen/FilteredTypeScreen'),
);

const {BaseDriveScreen} = lazily(
  () => import('@inside/screens/BaseDriveScreen'),
);

const {CameraRollScreen} = lazily(
  () => import('@inside/screens/CameraRollScreen'),
);

const {ChannelScreen} = lazily(() => import('@inside/screens/ChannelScreen'));

const {DetailChannelScreen} = lazily(
  () => import('@inside/screens/DetailChannelScreen'),
);

const {DetailPostScreen} = lazily(
  () => import('@inside/screens/DetailPostScreen'),
);

const {CreatePostScreen} = lazily(
  () => import('@inside/screens/CreatePostScreen'),
);

const {ProfileScreen} = lazily(() => import('@inside/screens/ProfileScreen'));

const {CreateChannelScreen} = lazily(
  () => import('@inside/screens/CreateChannelScreen'),
);

const {CreatePollScreen} = lazily(
  () => import('@inside/screens/CreatePollScreen'),
);

const {CoreValueScreen} = lazily(
  () => import('@inside/screens/CoreValueScreen'),
);

const {UpdateTypesScreen} = lazily(
  () => import('@inside/screens/UpdateTypesScreen'),
);
const {VisionScreen} = lazily(() => import('@inside/screens/VisionScreen'));

const {CreateLetterScreen} = lazily(
  () => import('@inside/screens/CreateLetterScreen'),
);

const {CreateCoreValueScreen} = lazily(
  () => import('@inside/screens/CreateCoreValueScreen'),
);

const {CreateTopicScreen} = lazily(
  () => import('@inside/screens/CreateTopicScreen'),
);

const {SettingScreen} = lazily(() => import('@inside/screens/SettingScreen'));
const {SelectTypePostScreen} = lazily(
  () => import('@inside/screens/SelectTypePostScreen'),
);
const {ChannelActionScreen} = lazily(
  () => import('@inside/screens/ChannelScreen/screens/ChannelAction'),
);
const {ActionPostScreen} = lazily(
  () => import('@inside/components/PostThumbnail/BottomSheet/ActionPostScreen'),
);
const {PhotoViewScreen} = lazily(
  () => import('@inside/screens/PhotoViewScreen'),
);
const {CommentScreen} = lazily(() => import('@inside/screens/CommentScreen'));

const BottomSheet = createBottomSheetNavigator();

export const MainInsideRouter = memo(() => {
  return (
    <MainStackComponent>
      <MainStack.Screen
        name={'SearchScreen'}
        component={SearchScreen}
        options={{
          animation: 'fade_from_bottom',
        }}
      />
      <MainStack.Screen
        name={'CommentScreen'}
        component={CommentScreen}
        options={{
          animation: 'fade_from_bottom',
        }}
      />
      <MainStack.Screen
        name={'DetailEventScreen'}
        component={DetailEventScreen}
      />
      <MainStack.Screen
        name={'DetailPostScreen'}
        component={DetailPostScreen}
      />
      <MainStack.Screen
        name={'CreateEventScreen'}
        component={CreateEventScreen}
      />
      <MainStack.Screen name={'EventScreen'} component={EventScreen} />
      <MainStack.Screen
        name={'FilteredTypeScreen'}
        component={FilteredTypeScreen}
      />
      <MainStack.Screen
        name={'RichTextEditorScreen'}
        component={RichTextEditorScreen}
      />
      <MainStack.Screen name={'BaseDriveScreen'} component={BaseDriveScreen} />
      <MainStack.Screen name={'ChannelsScreen'} component={ChannelScreen} />
      <MainStack.Screen
        name={'DetailChannelScreen'}
        component={DetailChannelScreen}
      />
      {/*<MainStack.Screen*/}
      {/*  name={'DetailPostScreen'}*/}
      {/*  component={DetailPostScreen}*/}
      {/*/>*/}
      <MainStack.Screen
        name={'CreatePostScreen'}
        component={CreatePostScreen}
      />

      <MainStack.Screen
        name={'CreateChannelScreen'}
        component={CreateChannelScreen}
      />
      <MainStack.Screen
        name={'EditCompanyScreen'}
        component={EditCompanyScreen}
      />
      <MainStack.Screen
        name={'PermissionSetting'}
        component={PermissionSetting}
      />
      <MainStack.Screen
        name={'AddMemberScreen'}
        component={AddMemberScreen}
        options={{presentation: 'containedModal'}}
      />
      <MainStack.Screen
        name={'UpdateTypesScreen'}
        component={UpdateTypesScreen}
      />
      <MainStack.Screen
        name={'CoreValueSetting'}
        component={CoreValueSetting}
      />
      <MainStack.Screen
        name={'BoardLetterSetting'}
        component={BoardLetterSetting}
      />
      <MainStack.Screen
        name={'CreatePollScreen'}
        component={CreatePollScreen}
      />
      <MainStack.Screen name={'CoreValueScreen'} component={CoreValueScreen} />
      <MainStack.Screen name={'ProfileScreen'} component={ProfileScreen} />
      <MainStack.Screen
        name={'BoardLetterScreen'}
        component={BoardLetterScreen}
      />
      <MainStack.Screen
        name={'SettingChannelScreen'}
        component={SettingChannel}
      />
      <MainStack.Screen
        name={'CreateLetterScreen'}
        component={CreateLetterScreen}
      />
      <MainStack.Screen
        name={'CreateCoreValueScreen'}
        component={CreateCoreValueScreen}
      />
      <MainStack.Screen
        name={'CreateTopicScreen'}
        component={CreateTopicScreen}
      />
      <MainStack.Screen name={'VisionScreen'} component={VisionScreen} />
      <MainStack.Screen
        name={'AnnouncementScreen'}
        component={AnnouncementScreen}
      />
      <MainStack.Screen name={'SettingScreen'} component={SettingScreen} />
      <MainStack.Screen
        name={'CreateStyledUpdateScreen'}
        component={CreateStyledUpdateScreen}
      />

      <MainStack.Screen
        options={{
          presentation: 'transparentModal',
        }}
        name={'CameraRollScreen'}
        component={CameraRollScreen}
      />
      <MainStack.Screen
        options={{presentation: 'containedModal'}}
        name={'UserPickerModal'}
        component={UserPickerModal}
      />
      <MainStack.Screen name={'FilterScreen'} component={FilterScreen} />
    </MainStackComponent>
  );
});
export const Main = memo(() => {
  return (
    <MainStackComponent>
      <MainStack.Screen name={'Main'} component={HomeScreen} />
    </MainStackComponent>
  );
});

export const InsideRoutes = memo(() => {
  return (
    <PostImageProvider>
      <ModalStackComponent>
        <ModalStack.Screen name={'Modal'} component={Main} />
        <ModalStack.Group
          // @ts-ignore
          screenOptions={{
            presentation: 'transparentModal',
            ...TransitionPresets.ScaleFromCenterAndroid,
          }}>
          <ModalStack.Screen
            name={'PhotoViewScreen'}
            component={PhotoViewScreen}
          />
        </ModalStack.Group>
      </ModalStackComponent>
      <LoadingModalScreen />
    </PostImageProvider>
  );
});

// const Drawer = memo(function Drawer() {
//   return (
//     <DrawStackComponent drawerContent={props => <CustomDrawer {...props} />}>
//       <DrawerStack.Screen name="Main" component={Modal} />
//     </DrawStackComponent>
//   );
// });

export const InsideBottomSheetRoutes = memo(() => {
  return (
    // <PostImageProvider>
    //   <BottomSheet.Navigator>
    //     {/*<BottomSheet.Screen name={'Main'} component={InsideRoutes} />*/}
    <>
      <BottomSheet.Screen
        name={'ChannelActionScreen'}
        component={ChannelActionScreen}
      />
      <BottomSheet.Screen
        name={'SelectTypePostScreen'}
        component={SelectTypePostScreen}
      />
      <BottomSheet.Screen
        name={'ActionPostScreen'}
        component={ActionPostScreen}
      />
    </>
    //   </BottomSheet.Navigator>
    //   <LoadingModalScreen />
    // </PostImageProvider>
  );
});
