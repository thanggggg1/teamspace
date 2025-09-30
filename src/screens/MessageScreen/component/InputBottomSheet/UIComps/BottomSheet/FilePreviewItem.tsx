import React, {memo, useCallback} from 'react';
import {FileType, IC_X, styled} from '@true/core';
import FastImage from 'react-native-fast-image';
import {ActivityIndicator, Dimensions, TouchableOpacity} from 'react-native';
import {UIButton} from '@true/ui';

const {width} = Dimensions.get('window');
const Size = width / 3 - 8;

const Wrapper = styled.View<{size?: number}>`
  position: relative;
  width: ${p => p.size || Size}px;
  height: ${p => p.size || Size}px;
  margin-right: 4px;
  margin-bottom: 4px;
`;

const ImagePreview = styled(FastImage)<{
  size?: number;
  ActiveId?: string;
  uriImage: string;
}>`
  height: ${p => p.size || Size}px;
  width: ${p => p.size || Size}px;
  border-width: ${p => (p.ActiveId == p.uriImage ? 2 : 0)}px;
  border-color: ${p=> p.theme.neutral5};
  border-radius: 4px;
`;

const FileWrapper = styled.TouchableOpacity<{size?: number}>`
  background-color: ${props => props.theme.neutral8};
  justify-content: center;
  align-items: center;
  padding: 16px;
  width: ${Size}px;
  height: ${Size}px;
  border-radius: 4px;
  margin-right: 4px;
  margin-bottom: 4px;
`;

const FileName = styled.Text`
  text-align: center;
  color: ${props => props.theme.neutral1};
`;

interface Props {
  file: FileType;
  size?: number;
  onPressFile?: (file: FileType) => void;
  editing?: boolean;
  ActiveId?: string;
}

export const FilePreviewItem = memo(function FilePreview({
  file,
  size,
  onPressFile,
  editing,
  ActiveId,
}: Props) {
  const isImage = file.type?.startsWith('image');

  const setPreviewPhoto = useCallback(() => {}, []);

  const onCLose = useCallback(() => {
    onPressFile?.(file);
  }, [onPressFile, file]);

  return (
    <Wrapper size={size}>
      {isImage ? (
        editing ? (
          <ActivityIndicator color={'#0072ff'} />
        ) : (
          <TouchableOpacity onPress={setPreviewPhoto} activeOpacity={0.9}>
            <ImagePreview
              source={{uri: file.uri, cache: FastImage.cacheControl.web}}
              size={size}
              uriImage={file.uri}
            />
          </TouchableOpacity>
        )
      ) : (
        <FileWrapper onPress={setPreviewPhoto}>
          <FileName>{file.name?.replace('null', 'mp4')}</FileName>
        </FileWrapper>
      )}
      <SCloseBtn onPress={onCLose} />
    </Wrapper>
  );
});

const SCloseBtn = styled(UIButton).attrs(p => ({
  source: IC_X,
  imageStyle: {
    tintColor: p.theme.backgroundColor,
  },
  imageSize: 12,
}))`
  position: absolute;
  background-color: ${p => p.theme.neutral3};
  border-radius: 10px;
  padding: 2px;
  right: 8px;
  top: 8px;
`;
