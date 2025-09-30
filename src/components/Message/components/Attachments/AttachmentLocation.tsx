import React, {memo, useCallback} from 'react';
import FastImage from 'react-native-fast-image';
import {ChatMessagePosition} from '@/global';
import {StyleSheet} from 'react-native';
import {IMessage} from '@/store/messages/types';
import {TextMessageContent} from '@/components/Message/Types/TextMessage';
import {styledValue} from '@true/core';
import {styled} from '@true/core';
const MAP_API_KEY = 123;

const StyledWrapper = styled.TouchableOpacity<{pos: ChatMessagePosition}>`
  border-radius: 12px;
  background-color: ${props =>
    props.pos === ChatMessagePosition.LEFT
      ? props.theme.neutral8
      : styledValue.primaryColor};
  position: relative;
  width: 80%;
  height: 250px;
  overflow: hidden;
  margin-top: 2px;
`;

const Name = styled.Text<{pos: ChatMessagePosition}>`
  font-size: 16px;
  padding: 8px 12px;
  color: ${props =>
    props.pos === ChatMessagePosition.LEFT ? '#007AFF' : '#fff'};
`;

const SFastImage = styled(FastImage)`
  width: 100%;
  flex: 1;
`;

interface Props {
  attachment: any;
  message: IMessage;
}

export const AttachmentLocation = memo(function AttachmentLocation({
  attachment,
  message,
}: Props) {
  const openDetail = useCallback(() => {
    // openLocationScreen({attachment})
  }, [attachment]);

  return (
    <StyledWrapper onPress={openDetail} pos={message?.position}>
      <TextMessageContent
        message={message}
        position={message?.position}
        containerStyle={styles.content}
      />
      <SFastImage
        source={{
          uri: `https://maps.googleapis.com/maps/api/staticmap?center=${attachment.lat},${attachment.lng}&zoom=16&size=600x300&maptype=roadmap&markers=color:red%7C${attachment.lat},${attachment.lng}&key=${MAP_API_KEY}`,
        }}
      />
      <Name pos={message?.position}>{attachment.name}</Name>
    </StyledWrapper>
  );
});

export default AttachmentLocation;

const styles = StyleSheet.create({
  content: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
