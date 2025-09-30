import {StyleSheet, Text} from 'react-native';
import React, {memo} from 'react';
import {styled} from '@true/core';

const style = StyleSheet.create({
  bubbleContainer: {
    position: 'relative',
  },
  singleEmoticon: {
    fontSize: 26,
    color: '#fff',
    lineHeight: 40,
  },
});

const Wrapper = styled.View`
  position: relative;
`;

const SingleEmoticonMessage = memo(function SingleEmoticonMessage({displayContent}: {displayContent: string}) {
  return (
    <Wrapper>
      <Text style={style.singleEmoticon}>
        {displayContent}
      </Text>
    </Wrapper>
  );
});

export default SingleEmoticonMessage;
