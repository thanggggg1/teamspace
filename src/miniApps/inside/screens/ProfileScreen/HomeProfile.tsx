import React, {memo, useCallback} from 'react';
import {useUpdatesByQuery} from '@inside/store/updates';
import {requestUserProfile} from '@inside/store/updates/function';
import {PostThumbnail} from '@inside/components/PostThumbnail';
import {Icons} from '@true/asset';
import {Fonts, styled} from '@true/core';
import {TabList} from '@inside/screens/ProfileScreen/TabList';

interface HomeProfileProps {
  username: string;
}

export const HomeProfile = memo(function HomeProfile(props: HomeProfileProps) {
  const {username} = props;

  const renderItem = useCallback(({item}: {item: string | number}) => {
    return <PostThumbnail isInFeed={true} id={item as number} />;
  }, []);

  return (
    <TabList
      ListHeaderComponent={
        <SContentContainer>
          <STextPinned>Recently updated</STextPinned>
          <SArrowDown source={Icons.Outlined.CHEVRON_LEFT} />
        </SContentContainer>
      }
      requestFn={requestUserProfile}
      useItemByQuery={useUpdatesByQuery}
      params={{username}}
      query={username}
      renderItem={renderItem}
    />
  );
});

const SContentContainer = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 12px 16px;
  background-color: ${p => p.theme.neutral8};
`;
const STextPinned = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  color: #242424;
  margin-right: 4px;
`;
const SArrowDown = styled.Image`
  width: 12px;
  height: 12px;
  transform: rotate(90deg);
  tint-color: ${p => p.theme.neutral1};
`;
