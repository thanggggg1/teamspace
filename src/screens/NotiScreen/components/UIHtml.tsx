import HTML, {
  CustomRendererProps,
  CustomTagRendererRecord,
  RenderHTMLProps,
  TChildrenRenderer,
  TText,
} from 'react-native-render-html';
import React, {memo} from 'react';
import {TextProps} from 'react-native';
import {styled} from '@true/core';

const renderers = (textProps: TextProps) =>
  ({
    numberofline: ({
      TDefaultRenderer,
      tnode,
      ...defaultRendererProps
    }: CustomRendererProps<TText>) => {
      return (
        <TDefaultRenderer tnode={tnode} {...defaultRendererProps}>
          <SText {...textProps}>
            <TChildrenRenderer tchildren={tnode.children} />
          </SText>
        </TDefaultRenderer>
      );
    },
  } as CustomTagRendererRecord);

const SText = styled.Text`
  color: ${p => p.theme.neutral1};
`;

interface Props extends RenderHTMLProps {
  textProps: TextProps;
}

export const UIHtml = memo<Props>(props => {
  return <HTML {...props} renderers={renderers(props.textProps)} />;
});
