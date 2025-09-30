import React, {memo} from "react";
import {styled} from '@true/core';
import {ActivityIndicatorProps} from "react-native";

const Wrapper = styled.View`
  flex-direction: row;
  align-items: center;
  height: 44px;
  justify-content: center;
  padding-top: 8px;
`;

const Indicator = styled.ActivityIndicator.attrs(({theme}): ActivityIndicatorProps => ({
    color: "#242424",
    size: 24
}))`
  margin-right: 12px;
`;

const Text = styled.Text`
  font-size: 14px;
  color: #242424;
  line-height: 24px;
`;

const WrapperError = styled.View`
  align-items: center;
  justify-content: center;
  height: 60px;
`;

const RetryText = styled.Text`
  color: #242424;
  margin-top: 4px;
`;

const LoadingPreviousMessage = memo(({error, isLoading, onPressRetry}: {
    error?: Error,
    isEmpty?: boolean,
    isLoading?: boolean,
    onPressRetry?: () => any
}) => {
    if (error) {
        return (
            <WrapperError>
                <Text>{error.message}</Text>
                <RetryText onPress={onPressRetry}>Retry</RetryText>
            </WrapperError>
        )
    }

    if (isLoading) {
        return (
            <Wrapper>
                <Indicator/>
                <Text>Loading previous message</Text>
            </Wrapper>
        )
    }

    return null
});

export default LoadingPreviousMessage;
