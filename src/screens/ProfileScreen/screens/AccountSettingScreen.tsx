import React, {memo, useCallback, useRef} from 'react';
import {
  AnimatedBottomSpace,
  DynamicHeader,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  UIButton,
  UIDateTimeInput,
  UITextInput,
  UITextStyle,
} from '@true/ui';
import {
  Colors,
  goBack,
  IUser,
  styled,
  ToastService,
  useAsyncFn,
  useAutoToastError,
  useMe,
} from '@true/core';
import {AvatarButton} from '@/components/AvatarButton';
import {requestEditAccount, requestEditAvatar} from '@/store/config/funtions';
import {openAvatarBottomSheet} from '@/utils/navigation';
import {useSharedValue} from 'react-native-reanimated';
import {ScrollView} from 'react-native';
import moment from 'moment';

export interface AccountSettingScreenProps {
  me?: IUser;
}

export const AccountSettingScreen = memo(() => {
  const me = useMe();

  const params = useSharedValue({
    first_name: me?.first_name || '',
    last_name: me?.last_name || '',
    title: me?.title || '',
    phone: me?.phone || '',
    address: me?.address || '',
    date: moment(
      me?.dob.day + '/' + me?.dob.month + '/' + me?.dob.year,
      'DD/MM/YYYY',
    ).unix(),
  });

  const [{error, loading}, onEditAvatar] = useAsyncFn(requestEditAvatar);

  const onPressAvatar = useCallback(() => {
    openAvatarBottomSheet({
      onPickImage: image => {
        if (image) {
          onEditAvatar({image}).then();
        }
      },
    });
  }, []);

  const [{loading: saveLoading, error: saveError}, onSave] =
    useAsyncFn(async () => {
      let {date, ...prevParams} = params.value;
      const time = moment(date, 'X');

      const day = time.date();
      const month = time.month() + 1;
      const year = time.year();

      const submitParams = {
        ...prevParams,
        dob_day: day,
        dob_month: month,
        dob_year: year,
      };

      await requestEditAccount(submitParams);
      goBack();
      ToastService.simpleShow('Update account successfully');
    }, []);

  useAutoToastError(error);
  useAutoToastError(saveError);

  const scrollRef = useRef<ScrollView>(null);

  return (
    <ScreenWrapper>
      <DynamicHeader
        title={'Account settings'}
        rightComponent={
          <SSaveButton
            title={'Save'}
            onPress={onSave}
            loading={saveLoading}
            hideContentWhileLoading={true}
          />
        }
      />
      <MyKeyboardAvoidingView scrollRef={scrollRef}>
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <SCenterView>
            <SAvatarButton
              loading={loading}
              uri={me?.gavatar}
              size={80}
              onPress={() => {}}
              disabled={true}
            />
            <SChangeAvatarButton
              title={'Change avatar'}
              onPress={onPressAvatar}
            />
          </SCenterView>
          <SFieldsView>
            <SUITextInput
              keyName={'first_name'}
              title={'Firstname'}
              params={params}
            />
            <SUITextInput
              keyName={'last_name'}
              title={'Lastname'}
              params={params}
            />
            <SUITextInput keyName={'title'} title={'Role'} params={params} />
            <SUITextInput
              keyName={'phone'}
              title={'Phone number'}
              keyboardType={'numeric'}
              params={params}
            />
            <SUIDateTimeInput
              mode={'date'}
              keyName={'date'}
              title={'Date of birth'}
              params={params}
            />
            <SUITextInput
              keyName={'address'}
              title={'Address'}
              params={params}
            />
          </SFieldsView>
          <AnimatedBottomSpace />
        </ScrollView>
      </MyKeyboardAvoidingView>
    </ScreenWrapper>
  );
});

const SSaveButton = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_medium,
    color: Colors.white,
  },
}))`
  border-radius: 8px;
  padding: 4px 16px;
  background-color: ${p => p.theme.primaryColor};
  margin-right: 16px;
  justify-content: center;
  align-items: center;
  width: 80px;
`;

const SChangeAvatarButton = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_medium,
    color: Colors.blue1,
  },
}))`
  margin-top: 8px;
  margin-bottom: 16px;
`;

const SCenterView = styled.View`
  align-items: center;
`;

const SFieldsView = styled.View`
  margin: 0 16px;
`;

const SAvatarButton = styled(AvatarButton)`
  margin-top: 16px;
`;

const SUITextInput = styled(UITextInput)`
  margin-bottom: 8px;
`;

const SUIDateTimeInput = styled(UIDateTimeInput)`
  margin-bottom: 8px;
`;
