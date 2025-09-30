import { createArrayZustand } from "@true/core";

export const [
  useTopic,
  getTopic,
  useTopicsByQuery,
  getTopicsByQuery,
  syncTopics,
  setTopicsQuery,
  deleteMessages,
] = createArrayZustand(["id"])
