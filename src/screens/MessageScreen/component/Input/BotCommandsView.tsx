import React, { memo, useCallback, useEffect, useState } from "react";
import {removeAccents, styled} from '@true/core';
import Animated, {
  runOnJS,
  SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {
  getChannelBot,
  useChannelBot,
  useChannelBotsByQuery,
} from '@/store/bots';
import {FlatList} from 'react-native';
import FastImage from 'react-native-fast-image';
import {IC_DEFAULT_AVATAR} from '@/assets';
import {UIText} from '@true/ui';
import {openBotCommandScreen} from '@/utils/navigation';
import {useMeasureLayout} from '@/utils/layout';

interface Props {
  channelId: string;
  content: string;
  topInset: SharedValue<number>;
}

export const BotCommandsView = memo(function BotCommandsView({
  channelId,
  content,
  topInset,
}: Props) {
  const bots = useChannelBotsByQuery(channelId);
  if (!bots.length) return null;

  return (
    <Comp
      content={content}
      channelId={channelId}
      topInset={topInset}
      bots={bots}
    />
  );
});

const Comp = memo(
  ({bots, content, topInset, channelId}: {bots: string[]} & Props) => {
    const [items, setItems] = useState<string[]>([]);

    const filterBots = useCallback((content: string) => {
      if (content[0] !== '/') return setItems([]);

      const newItems: string[] = [];
      for (let botId of bots) {
        const _bot = getChannelBot(botId);
        if (
          _bot !== undefined &&
          normalizeStringForSearch('/' + _bot.name).startsWith(
            normalizeStringForSearch(content),
          )
        ) {
          newItems.push(botId);
        }
      }

      setItems(newItems);
    }, []);

    useEffect(() => {
      filterBots(content)
    }, [content]);

    const renderItem = useCallback(
      ({item, index}: {item: string; index: number}) => {
        return <Item botId={item} index={index} channelId={channelId} />;
      },
      [channelId],
    );

    const [bottomPos, onMeasure] = useMeasureLayout();

    const animatedStyle = useAnimatedStyle(() => {
      return {
        maxHeight: (bottomPos.value?.pageY || 0) - topInset.value,
      };
    });

    return (
      <SContainer style={animatedStyle}>
        <FlatList
          keyboardShouldPersistTaps={'handled'}
          data={items}
          renderItem={renderItem}
          extraData={(item: any) => item}
        />
        <Animated.View onLayout={onMeasure} style={{height: 0}} />
      </SContainer>
    );
  },
);

const Item = memo(function Item({
  botId,
  index,
  channelId,
}: {
  botId: string;
  index: number;
  channelId: string;
}) {
  const channelBot = useChannelBot(botId);

  const onPress = useCallback(() => {
    openBotCommandScreen({channelBotId: botId, channelId});
  }, [botId, channelId]);

  return (
    <SItemContainer key={botId} noDivider={index === 0} onPress={onPress}>
      <SItemAvatar
        source={
          channelBot?.image ? {uri: channelBot?.image} : IC_DEFAULT_AVATAR
        }
      />
      <SItemCol>
        <SItemName>/{channelBot?.name}</SItemName>
        <SItemDesc>{channelBot?.content || 'No description'}</SItemDesc>
      </SItemCol>
    </SItemContainer>
  );
});

const SItemContainer = styled.TouchableOpacity<{noDivider?: boolean}>`
  flex-direction: row;
  padding: 12px 0;
  margin: 0 16px;
  align-items: center;
  border-top-width: ${p => (p.noDivider ? 0 : 1)}px;
  border-color: ${p => p.theme.neutral6};
`;

const SItemAvatar = styled(FastImage)`
  height: 32px;
  width: 32px;
  border-radius: 16px;
  margin-right: 12px;
`;

const SItemCol = styled.View``;

const SItemName = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
`;
const SItemDesc = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;

const SContainer = styled(Animated.View)``;

const normalizeStringForSearch = (raw: string = ''): string => {
  let str: string = raw;
  str = str.toLowerCase();
  str = removeAccents(str);
  return str;
};
