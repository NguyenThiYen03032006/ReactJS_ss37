import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material"; 
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../store/store";
import { fetchStudent, search ,sortByAgeAsc,sortByAgeDesc,sortByNameAsc,sortByNameDesc} from "../redux/types";
//import React from "react";

// interface Props {
//   search: string;
//   gradeFilter: string; // 'all' or specific grade
//   sortBy: 'name' | 'age';
//   sortDir: 'asc' | 'desc';
//   grades: string[]; // available grade options
//   onSearchChange: (s: string) => void;
//   onGradeChange: (g: string) => void;
//   onSortChange: (by: 'name' | 'age', dir: 'asc' | 'desc') => void;
//   onClear: () => void;
// }

// const StudentSearchSortFilter: React.FC<Props> = ({
//   search,
//   gradeFilter,
//   sortBy,
//   sortDir,
//   grades,
//   onSearchChange,
//   onGradeChange,
//   onSortChange,
//   onClear,
// }) => {
const StudentSearchSortFilter = () => {
  const [searchInput, setSearch] = useState("");
  const list= useSelector((state:RootState)=>state.listStudent.listStudent)
  console.log(list)
  const dispatch = useDispatch<AppDispatch>();
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setSearch(text);
    if (text !== "") {
      dispatch(search(text));
    }else{
      dispatch(fetchStudent())
    }
  };
 const onGradeChange = (e: SelectChangeEvent) => {
  const grade = e.target.value; 
  if (grade === "all") {
    dispatch(fetchStudent());
  } else {
    dispatch(search(grade));
  }
};

const handleSort= (e:SelectChangeEvent)=>{
  const value= e.target.value
  if (value === "name_asc") dispatch(sortByNameAsc());
    if (value === "name_desc") dispatch(sortByNameDesc());
    if (value === "age_asc") dispatch(sortByAgeAsc());
    if (value === "age_desc") dispatch(sortByAgeDesc());
}

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
      <TextField
        label="Tìm theo tên"
        value={searchInput}
        onChange={handleSearch}
        className="flex-1"
        size="small"
      />

      <FormControl size="small" className="w-40">
        <InputLabel>Grade</InputLabel>
        <Select
          label="Grade"
          // value={gradeFilter}
          onChange={onGradeChange}
        >
          <MenuItem value="all">Tất cả</MenuItem>
          {/* {grades.map((g) => (
            <MenuItem key={g} value={g}>
              {g}
            </MenuItem>
          ))} */}
          {list.map((st)=>(
            <MenuItem key={st.id} value={st.grade}>
              {st.grade}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" className="w-36">
        <InputLabel>Sắp xếp</InputLabel>
        <Select
          label="Sắp xếp"
          // value={`${sortBy}_${sortDir}`}
          // onChange={(e) => {
          //   const [by, dir] = (e.target.value as string).split("_");
          //   onSortChange(by as "name" | "age", dir as "asc" | "desc");
          // }}
          onChange={handleSort}
        >
          <MenuItem value="name_asc">Name A → Z</MenuItem>
          <MenuItem value="name_desc">Name Z → A</MenuItem>
          <MenuItem value="age_asc">Age ↑</MenuItem>
          <MenuItem value="age_desc">Age ↓</MenuItem>
        </Select>
      </FormControl>

      {/* <Button onClick={onClear} variant="outlined" className="ml-auto">
        Clear
      </Button> */}
      <Button variant="outlined" className="ml-auto">
        Clear
      </Button>
    </div>
  );
};

export default StudentSearchSortFilter;
