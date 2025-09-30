import * as React from 'react';
import {ReactionEnum} from "@/utils/enum/MessageEnum";

const getReactionImageComponent = (reaction: ReactionEnum): React.MemoExoticComponent<any> => {
  if (reaction === ReactionEnum.LIKE) return require('@/assets/reactions/like.png');
  if (reaction === ReactionEnum.ANGRY) return require('@/assets/reactions/angry.png');
  if (reaction === ReactionEnum.SAD) return require('@/assets/reactions/sad.png');
  if (reaction === ReactionEnum.WOW) return require('@/assets/reactions/wow.png');
  if (reaction === ReactionEnum.HAHA) return require('@/assets/reactions/haha.png');
  if (reaction === ReactionEnum.CARE) return require('@/assets/reactions/care.png');
  return require('@/assets/reactions/love.png');
};

export const ReactionService = {
  getReactionImageComponent,
};

export default ReactionService;
