import {memo, useCallback, useMemo, useState} from 'react';
import {Fonts, styled} from '@true/core';
import {useUpdates} from '@inside/store/updates';
import AddPollOption from '@inside/components/PostThumbnail/PollPost/AddPollOption';
import {toBoolean} from '@inside/components/CameraRollPicker/Row';
import {FlexCenter} from '@inside/utils/helper';
import {UIButton} from '@true/ui';
import Animated, {
  runOnJS,
  SharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';
import {ActivityIndicator, View} from 'react-native';
import { Icons } from "@true/asset";

const ListButtons = memo(
  ({
    isInFeed,
    onPress,
    shouldShowSubmitButton,
    isRevoting,
    youVoted,
    voting,
  }: {
    isInFeed: boolean;
    youVoted: boolean;
    voting: boolean;
    shouldShowSubmitButton: boolean;
    isRevoting: SharedValue<boolean>;
    onPress: () => void;
  }) => {
    const [title, setTitle] = useState('Submit');

    const onSetTitle = useCallback(
      (revoting: boolean) => {
        if (!youVoted) {
          setTitle('Submit');
          return null;
        }

        setTitle(youVoted && !revoting ? 'Revote' : 'Submit');
      },
      [youVoted],
    );

    const onCancel = useCallback(() => {
      isRevoting.value = false;
    }, []);

    useAnimatedReaction(
      () => isRevoting.value,
      cur => {
        runOnJS(onSetTitle)(cur);
      },
      [setTitle],
    );

    if (!shouldShowSubmitButton) {
      return <View style={{flex: 1}} />;
    }

    return (
      <SRight center={!isInFeed}>
        {youVoted && title === 'Submit' ? (
          <SCancelButton onPress={onCancel} />
        ) : null}
        <SSubmitButton center={!isInFeed} onPress={onPress}>
          {voting ? <ActivityIndicator /> : <STextSubmit>{title}</STextSubmit>}
        </SSubmitButton>
      </SRight>
    );
  },
);

interface Props {
  id: number;
  isInFeed: boolean;
  onNavigateToDetail: () => void;
  onSubmit: () => Promise<void>;
  isRevoting: SharedValue<boolean>;
  shouldShowSubmitButton: boolean;
  youVoted: boolean;
  voting: boolean;
}

export const ListFooterPollOptions = memo(
  ({
    id,
    isInFeed,
    onNavigateToDetail,
    onSubmit,
    shouldShowSubmitButton,
    youVoted,
    isRevoting,
    voting,
  }: Props) => {
    const data = useUpdates(id);

    const {dataPoll, pollConfig, cached_options} = useMemo(() => {
      return {
        dataPoll: data?.attachment,
        pollConfig: data?.attachment.config,
        cached_options: data?.attachment.cached_options,
      };
    }, [data, isInFeed]);

    const onPress = useCallback(async () => {
      if (!youVoted || (youVoted && isRevoting.value)) {
        await onSubmit();
        isRevoting.value = false;
        return null;
      }

      if (Number(pollConfig.allow_update)) {
        isRevoting.value = true;
      }
    }, [onSubmit, youVoted]);

    return (
      <SWrapper>
        {!!Number(pollConfig?.allow_added) ? (
          <AddPollOption key={'add'} poll={dataPoll} />
        ) : null}
        {toBoolean(pollConfig?.allow_update) ? null : (
          <STextRevoted>
            You can select up to 1 answers. Revote is NOT allowed
          </STextRevoted>
        )}
        <FlexCenter>
          {isInFeed ? (
            <SLeft>
              {cached_options.length > 3 ? (
                <SMoreButton
                  title={`More ${cached_options.length - 3} options`}
                  onPress={onNavigateToDetail}
                />
              ) : null}
            </SLeft>
          ) : null}
          <ListButtons
            isInFeed={isInFeed}
            shouldShowSubmitButton={shouldShowSubmitButton}
            isRevoting={isRevoting}
            onPress={onPress}
            youVoted={youVoted}
            voting={voting}
          />
        </FlexCenter>
      </SWrapper>
    );
  },
);

const SWrapper = styled.View``;

const STextRevoted = styled.Text`
  font-size: 14px;
  line-height: 20px;
  font-family: ${Fonts.Regular};
  color: ${p => p.theme.neutral2};
  margin-bottom: 8px;
`;

const SLeft = styled.View`
  flex: 1;
`;

const SMoreButton = styled(UIButton).attrs(p => ({
  rightSource: Icons.Outlined.CHEVRON_DOWN_SMALL,
  rightImageSize: 20,
  rightImageStyle: {
    tintColor: p.theme.primaryColor,
    marginLeft: 4,
    marginTop: 4,
  },
  textStyle: {
    color: p.theme.primaryColor,
    fontSize: 14,
    lineHeight: 24,
    fontFamily: Fonts.Medium,
  },
}))`
  justify-content: center;
  padding: 4px 0;
`;

const SSubmitButton = styled(UIButton)<{center: boolean}>`
  border-radius: 8px;
  background-color: ${p => p.theme.primaryColor};
  padding: 4px 16px;
  align-items: center;
  justify-content: center;
  flex: 1;
  min-width: 84px;
`;

const STextSubmit = styled.Text`
  color: ${p => p.theme.white};
  font-size: 14px;
  line-height: 24px;
  font-family: ${Fonts.Medium};
`;

const SCancelButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: p.theme.primaryColor,
    fontSize: 14,
    lineHeight: 24,
    fontFamily: Fonts.Medium,
  },
  title: 'Cancel',
}))`
  padding: 3px 8px;
  margin-right: 8px;
  border: 1px solid ${p => p.theme.primaryColor};
  border-radius: 8px;
  align-items: center;
  flex: 1;
  min-width: 84px;
`;

const SRight = styled(Animated.View)<{center: boolean}>`
  flex: 1;
  justify-content: ${p => (p.center ? 'center' : 'flex-end')};
  flex-direction: row;
`;
