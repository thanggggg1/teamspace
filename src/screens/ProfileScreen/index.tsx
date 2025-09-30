import {
  DynamicHeader,
  MapList,
  ScreenWrapper,
  Switch,
  UIButton,
} from '@true/ui';
import React, {memo, useMemo} from 'react';
import {ProfileHeader} from '@/screens/ProfileScreen/ProfileHeader';
import {
  BasicProjectSInfo,
  Colors,
  DeviceInfo,
  ETheme,
  logout,
  navigateToLoginScreen,
  setThemeName,
  styled,
  useAuthStore,
  useMe,
  useThemeStore,
} from '@true/core';
import {AccountItem} from '@/screens/ProfileScreen/AccountItem';
import {ActionButton} from '@/screens/ProfileScreen/ActionButton';
import {InfoItem} from '@/screens/ProfileScreen/InfoItem';
import LoadingModal from '@/components/LoadingModal';
import {Icons} from '@true/asset';
import {
  navigateToFeedbackScreen,
  openAccountSettingScreen,
} from '@/utils/navigation';
import {View} from 'react-native';

export const ProfileScreen = memo(() => {
  const {
    data: {currentEmail, allEmails},
  } = BasicProjectSInfo.useStore();
  const {authStage} = useAuthStore();
  const me = useMe();

  const _allEmails = useMemo(
    () => allEmails?.filter(item => item !== currentEmail) || [],
    [me, allEmails?.length],
  );

  return (
    <ScreenWrapper isGrey={true}>
      <LoadingModal isVisible={authStage === 'CHECKING'} />
      <DynamicHeader
        leftComponent={<View />}
        isTransparent={true}
        hideSeparator={true}
        rightComponent={
          <SUIButton
            onPress={() => openAccountSettingScreen({me})}
            source={Icons.Filled.COG_6_TOOTH}
          />
        }
      />
      <ProfileHeader />

      {/*<InfoItem*/}
      {/*  icon={IC_FILLED_DARK_MODE}*/}
      {/*  title={'Dark mode'}*/}
      {/*  rightComp={<ThemeSwitch />}*/}
      {/*/>*/}
      {/*<InfoItem icon={IC_COLOR} title={'Change color'} />*/}
      {/*<InfoItem icon={IC_SETTING} title={'Account manage'} />*/}
      <InfoItem
        icon={Icons.Filled.PENCIL_SQUARE}
        title={'Write a feedback'}
        rightComp={<SRightArrowIcon source={Icons.Filled.FORWARD} />}
        onPress={navigateToFeedbackScreen}
      />
      <InfoItem
        icon={Icons.Filled.DOCUMENT_DUPLICATE}
        title={'Current version'}
        hideBorder={true}
        rightComp={
          <SText>
            {DeviceInfo.appVersion} ({DeviceInfo.buildNumber})
          </SText>
        }
      />
      <SDivider />
      <MapList
        data={_allEmails}
        renderItem={({item}) => <AccountItem email={item} />}
      />

      <ActionButton
        icon={Icons.Filled.USER_PLUS}
        title={'Sign in with another account'}
        onPress={() => navigateToLoginScreen()}
      />

      <SLineDivider />

      <ActionButton
        icon={Icons.Filled.ARROW_RIGHT_ON_RECTANGLE}
        title={'Logout'}
        onPress={logout}
        color={Colors.red1}
      />
    </ScreenWrapper>
  );
});

const SDivider = styled.View`
  height: 8px;
  background-color: ${p => p.theme.neutral8};
`;
const SLineDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
  margin: 0 16px;
`;

const SText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 16px;
  line-height: 22px;
`;

const SUIButton = styled(UIButton)`
  margin-right: 16px;
`;

const SRightArrowIcon = styled.Image`
  color: ${p => p.theme.neutral2};
`;

export const ThemeSwitch = memo(() => {
  const {themeName} = useThemeStore();

  return (
    <Switch
      keyName={'dark_mode'}
      value={themeName === ETheme.dark}
      onPress={(_, value) => {
        setThemeName(value ? ETheme.dark : ETheme.light);
      }}
      debounce={true}
    />
  );
});
