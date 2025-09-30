import {
  LeftModalHeader,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  SearchBar,
  UIButton,
  UIText,
} from '@true/ui';
import {memo, useCallback} from 'react';
import {interactManager, styled} from '@true/core';
import {
  navigateCreateChannelScreen,
  navigateCreateGroupChatScreen,
} from '@/utils/navigation';
import {EChannelType} from '@/store/channels/types';
import {CreateChannelListMember} from '@/screens/CreateConversationScreen/screens/CreateChannelListMember';
import {useSharedValue, withTiming} from 'react-native-reanimated';
import {CollapseItem} from '@/screens/CreateConversationScreen/component/CollapseItem';
import {Icons} from '@true/asset';

const timing = (value: number) => {
  'worklet';
  return withTiming(value, {duration: 200});
};

export const CreateConversationScreen = memo(() => {
  const searchText = useSharedValue('');
  const onSearchBoxChangeText = useCallback((text: string) => {
    searchText.value = text;
  }, []);

  return (
    <ScreenWrapper>
      <LeftModalHeader hideSeparator title={'New message'} />
      <SSearchBar
        placeholder={'Search username'}
        onSearchTextChange={onSearchBoxChangeText}
      />
      <MyKeyboardAvoidingView>
        <CreateChannelListMember
          searchTextValue={searchText}
          Header={<CreateGroupSection />}
        />
      </MyKeyboardAvoidingView>
    </ScreenWrapper>
  );
});

const ItemButton = memo(
  ({icon, title, onPress}: {icon: any; title: string; onPress: () => void}) => {
    return (
      <SItemButton onPress={onPress}>
        <IconLeft source={icon} />
        <ItemTitle>{title}</ItemTitle>
      </SItemButton>
    );
  },
);

const SHeaderView = styled.View``;

const SItemButton = styled(UIButton)`
  flex-direction: row;
  align-items: center;
  padding: 16px;
`;

const IconLeft = styled.Image`
  width: 24px;
  height: 24px;
  tint-color: ${p => p.theme.neutral1};
  margin-right: 12px;
`;

const ItemTitle = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
`;

const SSearchBar = styled(SearchBar).attrs(p => ({
  containerStyle: {
    marginHorizontal: 16,
    marginVertical: 12,
  },
}))``;

export const CreateGroupSection = memo(
  ({forwardMessageId}: {forwardMessageId?: string}) => {
    const onNavToCreateGroupChat = useCallback(() => {
      interactManager(() => {
        navigateCreateGroupChatScreen({forwardMessageId});
      }, 150);
    }, [forwardMessageId]);

    const onNavToCreateChannel = useCallback(() => {
      navigateCreateChannelScreen({
        channelType: EChannelType.channel,
        forwardMessageId,
      });
    }, [forwardMessageId]);

    const onMoreChannel = useCallback(
      (type: EChannelType) => () => {
        return navigateCreateChannelScreen({
          channelType: type,
          forwardMessageId,
        });
      },
      [forwardMessageId],
    );

    return (
      <SHeaderView>
        <ItemButton
          icon={Icons.Filled.USERS}
          title={'Create group'}
          onPress={onNavToCreateGroupChat}
        />
        <ItemButton
          icon={Icons.Filled.GLOBAL}
          title={'Create standard channel'}
          onPress={onNavToCreateChannel}
        />
        <CollapseItem>
          <ItemButton
            icon={Icons.Filled.CHAT_BUBBLE_BOTTOM_CENTER_TEXT}
            title={'Create forum channel'}
            onPress={onMoreChannel(EChannelType.forum)}
          />
          <ItemButton
            icon={Icons.Filled.LAYER}
            title={'Create stacked channel'}
            onPress={onMoreChannel(EChannelType.stack)}
          />
          <ItemButton
            icon={Icons.Filled.GLOBAL_ALT}
            title={'Create company channel'}
            onPress={onMoreChannel(EChannelType.company)}
          />
        </CollapseItem>
      </SHeaderView>
    );
  },
);
