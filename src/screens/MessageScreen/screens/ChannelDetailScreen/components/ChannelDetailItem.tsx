import {memo, PropsWithChildren, useCallback} from 'react';
import {Clipboard, ToastAndroid} from 'react-native';
import SimpleToast from 'react-native-simple-toast';
import {IC_RIGHT_SMALL} from '@/assets';
import {styled} from '@true/core';
import {UIButton, UIText} from '@true/ui';
import FastImage from 'react-native-fast-image';
import {IC_OUTLINED_FORWARD} from '@true/asset';

interface Props {
  source: any;
  title: string;
  onPress?: () => void;
  divider?: boolean;
  hideIconRight?: boolean;
  highlight?: boolean;
  allowCopy?: boolean;
  canPress?: boolean;
}

export const ChannelDetailItem = memo(
  ({
    source,
    title,
    onPress,
    children,
    divider,
    hideIconRight,
    highlight,
    allowCopy,
    canPress = true,
  }: PropsWithChildren<Props>) => {
    const onLongPress = useCallback(() => {
      if (!allowCopy || !title) {
        return;
      }

      Clipboard.setString(title || '');
      // SimpleToast.show('copied', ToastAndroid.SHORT);
    }, [allowCopy, title]);

    return (
      <SButton
        source={source}
        onPress={onPress}
        onLongPress={onLongPress}
        disabled={!canPress}
        highlight={highlight}>
        <SItemContainer divider={divider}>
          <SFlexBox>
            <STitleButton highlight={highlight}>{title}</STitleButton>
            {!hideIconRight ? <SIcon source={IC_OUTLINED_FORWARD} /> : null}
          </SFlexBox>
          {children}
        </SItemContainer>
      </SButton>
    );
  },
);

const SButton = styled(UIButton).attrs<{highlight?: boolean}>(p => ({
  imageStyle: {
    tintColor: p.highlight ? p.theme.red1 : p.theme.neutral1,
  },
}))<{highlight?: boolean}>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  padding-left: 16px;
`;

const SItemContainer = styled.View<{divider?: boolean}>`
  flex: 1;
  padding: 16px 16px 16px 0;
  margin-left: 12px;
  border-top-width: ${p => (p.divider ? 1 : 0)}px;
  border-color: ${p => p.theme.neutral5};
`;

const SFlexBox = styled.View`
  flex: 1;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const STitleButton = styled(UIText.BodyMedium400)<{highlight?: boolean}>`
  text-align: center;
  color: ${p => (p.highlight ? p.theme.red1 : p.theme.neutral1)};
`;

const SIcon = styled.Image.attrs(p => ({
  tintColor: p.theme.neutral3,
}))`
  width: 24px;
  height: 24px;
`;
