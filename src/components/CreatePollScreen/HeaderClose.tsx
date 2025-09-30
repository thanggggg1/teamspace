import React, {memo, ReactElement} from 'react';
import {IC_CLOSE} from "@/assets";
import {Fonts, goBack, styled} from "@true/core";

const Container = styled.View<{ withDivider?: boolean }>`
  background-color: ${p=>p.theme.backgroundColor};
  flex-direction: row;
  align-items: center;
  border-bottom-width: ${p => p.withDivider ? 1 : 0}px;
  border-bottom-color: ${p=>p.theme.neutral5};
  margin-bottom: 12px;
`;

const Center = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  padding-left: ${(16)}px;
`;

const Right = styled.TouchableOpacity`
  width: ${(60)}px;
  height: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-right: ${(16)}px;
`;

const Icon = styled.Image`
  width: ${(24)}px;
  height: ${(24)}px;
  tint-color: ${p=>p.theme.neutral2};
`;


const BannerText = styled.Text`
  font-size: ${(18)}px;
  color: ${p=>p.theme.neutral1};
  font-family: ${Fonts.Bold};
`;

interface Props {
    title: string,
    withDivider?: boolean;
    right?: ReactElement
}

export const HeaderClose = memo(function HeaderClose(props: Props) {
    const {title, withDivider} = props;
    return (
        <Container withDivider={withDivider}>
            <Center>
                <BannerText numberOfLines={1}>
                    {title}
                </BannerText>
            </Center>
            <Right onPress={goBack}>
                <Icon source={IC_CLOSE} />
            </Right>
        </Container>
    )
});
