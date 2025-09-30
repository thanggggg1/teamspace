import React from 'react';
import {IMG_EMPTY_MESSAGE} from '@/assets';
import {ImageSourcePropType} from 'react-native';
import {styled} from '@true/core';

const Container = styled.View`
  flex: 1;
  // background-color: ${p => p.theme.neutral5};
  min-height: 350px;
  align-items: center;
  justify-content: center;
`;

const EmptyImage = styled.Image`
  height: 150px;
  width: 100%;
`;

const Title = styled.Text`
  font-size: 16px;
  color: ${p => p.theme.neutral1};
  text-align: center;
  margin-top: 12px;
`;

interface Props {
  title: string;
  image?: ImageSourcePropType;
}
export const EmptyMessages = ({title, image}: Props) => {
  return (
    <Container>
      <EmptyImage source={image || IMG_EMPTY_MESSAGE} resizeMode={'contain'} />
      <Title>{title}</Title>
    </Container>
  );
};
