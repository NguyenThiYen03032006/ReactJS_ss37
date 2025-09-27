import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

export interface Student {
  id: string;
  name: string;
  age: number;
  grade: string; // ex: "10A1"
}

interface ListStudentState{
  status:"idle"|"pending"|"fullfilled"| "rejected",
  listStudent:Student[],
  error: null | string,
}

const initialState:ListStudentState={
  status:'idle',
  listStudent:[],
  error:null
}

// lay du lieu tu API
export const fetchStudent= createAsyncThunk(
  'student/fetchStudent',
  async ()=>{
    try{
      const res= await axios.get("http://localhost:8080/students")
      return res.data
    }catch (err){
      return err
    }
  }
)
// them hoc sinh
export const addStudent= createAsyncThunk(
  "student/add",
  async(data:Student)=>{
    try{
      const res= await axios.post("http://localhost:8080/students",data)
      return res.data
    }catch( err){
      return err
    }
  }

)
// xoa hoc sinh
export const deleteStudent= createAsyncThunk(
  "student/delete",
  async(id: string)=>{
    try{
      const res= await axios.delete(`http://localhost:8080/students/${id}`)
      return res.data
    }catch(err){
      return err
    }
  }
)
// sua hoc sinh
export const editStudent= createAsyncThunk(
  'student/edit',
  async(student:Student)=>{
    try {
      const res= await axios.put(`http://localhost:8080/students/${student.id}`,{
        id: student.id,
        name:student.name,
        age:student.age,
        grade:student.grade
      })
      return res.data
    } catch (error) {
      return error
    }
  }
)

const StudentSlice = createSlice({
  name: "studentSlice",
  initialState,
  reducers: {
    search: (state, action) => {
      const key = action.payload.toLowerCase();
      state.listStudent = state.listStudent.filter(
        (st) =>
          st.name.toLowerCase().includes(key) ||
          st.grade.toLowerCase().includes(key)
      );
    },
    sortByNameAsc: (state) => {
      state.listStudent.sort((a, b) => a.name.localeCompare(b.name));
    },
    sortByNameDesc: (state) => {
      state.listStudent.sort((a, b) => b.name.localeCompare(a.name));
    },
    sortByAgeAsc: (state) => {
      state.listStudent.sort((a, b) => a.age - b.age);
    },
    sortByAgeDesc: (state) => {
      state.listStudent.sort((a, b) => b.age - a.age);
    },
  },
  extraReducers: (builder) => { // 👈 phải tách ra thế này
    builder
      .addCase(fetchStudent.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchStudent.fulfilled, (state, action) => {
        state.status = "fullfilled";
        state.listStudent = action.payload;
      })
      .addCase(fetchStudent.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.status = "fullfilled";
        state.listStudent.push(action.payload);
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.status = "fullfilled";
        state.listStudent = state.listStudent.filter(
          (st) => st.id !== action.payload.id
        );
      })
      .addCase(editStudent.fulfilled, (state, action) => {
        state.status = "fullfilled";
        const findIndex = state.listStudent.findIndex(
          (st) => st.id === action.payload.id
        );
        if (findIndex !== -1) {
          state.listStudent[findIndex] = action.payload;
        }
      });
  },
});

export default StudentSlice.reducer
export const {search,sortByAgeAsc,sortByAgeDesc,sortByNameAsc,sortByNameDesc} = StudentSlice.actions

