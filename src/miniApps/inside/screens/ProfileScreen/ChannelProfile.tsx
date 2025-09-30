import React, { memo, useCallback } from "react";
import { useInsideChannelsByQuery } from "@inside/store/channels";
import { ChannelThumbnail } from "@inside/screens/ChannelScreen/ChannelThumbnail";
import { requestUserProfile } from "@inside/store/updates/function";
import { TabList } from "@inside/screens/ProfileScreen/TabList";

interface ChannelProfileProps {
  username: string;
}

export const ChannelProfile = memo(function (props: ChannelProfileProps) {
  const {username} = props;
  const renderItem = useCallback(
    ({item}: {item: any}) => {
      return <ChannelThumbnail id={item} />;
    },
    [username],
  );
  return (
    <TabList
      contentContainerStyle={{paddingLeft: 16}}
      params={{username}}
      numColumns={2}
      estimatedItemSize={220}
      renderItem={renderItem}
      requestFn={requestUserProfile}
      useItemByQuery={useInsideChannelsByQuery}
      query={username}
    />
  );
});
