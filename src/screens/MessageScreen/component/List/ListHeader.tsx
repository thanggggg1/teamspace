import React, {memo} from 'react';
import {styled} from '@true/core';
import {Typings} from './Typings';
import {SeenComponent} from './SeenComponent';

const ListHeaderWrapper = styled.View`
  //margin-bottom: 10px;
  padding-left: 15px;
  padding-right: 15px;
`;

export const ListHeader = memo(function ListHeader({
  channelId,
  isPreview,
}: {
  channelId: string;
  isPreview?: boolean;
}) {
  return (
    <ListHeaderWrapper>
      <Typings channelId={channelId} />
      <SeenComponent isPreview={isPreview} channelId={channelId} />
    </ListHeaderWrapper>
  );
});
