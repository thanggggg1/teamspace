import React, {memo} from "react";
import {ActivityIndicatorProps} from "react-native";
import {styled, translate} from "@true/core";

const Wrapper = styled.View`
  flex-direction: row;
  align-items: center;
  height: 44px;
  justify-content: center;
  padding-top: 8px;
`;

const Indicator = styled.ActivityIndicator.attrs(({theme}): ActivityIndicatorProps => ({
    color: theme.name === 'light' ? theme.primaryColor : theme.neutral1,
    size: 24
}))`
  margin-right: 12px;
`;

const Text = styled.Text`
  font-size: 14px;
  color: ${props => props.theme.neutral1};
  line-height: 24px;
`;

const WrapperError = styled.View`
  align-items: center;
  justify-content: center;
  height: 60px;
`;

const RetryText = styled.Text`
  color: ${props => props.theme.name === 'light' ? props.theme.primaryColor : props.theme.neutral1};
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
                <RetryText onPress={onPressRetry}>{translate('retry')}</RetryText>
            </WrapperError>
        )
    }

    if (isLoading) {
        return (
            <Wrapper>
                <Indicator/>
                <Text>{translate('loading_previous_messages')}</Text>
            </Wrapper>
        )
    }

    return null
});

export default LoadingPreviousMessage;
