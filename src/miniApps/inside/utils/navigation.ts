import {createNavigate, navigation} from '@true/core';
import {DetailEventScreenParams} from '@inside/screens/DetailEventScreen';
import {BaseDriveScreenParams} from '@inside/screens/BaseDriveScreen';
import {CameraRollScreenParams} from '@inside/screens/CameraRollScreen';
import {DetailChannelScreenParams} from '@inside/screens/DetailChannelScreen';
import {CreatePostScreenParams} from '@inside/screens/CreatePostScreen';
import {DetailPostScreenParams} from '@inside/screens/DetailPostScreen';
import {ProfileScreenParams} from '@inside/screens/ProfileScreen';
import {CreateEventScreenParams} from '@inside/screens/CreateEventScreen';
import {CreateLetterScreenParams} from '@inside/screens/CreateLetterScreen';
import {CreateCoreValueScreenParams} from '@inside/screens/CreateCoreValueScreen';
import {FilterParams} from '@inside/screens/FilterScreen';
import {CreateTopicScreenParams} from '@inside/screens/CreateTopicScreen';
import {SearchScreenParams} from '@inside/screens/SearchScreen';
import {FilteredTypeScreenParams} from '@inside/screens/UpdateTypesScreen/FilteredTypeScreen';
import {ChannelActionScreenParams} from '@inside/screens/ChannelScreen/screens/ChannelAction';
import {CreateStyledUpdateScreenParams} from '@inside/screens/CreateStyledUpdateScreen';
import {AddMemberScreenProps} from '@inside/screens/AddMemberScreen';
import {PhotoViewScreenProps} from '@inside/screens/PhotoViewScreen';
import {CreateChannelScreenParams} from '@inside/screens/CreateChannelScreen';
import {DrawerActions} from '@react-navigation/native';

const createNavigateStackInside =
  <T extends object>(screenStackName: string) =>
  (params?: T) =>
    navigation().navigate('MainInsideRouter', {
      screen: screenStackName,
      params,
    });
export const openDetailEventScreen =
  createNavigateStackInside<DetailEventScreenParams>('DetailEventScreen');
export const navigateToCreateEvent =
  createNavigateStackInside<CreateEventScreenParams>('CreateEventScreen');
export const openBaseDriveScreen =
  createNavigateStackInside<BaseDriveScreenParams>('BaseDriveScreen');
export const navigateToEventScreen = createNavigateStackInside('EventScreen');
export const navigateToChannelScreen =
  createNavigateStackInside('ChannelsScreen');
export const navigateToDetailChannelScreen =
  createNavigateStackInside<DetailChannelScreenParams>('DetailChannelScreen');
export const navigateToDetailPostScreen =
  createNavigateStackInside<DetailPostScreenParams>('DetailPostScreen');
export const navigateToCreatePostScreen =
  createNavigateStackInside<CreatePostScreenParams>('CreatePostScreen');
export const navigateToCreateStyledUpdateScreen =
  createNavigateStackInside<CreateStyledUpdateScreenParams>(
    'CreateStyledUpdateScreen',
  );
export const navigateToAllMomentsScreen =
  createNavigateStackInside('AllMomentsScreen');
export const navigateToProfileScreen =
  createNavigateStackInside<ProfileScreenParams>('ProfileScreen');
export const navigateToCreateChannelScreen =
  createNavigateStackInside<CreateChannelScreenParams>('CreateChannelScreen');
export const navigateToPermissionSetting =
  createNavigateStackInside('PermissionSetting');

export const navigateToCoreValueScreen =
  createNavigateStackInside('CoreValueScreen');
export const navigateToBoardLetterScreen =
  createNavigateStackInside('BoardLetterScreen');
export const navigateToCoreValueSetting =
  createNavigateStackInside('CoreValueSetting');

export const navigateToBoardLetterSetting =
  createNavigateStackInside('BoardLetterSetting');

export const navigateToEditCustomFormScreen = createNavigateStackInside(
  'EditCustomFormScreen',
);

export const navigateToCreateLetterScreen =
  createNavigateStackInside<CreateLetterScreenParams>('CreateLetterScreen');
export const navigateToCreateCoreValueScreen =
  createNavigateStackInside<CreateCoreValueScreenParams>(
    'CreateCoreValueScreen',
  );
export const navigateToCreateTopicScreen =
  createNavigateStackInside<CreateTopicScreenParams>('CreateTopicScreen');

export const navigateToSearchScreen =
  createNavigateStackInside<SearchScreenParams>('SearchScreen');

export const navigateToAddMemberScreen =
  createNavigateStackInside<AddMemberScreenProps>('AddMemberScreen');

export const navigateToAnnouncementScreen =
  createNavigateStackInside('AnnouncementScreen');

export const navigateToSettingScreen =
  createNavigateStackInside('SettingScreen');
export const navigateToEditCompanyScreen =
  createNavigateStackInside('EditCompanyScreen');
export const navigateToSettingChannelScreen = createNavigateStackInside(
  'SettingChannelScreen',
);

export const navigateToFilteredTypeScreen =
  createNavigateStackInside<FilteredTypeScreenParams>('FilteredTypeScreen');

export const openCameraRollScreen =
  createNavigateStackInside<CameraRollScreenParams>('CameraRollScreen');

export const navigateToCreatePollScreen =
  createNavigateStackInside('CreatePollScreen');
export const navigateToFilterScreen =
  createNavigateStackInside<FilterParams>('FilterScreen');

export const openChannelActionScreen =
  createNavigate<ChannelActionScreenParams>('ChannelActionScreen');
export const openSelectTypePostScreen = createNavigate('SelectTypePostScreen');
export const openActionPostScreen = createNavigate('ActionPostScreen');
export const navigateToVisionScreen = createNavigateStackInside('VisionScreen');
export const navigateToUpdateTypesScreen =
  createNavigateStackInside('UpdateTypesScreen');

export const navigatePhotoViewScreen =
  createNavigateStackInside<PhotoViewScreenProps>('PhotoViewScreen');

export const openDrawer = navigation().dispatch(DrawerActions.openDrawer());
export const closeDrawer = navigation().dispatch(DrawerActions.closeDrawer());
