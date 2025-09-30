import React, {RefObject, useCallback, useMemo} from 'react';
import {BottomSheetMenu} from '@inside/components/BottomSheets';
import {memoForwardRef, styled, useMe, useTheme, useUser} from '@true/core';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {IC_FILLED_STAR,Icons} from '@true/asset';
import {View} from 'react-native';
import {globalStyles} from '@inside/utils/globalStyle';
import {UIText} from '@true/ui';
import {navigateToProfileScreen} from '@inside/utils';
import {requestAdminGrantChannel} from '@inside/store/channels/function';

interface ActionMemberChannelProps {
  id: number;
}

export const ActionMemberChannelBottomSheet = memoForwardRef(
  function ActionMemberChannelBottomSheet(
    props: ActionMemberChannelProps,
    ref: RefObject<BottomSheetModal>,
  ) {
    const {id} = props;
    const user = useUser(id);
    const theme = useTheme();
    const itemOptions = useMemo(() => {
      return [
        {
          label: 'View profile',
          value: 'view',
          icon: Icons.Filled.USER,
          onPress: () => {
            navigateToProfileScreen({
              username: user?.username || '',
              user_id: user?.id,
            });
            ref.current?.dismiss();
          },
        },
        {
          value: 'make admin',
          label: 'Make admin',
          icon: IC_FILLED_STAR,
          onPress: () => {
            onMakeAdmin().then();
          },
        },
        {
          value: 'remove',
          label: 'Remove from channel',
          icon: Icons.Filled.TRASH,
          onPress: () => {
            console.log('remove');
          },
        },
      ];
    }, []);

    const renderItem = useCallback(
      (item: any, index: number) => {
        return (
          <MenuItem key={index} onPress={item.onPress}>
            <SImage source={item.icon} isDelete={item.value === 'remove'} />
            <View style={globalStyles.ml12}>
              <UIText.BodyMedium400
                style={{
                  color: item.value === 'remove' ? theme.red1 : theme.neutral1,
                }}>
                {item.label}
              </UIText.BodyMedium400>
            </View>
          </MenuItem>
        );
      },
      [ref],
    );

    const onMakeAdmin = useCallback(async () => {
      await requestAdminGrantChannel({
        id,
        username: user?.username || '',
      });
    }, [id]);

    return (
      <BottomSheetMenu
        name={'channel'}
        ref={ref}
        items={itemOptions}
        renderMenuItem={renderItem}
      />
    );
  },
);
const MenuItem = styled.TouchableOpacity`
  flex-direction: row;
  padding: 8px 16px;
  align-items: center;
`;
const SImage = styled.Image<{isDelete: boolean}>`
  width: 24px;
  height: 24px;
  tint-color: ${p => (p.isDelete ? p.theme.red1 : p.theme.neutral1)};
`;
