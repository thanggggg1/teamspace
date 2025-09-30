import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  LeftModalHeader,
  MapList,
  ScreenWrapper,
  UIText,
  UITextInput,
  UISelectorInput,
  UIUserPickerInput,
  UIBottomButton,
} from '@true/ui';
import {
  Colors,
  Fetch,
  goBack,
  interactManager,
  styled,
  ToastService,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
  useTheme,
  wait,
} from '@true/core';
import {useChannelBot} from '@/store/bots';
import {IC_DEFAULT_AVATAR} from '@/assets';
import {ScrollView, StyleSheet} from 'react-native';
import {IBotContext, IBotContextTemplate, IBotParam} from '@/store/bots/type';
import {SharedValue, useSharedValue} from 'react-native-reanimated';
import {requestBotContext, submitChannelBot} from '@/store/bots/functions';
import {Buffer} from 'buffer';
import {TextInputRef} from '@/screens/MessageScreen/component/Input';

export interface BotCommandScreenParams {
  channelBotId: string;
  channelId: string;
}

export const BotCommandScreen = memo(function CommandBotScreen() {
  const {channelBotId, channelId} =
    useNavigationParams<BotCommandScreenParams>();

  const params = useSharedValue<{[key: string]: any}>({});
  const channelBot = useChannelBot(channelBotId);
  const [optionMap, setOptionMap] = useState<{
    [key: string]: (IBotContextTemplate | string)[];
  }>({});
  const renderItem = useCallback(
    ({item, index}: {item: IBotParam; index: number}) => {
      return (
        <Item index={index} item={item} params={params} optionMap={optionMap} />
      );
    },
    [params, optionMap],
  );

  const onRequestContext = useCallback(async () => {
    if (!channelBot?.bot_id) return;
    const optionMap = await requestBotContext({bot_id: channelBot.bot_id});
    setOptionMap(optionMap);
  }, []);

  useEffect(() => {
    if (channelBot?.metatype === 'system') {
      onRequestContext().then();
    }
  }, []);

  const listParams = useMemo(
    () => [
      ...(channelBot?.params || []).map(item => ({...item, required: true})),
      ...(channelBot?.optionals || []),
    ],
    [channelBot],
  );

  const paramsRequireMap = useMemo(() => {
    if (!channelBot?.params) return {};
    let result: {[id: string]: boolean} = {};
    for (let value of channelBot.params) {
      result[value.key] = true;
    }
    return result;
  }, []);

  const theme = useTheme();

  const [{loading, error}, onRequestSubmit] = useAsyncFn(submitChannelBot);

  const onSubmit = useCallback(async () => {
    if (!channelBot?.name || !channelBot?.bot_id) return;

    for (let value of channelBot.params) {
      if (!params.value[value.key])
        return ToastService.simpleShow(value.key + ' is required');
    }

    let _params = [];
    for (let keyName in params.value) {
      _params.push({
        key: keyName,
        value: params.value[keyName].toString(),
      });
    }

    const base64 = new Buffer(JSON.stringify(_params)).toString('base64');

    const submitParams = {
      command: channelBot?.name,
      params: base64,
      bot_id: channelBot?.bot_id,
      channel_id: channelId,
    };

    await onRequestSubmit(submitParams);
    goBack();

    interactManager(() => {
      TextInputRef.current?.clear();
      ToastService.simpleShow('Submit successfully');
    }, 100);
  }, [channelBot, channelId, paramsRequireMap]);

  useAutoToastError(error);

  return (
    <ScreenWrapper>
      <LeftModalHeader title={'Bot command'} />
      <ScrollView>
        <SCenterView>
          <SAvatar
            source={
              channelBot?.image ? {uri: channelBot?.image} : IC_DEFAULT_AVATAR
            }
          />
          <SNameText>{channelBot?.name || ''}</SNameText>
          <SDescText>{channelBot?.content || 'No description'}</SDescText>
        </SCenterView>

        {channelBot?.params.length ? (
          <SListView>
            <MapList data={listParams} renderItem={renderItem} />
          </SListView>
        ) : null}
      </ScrollView>
      <SUIBottomButton
        isDivider={true}
        buttons={[
          {
            title: 'Cancel',
            style: {
              borderWidth: 1,
              borderColor: theme.primaryColor,
              backgroundColor: theme.backgroundColor,
            },
            textColor: theme.primaryColor,
            onPress: goBack,
          },
          {
            title: 'Create',
            style: {
              backgroundColor: theme.primaryColor,
            },
            textColor: Colors.white,
            onPress: onSubmit,
            loading: loading,
            hideContentWhileLoading: true,
          },
        ]}
      />
    </ScreenWrapper>
  );
});

const Item = memo(function Item({
  item,
  index,
  params,
  optionMap,
}: {
  item: IBotParam & {required?: boolean};
  index: number;
  params: SharedValue<{[key: string]: any}>;
  optionMap: {[key: string]: (IBotContextTemplate | string)[]};
}) {
  if (item.type === 'text' || item.type === 'number') {
    return (
      <UITextInput
        style={styles.input}
        keyName={item.key}
        title={item.key}
        params={params}
        keyboardType={item.type === 'number' ? 'numeric' : undefined}
        required={item.required}
      />
    );
  }

  if (item.type === 'context' || item.type === 'select') {
    return (
      <UISelectorInput
        style={styles.input}
        keyName={item.key}
        title={item.key}
        params={params}
        options={(optionMap?.[item.key] || []).map(_item => ({
          value: typeof _item === 'string' ? _item : _item.id,
          label: typeof _item === 'string' ? _item : _item.name,
        }))}
        required={item.required}
      />
    );
  }

  if (item.type === 'user' || item.type === 'users') {
    return (
      <UIUserPickerInput
        style={styles.input}
        keyName={item.key}
        title={item.key}
        params={params}
        type={'user'}
        multiple={item.type === 'users'}
        required={item.required}
      />
    );
  }

  return null;
});

const styles = StyleSheet.create({
  input: {
    marginHorizontal: 16,
    marginTop: 8,
  },

  leftButton: {},
  rightButton: {},
});

const SCenterView = styled.View`
  align-items: center;
  margin: 16px;
`;
const SListView = styled.View`
  margin-top: 4px;
`;

const SAvatar = styled.Image`
  height: 64px;
  width: 64px;
  border-radius: 32px;
`;

const SNameText = styled(UIText.HeaderLarge)`
  color: ${p => p.theme.neutral1};
  margin-top: 8px;
`;
const SDescText = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral2};
  margin-top: 4px;
`;

const SUIBottomButton = styled(UIBottomButton)`
  padding: 8px 16px;
`;
