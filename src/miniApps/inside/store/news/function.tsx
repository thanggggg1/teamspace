import {Fetch} from '@true/core';
import {IArticle} from '@inside/store/news/type';
import {setNewsQuery, syncNews} from '@inside/store/news/index';

export const requestNews = async () => {
  const {data} = await Fetch.postWithToken<{
    articles: IArticle[];
  }>('@true/inside/ajax/api/mobile/news/list');

  if (data.articles) {
    syncNews(data.articles);
    setNewsQuery(prev => ({
      ...prev,
      ['all']: data.articles.map(item => item.id.toString()),
    }));
  }

  return data;
};
