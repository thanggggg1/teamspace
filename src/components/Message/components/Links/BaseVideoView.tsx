import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  ImageProps,
  ImageSourcePropType,
  Keyboard,
  ViewStyle,
} from 'react-native';
import {ChatMessagePosition} from '@/global';
import {
  Core,
  Fonts,
  styledValue,
  useAsyncFn,
  useBoolean,
  useLinkPress,
  useTheme,
} from '@true/core';
import {IMessage} from '@/store/messages/types';
import {TextMessageContent} from '@/components/Message/Types/TextMessage';
import {styled} from '@true/core';
import {Icon} from '@/components/Globals';
import {IC_PLAY} from '@/assets';
import FastImage from 'react-native-fast-image';
import {requestFile} from '@/store/messages/functions';

let stack: any = null;

const ViewHeader = styled.View<{pos: ChatMessagePosition}>`
  background-color: ${p =>
    p.pos === ChatMessagePosition.LEFT
      ? styledValue.neutral8
      : styledValue.primaryColor};
  padding: 8px 12px;
  overflow: hidden;
`;

export const BaseVideoView = memo(function BaseVideoView({
  link,
  title,
  containerStyle,
  footer,
  imageUrl,
  message,
  position,
  content,
  fileId,
}: {
  link: string;
  title: string;
  containerStyle?: ViewStyle;
  footer?: string;
  imageUrl?: string;
  message?: IMessage;
  position: ChatMessagePosition;
  content?: string;
  fileId?: string;
}) {
  const [isVisible, show, hide] = useBoolean();

  const {videoId, hostname} = useMemo(() => {
    // const parsed = require('url').parse(link);
    const parsed = {
      pathname: '/video/123',
      hostname: 'video.true.com',
    };
    const videoId = parsed.pathname.replace('/video/', '');
    return {
      videoId,
      hostname: parsed.hostname,
    };
  }, [link]);

  // useEffect(() => {
  //     if (isVisible) {
  //         stack = StatusBarHelper.pushStackEntry({
  //             barStyle: 'light-content',
  //             backgroundColor: '#000'
  //         });
  //
  //         Keyboard.dismiss();
  //     }
  // }, [isVisible]);

  const onHide = () => {
    stack.pop();
    hide();
  };
  const isBaseVideo = useMemo(() => {
    return /^https:\/\/video.((\w.?)+)\/video\/\w+/.test(link);
  }, [link]);

  const onLinkPress = useLinkPress();

  const [{loading}, openLink] = useAsyncFn(async () => {
    let __link = link;
    if (fileId) {
      __link = await requestFile({file_id: fileId});
    }
    onLinkPress(__link).then();
    // UrlHandler({url: link}).autoOpen().then();
  }, [link, fileId]);

  return (
    <Wrapper style={containerStyle} pos={position}>
      {message ? (
        <ViewHeader pos={position}>
          <TextMessageContent message={message} position={message.position} />
        </ViewHeader>
      ) : null}
      <VideoContentWrapper
        onPress={isBaseVideo ? show : openLink}
        activeOpacity={0.8}>
        {videoId && hostname ? (
          <Thumbnail
            hostname={hostname}
            videoId={videoId}
            imageUrl={imageUrl}
          />
        ) : null}
        <PlayButton loading={loading} />
      </VideoContentWrapper>
      <BottomBar
        link={link}
        footer={footer}
        position={position}
        title={title}
        content={content}
      />
      {/*<ModalVideoPlayer*/}
      {/*    title={title}*/}
      {/*    path={videoId}*/}
      {/*    visible={isVisible}*/}
      {/*    onClose={onHide}*/}
      {/*/>*/}
    </Wrapper>
  );
});

export default BaseVideoView;

const Wrapper = styled.View<{pos: ChatMessagePosition}>`
  border-radius: 12px;
  width: ${Dimensions.get('window').width * 0.7}px;
  overflow: hidden;
`;

const VideoContentWrapper = styled.TouchableOpacity`
  width: 100%;
  aspect-ratio: 1.9;
  overflow: hidden;
  position: relative;
  background-color: ${styledValue.neutral8};
`;

const Thumbnail = ({
  videoId,
  hostname,
  imageUrl,
}: {
  videoId: string;
  hostname: string;
  imageUrl?: string;
}) => {
  const source = useMemo((): ImageSourcePropType => {
    if (imageUrl) {
      return {
        uri: imageUrl,
      };
    }
    if (!hostname.endsWith(Core.sysUrl)) return {uri: ''};
    return {
      uri: `https://upload.basecdn.net/thumbnail/viewer?video_path=${videoId}`,
      headers: {
        'Access-Token': Core.accessToken,
        'Client-Key': Core.clientKey,
      },
    };
  }, [videoId, hostname, imageUrl]);

  return <ThumbnailImage source={source as any} resizeMode={'cover'} />;
};

const ThumbnailImage = styled(FastImage)`
  width: 100%;
  height: 100%;
`;

const PlayButton = ({loading}: {loading?: boolean}) => {
  const theme = useTheme();

  return (
    <PlayButtonWrapper>
      {!loading ? (
        <PlayIcon source={IC_PLAY} />
      ) : (
        <ActivityIndicator color={theme.neutral1} />
      )}
    </PlayButtonWrapper>
  );
};

const PlayButtonWrapper = styled.View`
  background-color: ${props =>
    props.theme.name === 'light' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)'};
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
`;

const PlayIcon = styled(Icon)`
  font-size: 80px;
  color: #fff;
`;

const StyledTitle = styled.Text`
  color: ${styledValue.neutral1};
  font-size: 14px;
  font-family: ${Fonts.Bold};
  padding: 0 12px;
  margin-top: 6px;
`;

const StyledText = styled.Text`
  color: ${styledValue.neutral1};
  font-size: 13px;
  padding: 0 12px;
  margin-top: 4px;
`;

const StyledFooter = styled.Text`
  color: ${styledValue.neutral3};
  font-size: 12px;
  margin-top: 4px;
  padding: 0 12px;
  margin-bottom: 8px;
  text-transform: lowercase;
`;

const BottomBar = ({
  link,
  footer,
  position,
  title,
  content,
}: {
  link: string;
  footer?: string;
  title?: string;
  content?: string;
  position: ChatMessagePosition;
}) => {
  const openLink = useCallback(() => {
    // UrlHandler({url: link}).autoOpen().then();
  }, [link]);

  return (
    <BottomBarContainer activeOpacity={0.9} onPress={openLink}>
      {title ? <StyledTitle numberOfLines={1}>{title}</StyledTitle> : null}
      {content ? <StyledText numberOfLines={2}>{content}</StyledText> : null}

      {footer ? <StyledFooter numberOfLines={1}>{footer}</StyledFooter> : null}

      {/*<BottomBarWrapper>*/}
      {/*    <VideoTitle numberOfLines={2} pos={position}>*/}
      {/*        {translate("Open in")} {footer || "browser"}*/}
      {/*    </VideoTitle>*/}
      {/*    <TouchableOpacity onPress={openLink}>*/}
      {/*        <LinkText pos={position}>*/}
      {/*            Open*/}
      {/*        </LinkText>*/}
      {/*    </TouchableOpacity>*/}
      {/*</BottomBarWrapper>*/}
    </BottomBarContainer>
  );
};

const BottomBarContainer = styled.TouchableOpacity`
  //width: 100%;
  background-color: ${styledValue.neutral8};
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  padding: 4px 0 12px;
`;
