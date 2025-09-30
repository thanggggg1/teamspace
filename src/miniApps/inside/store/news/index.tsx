import {createArrayZustand} from '@true/core';
import {IArticle} from '@inside/store/news/type';

export const [
  useNews,
  getNews,
  useNewsByQuery,
  getNewsByQuery,
  syncNews,
  setNewsQuery,
] = createArrayZustand<IArticle>(['id']);
