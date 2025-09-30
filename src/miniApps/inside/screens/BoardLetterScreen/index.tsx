import {memo, useCallback, useEffect, useMemo} from 'react';
import {ActivityIndicator} from 'react-native';
import {styled, useMe} from '@true/core';
import {FlashList} from '@shopify/flash-list';
import {useLettersByQuery} from '@inside/store/letters';
import {LetterThumbnail} from '@inside/screens/BoardLetterScreen/LetterThumbnail';
import {useAsyncFn} from '@true/core';
import {requestLetters} from '@inside/store/letters/function';
import {CustomHeader} from '@inside/components/CustomHeader';
import {ScreenWrapper} from '@true/ui';
import {navigateToCreateLetterScreen} from '@inside/utils';
import {EmptyView} from '@inside/components/EmptyView';
import {EUserRole} from '@inside/utils/helper';

export const BoardLetterScreen = memo(function () {
  const listLetter = useLettersByQuery('all');
  const me = useMe();
  const renderItem = useCallback(({item, index}: any) => {
    return <LetterThumbnail id={item} />;
  }, []);

  const [{loading}, refreshLetter] = useAsyncFn(async () => {
    await requestLetters();
    return;
  }, []);

  const isAdmin = useMemo(() => {
    return Number(me?.role) === EUserRole.ADMIN;
  }, []);

  useEffect(() => {
    requestLetters().then();
  }, []);

  return (
    <ScreenWrapper>
      <CustomHeader
        title={'CEO Letters'}
        isSearch={false}
        onCreate={() => {
          navigateToCreateLetterScreen({id: -1});
        }}
        hideCreateButton={!isAdmin}
        isBack={true}
      />
      <SFlashList
        data={listLetter}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        refreshing={loading}
        onRefresh={refreshLetter}
        onEndReachedThreshold={1}
        removeClippedSubviews={true}
        // ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyView text={'No board letters at the moment'} />
        }
      />
    </ScreenWrapper>
  );
});

const SFlashList = styled(FlashList)`
  flex: 1;
`;
const keyExtractor = (item: any) => item;
