import {createNavigate, createReplace, getMe} from '@true/core';
import {MessageScreenProps} from '@/screens/MessageScreen';
import {PhotoViewScreenProps} from '@/screens/CreateConversationScreen/screens/PhotoViewScreen';
import {GroupsScreenProps} from '@/screens/CreateConversationScreen/screens/GroupsScreen';
import {ProfileModalProps} from '@/screens/CreateConversationScreen/modal/ProfileModal';
import {UsersModalProps} from '@/screens/CreateConversationScreen/modal/UsersModal';
import {MessageActionBottomSheetParams} from '@/screens/MessageScreen/screens/MessageAction';
import {CreateChannelScreenProps} from '@/screens/CreateConversationScreen/screens/CreateChannelScreen';
import {ChannelDetailScreenProps} from '@/screens/MessageScreen/screens/ChannelDetailScreen';
import {ChannelMembersScreenProps} from '@/screens/CreateConversationScreen/screens/ChannelMembersScreen';
import {UserSelectorScreenProps} from '@/screens/CreateConversationScreen/screens/UserSelectorScreen';
import {InviteMembersScreenProps} from '@/screens/MessageScreen/screens/InviteMembersScreen';
import ReactionsListBottomSheet, {
  ReactionsListBottomSheetProps,
} from '@/components/Message/components/ReactionsBottom/ReactionsListBottomSheet';
import {MessageListPinnedScreenProps} from '@/screens/MessageScreen/screens/PinnedScreen/PinnedMessageScreen';
import {CommentScreenParams} from '@/screens/MessageScreen/screens/CommentScreen';
import {CreatePollScreenParams} from '@/components/CreatePollScreen';
import {SearchMessageScreenProps} from '@/screens/MessageScreen/screens/SearchScreen';
import {RichTextEditorScreenProps} from '@true/ui';
import {MessageForwardScreenProps} from '@/screens/MessageScreen/screens/ForwardScreen/MessageForwardScreen';
import {SavedMessageScreenProps} from '@/screens/MessageScreen/screens/SavedMessageScreen';
import {ChannelFileScreenProps} from '@/screens/MessageScreen/screens/ChannelFileScreen';
import {AdditionalInfoScreenProps} from '@/screens/MessageScreen/screens/ChannelDetailScreen/screens/AdditionalInfoScreen';
import {CreateGroupChatScreenProps} from '@/screens/CreateConversationScreen/screens/CreateGroupChatScreen';
import {PollDetailScreenProps} from '@/screens/MessageScreen/screens/PollDetailScreen';
import {
  AvatarBottomSheet,
  AvatarBottomSheetProps,
} from '@/screens/ProfileScreen/AvatarBottomSheet';
import {
  AccountSettingScreen,
  AccountSettingScreenProps,
} from '@/screens/ProfileScreen/screens/AccountSettingScreen';
import {PreviewMessageScreenProps} from '@/screens/HomeScreen/screens/PreviewMessageScreen';
import {BotCommandScreenParams} from '@/screens/MessageScreen/screens/BotCommandScreen';
import {ProfileScreenParams} from '@inside/screens/ProfileScreen';
import {FeedbackSuccessScreen} from '@/screens/ProfileScreen/screens/FeedbackSuccessScreen';
import {AvatarListBottomSheetProps} from '@inside/screens/EventScreen/AvatarListBottomSheet';
import {getChannelByUser} from '@/store/channels';

export const navigateProfileScreen = createNavigate('ProfileScreen');
export const navigateMessageScreen =
  createNavigate<MessageScreenProps>('MessageScreen');
// export const navigateListMemberToChatScreen = createNavigate(
//   'ListMemberToChatScreen',
// );
// export const navigatePhotoViewScreen =
//   createNavigate<PhotoViewScreenProps>('PhotoViewScreen');
export const navigateCreateGroupChatScreen =
  createNavigate<CreateGroupChatScreenProps>('CreateGroupChatScreen');
export const openMessageActionScreen =
  createNavigate<MessageActionBottomSheetParams>('MessageActionScreen');
export const navigateCreateChannelScreen =
  createNavigate<CreateChannelScreenProps>('CreateChannelScreen');
export const navigateCreateChannelScreenFromMessage =
  createNavigate<CreateChannelScreenProps>('CreateChannelScreenFromMessage');
export const navigateChannelDetailScreen =
  createNavigate<ChannelDetailScreenProps>('ChannelDetailScreen');
export const navigateChannelMembersScreen =
  createNavigate<ChannelMembersScreenProps>('ChannelMembersScreen');
export const navigateUserSelectorScreen =
  createNavigate<UserSelectorScreenProps>('UserSelectorScreen');
export const navigateInviteMembersScreen =
  createNavigate<InviteMembersScreenProps>('InviteMembersScreen');
export const navigateToMainScreen = createNavigate('Tab');
export const replaceToMainScreen = createReplace('Tab');

export const openCreateConversationScreen = createNavigate(
  'CreateConversationScreen',
);
export const openGroupsScreen =
  createNavigate<GroupsScreenProps>('GroupsScreen');
export const openProfileModal =
  createNavigate<ProfileModalProps>('ProfileModal');
export const openMessageListPinnedScreen =
  createNavigate<MessageListPinnedScreenProps>('MessageListPinnedScreen');

export const navigateToCommentScreen =
  createNavigate<CommentScreenParams>('CommentScreen');
export const openUsersModal = createNavigate<UsersModalProps>('UsersModal');
export const openReactionList = createNavigate<ReactionsListBottomSheetProps>(
  'ReactionsListBottomSheet',
);
export const replaceToMessageScreen =
  createReplace<MessageScreenProps>('MessageScreen');

export const openCreatePollScreen =
  createNavigate<CreatePollScreenParams>('CreatePollScreen');

export const openSearchScreen =
  createNavigate<SearchMessageScreenProps>('SearchScreen');

export const openRichTextEditorScreen =
  createNavigate<RichTextEditorScreenProps>('RichTextEditorScreen');

export const openMessageForwardScreen =
  createNavigate<MessageForwardScreenProps>('ForwardScreen');

export const openSavedMessageScreen =
  createNavigate<SavedMessageScreenProps>('SavedMessageScreen');

export const openChannelFileScreen =
  createNavigate<ChannelFileScreenProps>('ChannelFileScreen');

export const openSearchMessageScreen = createNavigate('SearchMessageScreen');

export const openAdditionalInfoScreen =
  createNavigate<AdditionalInfoScreenProps>('AdditionalInfoScreen');

export const openPollDetailScreen =
  createNavigate<PollDetailScreenProps>('PollDetailScreen');

export const openAvatarBottomSheet =
  createNavigate<AvatarBottomSheetProps>('AvatarBottomSheet');

export const openAccountSettingScreen =
  createNavigate<AccountSettingScreenProps>('AccountSettingScreen');

export const openPreviewMessageScreen =
  createNavigate<PreviewMessageScreenProps>('PreviewMessageScreen');

export const openBotCommandScreen =
  createNavigate<BotCommandScreenParams>('BotCommandScreen');
export const navigateToInsideProfileScreen =
  createNavigate<ProfileScreenParams>('InsideProfileScreen');

export const navigateToFeedbackScreen = createNavigate('FeedbackScreen');

export const navigateToFeedbackSuccessScreen = createNavigate(
  'FeedbackSuccessScreen',
);

export const navigateToAvatarListBottomSheet =
  createNavigate<AvatarListBottomSheetProps>('AvatarListBottomSheet');

export const navigateMessageScreenByUserId = (userId: string) => {
  if (userId == getMe()?.id) return;

  const channelId = getChannelByUser()?.[userId.toString()];

  if (channelId) {
    navigateMessageScreen({
      channelId: channelId,
    });
  } else {
    navigateMessageScreen({
      channelId: '0',
      getByUserId: userId.toString(),
    });
  }
};
