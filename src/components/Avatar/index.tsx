import React, {memo, useMemo} from 'react';
import {ImageProps, ViewStyle} from 'react-native';
import {useTheme} from 'styled-components';
// import {useOnline} from '@/recoil/online/online';
import FastImage from 'react-native-fast-image';
import {EImageSize, ImageHelper, styled, useUser} from "@true/core";
import {IC_DEFAULT_AVATAR} from "@/assets";

const ImageWrapper = styled.View<{size?: number}>`
  position: relative;
  overflow: visible;
  width: ${p => p.size || 32}px;
  height: ${p => p.size || 32}px;
`;

const _OnlineDotView = styled.View<{ size: number }>`
  position: absolute;
  bottom: 0px;
  right: 0px;
  border-radius: ${p => p.size / 2}px;
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-color: ${p => p.theme.backgroundColor};
  border-width: 1.5px;
  background-color: #4caf50;
  z-index: 9999;
`;

const OnlineDotView = memo(({userId, size}: { userId: string; size: number }) => {
    const username = useUser(userId)?.username;
    // const isOnline = useOnline(username) // useOnline(username);
    const isOnline = false;
    if (isOnline) {
        return <_OnlineDotView size={size}/>;
    }
    return null;
});

interface AvatarProps {
    userId: string;
    size?: number;
    showOnlineDot?: boolean;
    forceCache?: boolean;
    contentContainerStyle?: ViewStyle
}

export const Avatar = memo(function Avatar(props: AvatarProps) {
    const {
        userId,
        size = 44,
        forceCache,
        showOnlineDot = true,
        contentContainerStyle
    } = props;
    const theme = useTheme();
    const gavatar = useUser(userId)?.gavatar;
    const imageProps = useMemo((): ImageProps => {
        return {
            source: gavatar
                ? {
                    uri: ImageHelper(gavatar).getImageSize(size < 40 ? EImageSize.SIZE_1 : EImageSize.SIZE_2),
                    cache: FastImage.cacheControl.web,
                }
                : IC_DEFAULT_AVATAR,
        };
    }, [gavatar, forceCache, size]);

    const AvatarMemoized = useMemo(() => {
        return (
            <FastImage
                //@ts-ignore
                style={{
                    width: (size),
                    height: (size),
                    borderRadius: (size / 2),
                    backgroundColor: "grey",
                    borderWidth: 1,
                    borderColor: "#242424"
                }}
                {...imageProps}
            />
        );
    }, [imageProps, size, forceCache]);

    return (
        <ImageWrapper style={contentContainerStyle} size={size}>
            {AvatarMemoized}
            {showOnlineDot ? <OnlineDotView size={12} userId={userId}/> : null}
        </ImageWrapper>
    );
});

export default Avatar;
