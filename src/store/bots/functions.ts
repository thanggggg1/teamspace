import {Fetch} from '@true/core';
import {IBotContext} from '@/store/bots/type';

export const requestBotContext = async ({bot_id}: {bot_id: string}) => {
  const {data} = await Fetch.postWithToken<{
    context: IBotContext;
  }>('@true/b/ajax/api/bot/app/context', {bot_id});

  return data.context;
};

export const submitChannelBot = async (params: {
  command: string;
  params: string;
  bot_id: string;
  channel_id: string;
}) => {
  const {data} = await Fetch.postWithToken(
    '@true/m/ajax/api/channel/command/submit',
    params,
  );
};
