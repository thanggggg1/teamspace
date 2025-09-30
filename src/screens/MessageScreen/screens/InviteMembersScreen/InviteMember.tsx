import {memo, useMemo} from 'react';
import {IInvite} from '@/store/channels/types';
import {Fonts, styled, useAsyncFn, useMe, useUser} from '@true/core';
import CustomAvatar from '@/components/Avatar';
import moment from 'moment';
import {useChannels} from '@/store/channels';
import {UIButton, UIText} from '@true/ui';
import {
  requestAcceptChannelMember,
  requestRejectChannelMember,
} from '@/store/channels/functions';
import LoadingModal from '@/components/LoadingModal';

interface Props extends IInvite {
  channelId: string | number;
}

export const InviteMember = memo(
  ({id, invited_by, since, channelId}: Props) => {
    const user = useUser(id);
    const inviter = useUser(invited_by);
    const channel = useChannels(channelId as string);
    const me = useMe();

    const isAdmin = useMemo(() => {
      if (!me || !channel) {
        return false;
      }
      return (
        channel?.admins?.includes(me.id) ||
        channel?.user_id.toString() === me.id
      );
    }, [me, channel]);

    const [{loading: rejecting}, onRemoveInvite] = useAsyncFn(async () => {
      await requestRejectChannelMember({
        id: channelId,
        username: id.toString(),
      });
    }, [channelId, id]);

    const [{loading: accepting}, onAcceptInvite] = useAsyncFn(async () => {
      await requestAcceptChannelMember({
        id: channelId,
        username: id.toString(),
      });
    }, [channelId, id]);

    return (
      <Wrapper>
        <LoadingModal isVisible={rejecting || accepting} />
        <CustomAvatar userId={id} size={50} />
        <Right>
          <SName numberOfLines={1}>{user?.name || ''}</SName>
          <SSubTitle numberOfLines={1}>
            {`Invited by `}
            <Bold>{inviter?.name || ''}</Bold> •{' '}
            {moment(since, 'X').format('HH:mm DD/MM/YYYY')}
          </SSubTitle>
          {isAdmin ? (
            <SButtonContainer>
              <SButton title={'Remove'} onPress={onRemoveInvite} />
              <SButton title={'Accept'} isPrimary onPress={onAcceptInvite} />
            </SButtonContainer>
          ) : null}
        </Right>
      </Wrapper>
    );
  },
);

const Wrapper = styled.View`
  flex: 1;
  flex-direction: row;
  padding: 12px 12px 12px 0;
`;

const Right = styled.View`
  flex: 1;
  margin-left: 16px;
  justify-content: center;
`;

const SName = styled(UIText.BodyMedium500)`
  color: ${p => p.theme.neutral1};
`;

const SSubTitle = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2}
  margin-top: 2px;
`;

const Bold = styled.Text`
  font-family: ${Fonts.Bold};
`;

const SButtonContainer = styled.View`
  flex: 1;
  flex-direction: row;
  justify-content: space-between;
`;

const SButton = styled(UIButton).attrs<{isPrimary?: boolean}>(p => ({
  textStyle: {
    color: p.isPrimary ? p.theme.white : p.theme.neutral1,
    fontSize: 13,
  },
}))<{
  isPrimary?: boolean;
}>`
  height: 100%;
  width: 48%;
  background-color: ${p =>
    p.isPrimary ? p.theme.primaryColor : p.theme.neutral8};
  border-radius: 4px;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
  margin-top: 8px;
`;
