import {memo, useCallback} from 'react';
import {ERowLeftType, UIRow} from '@true/ui';
import {IMG_EMPTY_CHANNEL} from '@inside/assets';
import {useInsideChannels} from '@inside/store/channels';
import {navigateToDetailChannelScreen} from '@inside/utils';
import {TouchableOpacity} from 'react-native';

export const ChannelRow = memo(function ChannelRow({id}: {id: number}) {
  const channel = useInsideChannels(id);
  const onNavigate = useCallback(() => {
    navigateToDetailChannelScreen({
      id: Number(channel?.id) || 0,
      path: channel?.path || '',
    });
  }, []);
  return (
    <TouchableOpacity onPress={onNavigate}>
      <UIRow
        leftCompProps={{
          type: ERowLeftType.IMAGE,
          source: channel?.image ? {uri: channel.image} : IMG_EMPTY_CHANNEL,
          imageSize: 40,
        }}
        title={channel?.name}
      />
    </TouchableOpacity>
  );
});
