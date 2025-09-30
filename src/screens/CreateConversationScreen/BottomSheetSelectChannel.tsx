import {goBack, interactManager, memoForwardRef, styled} from '@true/core';
import {RefObject} from 'react';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {AnimatedBottomSpace, BottomSheetTemplate, UIButton} from '@true/ui';
import {navigateCreateChannelScreen} from '@/utils/navigation';
import {EChannelType} from '@/store/channels/types';

interface Props {}

export const BottomSheetSelectChannel = memoForwardRef(
  ({}: Props, ref: RefObject<BottomSheetModal>) => {
    const channels = [
      {
        title: 'Create company channel',
        onPress: () => {
          ref.current?.dismiss();
          interactManager(() => {
            interactManager(() => {
              navigateCreateChannelScreen({channelType: EChannelType.company});
            }, 150);
          }, 150);
        },
      },
      {
        title: 'Create forum channel',
        onPress: () => {
          ref.current?.dismiss();
          interactManager(() => {
            navigateCreateChannelScreen({channelType: EChannelType.forum});
          }, 150);
        },
      },
      {
        title: 'Create stacked channel',
        onPress: () => {
          ref.current?.dismiss();
          interactManager(() => {
            navigateCreateChannelScreen({channelType: EChannelType.stack});
          }, 150);
        },
      },
    ];

    return (
      <BottomSheetTemplate
        ref={ref}
        title={'Select Channel'}
        keyName={'channel'}
        withDivider>
        <SView>
          <Wrapper>
            {channels.map((channel, index) => (
              <SButton key={index} {...channel} />
            ))}
          </Wrapper>
          <AnimatedBottomSpace />
        </SView>
      </BottomSheetTemplate>
    );
  },
);

const Wrapper = styled.View`
  flex: 1;
  padding: 8px 16px;
`;

const SView = styled.View`
  background-color: ${p => p.theme.backgroundColor};
`;

const SButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: p.theme.neutral1,
  },
}))`
  flex: 1;
  padding: 16px 0;
  border-bottom-width: 1px;
  border-color: ${p => p.theme.neutral5};
`;
