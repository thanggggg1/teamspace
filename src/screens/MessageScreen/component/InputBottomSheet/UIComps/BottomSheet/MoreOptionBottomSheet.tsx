import React, {
  memo,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import {
  File,
  FileType,
  interactManager,
  styled,
  ToastService,
  translate,
} from '@true/core';
import {
  ActivityIndicator,
  Dimensions,
  InteractionManager,
  Platform,
} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {useInputBottomSheet} from '../../provider';
import {FilesPreview} from './FilePreview';
import {
  openCreatePollScreen,
  openRichTextEditorScreen,
} from '@/utils/navigation';
import {useActiveChannelId} from '@/zustand/channels';
import {sendFormatted} from '@/store/messages/sendFunctions';
import {MessageListRef} from '@/screens/MessageScreen/component/List/MessageList';

const MAX_FILES = 3;

export interface FileRef {
  onClearAllFiles: () => void;
  onPickFile: () => Promise<void>;
}

export type MoreOptionBottomSheetItemType =
  | 'file'
  | 'rich'
  | 'poll'
  | 'location';

export interface MoreOptionBottomSheetProps {
  onFileUpload: (files: FileType[]) => Promise<void>;
  listItem?: MoreOptionBottomSheetItemType[];
}

export const MoreOptionBottomSheet = memo(
  ({onFileUpload, listItem}: MoreOptionBottomSheetProps) => {
    const {fileRef, bottomSheetRef, bottomSheetAnimate} = useInputBottomSheet();

    const [files, setFiles] = useState<FileType[]>([]);
    const [loading, _setLoading] = useState(false);

    const setLoading = useCallback((value: boolean) => {
      if (Platform.OS === 'ios') _setLoading(value);
    }, []);

    const onPickFile = useCallback(async () => {
      /* if selectedImages and files bigger than 3 files, show error */
      if (files.length + 1 > MAX_FILES) {
        return ToastService.simpleShow(`you can pick max ${MAX_FILES} files`);
      }

      interactManager(() => {
        setLoading(true);
      }, 500);

      try {
        const _files = (await File.pick({
          multiple: true,
        })) as unknown as FileType[];

        setLoading(false);

        /* if new picked files, current files and selected images are bigegr than 3 files, show error */
        if (files.length + _files.length > MAX_FILES) {
          return ToastService.simpleShow(`you can pick max ${MAX_FILES} files`);
        }

        setFiles(prev => [...prev, ..._files]);
      } catch (e) {
        setLoading(false);
      }
    }, [files.length]);

    const onRemoveFile = useCallback((file: FileType) => {
      setFiles(prev =>
        prev.filter(_file => {
          return _file.uri !== file.uri;
        }),
      );
    }, []);

    const onUpload = useCallback(async () => {
      setFiles([]);
      if (bottomSheetAnimate.value != -1) {
        bottomSheetRef.current?.collapse();
      }
      interactManager(() => {
        MessageListRef.current?.scrollToOffset({offset: 0, animated: true});
      }, 300);

      return await onFileUpload(files).then();
    }, [files, onFileUpload, bottomSheetRef.current, bottomSheetAnimate]);

    useImperativeHandle(
      fileRef,
      () => ({
        onClearAllFiles: () => setFiles([]),
        onPickFile,
      }),
      [onPickFile],
    );

    const renderItem = useMemo(
      () => ({
        file: <FilePicker onPress={onPickFile} />,
        poll: <Poll />,
        rich: <RichText />,
        location: <Location />,
      }),
      [onPickFile],
    );

    if (loading) return <ActivityIndicator style={{top: 40}} />;

    if (files.length > 0)
      return (
        <FilesPreview
          files={files}
          onAddFile={onPickFile}
          onPressFile={onRemoveFile}
          onUpload={onUpload}
        />
      );

    return (
      <SContainer>
        <Wrapper>
          {listItem?.length ? (
            listItem.map(item => renderItem[item])
          ) : (
            <>
              <FilePicker onPress={onPickFile} />
              <Poll />
              <RichText />
              <Location />
            </>
          )}
        </Wrapper>
      </SContainer>
    );
  },
);

const SContainer = styled.View`
  flex: 1;
  background-color: ${p => p.theme.backgroundColor};
`;

const Wrapper = styled.View`
  flex: 1;
  flex-direction: row;
  flex-wrap: wrap;
`;

/* -- File -- */
const FilePicker = function FilePicker({onPress}: {onPress: () => void}) {
  return (
    <ActionWrapper onPress={onPress}>
      <WrapIcon>
        <ActionImage
          color={'#AF2310'}
          source={require('../../assets/file.png')}
        />
      </WrapIcon>
      <ActionText>{translate('File')}</ActionText>
    </ActionWrapper>
  );
};

const ActionWrapper = styled.TouchableOpacity`
  width: ${(Dimensions.get('window').width - 32) / 2 - 8}px;
  height: 40px;
  flex-direction: row;
  align-items: center;
  margin-top: 12px;
  margin-bottom: 4px;
  background-color: ${p => p.theme.neutral8};
  margin-left: 16px;
  border-radius: 4px;
  padding-left: 8px;
`;

const WrapIcon = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`;

const ActionImage = styled.Image<{color?: string}>`
  tint-color: ${p => p.color || '#fff'};
  width: 24px;
  height: 24px;
  opacity: 1;
`;

const ActionText = styled.Text`
  font-size: 14px;
  color: ${p => p.theme.neutral1};
  padding-left: 4px;
`;

/* -- Poll -- */
const Poll = memo(function Poll() {
  const channelId = useActiveChannelId();
  const onPress = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      openCreatePollScreen({channelId: channelId});
    });
  }, [channelId]);
  return (
    <ActionWrapper onPress={onPress}>
      <WrapIcon>
        <PollIcon />
      </WrapIcon>
      <ActionText>{translate('Voting')}</ActionText>
    </ActionWrapper>
  );
});

const PollIcon = () => {
  return (
    <SvgXml
      xml={`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.73828 13.6758C2.73828 13.1235 3.186 12.6758 3.73828 12.6758H5.76172C6.314 12.6758 6.76172 13.1235 6.76172 13.6758V21.8174C6.76172 22.3697 6.314 22.8174 5.76172 22.8174H3.73828C3.186 22.8174 2.73828 22.3697 2.73828 21.8174V13.6758Z" fill="#61B181"/>
<path d="M16.0137 9.89453C16.0137 9.34225 16.4614 8.89453 17.0137 8.89453H19.0371C19.5894 8.89453 20.0371 9.34225 20.0371 9.89453V21.8174C20.0371 22.3697 19.5894 22.8174 19.0371 22.8174H17.0137C16.4614 22.8174 16.0137 22.3697 16.0137 21.8174V9.89453Z" fill="#61B181"/>
<path d="M9.35156 4.59375C9.35156 4.04147 9.79928 3.59375 10.3516 3.59375H12.375C12.9273 3.59375 13.375 4.04147 13.375 4.59375V21.8174C13.375 22.3697 12.9273 22.8174 12.375 22.8174H10.3516C9.79928 22.8174 9.35156 22.3697 9.35156 21.8174V4.59375Z" fill="#61B181"/>
</svg>

`}
    />
  );
};

/* -- Rich text -- */
const RichIcon = () => {
  return (
    <SvgXml
      xml={`<svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.9375 21.75H19.0625C19.5803 21.75 20 21.3303 20 20.8125V7.6875L15.7812 3H5.9375C5.41973 3 5 3.41973 5 3.9375V20.8125C5 21.3303 5.41973 21.75 5.9375 21.75Z" fill="#EDB627" stroke="#EDB627" stroke-width="1.40625" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.5004 10.4434V17.9359M12.5004 10.4434H9.22852M12.5004 10.4434H15.7723" stroke="white" stroke-width="1.40625" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15.6915 3.00781L15.6914 7.68756L19.9988 7.68774L15.6915 3.00781Z" fill="white" stroke="#EDB627" stroke-width="0.46875" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

`}
    />
  );
};
const RichText = function RichText() {
  const channelId = useActiveChannelId();
  const onPress = useCallback(() => {
    openRichTextEditorScreen({
      title: 'Create Formatted',
      isUploadImageWhenPick: true,
      onSubmit: async value => {
        await sendFormatted({
          channel_id: channelId,
          content: value,
          topic_id: '0',
        });
      },
    });
  }, [channelId]);

  return (
    <ActionWrapper onPress={onPress}>
      <WrapIcon>
        <RichIcon />
      </WrapIcon>
      <ActionText>{translate('Formatted')}</ActionText>
    </ActionWrapper>
  );
};

/* -- Location -- */
const LocationIcon = () => {
  return (
    <SvgXml
      xml={`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.9762 16.165C19.0441 16.7085 19.6837 17.4006 19.6837 18.1542C19.6837 19.9019 16.2436 21.3187 12.0001 21.3187C7.75649 21.3187 4.31641 19.9019 4.31641 18.1542C4.31641 17.4006 4.95603 16.7085 6.02388 16.165" stroke="#EB854B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.9999 8.37193C17.5412 12.6372 14.0116 16.1194 12.5902 17.3629C12.2483 17.6621 11.7541 17.6583 11.4171 17.3537C10.0488 16.117 6.69988 12.6983 6.07715 8.37184C4.83891 -0.230912 18.9291 -0.269597 17.9999 8.37193Z" fill="#EB854B" stroke="#EB854B" stroke-width="1.5"/>
<path d="M11.9999 9.85371C13.5252 9.85371 14.7616 8.69831 14.7616 7.27304C14.7616 5.84778 13.5252 4.69238 11.9999 4.69238C10.4747 4.69238 9.23828 5.84778 9.23828 7.27304C9.23828 8.69831 10.4747 9.85371 11.9999 9.85371Z" fill="white"/>
</svg>

`}
    />
  );
};

const Location = memo(function CurrentLocation() {
  return (
    <ActionWrapper>
      <WrapIcon>
        <LocationIcon />
      </WrapIcon>
      <ActionText>{translate('Location')}</ActionText>
    </ActionWrapper>
  );
});
