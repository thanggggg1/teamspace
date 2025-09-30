import React, {memo, useContext, useMemo} from 'react';
import {INotification, INotificationLast} from '@/store/notifications/types';
import HTML from 'react-native-render-html';
import {useBoolean, useTheme, Fonts, styled} from '@true/core';
import {AnimatedBottomSpace, PhotoViewModal} from '@true/ui';
import moment from 'moment';
import {StringHelper} from '@/services/StringHelper';
import LastItem from './LastItem';
import {useNotificationActions} from '../../hooks';
import SimpleToast from 'react-native-simple-toast';
import FastImage from 'react-native-fast-image';
import {BottomSheetScrollView, BottomSheetView} from '@gorhom/bottom-sheet';

const Wrapper = styled.View`
  background-color: ${p => p.theme.backgroundColor};
  width: 100%;
  align-self: center;
  flex: 1;
`;

const Container = styled(BottomSheetScrollView).attrs(() => ({
  contentContainerStyle: {
    paddingBottom: 32,
  },
}))`
  padding: 0 16px 32px;
`;

const NameWrapper = styled.View`
  margin: 8px 0;
  flex-direction: row;
`;

const NotiImageTouchable = styled.TouchableOpacity``;
const NotiImage = styled(FastImage)`
  width: 48px;
  height: 48px;
  border-radius: 24px;
  overflow: hidden;
  background-color: ${p => p.theme.neutral8};
`;

const NameCol = styled.View`
  margin-left: 8px;
`;

const TimeText = styled.Text`
  font-size: 12px;
  color: ${p => p.theme.neutral2};
  margin-top: 4px;
`;

const Title = styled(HTML).attrs(p => ({
  tagsStyles: {
    p: {
      fontSize: 16,
      color: p.theme.neutral1,
      fontFamily: Fonts.Bold,
    },
  },
  containerStyle: {
    marginBottom: 8,
  },
}))``;

const ContentWrapper = styled.View`
  margin-top: 8px;
`;
const Content = styled(HTML).attrs(p => ({
  tagsStyles: {
    p: {
      fontSize: 14,
      color: p.theme.neutral2,
    },
  },
}))``;

const ItemsWrapper = styled.View`
  //margin-top: 30px;
`;

const ActionsText = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${p => p.theme.neutral1};
  margin-bottom: 8px;
`;

const SButtons = styled.View`
  flex-direction: row;
  flex: 1;
  //margin-bottom: 16px;
`;

const SButton = styled.TouchableOpacity<{noRightBorder?: boolean}>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  flex: 1;
  border-width: 0.5px;
  border-left-width: 0;
  border-bottom-width: 0;
  ${props => (props.noRightBorder ? 'border-right-width: 0;' : '')};
  border-color: ${props => props.theme.neutral3};
  height: 50px;
`;

const SButtonText = styled.Text<{
  color: string;
  disabled?: boolean;
  fontWeight?: string;
}>`
  font-size: 14px;
  color: ${props => (props.disabled ? props.theme.neutral2 : props.color)};
  font-weight: ${p => p.fontWeight || 400};
`;

interface NotificationModalContentProps {
  notification: INotification;
  onCloseRequest: () => any;
  onListLayout: (e: any) => void;
  onViewLayout: (key: string) => (e: any) => void;
}
const NotificationModalContent = memo(function NotificationModalContent({
  notification,
  onCloseRequest,
  onListLayout,
  onViewLayout,
}: NotificationModalContentProps) {
  const theme = useTheme();

  const [isPhotoViewVisible, showPhotoView, hidePhotoView] = useBoolean();

  const texts = useMemo(() => {
    const timeFormat = 'HH:mm DD/MM/YYYY';
    return {
      created:
        'Tạo lúc: ' + moment(notification?.since * 1000).format(timeFormat),
      updated: notification.last_update
        ? 'Lần cập nhật cuối: ' +
          moment(notification.last_update).format(timeFormat)
        : null,
    };
  }, [notification]);

  const lasts = useMemo(() => {
    if (!notification.lasts) return [];
    return JSON.parse(notification.lasts) as INotificationLast[];
  }, [notification.lasts]);

  const {markAsRead, openLink} = useNotificationActions(notification);

  const actions = useMemo(() => {
    return {
      markAsRead: () => {
        markAsRead();
        onCloseRequest();
        SimpleToast.show('Thông báo đã được đánh dấu là đã xem');
      },
      openLink: () => {
        openLink();
        onCloseRequest();
      },
    };
  }, [markAsRead, openLink, onCloseRequest]);

  const data = useMemo(() => {
    if (!notification.data) return {};
    try {
      return JSON.parse(notification.data);
    } catch (e) {
      return {};
    }
  }, [notification.data]);

  return (
    <Wrapper>
      <Container onLayout={onListLayout}>
        <Title source={{html: `<p>${notification.title}</p>`}} />
        <NameWrapper>
          <NotiImageTouchable onPress={showPhotoView}>
            <NotiImage source={{uri: notification.image}} />
          </NotiImageTouchable>
          <NameCol>
            <TimeText>{texts.created}</TimeText>
            {!!texts.updated && <TimeText>{texts.updated}</TimeText>}
          </NameCol>
        </NameWrapper>
        {!!notification.body && (
          <ContentWrapper>
            <Content
              source={{
                html: `<p>${StringHelper.rawMentionToMeaningful(
                  notification.body,
                )}</p>>`,
              }}
            />
          </ContentWrapper>
        )}

        {!!data.content && (
          <ContentWrapper>
            <Content
              source={{
                html: `<p>${StringHelper.rawMentionToMeaningful(
                  data.content,
                )}</p>`,
              }}
            />
          </ContentWrapper>
        )}

        {!!lasts.length && (
          <ItemsWrapper>
            <ActionsText>Activities</ActionsText>
            {lasts.map((last, index) => {
              return <LastItem key={index} last={last} />;
            })}
          </ItemsWrapper>
        )}
      </Container>

      <BottomSheetView onLayout={onViewLayout('button')}>
        <SButtons>
          <SButton onPress={actions.markAsRead}>
            <SButtonText color={theme.primaryColor}>
              Đánh dấu đã xem
            </SButtonText>
          </SButton>
          <SButton noRightBorder={true} onPress={actions.openLink}>
            <SButtonText color={theme.primaryColor} fontWeight={'600'}>
              Xem ngay
            </SButtonText>
          </SButton>
        </SButtons>
        {/*<AnimatedBottomSpace />*/}
      </BottomSheetView>

      <PhotoViewModal
        isVisible={isPhotoViewVisible}
        onCloseRequest={hidePhotoView}
        images={[notification.image]}
      />
    </Wrapper>
  );
});

export default NotificationModalContent;
