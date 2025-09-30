import React, {memo} from 'react';
import {styled} from '@true/core';
import {styledValue} from "@true/core";


export const ProgressComponent = memo(function ({uploadProgress}:{uploadProgress: number}) {
    if (!uploadProgress) {
        return null
    }
    return (
        <ProgressBar progress={uploadProgress || 0} />
    )
});



const ProgressBar = styled.View<{progress?: number | undefined | any}>`
  position: absolute;
  height: 4px;
  background-color: ${styledValue.primaryColor};
  width: ${p => p.progress || 0};
  bottom: 0;
  left: 0;
`;
