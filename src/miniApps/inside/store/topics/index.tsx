import { createArrayZustand } from "@true/core";
import { ITopic } from "@inside/store/topics/type";

export const [
  useTopics,
  getTopics,
  useTopicsByQuery,
  getTopicsByQuery,
  syncTopics,
  setTopicsQuery,
] = createArrayZustand<ITopic>(["id"]);


