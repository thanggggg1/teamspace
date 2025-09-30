import React, {memo, useEffect, useMemo} from 'react';
import {Image, ScrollView} from 'react-native';
import {styledValue, styled, useAsyncFn} from '@true/core';
import {fetchChannelFiles} from '@/store/channels/functions';
import {ImageHelper} from '@/services/ImageHelper';
import {IChannel} from '@/store/channels/types';

interface Props {
  channel: IChannel;
}

export const FilesBlock = memo(function FilesBlock(props: Props) {
  const {channel} = props;

  const [{value}, getFiles] = useAsyncFn(async () => {
    const res = await fetchChannelFiles({channelId: channel?.id || ''});
    return res;
  }, [channel]);

  useEffect(() => {
    getFiles().then();
  }, [channel?.id]);

  const _value = useMemo(() => {
    if (value && value.length) {
      return value.splice(0, 4);
    }
    return [];
  }, [value]);

  if (_value?.length === 0) return null;

  return (
    <RowImages>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {_value.map(file => {
          return <File key={file.fid} file={file} />;
        })}
        {(value?.length || 0) > 4 ? (
          <File
            key={'file-plus'}
            file={{
              name: `+${(value?.length || 0) - 3}`,
            }}
          />
        ) : null}
      </ScrollView>
    </RowImages>
  );
});

const RowImages = styled.View`
  padding-left: 56px;
  padding-right: 16px;
  margin-bottom: 12px;
`;

const LoadingItem = styled.View`
  width: 60px;
  height: 60px;
  border-radius: 4px;
  background-color: ${styledValue.neutral8};
  margin-right: 2px;
  padding: 4px;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
`;

const File = ({file}: {file: any}) => {
  if (file.image) {
    return (
      <LoadingItem
        as={Image}
        source={{uri: ImageHelper.uriSize(file.url, 1)}}
      />
    );
  }

  return (
    <LoadingItem>
      <SFileName numberOfLines={3}>{file.name}</SFileName>
    </LoadingItem>
  );
};
const SFileName = styled.Text`
  font-size: 12px;
  color: ${styledValue.neutral2};
`;
