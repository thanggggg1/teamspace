import React, {memo} from 'react';
import {styled} from '@true/core';

const Text = styled.Text`
  color: #cc1111;
  font-size: 18px;
  font-weight: bold;
`;

const BuzzMessage = memo(function BuzzMessage() {
  return <Text>BUZZ!</Text>;
});

export default BuzzMessage;
