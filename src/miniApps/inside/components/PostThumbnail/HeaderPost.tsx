import {Avatar, TimeAgo, UIText} from '@true/ui';
import {memo, useCallback} from 'react';
import {getUser, styled, useUser} from '@true/core';
import {globalStyles} from '@inside/utils/globalStyle';
import {useInsideChannels} from '@inside/store/channels';

import TypePost from '../../services/TypePostService';
import {TouchableOpacity, ViewStyle} from 'react-native';
import {
  navigateToDetailChannelScreen,
  navigateToProfileScreen,
  openActionPostScreen,
} from '@inside/utils';
import {setActiveUpdate} from '@inside/zustand/activeUpdate';
import {Icons} from '@true/asset';

interface HeaderPostProps {
  type: string | undefined;
  user_id: number | undefined;
  channel_id?: number | undefined;
  time: number | undefined;
  isInFeed: boolean;
  id: number;
  hid: string;
  avatarSize?: number;
  isPin?: boolean;
  style?: ViewStyle;
}

export const HeaderPost = memo(function (props: HeaderPostProps) {
  const {
    type,
    user_id,
    channel_id,
    time,
    isInFeed,
    id,
    hid,
    avatarSize = 40,
    isPin,
    style,
  } = props;
  const user = useUser(user_id?.toString());
  const channel = useInsideChannels(channel_id);

  const onNavigateToDetailChannel = useCallback(() => {
    navigateToDetailChannelScreen({
      id: channel_id || 0,
      path: channel?.path || '',
    });
  }, [channel_id, channel?.path]);

  const onNavigateToProfileScreen = useCallback(() => {
    navigateToProfileScreen({
      username: getUser(user_id?.toString())?.username || '',
      user_id: user_id,
    });
  }, [user_id]);

  const openActionUpdate = useCallback(() => {
    openActionPostScreen();
    setActiveUpdate(type, id, user_id, hid);
  }, [hid, id, type, user_id]);
  return (
    <SContentContainer style={style}>
      <FlexStart>
        <TouchableOpacity onPress={onNavigateToProfileScreen}>
          <Avatar size={avatarSize} userKey={user_id || ''} disableClick />
        </TouchableOpacity>
        <STextView>
          <STitleView>
            <STextBold onPress={onNavigateToProfileScreen}>
              {user?.name || 'Undefined Account'}
            </STextBold>
            {channel_id ? (
              <>
                <STextRegular> shared to </STextRegular>
                <STextBold onPress={onNavigateToDetailChannel}>
                  {channel?.name || 'Undefined Channel'}
                </STextBold>
              </>
            ) : null}
          </STitleView>
          {!isPin ? (
            <STypePost>
              {type !== 'update' ? (
                <>
                  <SIconSmall>
                    <SImageGrey
                      source={TypePost.getTypePostImage(type || 'update')}
                    />
                  </SIconSmall>
                  <STextGrey
                    style={globalStyles.ml4}>{`${TypePost.getReactionText(
                    type || 'update',
                  )}`}</STextGrey>
                  <STextDivider> | </STextDivider>
                </>
              ) : null}
              <STextGrey>
                <TimeAgo
                  // @ts-ignore
                  time={time * 1000}
                />
              </STextGrey>
            </STypePost>
          ) : null}
        </STextView>
      </FlexStart>
      {isInFeed && (
        <SIcon onPress={openActionUpdate}>
          <SImage source={Icons.Outlined.HORIZONTAL_3DOTS} />
        </SIcon>
      )}
      {/*{isPin ? <SImage source={Icons.Filled.PIN} highlight /> : null}*/}
    </SContentContainer>
  );
});
const SContentContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 0 16px;
`;
const STextBold = styled(UIText.BodyMedium500)`
  color: ${p => p.theme.blue1};
`;
const STextRegular = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
`;
const STextView = styled.View`
  margin-left: 8px;
  flex-shrink: 1;
`;
const SIcon = styled.TouchableOpacity.attrs(p => ({
  hitSlop: {top: 8, bottom: 8, left: 8, right: 8},
}))`
  align-items: flex-start;
  justify-content: flex-start;
  width: 24px;
  height: 24px;
`;

const SImage = styled.Image<{highlight?: boolean}>`
  tint-color: ${p => (p.highlight ? p.theme.green1 : p.theme.neutral1)};
  width: 24px;
  height: 24px;
`;
const SImageGrey = styled.Image`
  width: 16px;
  height: 16px;
  tint-color: ${p => p.theme.neutral2};
`;

const STypePost = styled.View`
  align-items: center;
  flex-direction: row;
  margin-top: 4px;
`;
const STextGrey = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;
const SIconSmall = styled.View`
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
`;
export const FlexStart = styled.View`
  flex-direction: row;
  flex-shrink: 1;
`;
const STextDivider = styled.Text`
  color: #ebebeb;
`;
const STitleView = styled.Text<{titleWidth?: number}>`
  flex-direction: row;
  flex-wrap: wrap;
`;
