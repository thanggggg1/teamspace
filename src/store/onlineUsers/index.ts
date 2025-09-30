import { createArrayZustand } from "@true/core";

export const [
  useOnlineUser,
  getOnlineUser,
  useOnlineUsersByQuery,
  getOnlineUsersByQuery,
  syncOnlineUsers,
  setOnlineUsersQuery,
] = createArrayZustand<{id: number, isActive: 1|0}>(['id'])
