// state quan ly dong mo modal add studnet
 import { createSlice } from "@reduxjs/toolkit"
interface openModalAdd{
  value: boolean,
  check:'Add'|'Edit'
}
const initialModalAddState: openModalAdd={
  value:false,
  check:"Add"
}
const ModalAddSlice= createSlice({
  name: 'mode',
  initialState:initialModalAddState,
  reducers:{
    isOpen:(state,action)=>{
      state.value=state.value?false:true
      state.check=action.payload
    }
  }
})

export const {isOpen}= ModalAddSlice.actions
export default  ModalAddSlice.reducer