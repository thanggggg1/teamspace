import React, {memo, useMemo} from 'react';
import {TouchableOpacityProps} from 'react-native';
import {Colors, IM_DEFAULT_AVATAR, styled, useMe} from '@true/core';
import FastImage from 'react-native-fast-image';
import moment from 'moment';

interface Props extends TouchableOpacityProps {
  size?: number;
  uri?: string;
  loading?: boolean;
}

const MOMENT = moment().unix();

export const AvatarButton = memo(({uri, size, loading, ...rest}: Props) => {
  const me = useMe();
  const gavatar = useMemo(() => uri || me?.gavatar, [me, uri]);

  return (
    <SAvatarBtn hitSlop={8} size={size} {...rest}>
      <SDefaultAvatar size={size} source={IM_DEFAULT_AVATAR} />
      {gavatar ? (
        <SAvatar size={size} source={{uri: gavatar + '?anything=' + MOMENT}} />
      ) : null}
      {loading ? (
        <SAbsoluteView>
          <SActivityIndicator />
        </SAbsoluteView>
      ) : null}
    </SAvatarBtn>
  );
});

const AVATAR_SIZE = 36;

const SAvatarBtn = styled.TouchableOpacity<{size?: number}>`
  height: ${p => p.size || AVATAR_SIZE}px;
  width: ${p => p.size || AVATAR_SIZE}px;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
  overflow: hidden;
  border: 1px solid ${p => p.theme.blue2};
`;

const SAvatar = styled(FastImage)<{size?: number}>`
  height: ${p => p.size || AVATAR_SIZE}px;
  width: ${p => p.size || AVATAR_SIZE}px;
  border-radius: ${p => p.size || AVATAR_SIZE}px;
`;

const SDefaultAvatar = styled.Image<{size?: number}>`
  position: absolute;
  height: ${p => p.size || AVATAR_SIZE}px;
  width: ${p => p.size || AVATAR_SIZE}px;
`;

const SAbsoluteView = styled.View`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  align-items: center;
  justify-content: center;
  background-color: ${Colors.black};
  opacity: 0.4;
`;
const SActivityIndicator = styled.ActivityIndicator.attrs(p => ({
  color: Colors.white,
  size: 'large',
}))``;
