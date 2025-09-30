import React, {memo, useMemo} from 'react';
import {ParsedBlock, RawBlock} from '@/global';
import {Buffer} from 'buffer';
import Block from './Block';
import { getMessages, IMessage } from "@/store/messages";

const Blocks = memo(function Blocks({
  message,
  ...rest
}: {
  message?: IMessage;
  isPinned?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
  imageTapHandlerWaitFor?: React.Ref<unknown> | React.Ref<unknown>[];
}) {

  const blocks = useMemo<ParsedBlock[]>(() => {
    if (!message?.attachments?.length) {
      return [];
    }
    // @ts-ignore
    return message?.attachments
      .reduce<RawBlock[]>((reduced: any, current: any) => {
        if (current.metatype !== 'block') return reduced;
        reduced.push(current);
        return reduced;
      }, [])
      .map((block: any) => {
        return JSON.parse(Buffer.from(block.block, 'base64').toString('ascii'));
      });
  }, [message?.attachments]);

  /* render */
  if (!blocks?.length) {
    return null;
  }
  const isReward = message?.user?.user_export?.username === 'reward';

  return (
    <>
      {blocks.map((block, index) => {
        return (
          <Block
            key={index}
            block={block}
            title={message?.content || ''}
            {...rest}
          />
        );
      })}
    </>
  );
});

export default Blocks;
