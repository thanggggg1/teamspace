import React, {memo, useMemo, useRef} from 'react';
import {TouchableOpacity, TouchableOpacityProps} from 'react-native';
import moment from 'moment';
import NotificationImage from './NotificationImage';
import {Fonts, stripSpecialCharacters, styled, useTheme} from '@true/core';
import NotificationModal from './NotificationModal';
import {useNotificationActions} from '../hooks';
import {INotification} from '@/store/notifications/types';
import {Row} from '@/components';
import {hexToRgbA} from '@/utils';
import {useNotification} from '@/store/notifications';
import {UIHtml} from './UIHtml';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {StringHelper} from '@/services/StringHelper';
import {UIText} from '@true/ui';
import {
  IC_ESOP_NOTIFICATION,
  IC_HRIS_NOTIFICATION,
  IC_INSIDE_NOTIFICATION,
  IC_MESSAGE_NOTIFICATION,
  IC_STORY_NOTIFICATION,
  IC_TIMEOFF_NOTIFICATION,
} from '@/assets';

const StyledWrapper = styled.View<{highlight?: boolean}>`
  padding: 8px 16px;
  background-color: ${props =>
    props.highlight
      ? props.theme.backgroundColor
      : hexToRgbA(props.theme.primaryColor, 0.1)};
`;

const TextWrapper = styled.View`
  flex: 1;
  padding-bottom: 2px;
  padding-right: 16px;
`;

const StyledDescriptionText = styled(UIText.BodyMedium400).attrs({
  numberOfLines: 2,
})`
  color: ${props => props.theme.neutral1};
  margin-top: 2px;
`;

const TimeText = styled(UIText.CaptionMedium400)`
  color: ${props => props.theme.neutral2};
  margin-top: 4px;
  margin-bottom: 4px;
`;

const SAppView = styled.View`
  height: 20px;
  width: 20px;
  background-color: ${props => props.theme.white};
  border-radius: 20px;
  position: absolute;
  top: 24px;
  left: 24px;
  z-index: 999;
  justify-content: center;
  align-items: center;
`;

const SAppImage = styled.Image`
  height: 16px;
  width: 16px;
`;

const AppImage = styled.Image`
  width: 20px;
  height: 20px;
  position: absolute;
  bottom: 6px;
  right: 16px;
`;

interface Props {
  notification: INotification;
  onPress: () => any;
}

export const getAppImage = (type: string, appkey: string) => {
  if (appkey) {
    const _data: any = {
      ['inside']: IC_INSIDE_NOTIFICATION,
      ['story']: IC_STORY_NOTIFICATION,
      ['esop']: IC_ESOP_NOTIFICATION,
      ['hris']: IC_HRIS_NOTIFICATION,
    };

    return _data[appkey] || IC_MESSAGE_NOTIFICATION;
  } else {
    const _data: any = {
      ['base-timeoff']: IC_TIMEOFF_NOTIFICATION,
      ['base-inside']: IC_INSIDE_NOTIFICATION,
    };

    return _data[type] || IC_MESSAGE_NOTIFICATION;
  }
};

const _NotificationRow = memo(({notification, onPress}: Props) => {
  const modalRef = useRef<BottomSheetModal>(null);

  const lastUpdate = useMemo(() => {
    return moment(notification?.last_update).format('HH:mm - DD MMM');
  }, [notification?.last_update]);

  const touchableProps: TouchableOpacityProps = {
    onPress,
    onLongPress: () => {
      modalRef.current?.present();
    },
    delayLongPress: 250,
  };

  const image = useMemo(() => {
    // API response is not consistent, sometimes it returns string, sometimes object, so I have to do this
    // @ts-ignore
    const appKey = notification.appkey;

    return {
      imageSource: {uri: notification?.image || ''},
      appImage: getAppImage(
        notification.glink.split('://')[0],
        notification.appkey,
      ),
    };
  }, [notification]);

  return (
    <>
      <TouchableOpacity {...touchableProps}>
        <StyledWrapper highlight={Boolean(notification.last_clicked)}>
          <Row>
            <NotificationImage image={image.imageSource} />
            <SAppView>
              <SAppImage source={image.appImage} />
            </SAppView>

            <TextWrapper>
              <Title title={notification.title} />
              {!!notification?.body && (
                <StyledDescriptionText>
                  {StringHelper.rawMentionToMeaningful(
                    stripSpecialCharacters(notification?.body),
                  )}
                </StyledDescriptionText>
              )}

              {/*<NotificationRowLastItems notification={notification} />*/}

              <TimeText numberOfLines={1}>{lastUpdate}</TimeText>
            </TextWrapper>
          </Row>
        </StyledWrapper>
        {/*{image.appImage && <AppImage source={image.appImage} />}*/}
      </TouchableOpacity>
      <NotificationModal ref={modalRef} notification={notification} />
    </>
  );
});

const Title = memo(function Title({title}: {title: string}) {
  const theme = useTheme();
  return (
    <UIHtml
      source={{
        html: title,
      }}
      textProps={{
        numberOfLines: 4,
        style: {
          color: theme.neutral1,
        },
      }}
      classesStyles={{
        mention: {
          color: theme.primaryColor,
        },
      }}
      tagsStyles={{
        i: {
          fontStyle: 'normal',
        },
        em: {
          fontFamily: Fonts.Bold,
          fontStyle: 'normal',
          color: theme.neutral1,
          fontWeight: '600',
        },
        b: {
          fontFamily: Fonts.Bold,
          fontStyle: 'normal',
          color: theme.neutral1,
          fontWeight: '600',
        },
      }}
      baseStyle={{
        fontSize: 14,
        lineHeight: 20,
        color: theme.neutral1,
        fontFamily: Fonts.Regular,
      }}
    />
  );
});

const NotificationRow = memo((props: {id: number}) => {
  const notification = useNotification(props.id);

  if (!notification) {
    return null;
  }
  const {openLink} = useNotificationActions(notification);

  return <_NotificationRow onPress={openLink} notification={notification} />;
});

export default NotificationRow;
