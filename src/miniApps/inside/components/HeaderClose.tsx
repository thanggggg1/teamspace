import React, {memo, ReactElement} from 'react';
import {styled} from '@true/core';
import {Fonts, goBack} from '@true/core';
import {Icons} from '@true/asset';

const Container = styled.View<{withDivider?: boolean}>`
  height: ${p => p.theme.statusHeight + 56}px;
  background-color: ${p => p.theme.backgroundColor};
  padding-top: ${p => p.theme.statusHeight}px;
  flex-direction: row;
  align-items: center;
  border-bottom-width: ${p => (p.withDivider ? 1 : 0)}px;
  border-bottom-color: ${p => p.theme.grey5}50;
`;

const Center = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  padding-left: ${16}px;
`;

const Right = styled.TouchableOpacity`
  width: ${60}px;
  height: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-right: ${16}px;
`;

const Icon = styled.Image`
  width: ${24}px;
  height: ${24}px;
  tint-color: ${p => p.theme.grey2};
`;

const BannerText = styled.Text`
  font-size: ${18}px;
  color: ${p => p.theme.grey1};
  font-family: ${Fonts.Bold};
`;

interface Props {
  title: string;
  withDivider?: boolean;
  right?: ReactElement;
}

export const HeaderClose = memo(function HeaderClose(props: Props) {
  const {title, withDivider} = props;
  return (
    <Container withDivider={withDivider}>
      <Center>
        <BannerText numberOfLines={1}>{title}</BannerText>
      </Center>
      <Right onPress={goBack}>
        <Icon source={Icons.Outlined.X_MARK} />
      </Right>
    </Container>
  );
});
