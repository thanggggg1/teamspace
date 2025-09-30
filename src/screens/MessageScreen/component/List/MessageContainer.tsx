import React, {memo, } from 'react';
import { styled } from "@true/core";
import {MessagesList} from './MessageList';

const Container = styled.View`
  flex: 1;
`;

interface Props {
    channelId: string,
}

export const MessageContainer = memo(function MessageContainer(props: Props) {
    const {channelId} = props;

    return (
        <Container>
            {/*<MessageListPinned/>*/}
            <MessagesList channelId={channelId}/>
        </Container>
    )
});
