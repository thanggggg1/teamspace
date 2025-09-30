import React, {memo, useMemo} from 'react';
import {styled, styledValue} from '@true/core';
import {MessageContainer} from './MessageContainer';
import {MessageInputBottomSheetRef} from '@/screens/MessageScreen/ref';

const Container = styled.View`
  flex: 1;
  background-color: ${styledValue.backgroundColor};
`;

const StyledChannelsImageMainText = styled.Text`
  color: ${styledValue.neutral1};
  font-size: 20px;
  margin-top: 25px;
`;

const StyledChannelsImageSubText = styled.Text`
  color: ${styledValue.neutral1};
  font-size: 16px;
  margin-top: 15px;
`;

const StyledBodyWrapper = styled.View`
  flex: 1;
`;

const StyledChannelsImageWrapper = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  flex: 1;
  overflow: hidden;
`;
// path usually is /channelId/messageId

export const MessageList = memo(function MessageList({
  channelId,
  getByUserId,
}: {
  channelId?: string;
  getByUserId?: string;
}) {
  const renderContent = useMemo(() => {
    if (channelId == '0') {
      return (
        <StyledChannelsImageWrapper
          onPress={MessageInputBottomSheetRef.current?.onCloseBottomSheet}>
          <StyledChannelsImageMainText>No Message</StyledChannelsImageMainText>
          <StyledChannelsImageSubText>
            Start chatting
          </StyledChannelsImageSubText>
        </StyledChannelsImageWrapper>
      );
    }
    return (
      <>
        <Container>
          <StyledBodyWrapper>
            <MessageContainer channelId={channelId || '0'} />
          </StyledBodyWrapper>
        </Container>
      </>
    );
  }, [channelId, getByUserId]);

  return <Container>{renderContent}</Container>;
});
