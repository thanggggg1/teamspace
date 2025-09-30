export interface Emoji {
  url: string;
}

export interface EmojiGroup {
  end: number;
  file: string;
  item: Emoji[];
  name: string;
  start: number;
  type: string;
}

export enum StickerTabEnum {
  emoji = 'emoji',
  gif = 'gif',
  buzz = 'buzz',
}

// @ts-ignore
export const StikerTabName: { [id: StickerTabEnum]: string } = {
    [StickerTabEnum.emoji]: 'Emoji',
    [StickerTabEnum.gif]: 'GIF',
    [StickerTabEnum.buzz]: 'Buzz!',
};



