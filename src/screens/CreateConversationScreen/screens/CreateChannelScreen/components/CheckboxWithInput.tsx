import React, {memo, useCallback} from 'react';
import {SharedValue, useDerivedValue} from 'react-native-reanimated';
import {UICheckbox} from '@/components/UICheckbox';
import {CollapseView, UIButton, UIInput} from '@true/ui';
import {styled} from '@true/core';
import {View} from 'react-native';
// import {
//   AnimatedCollapseMethod,
//   AnimatedCollapseWrapper,
// } from '@/components/AnimatedCollapseWrapper';

interface Props {
  params: SharedValue<any>;
  keyNameCheckbox: string;
  keyNameInput: string;
  titleInput: string;
  titleCheckbox: string;
}

export const CheckboxWithInput = memo(
  ({
    params,
    keyNameCheckbox,
    keyNameInput,
    titleCheckbox,
    titleInput,
  }: Props) => {
    // const collapseRef = useRef<AnimatedCollapseMethod | null>(null);
    // const mounted = useMounted(300);

    const animatedCheckbox = useDerivedValue(
      () => params.value[keyNameCheckbox],
      [keyNameCheckbox],
    );

    // useEffect(() => {
    //   if (mounted) {
    //     collapseRef?.current?.press?.(params.value[keyNameCheckbox] || 0);
    //   }
    // }, [mounted]);

    const onTick = useCallback(() => {
      const value = animatedCheckbox.value ? 0 : 1;
      // collapseRef?.current?.press?.(value);

      params.value = {
        ...params.value,
        [keyNameCheckbox]: value,
      };
    }, [animatedCheckbox, keyNameCheckbox, params]);

    return (
      <Wrapper>
        <SBtn onPress={onTick}>
          <STitleView>
            <UICheckbox value={animatedCheckbox} />
          </STitleView>

          <STitleCheckbox>{titleCheckbox}</STitleCheckbox>
        </SBtn>
        <CollapseView visible={animatedCheckbox}>
          <UIInput.Text
            keyName={keyNameInput}
            params={params}
            title={titleInput}
            style={{flex: 1, marginTop: 8}}
            keyboardType={'numeric'}
          />
        </CollapseView>
        <View style={{height: 8}} />
      </Wrapper>
    );
  },
);

const SBtn = styled(UIButton)`
  flex: 1;
  flex-direction: row;
`;

const STitleCheckbox = styled.Text`
  font-size: 14px;
  color: ${p => p.theme.neutral1};
  padding-left: 12px;
`;

const Wrapper = styled.View`
  flex: 1;
  margin: 8px 0;
`;

const STitleView = styled.View`
  max-height: 24px;
  justify-content: center;
`;
