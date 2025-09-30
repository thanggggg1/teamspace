import React, {memo} from 'react';
import {styled} from '@true/core';
import ReactionItem from './ReactionItem';
import {ReactionEnum} from '@/utils/enum/MessageEnum';

// height is 32
const Wrapper = styled.View`
  height: 48px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
`;

export const ReactionPopup = memo(({messageId}: {messageId: string}) => {
  return (
    <Wrapper>
      <>
        {Object.values(ReactionEnum).map(reaction => {
          return (
            <ReactionItem
              key={reaction}
              reaction={reaction}
              messageId={messageId}
            />
          );
        })}
      </>
    </Wrapper>
  );
});
