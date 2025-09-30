 import AsyncStorage from "@react-native-async-storage/async-storage";
import create from "zustand";
import {persist} from "zustand/middleware";

const keyboardHeight = create(persist(
    () => ({value: 0}),
    {
        name: 'keyboardHeight',
        getStorage: () => AsyncStorage
    }
))

export const useKeyboardHeight = () => {
    return keyboardHeight(state => state.value || 300)
}

export const setKeyBoardHeight = (val: number) => {
    keyboardHeight.setState({value: val})
}
