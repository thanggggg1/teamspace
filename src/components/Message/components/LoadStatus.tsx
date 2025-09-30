import {styled} from '@true/core';
import React, {memo} from 'react';
import {ChatMessagePosition} from '@/global';

const loadStatusImageMap = {
  0: require('@/components/GFBaseChat/assets/ic_status_failed_to_send.png'),
  1: require('@/components/GFBaseChat/assets/ic_status_sending.png'),
};

const SImage = styled.Image`
  position: absolute;
  bottom: 0;
  right: 0;
`;

const LoadStatus = memo(function LoadStatus({position, loadStatus}: {position: any, loadStatus: string}) {

  // @ts-ignore
  const image = loadStatusImageMap[loadStatus];
  if (!image || position === ChatMessagePosition.LEFT) return null;

  return <SImage source={image} />;
});

export default LoadStatus;
