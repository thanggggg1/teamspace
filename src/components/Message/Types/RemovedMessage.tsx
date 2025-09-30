import React, {memo} from 'react';
import {Fonts, translate} from '@true/core';
import {styled} from '@true/core';

const SWrapper = styled.View`
  border-radius: 90px;
  padding: 8px 12px;
  background-color: ${p => p.theme.neutral4};
  overflow: hidden;
`;

const StyledText = styled.Text`
  font-style: italic;
  font-size: 14px;
  color: ${props => props.theme.backgroundColor};
  font-family: ${Fonts.Regular};
`;

const RemovedMessage = memo(
  function RemovedMessage() {
    return (
      <SWrapper>
        <StyledText>{translate('This message was remove')}</StyledText>
      </SWrapper>
    );
  },
  () => true,
);

export default RemovedMessage;
