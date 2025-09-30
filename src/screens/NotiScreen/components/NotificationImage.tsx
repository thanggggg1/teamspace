import React, {memo} from 'react';
import {styledValue, styled} from '@true/core';
import FastImage from "react-native-fast-image";

const Wrapper = styled.View`
  position: relative;
  width: ${40 + 12}px;
  height: 56px;
`;

const SImage = styled(FastImage)`
  width: 40px;
  height: 40px;
  border-radius: 24px;
  background-color: ${styledValue.neutral8};
`;



export const NotificationImage = memo(
  ({image}: {image: any}) => {
    return (
      <Wrapper>
        <SImage source={image} />
      </Wrapper>
    );
  },
);

export default NotificationImage;
