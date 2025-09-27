//state lu du lieu sinh vien can sua
import { createSlice } from "@reduxjs/toolkit";
import type { Student } from "./types";

const initialState: Student={
     id: '',
    name: '',
    age: 0,
    grade: ''
}

const ModalEdit=createSlice({
    name:'edit',
    initialState,
    reducers:{
        modalEdit:(state:Student,action)=>{
            state.id=action.payload.id
            state.name=action.payload.name
            state.age=action.payload.age
            state.grade=action.payload.grade
        }
    }
})
export const {modalEdit}= ModalEdit.actions
export default ModalEdit.reducer