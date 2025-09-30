import React, {memo} from 'react';
import {styled} from '@true/core';
import FastImage from 'react-native-fast-image';

const Image = styled(FastImage)`
  width: 100px;
  height: 100px;
`;

const StickerMessage = memo(function StickerMessage({
  content,
}: {
  content: string;
}) {
  let source = {uri: content, priority: FastImage.priority.low};

  if (!content.startsWith('http')) {
    source = require('@/assets/icons/defaultMessageImage.png');
  }

  return (
    <Image
      source={source}
      resizeMode={'contain'}
      defaultSource={require('@/assets/icons/defaultMessageImage.png')}
    />
  );
});

export default StickerMessage;
