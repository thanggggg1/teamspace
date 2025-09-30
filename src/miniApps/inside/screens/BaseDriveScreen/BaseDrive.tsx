import React, {memo, useCallback} from 'react';
import {openBaseDriveScreen} from "@inside/utils/navigation";
import { useAsyncFn } from "@inside/hooks/useAsyncFn";
import { BaseDriveFile } from "@inside/screens/BaseDriveScreen/index";
import { Fetch } from '@true/core';
import {styled} from "@true/core";
import { useAutoToastError } from '@true/core';
import { InteractionManager, TouchableOpacity } from "react-native";
import { Fonts } from '@true/core';

export const BaseDrive = memo(function BaseDrive({channel_id}: {channel_id:number}) {

  const [{error}, onFiles] = useAsyncFn(
    async (files?: BaseDriveFile[]) => {
      if (!files || files.length === 0) return;
      const params = files.reduce<Record<string, any>>((prev, curr, index) => {
        prev[`bf${index}_refid`] = curr.refid;
        prev[`bf${index}_from_base_drive`] = curr.from_base_drive;
        prev[`bf${index}_metatype`] = curr.metatype;
        prev[`bf${index}_fid`] = curr.fid;
        prev[`bf${index}_src`] = curr.src;
        prev[`bf${index}_name`] = curr.name;
        prev[`bf${index}_ext`] = curr.ext;
        prev[`bf${index}_is_image`] = curr.is_image;
        prev[`bf${index}_size`] = curr.size;
        prev[`bf${index}_preview`] = curr.preview;
        return prev;
      }, {});

      await Fetch.postWithToken('@message/ajax/api/message/file/drive.upload', {
        content: 'shared files',
        channel_id: channel_id,
        type: 'drivefile',
        ...params,
      });
    },
    [channel_id],
  );

  // useAutoShowLoading(
  //   loading,
  //   translate('__', {
  //     vi: 'Đang gửi...',
  //     en: 'Sending...',
  //   }),
  // );
  useAutoToastError(error);

  const onPress = useCallback(() => {
    // hideToolbox();
    InteractionManager.runAfterInteractions(() => {
      openBaseDriveScreen({
        multi: 1,
        onFiles: onFiles,
      });
    });
  }, [onFiles]);

  return (
    <SContainer onPress={onPress}>
      <STextButton>Pick from drive</STextButton>
    </SContainer>
  );
});
export default BaseDrive;
const SContainer = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  background-color: rgba(228, 78, 43, 0.1);
  padding: 4px 0;
  width: 49%;
  border-radius: 40px;
`
const WrapIcon = styled.View<{color: string}>`
  width: 24px;
  height: 24px;
  border-radius: 20px;
  background-color: ${p => p.color};
  align-items: center;
  justify-content: center;
  margin-left: 8px;
`;
const STextButton = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 500;
  font-size: 14px;
  line-height: 24px;
  color: #E44E2B;  
`
