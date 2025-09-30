import React, {memo, useCallback, useMemo, useRef} from 'react';
import {
  Dimensions,
  Keyboard,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {styled, styledValue} from '@true/core';
import FastImage from 'react-native-fast-image';
import {isTablet} from 'react-native-device-info';
import Video from 'react-native-video';
import {
  getAllImagesFromMessageQuery,
  requestFile,
} from '@/store/messages/functions';
import {IC_DEFAULT_IMAGE} from '@/assets';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {RawAttachmentFile} from '@/global';
import {State, TapGestureHandler} from 'react-native-gesture-handler';
import {useMessageContent} from '@/screens/MessageScreen/component/List/messageProvider';
import {reanimatedDelay} from '@/utils/reanimated';
import {openPhotoViewScreen, UITapGestureHandler} from '@true/ui';

const {width: w, height: h} = Dimensions.get('window');

const __w = w < h ? w : h;
const _w = isTablet() || __w >= 800 ? 0.5 * __w : __w;

const smallWidth = 0.4 * _w;
const mediumWidth = 0.5 * _w;
const largeWidth = 0.7 * _w;

const convertSize = (dims?: [number, number], isSmall?: boolean) => {
  const height = dims?.[1] || 1;
  const width = dims?.[0] || 1;

  const ratioHW = height / width;
  let defaultW = mediumWidth;
  if (ratioHW < 1) {
    defaultW = largeWidth;
  }
  if (ratioHW > 1.5) {
    defaultW = smallWidth;
  }
  const ratio = width / defaultW;
  const returnWidth = isSmall ? defaultW * 0.5 : defaultW;
  const returnHeight = isSmall ? (height / ratio) * 0.5 : height / ratio;
  return [returnWidth, returnHeight];
};

const AttachmentImage = memo(function AttachmentImage({
  imageUrl,
  attachmentType,
  attachmentUrl,
  channelId,
  isSmall,
  canView = true,
  fileId,
  attachment,
  waitFor,
  messageId,
}: {
  imageUrl: string;
  attachmentType: string;
  attachmentUrl: string;
  channelId: string;
  isSmall?: boolean;
  canView?: boolean;
  fileId: string;
  attachment: RawAttachmentFile;
  waitFor?: React.Ref<unknown> | React.Ref<unknown>[];
  messageId?: string;
}) {
  const videoRef = useRef(null);
  const widthImg = useSharedValue(
    convertSize(attachment.tfile?.dimension, isSmall)?.[0],
  );

  const heightImg = useSharedValue(
    convertSize(attachment.tfile?.dimension, isSmall)?.[1],
  );

  const onErrorImage = useCallback(() => {
    requestFile({file_id: fileId}, messageId).then();
  }, [fileId, messageId, isSmall]);

  const sImage = useMemo(() => {
    if (!imageUrl) return null;
    return {uri: imageUrl};
  }, [imageUrl]);

  const onImagePress = useCallback(() => {
    Keyboard.dismiss();

    if (
      attachmentType?.startsWith('video') ||
      !`${imageUrl}`.startsWith('http')
    )
      return;

    // let query = channelId;

    // if (currentScreen === "SavedMessageScreen") {
    //     query = savedMessagesQueryBuilder({
    //         channelId: channelId,
    //         query: '',
    //     });
    // }

    const images = getAllImagesFromMessageQuery(channelId);

    const index = images
      .map((item: any) => item.toString())
      .indexOf(fileId.toString());

    if (images.length) {
      openPhotoViewScreen({
        images: images.filter(Boolean),
        initialIndex: index < 0 ? 0 : index,
        requestFn: async imageId => {
          return await requestFile({file_id: imageId});
        },
      });
    }
  }, [imageUrl, channelId, attachmentType, fileId]);

  const BImage = useMemo(() => {
    return canView ? TouchableWithoutFeedback : View;
  }, [canView]) as any;

  const wrapperStyle = useAnimatedStyle(() => {
    return {
      width: widthImg.value,
      // height: heightImg.value,
    };
  }, []);

  const imageStyle = useAnimatedStyle(() => {
    return {
      width: widthImg.value,
      height: heightImg.value,
    };
  }, []);

  const {isImageTaping} = useMessageContent();

  return (
    <UITapGestureHandler
      waitFor={waitFor as any}
      onActivated={onImagePress}
      tapping={isImageTaping}
      // onHandlerStateChange={({nativeEvent: {state}}) => {
      //   if (state === State.BEGAN) return (isImageTaping.value = 1);
      //   isImageTaping.value = reanimatedDelay(0, 300);
      // }}
    >
      <StyledWrapper style={wrapperStyle}>
        {attachmentType?.startsWith('video') ? (
          //@ts-ignore
          <StyledVideo
            as={Platform.OS === 'ios' ? FastImage : Video}
            ref={videoRef}
            source={{uri: attachmentUrl}}
            paused={true}
            progressiveRenderingEnabled
            style={imageStyle}
          />
        ) : (
          <StyledImage
            // @ts-ignore
            source={sImage || IC_DEFAULT_IMAGE}
            style={imageStyle}
            onError={onErrorImage}
          />
        )}
      </StyledWrapper>
    </UITapGestureHandler>
  );
});

export default AttachmentImage;

const AFI = Animated.createAnimatedComponent(FastImage as any);

const StyledWrapper = styled(Animated.View)`
  border-radius: 12px;
  background-color: ${styledValue.backgroundColor};
  position: relative;
  overflow: hidden;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
`;

const StyledImage = styled(AFI).attrs({
  resizeMode: 'contain',
  shouldRetry: true,
})`
  border-radius: 10px;
`;

const StyledVideo = styled(AFI)`
  overflow: hidden;
` as unknown as Video;
