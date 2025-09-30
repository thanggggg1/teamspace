import {memo, useCallback} from 'react';
import {
  Fonts,
  goBack,
  IC_BIRTHDAY_CAKE,
  IC_EMAIL,
  IC_USER_GROUP,
  interactManager,
  styled,
  useNavigationParams,
  useUser,
} from '@true/core';
import {
  Clipboard,
  ImageSourcePropType,
  Linking,
  ToastAndroid,
} from 'react-native';
import SimpleToast from 'react-native-simple-toast';
import {navigateMessageScreen, openGroupsScreen} from '@/utils/navigation';
import {
  AnimatedBottomSpace,
  ButtonProps,
  openPhotoViewScreen,
  UIButton,
  useBottomSheetNavigator,
} from '@true/ui';
import CustomAvatar from '@/components/Avatar';
import {IC_PHONE, IC_SEND} from '@/assets';
import {BottomSheetView} from '@gorhom/bottom-sheet';
import {getChannelByUser} from '@/store/channels';

const InfoRow = memo(
  ({
    title,
    highlighted = false,
    iconSource,
    ...props
  }: {
    title?: string;
    highlighted?: boolean;
    iconSource?: ImageSourcePropType;
  } & ButtonProps) => {
    return (
      <InfoRowWrapper {...props}>
        {iconSource ? (
          <InfoRowIcon highlighted={highlighted} source={iconSource} />
        ) : null}
        <InfoRowTitle highlighted={highlighted} numberOfLines={1}>
          {title}
        </InfoRowTitle>
      </InfoRowWrapper>
    );
  },
);

const InfoRowWrapper = styled(UIButton)`
  height: 44px;
  align-items: center;
  justify-content: flex-start;
  flex-direction: row;
  width: 100%;
  padding: 0 20px;
  margin-top: 4px;
`;

const InfoRowTitle = styled.Text<{highlighted: boolean}>`
  font-size: 16px;
  color: ${p => (p.highlighted ? p.theme.primaryColor : p.theme.neutral1)};
`;

const InfoRowIcon = styled.Image<{highlighted?: boolean}>`
  margin-right: 16px;
  tint-color: ${p => (p.highlighted ? p.theme.primaryColor : p.theme.neutral2)};
`;

export interface ProfileModalProps {
  id: string | number;
}

export const ProfileModal = memo(() => {
  const {id} = useNavigationParams<ProfileModalProps>();
  const user = useUser(id as string);
  // const {animatedSnapPoints, onViewLayout} = useBottomSheetNavigator();

  const onCopyPhone = useCallback(() => {
    Clipboard.setString(user?.phone || '');
    SimpleToast.show('copied', ToastAndroid.SHORT);
  }, [user]);

  const onCopyEmail = useCallback(() => {
    Clipboard.setString(user?.email || '');
    SimpleToast.show('copied', ToastAndroid.SHORT);
  }, [user]);

  const onPressEmail = useCallback(() => {
    goBack();
    interactManager(() => {
      user && Linking.openURL('mailto:' + user?.email || '');
    }, 150);
  }, [user]);

  const onPressPhone = useCallback(() => {
    goBack();
    interactManager(() => {
      user && Linking.openURL('tel:' + user?.phone || '');
    }, 150);
  }, [user]);

  const onPressAvatar = useCallback(() => {
    goBack();
    interactManager(() => {
      openPhotoViewScreen({
        images: [user?.gavatar || ''],
        initialIndex: 0,
      });
    }, 100);
  }, [user?.gavatar]);

  const onPressGroup = useCallback(() => {
    goBack();
    interactManager(() => {
      openGroupsScreen({userId: id});
    }, 50);
  }, [100]);

  const onNavToMessScreen = useCallback(() => {
    goBack();
    interactManager(() => {
      const channelId = getChannelByUser()?.[id.toString()];
      if (channelId) {
        navigateMessageScreen({
          channelId: channelId,
        });
      } else {
        navigateMessageScreen({
          getByUserId: id.toString(),
          channelId: '0',
        });
      }
    }, 100);
  }, [id]);

  return (
    <BottomSheetView>
      <Wrapper>
        <HeaderWrapper>
          <UIButton onPress={onPressAvatar}>
            <CustomAvatar disableClick userId={id} size={64} />
          </UIButton>
          <SInfoView>
            <SName>{user?.name || ''}</SName>
            <STitle>@{user?.username || ''}</STitle>
            <STitle>{user?.title || 'No title'}</STitle>
          </SInfoView>
        </HeaderWrapper>
        <SMessageBtn title={'Message'} onPress={onNavToMessScreen} />
      </Wrapper>
      <SDivider />
      {user?.phone ? (
        <InfoRow
          title={user?.phone}
          iconSource={IC_PHONE}
          onPress={onPressPhone}
          onLongPress={onCopyPhone}
        />
      ) : null}
      <InfoRow
        title={user?.email}
        iconSource={IC_EMAIL}
        onPress={onPressEmail}
        onLongPress={onCopyEmail}
      />
      <InfoRow
        title={`${user?.dob?.day}/${user?.dob?.month || 0}/${
          user?.dob?.year || 0
        }`}
        iconSource={IC_BIRTHDAY_CAKE}
      />
      <InfoRow
        title={'Group information'}
        highlighted
        iconSource={IC_USER_GROUP}
        onPress={onPressGroup}
      />
      <AnimatedBottomSpace />
    </BottomSheetView>
  );
});

const Wrapper = styled.View`
  //flex: 1;
  padding: 16px;
`;

const HeaderWrapper = styled.View`
  flex-direction: row;
  //flex: 1;
`;

const SInfoView = styled.View`
  flex: 1;
  margin-left: 12px;
`;

const SName = styled.Text`
  font-size: 18px;
  line-height: 22px;
  font-family: ${Fonts.Bold};
  color: ${p => p.theme.neutral1};
`;

const STitle = styled.Text`
  font-size: 14px;
  line-height: 22px;
  font-family: ${Fonts.Regular};
  color: ${p => p.theme.neutral2};
  margin-top: 0px;
`;

const SDivider = styled.View`
  height: 8px;
  width: 100%;
  background-color: ${p => p.theme.neutral8};
`;

const SMessageBtn = styled(UIButton).attrs(p => ({
  source: IC_SEND,
  imageSize: 22,
  imageStyle: {
    tintColor: p.theme.backgroundColor,
  },
  textStyle: {
    fontSize: 16,
    textAlign: 'center',
    color: p.theme.backgroundColor,
    height: '100%',
    marginRight: 8,
  },
}))`
  width: 100%;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  margin-top: 16px;
  background-color: ${p => p.theme.primaryColor};
`;
