import React, {memo, useCallback} from 'react';
import {CollapseView, ScreenWrapper, UIText} from '@true/ui';
import {CustomHeader} from '@inside/components/CustomHeader';
import {styled} from '@true/core';
import {View} from 'react-native';
import {typeUpdates} from '@inside/screens/UpdateTypesScreen/typeUpdates';
import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import {IC_FILLED_BACKWARD} from '@true/asset';

const ItemType = memo(function ItemType({
  item,
  visible,
}: {
  item: string;
  visible: SharedValue<boolean>;
}) {
  return (
    <SWrapperBox onPress={typeUpdates[item].onPress}>
      <View
        style={{
          flexWrap: 'wrap',
          flexDirection: 'row',
        }}>
        <SIconBox>
          <SIconImage source={typeUpdates[item].icon} />
        </SIconBox>
        <View
          style={{
            maxWidth: 220,
            marginLeft: 16,
            justifyContent: 'center',
          }}>
          <STitle>{typeUpdates[item].title}</STitle>
          <CollapseView visible={visible}>
            <SubTitle>{typeUpdates[item].subTitle}</SubTitle>
          </CollapseView>
        </View>
      </View>
      <SArrowIcon>
        <SImage source={IC_FILLED_BACKWARD} />
      </SArrowIcon>
    </SWrapperBox>
  );
});

export const UpdateTypesScreen = memo(function UpdateTypesScreen() {
  const visible = useSharedValue(false);

  const onScroll = useAnimatedScrollHandler(
    {
      onScroll: event => {
        // if (event.contentOffset.y <= 0) return (visible.value = false);
        if (event.contentOffset.y > 80) return (visible.value = true);
      },
    },
    [],
  );

  return (
    <ScreenWrapper>
      <CustomHeader title={'Types'} isSearch={false} isBack isDivider />
      <SListView>
        <Animated.ScrollView
          onScroll={onScroll}
          contentContainerStyle={{
            minHeight: 950,
          }}
          showsVerticalScrollIndicator={false}>
          {[
            'events',
            'announcement',
            'update',
            'idea',
            'topics',
            'polls',
            'welcome',
            'companyletters',
            'companycorevalues',
            'external',
          ].map(item => (
            <ItemType item={item} visible={visible} />
          ))}
        </Animated.ScrollView>
      </SListView>
    </ScreenWrapper>
  );
});
const SWrapperBox = styled.TouchableOpacity`
  padding: 12px 16px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.neutral5};
`;
const SIconBox = styled.TouchableOpacity`
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  background-color: ${p => p.theme.lightColor};
  border-radius: 4px;
`;
const SImage = styled.Image`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral3};
`;
const STitle = styled(UIText.BodyMedium500)`
  color: ${p => p.theme.neutral1};
`;
const SubTitle = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;
const SArrowIcon = styled(SIconBox)`
  background-color: white;
  transform: rotate(180deg);
`;
const SIconImage = styled(SImage)`
  tint-color: ${p => p.theme.editColor};
`;
const SListView = styled.View`
  flex: 1;
  padding: 0 16px;
  margin-top: 16px;
`;
