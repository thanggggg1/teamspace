import { IUSER_OFLLINE, IUSER_ONLINE } from "@/components/Socket/types";
import { syncOnlineUsers } from "@/store/onlineUsers/index";

export const onSocketUserOnline = (e: IUSER_ONLINE) => {
  syncOnlineUsers(prev => [{...prev[e.id], isActive: 1}])
}

export const onSocketUserOffline = (e: IUSER_OFLLINE) => {
  syncOnlineUsers(prev => [{...prev[e.id], isActive: 0}])
}
