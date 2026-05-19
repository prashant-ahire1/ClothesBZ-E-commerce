import { createSlice } from "@reduxjs/toolkit"

export const initialState = {
    loading: false
}

export const commonslice = createSlice({
    name:'commonSlice',
    initialState,
    reducers:{
        setLoading : (state,action)=>{
            return {
                ...state,
                loading: action?.payload
            }
        }
    }
})

export const {setLoading} = commonslice?.actions;
export default commonslice?.reducer;