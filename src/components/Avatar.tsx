import {memo} from 'react';
import {Avatar} from '@true/ui';
import {ViewStyle} from 'react-native';
import {styled, useUser} from '@true/core';

const ImageWrapper = styled.View<{size?: number}>`
  position: relative;
  overflow: visible;
  width: ${p => p.size || 32}px;
  height: ${p => p.size || 32}px;
`;

const _OnlineDotView = styled.View<{size: number}>`
  position: absolute;
  bottom: 0;
  right: 0;
  border-radius: ${p => p.size / 2}px;
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-color: ${p => p.theme.backgroundColor};
  border-width: 1.5px;
  background-color: #4caf50;
  z-index: 9999;
`;

const OnlineDotView = memo(
  ({userId, size}: {userId: string | number; size: number}) => {
    const username = useUser(userId)?.username;
    const isOnline = true; // useOnline(username);
    if (isOnline) {
      return <_OnlineDotView size={size} />;
    }
    return null;
  },
);

interface AvatarProps {
  userId: string | number;
  size?: number;
  showOnlineDot?: boolean;
  contentContainerStyle?: ViewStyle;
  disableClick?: boolean;
}

const CustomAvatar = memo(function CustomAvatar(props: AvatarProps) {
  const {
    userId = '0',
    size = 56,
    showOnlineDot = true,
    contentContainerStyle,
    disableClick,
  } = props;

  return (
    <ImageWrapper style={contentContainerStyle} size={size}>
      <Avatar userKey={userId} size={size} disableClick={disableClick} />
      {showOnlineDot ? <OnlineDotView size={12} userId={userId} /> : null}
    </ImageWrapper>
  );
});

export default CustomAvatar;
