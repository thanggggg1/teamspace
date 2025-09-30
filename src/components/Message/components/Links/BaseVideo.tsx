import React, {memo, useMemo} from 'react';
import {ChatMessagePosition, RawAttachmentLink} from '@/global';
import BaseVideoView from './BaseVideoView';
import {ViewStyle} from "react-native";

export const BaseVideo = memo(function BaseVideo({link, containerStyle, position, ...resProps}: {
    link: RawAttachmentLink,
    position: ChatMessagePosition,
    containerStyle?: ViewStyle,
}) {
    const title = useMemo(() => require('he').decode(link.title), [link.title]);
    return <BaseVideoView link={link.url} title={title} footer={link?.footer || ""}
                          position={position}
                          containerStyle={containerStyle} {...resProps}/>;
});

