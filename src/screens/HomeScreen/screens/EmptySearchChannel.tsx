import React, {memo} from 'react';
import {styled} from '@true/core';
import {IC_EMPTY_CHANNEL, IC_SEARCH_EMPTY_CHANNEL} from '@/assets';

export const EmptySearchChannel = memo(function EmptySearchChannel() {
  return (
    <SContainer>
      <SImage source={IC_SEARCH_EMPTY_CHANNEL} />
      <SText>Empty conversation</SText>
    </SContainer>
  );
});

const SContainer = styled.View`
  align-items: center;
`;
const SImage = styled.Image`
  width: 120px;
  height: 120px;
`;
const SText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 16px;
  line-height: 24px;
`;
