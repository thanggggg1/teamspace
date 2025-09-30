import {create} from "zustand";
import {shallow} from "zustand/shallow";
import {createRef} from "react";

const channelInfoStore = create(() => ({
  activeId: '0',
  activeTopicId: '0',
  activeChannelModalId: '', // phan nay se chay khi ma long press vao channel row
  typing: {},  //  { [channelId: string]: string[] } // channel id - user ids
  seen: {}, //  seen: {[id: string]: string[]} }
}));

// phan nay la active channel khi nhan vao channel row
export const useActiveChannelId = () => channelInfoStore(state => state.activeId, shallow);

export const useIsChannelId = (channelId: string) => channelInfoStore(state => state.activeId === channelId, shallow);

export const getActiveChannelId = () => channelInfoStore.getState().activeId;

export const setActiveChannelId = (valueOrUpdater: string) => channelInfoStore.setState({activeId: valueOrUpdater})

// phan nay la check cac active topic
export const useActiveTopicId = () => channelInfoStore(state => state.activeTopicId, shallow);

export const setActiveTopicId = (valueOrUpdater: string) => channelInfoStore.setState({activeTopicId: valueOrUpdater})


// phan nay la check channel modal khi long press vao channel row
export const useActiveChannelModalId = () => channelInfoStore(state => state.activeChannelModalId, shallow)

export const setActiveChannelModalId = (activeChannelModalId: string) => channelInfoStore.setState({activeChannelModalId: activeChannelModalId})


// phan nay la check channel swipe khi long press vao channel row
const activeSwipeRef = createRef<any>()

export const closeCurrentActiveChannelSwipeId = () => activeSwipeRef.current?.close()

export const setActiveChannelSwipeId = (_ref: any) => activeSwipeRef.current = _ref

// check typing
export const setChannelTypings = (
    channelId: string,
    userIds: string[],
) => {
  channelInfoStore.setState(draft => {
    const typing = {...draft.typing, [channelId]: userIds}
    return {
      ...draft,
      typing: {
        ...typing
      }
    }
  })
};

export const clearAllTyping = async () => {
  return channelInfoStore.setState({typing: {}});
};

export const useChannelTypings = (channelId: string) => {
  return channelInfoStore(state => (state.typing || {})[channelId] || [], shallow)
}


interface ChannelSeensState {
  [channelId: string]: string[];
}

export const syncSeensChannels = (state: ChannelSeensState) => {
  channelInfoStore.setState(draft => {
    const seen = {
      ...draft.seen,
      ...state
    }
    return {
      ...draft,
      seen: {
        ...seen
      }
    }
  })
};

export const getChannelSeens = (channelId: string) => {
  return (channelInfoStore.getState().seen || {})[channelId] || []
}

export const useChannelSeens = (channelId: string) => channelInfoStore(state => (state.seen || {})[channelId] || [], shallow)
