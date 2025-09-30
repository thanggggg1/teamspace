import React, {memo, useCallback, useMemo} from 'react';
import {styled, useLinkPress} from '@true/core';
import {Keyboard, Text, TouchableWithoutFeedback, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {RawAttachmentLink} from '@/global';
import {Fonts, styledValue} from '@true/core';
import {getMessageDisplayContent} from '@/store/messages/functions';
import {TapGestureHandler} from 'react-native-gesture-handler';

const StyledWrapper = styled.View`
  //width: 100%;
`;
const StyledImage = styled(FastImage)`
  overflow: hidden;
  margin-bottom: 5px;
  width: 100%;
  aspect-ratio: 1.9;
` as any;

const StyledTouchableInside = styled.View`
  background-color: ${styledValue.neutral7};
  overflow: hidden;
  //position: relative;
  //width: 100%;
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

interface LinkProps {
  attachment: RawAttachmentLink;
}

const Link = memo(function Link({attachment}: LinkProps) {
  const attachmentTitle = getMessageDisplayContent({
    message: attachment && attachment.title ? attachment.title : '',
  });
  const attachmentContent = getMessageDisplayContent({
    message: attachment && attachment.text ? attachment.text : '',
  });

  const onLinkPress = useLinkPress();

  const onPress = useCallback(() => {
    if (!attachment?.url) {
      return undefined;
    }
    Keyboard.dismiss();
    return onLinkPress(attachment?.url);
    // return urlHandler({url: attachment?.url}).autoOpen();
  }, [attachment]);

  const image = useMemo(() => {
    const _image = attachment?.image || '';
    if (_image) {
      const lastName = _image.split('/');
      const _name = lastName[lastName.length - 1];
      const _newUrl = _image.replace(
        lastName[lastName.length - 1],
        '1.' + _name,
      );
      return (
        <StyledImage
          source={{uri: _newUrl}}
          resizeMode={'cover'}
          defaultProps={{
            source: require('@/assets/icons/defaultMessageImage.png'),
            resizeMode: 'center',
            priority: FastImage.priority.low,
          }}
        />
      );
    }
    return null;
  }, [attachment?.image]);

  return (
    <TapGestureHandler onActivated={onPress}>
      <StyledWrapper>
        <StyledTouchableInside>
          {image}
          {attachmentTitle ? (
            <StyledTitle numberOfLines={2}>{attachmentTitle}</StyledTitle>
          ) : null}
          {attachmentContent ? (
            <StyledText numberOfLines={3}>{attachmentContent}</StyledText>
          ) : null}
          {attachment && attachment.footer ? (
            <StyledFooter numberOfLines={1}>{attachment.footer}</StyledFooter>
          ) : null}
        </StyledTouchableInside>
      </StyledWrapper>
    </TapGestureHandler>
  );
});

export default Link;
