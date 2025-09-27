//import React from 'react';
// import type { Student } from './types';
// import StudentItem from './StudentItem';

import { useDispatch, useSelector } from "react-redux";
import {type AppDispatch, type RootState } from "../../store/store";
import StudentItem from "./StudentItem";
import { useEffect } from "react";
import { fetchStudent } from "../redux/types";

// interface Props {
//   students: Student[];
//   onEdit: (s: Student) => void;
//   onDelete: (id: string) => void;
// }

// const StudentList: React.FC<Props> = ({ students, onEdit, onDelete }) => {
const StudentList = () => {
  // if (students.length === 0) {
  //   return <div className="text-center text-gray-500 py-8">Không có học sinh nào</div>;
  // }
  const students= useSelector((state:RootState)=>state.listStudent.listStudent)
  const dispatch= useDispatch<AppDispatch>()
  useEffect(()=>{
    dispatch(fetchStudent())
  },[])
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* {students.map((s) => (
        <StudentItem key={s.id} student={s} onEdit={onEdit} onDelete={onDelete} />
      ))} */}
      {students.map((st)=>{
        return (
          <StudentItem key={st.id} student={st}/>
        )
      })}
    </div>
  );
};

export default StudentList;
