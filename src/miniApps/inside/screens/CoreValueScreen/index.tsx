import {memo, useCallback, useEffect, useMemo} from 'react';
import {ActivityIndicator} from 'react-native';
import {styled, useAsyncFn, useMe} from '@true/core';
import {FlashList} from '@shopify/flash-list';
import {ScreenWrapper} from '@true/ui';
import {requestCoreValues} from '@inside/store/corevalues/function';
import {CoreValueThumbnail} from '@inside/screens/CoreValueScreen/CoreValueThumbnail';
import {useCoreValuesByQuery} from '@inside/store/corevalues';
import {CustomHeader} from '@inside/components/CustomHeader';
import {navigateToCreateCoreValueScreen} from '@inside/utils';
import {EUserRole} from '@inside/utils/helper';
import {EmptyView} from '@inside/components/EmptyView';

export const CoreValueScreen = memo(function () {
  const listCoreValues = useCoreValuesByQuery('all');
  const me = useMe();
  const renderItem = useCallback(({item, index}: any) => {
    return <CoreValueThumbnail id={item} index={index + 1} />;
  }, []);
  const isAdmin = useMemo(() => {
    return Number(me?.role) === EUserRole.ADMIN;
  }, []);
  const [{loading}, refreshLetter] = useAsyncFn(async () => {
    await requestCoreValues();
    return;
  }, []);

  const onCreate = useCallback(() => {
    navigateToCreateCoreValueScreen({
      id: -1,
    });
  }, [me]);

  useEffect(() => {
    requestCoreValues().then();
  }, []);

  return (
    <ScreenWrapper>
      <CustomHeader
        isBack
        title={'Core values'}
        onCreate={onCreate}
        isSearch={false}
        hideCreateButton={!isAdmin}
        isDivider
      />
      <SContainer>
        <SFlashList
          data={listCoreValues}
          renderItem={renderItem}
          numColumns={2}
          keyExtractor={keyExtractor}
          refreshing={loading}
          onRefresh={refreshLetter}
          onEndReachedThreshold={1}
          removeClippedSubviews={true}
          ListEmptyComponent={
            <EmptyView text={'No core values at the moment'} />
          }
          // ListHeaderComponent={renderHeader}
        />
      </SContainer>
    </ScreenWrapper>
  );
});

const SFlashList = styled(FlashList)`
  flex: 1;
`;
const keyExtractor = (item: any) => item;
const SContainer = styled.View`
  flex: 1;
  background-color: white;
  padding-left: 20px;
  align-items: center;
  justify-content: center;
`;
export default CoreValueScreen;
