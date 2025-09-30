import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {styled} from '@true/core';
import Metrics from '@inside/assets/Metrics';
import React from 'react';
import {MAX_HEIGHT_PINNED_POST} from '@inside/screens/HomeScreen/PinnedPostThumbnail';

export const PinnedPostSkeleton = () => {
  return (
    <SWrapper>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item flexDirection="row" marginLeft={16}>
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={50} />
          <SkeletonPlaceholder.Item marginLeft={8}>
            <SkeletonPlaceholder.Item width={120} height={30} />
            <SkeletonPlaceholder.Item marginTop={6} width={80} height={20} />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>

      <SkeletonPlaceholder borderRadius={8}>
        <SkeletonPlaceholder.Item
          width="85%"
          height={MAX_HEIGHT_PINNED_POST - 12}
          marginTop={12}
          marginLeft={16}
        />
      </SkeletonPlaceholder>
    </SWrapper>
  );
};

const SWrapper = styled.View`
  padding: 12px 0;
  width: 300px;
  height: 375px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.neutral6};
  box-shadow: 0 4px 16px rgba(223, 227, 236, 0.16);
  background-color: ${p => p.theme.backgroundColor};
`;
