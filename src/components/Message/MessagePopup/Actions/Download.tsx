import React, {memo, useContext, useEffect} from 'react';
import Action from '../Action';
import {ThemeContext} from 'styled-components/native';
import SimpleToast from 'react-native-simple-toast';
import {ActivityIndicator} from 'react-native';
import {IC_BOOKMARK, IC_DOWNLOAD} from '@/assets';
import {IconGrey2} from '@/components/Globals';
import {useMessageFirstAttachment} from '@/store/messages/functions';
import {File, translate, useAsyncFn} from '@true/core';
import {IMessage} from '@/store/messages/types';
import {RawAttachmentFile} from '@/global';

const _Download = ({message}: {message: IMessage}) => {
  const theme = useContext(ThemeContext);
  const firstAttachment = useMessageFirstAttachment(
    message,
  ) as unknown as RawAttachmentFile | null;

  const [{loading, error}, download] = useAsyncFn(async () => {
    if (!firstAttachment?.tfile?.src) return;
    // if (message?.isTemporaryMessage) return;

    try {
      // SimpleToast.show(translate('file_downloading'));
      await File.download({
        url: firstAttachment?.tfile?.src as string,
        filename: firstAttachment.tfile.name,
      });
      // SimpleToast.show(translate('file_downloaded_successfully'));
    } catch (e) {
      // SimpleToast.show(e.message);
      console.log('Menu download', e);
    }
  }, [firstAttachment, message]);

  useEffect(() => {
    if (error) SimpleToast.show(error.message);
  }, [error]);

  if (!firstAttachment) return null;

  if (
    ['link', 'video', 'location'].indexOf(firstAttachment.metatype || '') >= 0
  )
    return null;

  return (
    <Action
      icon={
        loading ? (
          <ActivityIndicator size={24} />
        ) : (
          <IconGrey2 source={IC_DOWNLOAD} />
        )
      }
      text={translate('Download')}
      onPress={download}
    />
  );
};

export default memo(_Download);
