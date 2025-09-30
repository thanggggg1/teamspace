import React, {memo, ReactElement, useCallback} from 'react';
import {
  Fetch,
  translate,
  useMe,
  styledValue,
  styled,
  useTheme,
  File,
  Colors,
  Fonts,
  memoForwardRef,
} from '@true/core';
import {
  AnimatedBottomSpace,
  Icon,
  IconProps,
  MyBottomSheet,
  UIButton,
  useAnimatedSnapPoints,
  openPhotoViewScreen
} from '@true/ui';
import {
  Alert,
  Clipboard,
  Linking,
  TextStyle,
  TouchableOpacity,
} from 'react-native';
import {ListItem} from '@/components/ListItem';
import {IconGrey2, IconGrey3} from '@/components/Globals';
import {
  IC_CLOSE,
  IC_COPY,
  IC_DOWNLOAD,
  IC_EYE_VIEW,
  IC_FORWARD,
  IC_SHARE,
  IC_TRASH,
} from '@/assets';
import {
  openMessageForwardScreen,
} from '@/utils/navigation';
import {isImage} from '@/utils';
import {BottomSheetModal, BottomSheetView} from '@gorhom/bottom-sheet';

interface FileActionsSheetProps {
  file: any;
  onCloseRequest?: () => any;
  onDelete: () => void;
}

export const FileActionsSheet = memoForwardRef<
  FileActionsSheetProps,
  BottomSheetModal
>(function FileActionsSheet({file, onCloseRequest, onDelete}, ref) {
  const {animatedSnapPoints, onViewLayout} = useAnimatedSnapPoints();

  const close = useCallback(() => {
    onCloseRequest?.();
    ref.current?.dismiss();
  }, [ref.current, onCloseRequest]);

  return (
    <MyBottomSheet ref={ref} snapPoints={animatedSnapPoints}>
      <BottomSheetView onLayout={onViewLayout('anything')}>
        <ActionSheetHeader title={file.name} onCloseRequest={close} />
        <ViewItem file={file} onCloseRequest={close} />
        <ForwardItem file={file} onCloseRequest={close} />
        <DownloadItem file={file} onCloseRequest={close} />
        <ShareItem file={file} onCloseRequest={close} />
        <CopyLink file={file} onCloseRequest={close} />
        <DeleteFile file={file} onCloseRequest={close} onDelete={onDelete} />
        <AnimatedBottomSpace />
      </BottomSheetView>
    </MyBottomSheet>
  );
});

const ViewItem = ({
  file,
  onCloseRequest,
}: {
  file: any;
  onCloseRequest: () => any;
}) => {
  const openFile = useCallback(() => {
    onCloseRequest();

    setTimeout(() => {
      if (isImage(file.url)) {
        openPhotoViewScreen({
          images: [file.url || file.download],
          initialIndex: 0,
        });
        return;
      }
      if (file.url && /\.(doc|docx|xls|xlsx)$/i.test(file.url)) {
        Linking.openURL(
          `https://view.officeapps.live.com/op/embed.aspx?src=${file.url}`,
        ).then();
      } else {
        Linking.openURL(file.url);
      }
    }, 500);
  }, [file]);

  return (
    <ActionItem
      leftIcon={<IconGrey2 source={IC_EYE_VIEW} />}
      title={translate('View file')}
      onPress={openFile}
    />
  );
};

const ForwardItem = ({
  file,
  onCloseRequest,
}: {
  file: any;
  onCloseRequest: () => any;
}) => {
  return (
    <ActionItem
      leftIcon={<IconGrey2 source={IC_FORWARD} />}
      title={translate('Forward')}
      onPress={useCallback(() => {
        openMessageForwardScreen({
          fileId: file?.id,
        });
        onCloseRequest();
      }, [file, onCloseRequest])}
    />
  );
};

const DownloadItem = ({
  file,
  onCloseRequest,
}: {
  file: any;
  onCloseRequest: () => any;
}) => {
  const onPress = useCallback(() => {
    onCloseRequest();
    File.download(file.url);
  }, [file, onCloseRequest]);

  return (
    <ActionItem
      leftIcon={<IconGrey2 source={IC_DOWNLOAD} />}
      title={translate('Download')}
      onPress={onPress}
    />
  );
};

const ShareItem = ({
  file,
  onCloseRequest,
}: {
  file: any;
  onCloseRequest: () => any;
}) => {
  const onPress = useCallback(() => {
    File.shareUrl(file.url, file.name);
  }, [file, onCloseRequest]);

  return (
    <ActionItem
      leftIcon={<IconGrey2 source={IC_SHARE} />}
      title={translate('Share')}
      onPress={onPress}
    />
  );
};

const CopyLink = ({
  file,
  onCloseRequest,
}: {
  file: any;
  onCloseRequest: () => any;
}) => {
  const onPress = useCallback(() => {
    onCloseRequest();
    Clipboard.setString(file.url);
    Alert.alert(translate('Link copied'));
  }, [file, onCloseRequest]);

  return (
    <ActionItem
      leftIcon={<IconGrey2 source={IC_COPY} />}
      title={translate('Copy link')}
      onPress={onPress}
    />
  );
};

const DeleteFile = ({
  file,
  onCloseRequest,
  onDelete,
}: {
  file: any;
  onCloseRequest: () => any;
  onDelete: () => void;
}) => {
  const me = useMe();
  const onPress = useCallback(() => {
    onCloseRequest();
    Alert.alert(
      translate('__', {
        vi: 'Bạn có chắc chắn muốn xóa tệp này?',
        en: 'Are you sure you want to delete this file?',
      }),
      translate('__', {
        vi: `Hãy xác nhận rằng bạn muốn xóa tệp ${file.name}. Tệp này và tất cả bản sao trong các tin nhắn được chuyển tiếp sẽ không thể truy cập được nữa.`,
        en: `Please confirm that you want to remove the file ${file.name}. This file and other copies in forwarded messages will not accessible anymore.`,
      }),
      [
        {
          text: translate('delete'),
          style: 'destructive',
          onPress: () => {
            Fetch.postWithToken('@message/ajax/api/message/file/remove', {
              id: file?.id,
              name: file?.name,
            })
              .then(() => {
                Alert.alert(
                  translate('__', {
                    vi: 'Đã xóa tệp thành công!',
                    en: 'File deleted successfully!',
                  }),
                );
                onDelete && onDelete();
              })
              .catch(error => {
                Alert.alert(
                  translate('__', {
                    vi: 'Không thể xóa file.',
                    en: `The file can't not be deleted.`,
                  }),
                  error.message,
                );
              })
              .finally(() => {});
          },
        },
        {
          text: translate('cancel'),
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
      },
    );
  }, [file, onCloseRequest, onDelete]);

  if (me?.id != file?.user?.id) {
    return null;
  }
  return (
    <ActionItem
      disabled={me?.id != file?.user?.id}
      onPress={onPress}
      leftIcon={<IconGrey3 source={IC_TRASH} color={'#EA5455'} />}
      danger={true}
      title={translate('delete')}
    />
  );
};

const ActionItem = ({
  IconComponent,
  title,
  leftIcon,
  onPress,
  danger,
  textStyle,
  disabled,
}: {
  title: string;
  textStyle?: TextStyle;
  onPress: () => any;
  IconComponent?: React.FunctionComponent<IconProps>;
  leftIcon?: ReactElement;
  danger?: boolean;
  disabled?: boolean;
}) => {
  const theme = useTheme();
  return (
    <ListItem
      // @ts-ignore
      as={TouchableOpacity}
      onPress={onPress}
      disabled={disabled}
      enabled={!disabled}
      leftContent={
        leftIcon ? (
          leftIcon
        ) : IconComponent ? (
          <IconComponent
            color={disabled ? theme.neutral5 : danger ? Colors.red1 : theme.neutral1}
            width={24}
            height={24}
          />
        ) : null
      }
      title={
        disabled ? (
          <DisabledText style={textStyle}>{title}</DisabledText>
        ) : danger ? (
          <RedText>{title}</RedText>
        ) : (
          title
        )
      }
    />
  );
};

const RedText = styled.Text`
  color: ${Colors.red1};
  font-size: 17px;
`;

const DisabledText = styled.Text`
  color: ${styledValue.neutral5};
  font-size: 17px;
`;

interface ActionSheetHeaderProps {
  title: string;
  onCloseRequest?: () => any;
}
export const ActionSheetHeader = memo(
  ({title, onCloseRequest}: ActionSheetHeaderProps) => {
    return (
      <SHeader>
        <STitle numberOfLines={1}>{title}</STitle>
        {!!onCloseRequest && (
          <SCloseIcon source={IC_CLOSE} onPress={onCloseRequest} />
        )}
      </SHeader>
    );
  },
);

const SHeader = styled.View`
  height: 44px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom-width: 0.5px;
  border-bottom-color: ${props => props.theme.neutral6};
`;

const STitle = styled.Text`
  font-size: 17px;
  font-family: ${Fonts.Medium};
  color: ${props => props.theme.neutral1};
  flex: 1;
`;

const SCloseIcon = styled(UIButton)`
  color: ${props => props.theme.neutral6};
  font-size: 24px;
  height: 40px;
  line-height: 40px;
  margin-left: 16px;
`;
