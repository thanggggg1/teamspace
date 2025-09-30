import create from "zustand/esm";
import shallow from "zustand/esm/shallow";

export interface BackgroundMomentState {
    backgroundColor: string,
    backgroundImage: string
}

const backgroundMomentStore = create<{background:BackgroundMomentState}>(() => ({
    background:{
        backgroundImage:'',
        backgroundColor:'#fff'
    }
}))

export const useBackgroundMoment = () => {
    return backgroundMomentStore(state => state.background, shallow)
}
export const setBackgroundMoment = (image:string)=>{
    return backgroundMomentStore.setState({
        background:{
            backgroundColor:image,
            backgroundImage:image
        }
    })
}
