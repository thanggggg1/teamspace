import React, {
  ComponentType,
  Dispatch,
  memo,
  SetStateAction,
  useMemo,
  useRef,
} from 'react';
import {ScrollView, TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  EReaction,
  Fonts,
  IReaction,
  Reaction,
  styled,
  styledValue,
  translate,
} from '@true/core';

const Wrapper = styled.View`
  background-color: ${props => props.theme.backgroundColor};
  padding: 0 16px;
`;

const TextWrapper = styled.View`
  border-bottom-width: 1px;
  border-bottom-color: ${props => props.theme.neutral5};
`;

const ItemWrapper = styled.View<{isActive?: boolean}>`
  border-bottom-width: ${props => (props.isActive ? 2 : 0)}px;
  border-bottom-color: ${styledValue.primaryColor};
  padding: 0 0 8px;
  margin: 0 16px 0 0;
  flex-direction: row;
  align-items: center;
`;

const ItemText = styled.Text<{isActive: boolean}>`
  color: ${p => (p.isActive ? styledValue.primaryColor : styledValue.neutral1)};
  font-size: 13px;
  line-height: 20px;
  font-family: ${p => (p.isActive ? Fonts.Bold : Fonts.Normal)};
`;

const ReactionImage = styled(FastImage)`
  margin-right: 4px;
  width: 18px;
  height: 18px;
` as ComponentType<{width: number; height: number; as: ComponentType<any>}>;

interface Props {
  activeReaction: EReaction | '';
  setActiveReaction: Dispatch<SetStateAction<EReaction | ''>>;
  reactions: IReaction[];
}
export const TopBar = memo(function TopBar(props: Props) {
  const {activeReaction, setActiveReaction, reactions} = props;
  const onPressRef = useRef<Record<EReaction | '', () => any>>({} as any);

  useMemo(() => {
    onPressRef.current[''] = () => setActiveReaction('');
    onPressRef.current[EReaction.LIKE] = () =>
      setActiveReaction(EReaction.LIKE);
    onPressRef.current[EReaction.ANGRY] = () =>
      setActiveReaction(EReaction.ANGRY);
    onPressRef.current[EReaction.WOW] = () => setActiveReaction(EReaction.WOW);
    onPressRef.current[EReaction.HAHA] = () =>
      setActiveReaction(EReaction.HAHA);
    onPressRef.current[EReaction.LOVE] = () =>
      setActiveReaction(EReaction.LOVE);
    onPressRef.current[EReaction.SAD] = () => setActiveReaction(EReaction.SAD);
    onPressRef.current[EReaction.CARE] = () =>
      setActiveReaction(EReaction.CARE);
    return;
  }, [setActiveReaction]);

  const numbers = useMemo(() => {
    if (!reactions) return {};

    let total = 0;

    const numbers = reactions.reduce((currentValue, currentReaction) => {
      if (!currentValue[currentReaction.reaction])
        currentValue[currentReaction.reaction] = 0;
      currentValue[currentReaction.reaction]++;
      total++;
      return currentValue;
    }, {} as any);

    numbers[''] = total;

    return numbers;
  }, [reactions]) as Record<EReaction | string, number>;

  return (
    <Wrapper>
      <TextWrapper>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={onPressRef.current['']}>
            <ItemWrapper isActive={!activeReaction}>
              <ItemText isActive={!activeReaction}>
                {translate('All')} ({numbers['']})
              </ItemText>
            </ItemWrapper>
          </TouchableOpacity>
          {Object.entries(numbers)
            .sort((a, b) => b[1] - a[1])
            .map(([reaction, count]) => {
              if (!reaction) return null;
              return (
                <TouchableOpacity
                  key={reaction}
                  //@ts-ignore
                  onPress={onPressRef.current?.[reaction]}>
                  <ItemWrapper isActive={activeReaction === reaction}>
                    <ReactionImage
                      //@ts-ignore
                      source={Reaction.getReactionImage(reaction)}
                      height={16}
                      width={16}
                    />
                    <ItemText isActive={activeReaction === reaction}>
                      {count}
                    </ItemText>
                  </ItemWrapper>
                </TouchableOpacity>
              );
            })}
        </ScrollView>
      </TextWrapper>
    </Wrapper>
  );
});

export default TopBar;
