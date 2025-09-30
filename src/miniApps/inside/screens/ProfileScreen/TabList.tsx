import React, {memo, useRef, useState} from 'react';
import {UIFlashList, UIFlastListProps} from '@true/ui';
import {styled, useAsyncFn, useAutoToastError} from '@true/core';
import {ETabStatus, useTabView} from 'react-native-collapsable-tabview';
import ProgressBar from '@/components/ProgressBar';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {EmptyView} from '@inside/components/EmptyView';
import {IC_EMPTY_DATA} from '@/assets';

interface Props
  extends Omit<
    UIFlastListProps<any, any>,
    | 'data'
    | 'isTabList'
    | 'refreshable'
    | 'loading'
    | 'refreshing'
    | 'onRefresh'
  > {
  requestFn: (params?: any) => Promise<any>;
  params?: any;
  useItemByQuery: (query: string) => string[];
  query?: string;
}

const keyExtractor = (item: any) => item.toString();

export const TabList = memo(function TabList({
  requestFn,
  params,
  useItemByQuery,
  query = 'all',
  ...rest
}: Props) {
  const data = useItemByQuery(query);

  const [{loading, error}, firstLoad] = useAsyncFn(
    async () => requestFn(params),
    [params],
  );
  const [{loading: refreshing, error: refreshError}, refresh] = useAsyncFn(
    async () => requestFn(params),
    [params],
  );

  const {onStatusChange, animatedHeaderHeight} = useTabView();

  onStatusChange(
    status => {
      if (status === ETabStatus.MOUNTED) return firstLoad().then();
    },
    [params],
  );

  const loadingStyle = useAnimatedStyle(
    () => ({
      top: animatedHeaderHeight.value,
    }),
    [],
  );

  useAutoToastError(error);
  useAutoToastError(refreshError);

  return (
    <>
      {loading ? (
        <ViewLoading style={loadingStyle}>
          <ProgressBar
            indeterminate
            backgroundColor="#007AFF"
            trackColor={'transparent'}
          />
        </ViewLoading>
      ) : null}
      <UIFlashList
        estimatedItemSize={400}
        {...rest}
        data={data}
        isTabList={true}
        refreshable={true}
        keyExtractor={keyExtractor}
        loading={loading}
        refreshing={refreshing}
        onRefresh={refresh}
        ListEmptyComponent={
          <EmptyView
            style={{top: 100}}
            image={IC_EMPTY_DATA}
            text={'Sorry, no data was found'}
          />
        }
      />
    </>
  );
});

const ViewLoading = styled(Animated.View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99999;
`;
