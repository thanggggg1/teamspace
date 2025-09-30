import React, {memo} from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {styled} from '@true/core';
import {Dimensions} from 'react-native';

export const UpdateSkeleton = memo(function () {
  return (
    <SContainer>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={20} />
          <SkeletonPlaceholder.Item marginLeft={20}>
            <SkeletonPlaceholder.Item width={200} height={16} />
            <SkeletonPlaceholder.Item marginTop={6} width={80} height={16} />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="100%" height={100} marginTop={12} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="80%" height={40} marginTop={12} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="80%" height={20} marginTop={12} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="60%" height={20} marginTop={12} />
      </SkeletonPlaceholder>
      {/*  ------ */}
      <SViewDivider />
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
          <SkeletonPlaceholder.Item width={40} height={40} borderRadius={20} />
          <SkeletonPlaceholder.Item marginLeft={20}>
            <SkeletonPlaceholder.Item width={200} height={16} />
            <SkeletonPlaceholder.Item marginTop={6} width={80} height={16} />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="100%" height={100} marginTop={12} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="80%" height={40} marginTop={12} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="80%" height={20} marginTop={12} />
      </SkeletonPlaceholder>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item width="60%" height={20} marginTop={12} />
      </SkeletonPlaceholder>
    </SContainer>
  );
});
const SContainer = styled.View`
  background-color: white;
  width: 100%;
  height: ${Dimensions.get('window').height}
  padding: 8px 16px;
  margin-bottom: 8px;
`;
const SViewDivider = styled.View`
  height: 20px;
`;
