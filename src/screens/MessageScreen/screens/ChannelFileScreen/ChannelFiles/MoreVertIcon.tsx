import React from 'react';
import Svg, {Path} from 'react-native-svg';
import {useTheme} from '@true/core';

function SvgComponent({fill = null, fillOpacity = 0.54, ...props}) {
  const theme = useTheme();
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 6.667c.917 0 1.667-.75 1.667-1.667S10.917 3.333 10 3.333 8.333 4.083 8.333 5 9.083 6.667 10 6.667zm0 1.666c-.917 0-1.667.75-1.667 1.667s.75 1.667 1.667 1.667 1.667-.75 1.667-1.667-.75-1.667-1.667-1.667zM8.333 15c0-.917.75-1.667 1.667-1.667s1.667.75 1.667 1.667-.75 1.667-1.667 1.667-1.667-.75-1.667-1.667z"
        fill={fill || theme.neutral1}
        fillOpacity={fillOpacity}
      />
    </Svg>
  );
}

const MoreVertIcon = React.memo(SvgComponent);
export default MoreVertIcon;
