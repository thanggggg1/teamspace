import React, {memo, useCallback, useEffect, useMemo, useRef} from 'react';
import {
  AnimatedBottomSpace,
  AnimatedKeyboardAvoidingViewRef,
  DynamicHeader,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  UIButton,
  UITextInput,
  UIUserPickerInput,
} from '@true/ui';
import {
  Colors,
  Fonts,
  goBack,
  styled,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
  useTheme,
} from '@true/core';
import Animated, {
  interpolateColor,
  runOnUI,
  useAnimatedProps,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {AvatarPicker} from './components/AvatarPicker';
import {CheckboxWithText} from './components/CheckboxWithText';
import {CheckboxWithInput} from './components/CheckboxWithInput';
import LoadingModal from '@/components/LoadingModal';
import {EChannelType, ICreateChannelParams} from '@/store/channels/types';
import {
  requestCreateChannel,
  requestEditChannel,
} from '@/store/channels/functions';
import {navigateMessageScreen} from '@/utils/navigation';
import {SelectAdminRole} from './components/SelectAdminRole';
import {getChannels} from '@/store/channels';
import {View} from 'react-native';
import {CollapseFields} from './components/CollapseFields';
import {IC_FILLED_INFORMATION} from '@/assets';
import {requestForwardMessage} from '@/screens/MessageScreen/screens/ForwardScreen/ForwardModalChannel';

export interface CreateChannelScreenProps {
  channelType: EChannelType;
  channelId?: string | number;
  forwardMessageId?: string;
}

const GENERAL_INFO_TYPE: Record<EChannelType, string> = {
  forum: 'Channel forum will be structured into topics and posts.',
  stack: 'Stacked channels organize messages into open or closed conversations',
  company:
    'Everyone will join a company channel. Notifications of new messages will be off unless you are tagged.',
  [EChannelType.peer]: '',
  [EChannelType.channel]: '',
  [EChannelType.group]: '',
};

export const CreateChannelScreen = memo(() => {
  const ref = useRef<AnimatedKeyboardAvoidingViewRef>(null);
  const scrollRef = useRef<any>(null);
  const {channelType, channelId, forwardMessageId} =
    useNavigationParams<CreateChannelScreenProps>();
  const theme = useTheme();

  const params = useSharedValue<ICreateChannelParams>({
    name: '',
    admin_mode: 1,
    block_delete: 0,
    editable: 0,
    file: null,
    grace_edit: 0,
    grace_delete: 0,
    mam: 1,
    restricted_pin: 0,
    restricted_tag_all: 0,
    metatype: 'channel',
    followers: [],
  });

  useEffect(() => {
    let _params: ICreateChannelParams = {
      grace_delete: 0,
      name: '',
      block_delete: 0,
      editable: 0,
      file: null,
      grace_edit: 0,
      restricted_pin: 0,
      restricted_tag_all: 0,
      metatype: channelType,
    };

    const channel = getChannels(channelId?.toString() || '');

    if (channel) {
      _params = {
        name: channel.name,
        content: channel.content,
        mam: channel.config?.mam,
        block_delete: channel.config?.block_delete,
        editable: channel.config?.editable,
        file: {uri: channel.image} as any,
        grace_edit: channel.config?.grace_edit,
        grace_delete: channel.config?.grace_delete,
        restricted_pin: channel.config?.restricted_pin,
        restricted_tag_all: channel.config?.restricted_tag_all,
        metatype: channelType,
      };
    } else {
      if (
        channelType === EChannelType.channel ||
        channelType === EChannelType.group
      ) {
        _params = {
          ..._params,
          followers: [],
          mam: 1,
          admin_mode: 1,
        };
      } else if (channelType === EChannelType.company) {
        _params = {
          ..._params,
          guests: 0,
          restricted_pin: 1,
          restricted_tag_all: 1,
        };
      } else if (channelType === EChannelType.forum) {
        _params = {
          ..._params,
          guests: 0,
          followers: [],
          restricted_pin: 1,
          restricted_tag_all: 1,
        };
      } else if (channelType === EChannelType.stack) {
        _params = {
          ..._params,
          guests: 0,
          followers: [],
          restricted_pin: 1,
          restricted_tag_all: 1,
        };
      }
    }

    params.value = _params;
  }, [channelType, params, channelId]);

  const permissions = useMemo(() => {
    if (
      channelType === EChannelType.channel ||
      channelType === EChannelType.group
    ) {
      return [
        {
          keyName: 'mam',
          title: 'Allow members to directly add members',
        },
        {
          keyName: 'restricted_pin',
          title: 'Only admins can pin messages',
        },
        {
          keyName: 'restricted_tag_all',
          title: 'Only admins can tag all @all',
        },
      ];
    }

    return [
      {
        keyName: 'restricted_pin',
        title: 'Only admins can pin messages',
      },
      {
        keyName: 'restricted_tag_all',
        title: 'Only admins can tag all @all',
      },
      {
        keyName: 'guests',
        title: 'Enable guests',
      },
    ];
  }, [channelType]);

  const onChangeValue = useCallback(
    (key: string, value: any) => {
      runOnUI((_key, _value) => {
        'worklet';

        params.value = {
          ...params.value,
          [_key as any]: _value,
        };
      })(key, value);
    },
    [params],
  );

  const [{loading, error}, onCreateChannel] = useAsyncFn(async () => {
    if (channelId) {
      await requestEditChannel({...params.value, id: channelId});
      goBack();
      return;
    }

    const _params = {
      ...params.value,
      followers: [
        ...new Set([
          ...(params.value.followers || []),
          ...(params.value.admins || []),
        ]),
      ].join(','),
      admins: (params.value.admins || []).join(','),
    };

    const channel = await requestCreateChannel(_params);

    if (forwardMessageId && channel?.id)
      await requestForwardMessage(forwardMessageId, channel.id);

    navigateMessageScreen({
      channelId: channel?.id || '0',
    });
  }, [params, channelId, forwardMessageId]);

  const animatedActiveBtn = useDerivedValue(() => {
    if (channelId) {
      return !!params.value.name;
    }

    if (channelType === EChannelType.company) {
      return !!params.value.name;
    }
    return (
      !!params.value.name &&
      !!params.value.followers &&
      params.value.followers?.length > 0
    );
  }, [channelType, channelId]);

  const animatedBtnStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        animatedActiveBtn.value ? 1 : 0,
        [0, 1],
        [theme.neutral3, theme.primaryColor],
      ),
    };
  }, [theme]);

  const animatedProps = useAnimatedProps(() => {
    return {
      pointerEvents: animatedActiveBtn.value ? 'auto' : 'none',
    };
  }) as any;

  useAutoToastError(error);

  return (
    <ScreenWrapper isGrey={true}>
      <LoadingModal isVisible={loading} />
      <DynamicHeader
        title={channelId ? 'Edit channel' : 'Create channel'}
        rightComponent={
          <Animated.View animatedProps={animatedProps}>
            <SCreateBtn
              title={
                channelId ? 'Update' : forwardMessageId ? 'Send' : 'Create'
              }
              onPress={onCreateChannel}
              style={animatedBtnStyle}
            />
          </Animated.View>
        }
      />
      <MyKeyboardAvoidingView ref={ref} scrollRef={scrollRef}>
        <SScrollView
          keyboardShouldPersistTaps={'handled'}
          keyboardDismissMode={'interactive'}
          ref={scrollRef}>
          <SMarginView>
            <SGeneralInfo>General information</SGeneralInfo>
            {GENERAL_INFO_TYPE[channelType] ? (
              <SInfoView>
                <SInfoIcon source={IC_FILLED_INFORMATION} />
                <SInfoText>{GENERAL_INFO_TYPE[channelType]}</SInfoText>
              </SInfoView>
            ) : null}
            <SRow>
              <AvatarPicker params={params} />
              <View style={{width: 12}} />
              <SUITextInput
                keyName={'name'}
                params={params}
                title={'Channel name'}
                onChangeValue={onChangeValue}
                required
              />
            </SRow>

            {channelType !== EChannelType.company && !channelId ? (
              <SUIUserPickerInput
                type={'user'}
                keyName={'followers'}
                multiple={true}
                title={'Team members'}
                onChangeValue={onChangeValue}
                params={params}
                required
              />
            ) : null}
            <SUITextInput
              keyName={'content'}
              params={params}
              title={'Short description'}
              onChangeValue={onChangeValue}
            />
          </SMarginView>

          <CollapseFields>
            {!channelId ? (
              channelType === EChannelType.channel ||
              channelType === EChannelType.group ? (
                <SelectAdminRole
                  keyNameCheckbox={'admin_mode'}
                  keyName={'admins'}
                  params={params}
                />
              ) : (
                <SUIUserPickerInput
                  type={'user'}
                  keyName={'admins'}
                  multiple={true}
                  title={'Select admins'}
                  onChangeValue={onChangeValue}
                  params={params}
                />
              )
            ) : null}

            <TitleRow>
              <TitleSetting>{'Permissions'}</TitleSetting>
              <Divider />
            </TitleRow>
            {permissions.map((item, index) => (
              <CheckboxWithText
                key={index}
                params={params}
                keyName={item.keyName}
                title={item.title}
              />
            ))}

            <TitleRow>
              <TitleSetting>{'message deletions'}</TitleSetting>
              <Divider />
            </TitleRow>
            <CheckboxWithInput
              params={params}
              keyNameCheckbox={'block_delete'}
              titleCheckbox={'Block deleting messages after a certain period'}
              keyNameInput={'grace_delete'}
              titleInput={'Grace period'}
            />

            <TitleRow>
              <TitleSetting>{'message edits'}</TitleSetting>
              <Divider />
            </TitleRow>
            <CheckboxWithInput
              params={params}
              keyNameCheckbox={'editable'}
              titleCheckbox={
                'Allow people to edit their text messages after a certain period'
              }
              keyNameInput={'grace_edit'}
              titleInput={'Grace period'}
            />
          </CollapseFields>

          <AnimatedBottomSpace />
          <SBottomView style={{height: 8}} />
        </SScrollView>
      </MyKeyboardAvoidingView>
    </ScreenWrapper>
  );
});

const SScrollView = styled.ScrollView`
  padding: 8px 0;
`;

const SRow = styled.View`
  flex-direction: row;
  margin-bottom: 8px;
`;

const SUITextInput = styled(UITextInput)`
  flex: 1;
`;

const SUIUserPickerInput = styled(UIUserPickerInput)`
  margin-bottom: 8px;
`;

const TitleRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 12px 0;
`;

const TitleSetting = styled.Text`
  font-size: 12px;
  color: ${p => p.theme.neutral2};
  font-family: ${Fonts.Regular};
  text-transform: uppercase;
  margin-right: 12px;
`;

const Divider = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${p => p.theme.neutral6};
`;

const SCreateBtn = styled(UIButton).attrs(p => ({
  textStyle: {
    fontFamily: Fonts.Medium,
    fontSize: 14,
    lineHeight: 24,
    color: p.theme.backgroundColor,
  },
}))`
  margin-right: 16px;
  width: 80px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
`;

const SMarginView = styled.View`
  padding: 12px 16px;
  flex: 1;
  margin-bottom: 8px;
  background-color: ${p => p.theme.backgroundColor};
`;
const SBottomView = styled.View`
  //background-color: ${p => p.theme.backgroundColor};
  height: 16px;
`;

const SGeneralInfo = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 16px;
  line-height: 24px;
  font-family: ${Fonts.Medium};
  margin-bottom: 12px;
`;

const SInfoView = styled.View`
  background-color: ${Colors.blue3};
  padding: 12px 16px;
  flex-direction: row;
  align-items: center;
  border-radius: 8px;
  margin-bottom: 12px;
`;

const SInfoIcon = styled.Image`
  tint-color: ${Colors.blue1};
  margin-right: 8px;
`;

const SInfoText = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 12px;
  line-height: 16px;
  flex: 1;
`;
