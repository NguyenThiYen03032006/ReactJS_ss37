import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../store/store";
import { isOpen } from "../redux/isOpen";
import React, { useState, useEffect } from "react";

import { addStudent, editStudent, type Student } from "../redux/types";

// interface Props {
//   open: boolean;
//   initial?: Partial<Student>;
//   onClose: () => void;
//   onSubmit: (data: { id?: string; name: string; age: number; grade: string }) => void;
// }

// const StudentForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit }) => {
// eslint-disable-next-line react-hooks/rules-of-hooks

const StudentForm = () => {
  const [formTitle, setFormTitle] = useState("Add Student");
  const [formConfirm, setFormConfirm] = useState("Add");
  const [nameInput, setNameInput] = useState("");
  const [ageInput, setAgeInput] = useState<number | null>(null);
  const [gradeInput, setGradeInput] = useState("");

  const open = useSelector((state: RootState) => state.isOpen.value);
  const studentEdit:Student= useSelector((state:RootState)=>state.openEdit) // thong tin student can sua
  const checkForm = useSelector((state: RootState) => state.isOpen.check);
  const dispatch = useDispatch<AppDispatch>();


  useEffect(() => {
    if (checkForm === "Edit") {
      setFormTitle("Edit Student");
      setFormConfirm("SAVE");
        setNameInput(studentEdit.name)
        setAgeInput(studentEdit.age)
        setGradeInput(studentEdit.grade)
    }else{
      setFormTitle("Add Student");
      setFormConfirm("Add");
      setNameInput("")
        setAgeInput(null)
        setGradeInput('')
    }
  }, [checkForm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // if (!name.trim()) return;
    // onSubmit({
    //   id: initial.id,
    //   name: name.trim(),
    //   age: Number(age),
    //   grade: grade.trim(),
    // });
    // do not close here if you want parent to decide; we'll close after onSubmit in demo
    if (formTitle === "Add Student") {
      // neu la dang add student
      if (nameInput.trim() && ageInput != null && gradeInput.trim()) {
        const newStudent: Student = {
          id: Date.now().toString(),
          name: nameInput,
          age: ageInput as number,
          grade: gradeInput,
        };
        dispatch(addStudent(newStudent));
        dispatch(isOpen("Add"));
      } else {
        return;
      }
    } else {// neu la dang edit
      if (nameInput.trim() && ageInput != null && gradeInput.trim()) {
        // hien ra du lieu sinh vien can sua
        console.log('sua')
        const student:Student={
           id: studentEdit.id,
          name: nameInput,
          age: ageInput as number,
          grade: gradeInput,
        }
        dispatch(editStudent(student))
      dispatch(isOpen("Edit"));
      }else{
        return 
      }

    }
  };

  return (
    // <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
    <Dialog open={open} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        {/* <form > */}
        {/* <DialogTitle>{initial.id ? 'Edit Student' : 'Add Student'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2"> */}
        <DialogTitle>{formTitle}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            fullWidth
            required
            autoFocus
          />
          <TextField
            label="Age"
            type="number"
            value={ageInput}
            onChange={(e) => setAgeInput(Number(e.target.value))}
            fullWidth
            inputProps={{ min: 1 }}
          />
          <TextField
            label="Grade"
            value={gradeInput}
            onChange={(e) => setGradeInput(e.target.value)}
            fullWidth
            placeholder="e.g. 10A1"
          />
        </DialogContent>

        {/* <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions> */}
        <DialogActions>
          <Button onClick={() => dispatch(isOpen("Add"))}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {formConfirm}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default StudentForm;
