import React, {memo, useCallback, useRef, useState} from 'react';
import {ScrollableTabView, UIButton, UIText} from '@true/ui';
import {getUpdatesByQuery, useUpdatesByQuery} from '@inside/store/updates';
import {PinnedUpdates} from '@inside/screens/HomeScreen/PinnedUpdates';
import {PostThumbnail} from '@inside/components/PostThumbnail';
import {requestUpdatePostsChannel} from '@inside/store/updates/function';
import {styled, useAsyncFn} from '@true/core';
import {Icons} from '@true/asset';
import {EOrderUpdate} from '@inside/store/updates/type';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import OrderUpdateBottomSheet from '@inside/components/BottomSheets/OrderUpdate';
import {TouchableOpacity} from 'react-native';
import {FlexCenter} from '@inside/utils/helper';
import {useSetting} from '@inside/store/settings';

interface HomeChannelProps {
  index: number;
  path: string | undefined;
  mounted: boolean;
}

export const HomeChannel = memo(function (props: HomeChannelProps) {
  const {index, path, mounted} = props;
  const orderUpdateRef = useRef<BottomSheetModal>(null);
  const listPinnedUpdatesChannel = useUpdatesByQuery(`pinned_${path}`);
  const [order, setOrder] = useState(EOrderUpdate.UPDATE);


  const [{loading}, refreshUpdateChannel] = useAsyncFn(async () => {
    requestUpdatePostsChannel({path: path || '', order}).then();
  }, []);

  const renderItem = useCallback(
    (item: any, index?: number, isLast?: boolean) => {
      return (
        <PostThumbnail
          isInFeed={true}
          id={item}
          key={index}
        />
      );
    },
    [],
  );
  // useEffect(() => {
  //   requestUpdatePostsChannel({path:path || ''}).then();
  // }, []);
  return (
    <>
      <ScrollableTabView.List
        index={index}
        requestFn={requestUpdatePostsChannel}
        query={path}
        renderItem={renderItem}
        getItemByQuery={getUpdatesByQuery}
        useItemByQuery={useUpdatesByQuery}
        itemHeight={500}
        params={{path, order}}
        ListHeaderComponent={
          <>
            {listPinnedUpdatesChannel.length > 0 ? (
              <PinnedUpdates listIds={listPinnedUpdatesChannel} />
            ) : null}
            <SContentContainer>
              <TouchableOpacity
                onPress={() => {
                  orderUpdateRef.current?.present();
                }}>
                <FlexCenter>
                  <UIText.HeaderMedium>
                    {order === EOrderUpdate.UPDATE
                      ? 'Recently updated'
                      : 'Recently created'}
                  </UIText.HeaderMedium>
                  <UIButton source={Icons.Outlined.CHEVRON_DOWN_SMALL} />
                </FlexCenter>
              </TouchableOpacity>
            </SContentContainer>
          </>
        }
      />
      <OrderUpdateBottomSheet
        ref={orderUpdateRef}
        setOrder={setOrder}
        refreshHome={refreshUpdateChannel}
      />
    </>
  );
});

const SContentContainer = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 12px 16px;
`;
