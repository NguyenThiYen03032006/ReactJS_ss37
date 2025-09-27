import { Card, CardContent, IconButton, Typography } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";

import React from "react";
import { deleteStudent, type Student } from "../redux/types";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../store/store";
import { isOpen } from "../redux/isOpen";
import { modalEdit } from "../redux/studentEdit";

// interface Props {
//   student: Student;
//   onEdit: (s: Student) => void;
//   onDelete: (id: string) => void;
// }
interface Props {
  student: Student;
}
//const StudentItem: React.FC<Props> = ({ student, onEdit, onDelete }) => {
const StudentItem: React.FC<Props> = ({ student }) => {
  const dispatch = useDispatch<AppDispatch>();

  const onDelete = (id: string) => {
    const check = confirm("Ban co chac chan muon xoa");
    if (check) {
      dispatch(deleteStudent(id));
    }
  };
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="flex items-center justify-between">
        <div>
          <Typography variant="h6" className="font-medium">
            {student.name}
          </Typography>
          <Typography variant="body2" className="text-sm text-gray-500">
            Age: {student.age} • Grade: {student.grade}
          </Typography>
        </div>

        <div className="flex items-center gap-2">
          <IconButton
            size="small"
             onClick={() =>{
              dispatch(isOpen("Edit"))//mo form + doi tieu de va nut add
              dispatch(modalEdit(student)) // luu thong tin student muon sua
            }}
            aria-label="edit"
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onDelete(student.id)}
            aria-label="delete"
          >
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentItem;
