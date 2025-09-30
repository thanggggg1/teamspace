import React, {memo} from 'react';
import {styled} from '@true/core';

interface Props {
  icon: any;
  title: string;
  rightComp?: JSX.Element;
  hideBorder?: boolean;
  onPress?: () => void;
}

export const InfoItem = memo((props: Props) => {
  const {icon, title, rightComp, hideBorder, onPress} = props;

  return (
    <SContainer onPress={onPress} disabled={!onPress}>
      <SIcon source={icon} />
      <SRightView hideBorder={hideBorder}>
        <SText>{title}</SText>
        {rightComp ? <SRightComp>{rightComp}</SRightComp> : null}
      </SRightView>
    </SContainer>
  );
});

const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  padding-left: 16px;
  align-items: center;
  background-color: ${p => p.theme.backgroundColor};
`;

const SRightView = styled.View<{hideBorder?: boolean}>`
  flex-direction: row;
  align-items: center;
  padding: 16px 16px 16px 0;
  border-bottom-width: ${p => (!p.hideBorder ? 1 : 0)}px;
  border-color: ${p => p.theme.neutral5};
  flex: 1;
`;

const SIcon = styled.Image`
  width: 24px;
  height: 24px;
  margin-right: 16px;
  tint-color: ${p => p.theme.neutral1};
`;

const SText = styled.Text`
  font-size: 16px;
  line-height: 22px;

  flex: 1;
  color: ${p => p.theme.neutral1};
`;

const SRightComp = styled.View`
  margin-left: 16px;
`;
