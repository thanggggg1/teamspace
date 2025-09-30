import React, {memo, useCallback, useMemo} from 'react';
import {Fonts, styled, useAsyncFn, useMe} from '@true/core';
import {IC_FILLED_CHECK, Icons} from '@true/asset';
import moment from 'moment/moment';
import {FlexCenter, SLineDivider} from '@inside/utils/helper';
import {UIButton, UIText, UITextStyle} from '@true/ui';
import Animated from 'react-native-reanimated';
import {getInsideChannels} from '@inside/store/channels';
import {useEvents} from '@inside/store/events';
import {EventActionBottomSheet} from '@inside/screens/DetailEventScreen/BottomSheet/EventAction';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {
  requestAttendEvent,
  requestInviteEvent,
} from '@inside/store/events/function';
import {navigateToAddMemberScreen} from '@inside/utils';
import {View} from 'react-native';

interface CoverEventProps {
  id: number;
}

export const CoverInfoEvent = memo(function (props: CoverEventProps) {
  const {id} = props;
  const data = useEvents(id);
  const me = useMe();
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);

  const channelName = useMemo(() => {
    return getInsideChannels((data?.channel_id || '') as any)?.name;
  }, []);
  const isAdmin = useMemo(() => {
    return me?.id && data?.owners.includes(me?.id);
  }, [me]);
  const [{loading}, onAttend] = useAsyncFn(async () => {
    if (data && me?.id) {
      await requestAttendEvent({id: id, data, myId: me?.id});
    }
  }, [data, me]);

  const onAddAttendees = useCallback(
    async (ids: number[], usernameIds: string) => {
      await requestInviteEvent({
        id,
        channel_id: data?.channel_id || '',
        ids,
        guests: usernameIds,
        data,
      });
    },
    [],
  );

  const onAddAttendee = useCallback(() => {
    bottomSheetRef.current?.close();
    navigateToAddMemberScreen({
      ids: data?.attendees || [],
      onSubmit: onAddAttendees,
    });
  }, []);
  return (
    <SContainer pointerEvents={'box-none'}>
      <View pointerEvents={'none'}>
        <SChannel>{channelName}</SChannel>
      </View>
      <SContentContainer pointerEvents={'box-none'}>
        <View pointerEvents={'none'}>
          <UIText.HeaderLarge>{data?.name}</UIText.HeaderLarge>
        </View>
        <SRowInfo pointerEvents={'none'}>
          <SIcon source={Icons.Filled.CALENDAR} />
          <SInfo>
            {moment(
              // @ts-ignore
              data?.time * 1000,
            ).format('dddd HH:mm DD/MM/YYYY')}
          </SInfo>
          {data?.time && data?.time * 1000 < moment().valueOf() ? (
            <FlexCenter pointerEvents={'none'}>
              <SLineDivider pointerEvents={'box-none'} />
              <STextEnd>Ended</STextEnd>
            </FlexCenter>
          ) : null}
        </SRowInfo>
        <SRowInfo pointerEvents={'none'}>
          <SIcon source={Icons.Filled.MAP_PIN} />
          <SInfo>{data?.address}</SInfo>
        </SRowInfo>
        <SRowInfo pointerEvents={'box-none'}>
          {me?.id ? (
            data?.attendees?.includes(Number(me?.id)) ? (
              <SOutlinedAttend
                loading={loading}
                onPress={onAttend}
                source={IC_FILLED_CHECK}
                title={'Attending'}
                imageSize={20}
              />
            ) : (
              <SPrimaryButton
                loading={loading}
                onPress={onAttend}
                source={IC_FILLED_CHECK}
                title={'Attend'}
                imageSize={20}
              />
            )
          ) : null}
          <SOutlinedButton
            onPress={onAddAttendee}
            source={Icons.Filled.USER_PLUS}
          />
          {isAdmin ? (
            <SOutlinedButton
              source={Icons.Outlined.HORIZONTAL_3DOTS}
              onPress={() => {
                bottomSheetRef.current?.present();
              }}
            />
          ) : null}
        </SRowInfo>
      </SContentContainer>
      <EventActionBottomSheet ref={bottomSheetRef} id={id} />
    </SContainer>
  );
});

const SContainer = styled(Animated.View)`
  padding: 8px 16px;
  background-color: white;
`;
const SContentContainer = styled(Animated.View)`
  gap: 12px;
  margin-top: 4px;
`;

const SChannel = styled(UIText.BodyMedium400)`
  color: #267cde;
`;
const SRowInfo = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
const SIcon = styled.Image`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral2};
  margin-right: 4px;
`;
const SInfo = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral2};
`;
const STextEnd = styled.Text`
  color: ${p => p.theme.red1};
  /* Body/12R */
  font-family: ${Fonts.Regular};
  font-size: 12px;
  line-height: 16px; /* 133.333% */
`;
const SOutlinedButton = styled(UIButton).attrs(p => ({
  imageStyle: {
    tintColor: p.theme.primaryColor,
  },
}))`
  border-radius: 8px;
  border: 1px solid ${p => p.theme.primaryColor};
  display: flex;
  width: 40px;
  height: 40px;
  padding: 4px 16px;
  justify-content: center;
  align-items: center;
`;
const SPrimaryButton = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_large,
    color: 'white',
  },
  imageStyle: {
    tintColor: 'white',
  },
}))`
  display: flex;
  flex: 1;
  height: 40px;
  padding: 4px 16px;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background-color: ${p => p.theme.primaryColor};
`;
const SOutlinedAttend = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_large,
    color: p.theme.primaryColor,
  },
  imageStyle: {
    tintColor: p.theme.primaryColor,
  },
}))`
  display: flex;
  flex: 1;
  height: 40px;
  padding: 4px 16px;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.primaryColor};
`;
