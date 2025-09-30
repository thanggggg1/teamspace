import {createArrayZustand} from '@true/core';
import { IChannelBot, IRequestChannelBot } from "@/store/bots/type";

export const [
  useChannelBot,
  getChannelBot,
  useChannelBotsByQuery,
  getChannelBotsByQuery,
  _syncChannelBots,
  _setChannelBotsQuery,
  deleteChannelBots,
  resetChannelBots,
] = createArrayZustand<IChannelBot>(['id']);

export const syncChannelBots = (bots: IRequestChannelBot[], channelId: string) => {
  let result: IChannelBot[] =[]
  for (let _bot of bots) {
    const {cached_commands, ...rest} = _bot

    for (let __bot of cached_commands) {
      result.push({
        ...rest,
        ...__bot
      })
    }
  }

  _syncChannelBots(result);
  _setChannelBotsQuery(prev => ({
    ...prev,
    [channelId]: result.map(item => item.id.toString())
  }))
}
