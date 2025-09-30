import {create} from "zustand"
export const useReplyStore = create<{replyId: string}>(() => ({
  replyId: ''
}))
