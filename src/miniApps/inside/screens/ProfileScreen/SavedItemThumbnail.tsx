import {Fonts, styled, ToastService, useBoolean, useTheme} from '@true/core';
import {memo, useCallback} from 'react';
import {View} from 'react-native';
import {Icons} from '@true/asset';
import {useSaved} from '@inside/store/saved';
import moment from 'moment';
import {navigateToDetailPostScreen} from '@inside/utils';
import {ConfirmationDialog} from '@true/ui';
import {requestToggleSaved} from '@inside/store/saved/function';
import {globalStyles} from '@inside/utils/globalStyle';
import {FlexCenter} from '@inside/utils/helper';

interface SavedItemThumbnailProps {
  id: number;
}

export const SavedItemThumbnail = memo(function (
  props: SavedItemThumbnailProps,
) {
  const {id} = props;
  const data = useSaved(id);
  const [visible, show, hide] = useBoolean();
  const theme = useTheme();
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: id,
    });
    return;
  }, [id]);
  const onUnSaved = useCallback(async () => {
    await requestToggleSaved(data?.hid || '');
    ToastService.show('Unsaved successfully');
  }, [data]);
  return (
    <SContainer>
      <ConfirmationDialog
        isVisible={visible}
        onCloseRequest={hide}
        title={'Unsaved item'}
        content={'Are you sure you want to unsaved this item?'}
        buttons={[
          {text: 'Close'},
          {
            text: 'Confirm',
            color: '#FFFFFF',
            backgroundColor: theme.primaryColor,
            onPress: onUnSaved,
          },
        ]}
      />
      <SContentContainer>
        <View style={globalStyles.mr8}>
          <SChatIcon source={Icons.Outlined.CHAT_BUBBLE_LEFT_RIGHT} />
        </View>
        <SInfoView onPress={onNavigateToDetail}>
          <STitle>{data?.name || 'No title'}</STitle>
          <FlexCenter>
            <STimeIcon
              source={Icons.Outlined.CALENDAR}
              style={globalStyles.mr4}
            />
            <STextNormal>
              {`Item saved at ${moment(
                // @ts-ignore
                data?.['saved_at'] * 1000,
              ).format('dddd HH:mm DD/MM/YYYY')}`}
            </STextNormal>
          </FlexCenter>
        </SInfoView>
        <SIcon onPress={show}>
          <SImage source={Icons.Outlined.X_MARK} />
        </SIcon>
      </SContentContainer>
    </SContainer>
  );
});
const SContainer = styled.View`
  padding: 0 16px;
`;
const SContentContainer = styled.View`
  background-color: white;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  margin-top: 8px;
  padding: 12px 0 12px 16px;
`;
const SInfoView = styled.TouchableOpacity`
  padding: 16px 0;
  flex: 1;
`;
const SIcon = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
`;
const SImage = styled.Image`
  width: 16px;
  height: 16px;
`;

const STitle = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: #242424;
`;
const STextNormal = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
  color: #666666;
`;
const SChatIcon = styled.Image`
  width: 28px;
  height: 28px;
`;
const STimeIcon = styled.Image`
  width: 16px;
  height: 16px;
`;
