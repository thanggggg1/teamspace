import React, {memo, useCallback, useMemo} from 'react';
import Markdown, {
  MarkdownIt as _MarkdownIt,
} from 'react-native-markdown-display';
import {TextStyle, View, ViewStyle} from 'react-native';
import { useLinkPress, useTheme } from "@true/core";

const markdownit = _MarkdownIt({
  html: true,
  typographer: true,
  linkify: true,
});

const addedRules = {
  html_inline: (node: any, children: any, _parent: any, styles: any) => {
    return (
      <View key={node.key} style={[styles.text, styles.heading2]}>
        {children}
      </View>
    );
  },
  html_block: (node: any, children: any, _parent: any, styles: any) => {
    return (
      <View key={node.key} style={styles.block}>
        {children}
      </View>
    );
  },
};

export const MarkdownView = memo(function MarkdownView(props: {
  children: React.ReactText;
  style?: Record<string, ViewStyle | TextStyle>;
  mergeStyle?: boolean;
  onLinkPress?: (url: string) => any;
  markdownit?: ReturnType<typeof MarkdownIt>;

  // too lazy for typing, please see it here
  // @see https://github.com/markdown-it/markdown-it#manage-rules
  rules?: Record<string, any>;
}) {
  const theme = useTheme();
  const styles = useMemo(
    () => ({
      text: {
        color: theme.neutral1,
        ...props?.style?.text,
      },
      blockquote: {
        backgroundColor: theme.neutral6,
        ...props?.style?.blockquote,
      },
      table: {
        borderColor: theme.neutral3,
        borderRightWidth: 0,
        marginTop: 8,
        ...props?.style?.table,
      },
      tr: {
        borderColor: theme.neutral3,
        ...props?.style?.tr,
      },
      th: {
        borderRightWidth: 1,
        borderRightColor: theme.neutral3,
        ...props?.style?.th,
      },
      td: {
        borderRightWidth: 1,
        borderRightColor: theme.neutral3,
        ...props?.style?.td,
      },
      code_block: {
        backgroundColor: theme.neutral7,
        ...props?.style?.code_block,
      },
    }),
    [props.style],
  );

  const rules = useMemo(() => {
    return {
      ...addedRules,
      ...props.rules,
    };
  }, [props.rules]);

  const _onLinkPress = useLinkPress()

  const onLinkPress = useCallback((url: string) => {
    _onLinkPress(url).then()
  }, []);

  let content = props.children;

  if (typeof content === 'string') {
    content = content.replace(/<br\s?\/?>/, '<br/>\n');
  }

  return (
    // @ts-ignore
    <Markdown
      onLinkPress={onLinkPress}
      markdownit={markdownit}
      mergeStyle={true}
      {...props}
      style={styles}
      rules={rules}>
      {content}
    </Markdown>
  );
});

export const MarkdownIt = _MarkdownIt;

export default MarkdownView;
