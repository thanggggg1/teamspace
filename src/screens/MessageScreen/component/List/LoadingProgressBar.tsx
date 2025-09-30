import ProgressBar from '@/components/ProgressBar';
import React, {memo} from 'react';
import { styled } from "@true/core";

const ViewLoading = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99999;
`;

interface Props {
    loading: boolean
}

export const LoadingProgressBar = memo(function LoadingProgressBar(props: Props) {
    const {loading} = props;

    if (!loading) return null;

    return (
        <ViewLoading>
            <ProgressBar indeterminate backgroundColor="#007AFF" trackColor={'transparent'}/>
        </ViewLoading>
    )
});

