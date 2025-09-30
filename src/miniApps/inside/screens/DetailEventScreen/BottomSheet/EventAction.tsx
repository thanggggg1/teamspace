import React, {RefObject, useCallback, useMemo} from 'react';
import {BottomSheetMenu} from '@inside/components/BottomSheets';
import {goBack, memoForwardRef, styled, useTheme} from '@true/core';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {Icons} from '@true/asset';
import {View} from 'react-native';
import {globalStyles} from '@inside/utils/globalStyle';
import {UIText} from '@true/ui';
import {navigateToCreateEvent} from '@inside/utils';
import {requestRemoveEvent} from '@inside/store/events/function';

interface EventActionProps {
  id: number;
}

export const EventActionBottomSheet = memoForwardRef(
  function EventActionBottomSheet(
    props: EventActionProps,
    ref: RefObject<BottomSheetModal>,
  ) {
    const {id} = props;
    const theme = useTheme();
    const itemOptions = useMemo(() => {
      return [
        {
          label: 'Edit event',
          value: 'Edit',
          icon: Icons.Outlined.PENCIL,
          onPress: () => {
            navigateToCreateEvent({
              id,
            });
            ref.current?.dismiss();
          },
        },
        {
          value: 'remove',
          label: 'Remove event',
          icon: Icons.Filled.TRASH,
          onPress: () => {
            onRemoveEvent().then();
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

    const onRemoveEvent = useCallback(async () => {
      await requestRemoveEvent({id});
      ref.current?.dismiss();
      goBack();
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
