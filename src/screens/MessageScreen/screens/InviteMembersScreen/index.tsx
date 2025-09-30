import {memo, useCallback} from 'react';
import {
  goBack,
  styled,
  useNavigationParams,
} from '@true/core';
import {DynamicHeader, ScreenWrapper, UIFlashList} from '@true/ui';
import {useChannels} from '@/store/channels';
import {IInvite} from '@/store/channels/types';
import {InviteMember} from './InviteMember';
import {IMG_NO_DATA} from '@/assets';
import {Dimensions} from 'react-native';
import {replaceToMainScreen} from '@/utils/navigation';
import { useBackHandler } from "@/hooks/useBackHandler";

export interface InviteMembersScreenProps {
  channelId: string | number;
}

const keyExtractor = (item: any, index: number) => `${index}`;

export const InviteMembersScreen = memo(() => {
  const {channelId} = useNavigationParams<InviteMembersScreenProps>();
  const channel = useChannels(channelId as any);

  const renderItem = useCallback(
    ({item, index}: {item: IInvite; index: number}) => {
      return <InviteMember key={index} {...item} channelId={channelId} />;
    },
    [channelId],
  );

  useBackHandler()

  return (
    <ScreenWrapper>
      <DynamicHeader
        title={'Invites'}
        onGoBack={() => goBack() || replaceToMainScreen()}
      />

      <UIFlashList
        scrollEventThrottle={100}
        removeClippedSubviews
        data={channel?.invites || []}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={{
          flex: 1,
          overflow: 'visible',
        }}
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
        ListEmptyComponent={
          <SEmptyView>
            <SEmptyImage source={IMG_NO_DATA} />
            <SEmptyText>No data</SEmptyText>
          </SEmptyView>
        }
      />
    </ScreenWrapper>
  );
});

const SEmptyView = styled.View`
  align-items: center;
  height: ${Dimensions.get('window').height - 150}px;
  justify-content: center;
`;
const SEmptyText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 16px;
  line-height: 24px;
`;

const SEmptyImage = styled.Image`
  height: 300px;
  width: 300px;
`;
