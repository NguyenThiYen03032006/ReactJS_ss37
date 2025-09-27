import {configureStore} from "@reduxjs/toolkit"
import listStudentReducer from '../features/redux/types'
import isOpenReducer from "../features/redux/isOpen"
import ModalEdit from '../features/redux/studentEdit'
export const store = configureStore({
    reducer:{
        listStudent:listStudentReducer,
        isOpen: isOpenReducer,
        openEdit: ModalEdit
    }
})

export type RootState= ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch