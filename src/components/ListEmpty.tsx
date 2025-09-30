import React, {memo, ReactElement} from 'react';
import {styled} from '@true/core';

const Wrapper = styled.View`
  align-items: center;
  min-height: 500px;
`;

const Text = styled.Text`
  margin-top: 16px;
  color: ${props => props.theme.neutral2};
  font-size: 14px;
`;

export const ListEmpty = memo(
  ({image, size = 120, text}: {image: any; text?: string; size?: number}) => {
    return (
      <Wrapper>
        <ImageEmpty
          style={{width: size, height: size}}
          source={image}
          resizeMode={'contain'}
        />
        {!!text ? <Text>{text}</Text> : null}
      </Wrapper>
    );
  },
);

const ImageEmpty = styled.Image``;
