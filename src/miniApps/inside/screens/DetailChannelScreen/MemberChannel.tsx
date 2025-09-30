import React, {memo, useCallback, useMemo, useState} from 'react';
import {View} from 'react-native';
import {ScrollableList, SingleTabView, UIButton, UIText} from '@true/ui';
import {EmptyView} from '@inside/components/EmptyView';
import {EUserRole, FlexCenter, FlexSpaceBetween} from '@inside/utils/helper';
import {Icons} from '@true/asset';
import {styled, useMe, useTheme, useUserByQuery} from '@true/core';
import {ETypeChannel, IChannel} from '@inside/store/channels/type';
import {MemberItem} from '@inside/screens/DetailChannelScreen/MemberItem';

interface MemberChannelProps {
  data: IChannel | undefined;
  index: number;
}

export const MemberChannel = memo(function MemberChannel(
  props: MemberChannelProps,
) {
  const {data, index} = props;
  const me = useMe();
  const [value, setValue] = useState('');
  const listMembersCompany = useUserByQuery('allIds');
  const listMembers = useMemo(() => {
    if (data?.type === ETypeChannel.COMPANY) {
      return listMembersCompany;
    } else return data?.followers;
  }, [data?.followers, data?.type, listMembersCompany]);
  const isAdmin = useMemo(() => {
    return (
      data?.owners?.includes(Number(me?.id) || 0) ||
      Number(me?.role) === EUserRole.ADMIN
    );
  }, [data?.owners, me?.id, me?.role]);

  const onChangeText = useCallback(async (q: string) => {
    setValue(q);
  }, []);
  return (
    <SingleTabView.Provider
      index={index}
      tabs={[
        {
          title: 'Members',
          content: p => (
            <ScrollableList
              data={listMembers || []}
              ListEmptyComponent={<EmptyView text="No member was found" />}
              loading={false}
              renderItem={({item}: any) => {
                return <MemberItem id={item} isAdmin={isAdmin} />;
              }}
              singleListIndex={p.singleListIndex}
              index={index}
            />
          ),
        },
        {
          title: 'Admin',
          content: p => (
            <ScrollableList
              data={data?.owners || []}
              ListEmptyComponent={<EmptyView />}
              loading={false}
              renderItem={({item}: any) => {
                return <MemberItem id={item} isAdmin={isAdmin} />;
              }}
              singleListIndex={p.singleListIndex}
              index={index}
            />
          ),
        },
        {
          title: 'Invitations',
          content: p => (
            <ScrollableList
              data={[]}
              ListEmptyComponent={<EmptyView text="No invitations was found" />}
              loading={false}
              renderItem={({item}: any) => {
                return <MemberItem id={item} isAdmin={isAdmin} />;
              }}
              singleListIndex={p.singleListIndex}
              index={index}
            />
          ),
        },
      ]}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'white',
        }}>
        <SingleTabView.Content />
      </View>
      <SingleTabView.CollapsableTabBar hideSeparator={true}>
        <SContainer>
          <FlexSpaceBetween>
            <UIText.HeaderMedium>Members</UIText.HeaderMedium>
          </FlexSpaceBetween>
        </SContainer>
      </SingleTabView.CollapsableTabBar>
    </SingleTabView.Provider>
  );
});
const SContainer = styled.View`
  padding: 8px 16px;
  background-color: white;
`;
