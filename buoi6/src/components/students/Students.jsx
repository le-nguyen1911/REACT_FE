import React, { useState } from "react";
import "./students.css";
import Student from "../student/Student";

const Students = () => {
  const [students, setStudents] = useState([
    { 
      id: 1, 
      name: "Lê Minh Tuấn", 
      age: 21, address: "Hà Nội", 
      check: false 
    },
    {
      id: 2,
      name: "Trần Thị Ánh Tuyết",
      age: 22,
      address: "Đà Nẵng",
      check: false,
    },
    {
      id: 3,
      name: "Nguyễn Phong Vũ",
      age: 23,
      address: "TP. Hồ Chí Minh",
      check: true,
    },
    {
      id: 4,
      name: "Phạm Nhật Linh",
      age: 20,
      address: "Cần Thơ",
      check: false,
    },
    { 
      id: 5, 
      name: "Võ Hương Giang", 
      age: 22, address: "Huế", 
      check: false 
    },
    {
      id: 6,
      name: "Đỗ Hữu Thiện",
      age: 24,
      address: "Bình Dương",
      check: true,
    },
    { 
      id: 7, 
      name: "Tấn Hoàng", 
      age: 21, 
      address: "Hồ Chí Minh", 
      check: true 
    },
  ]);

  const [input, setInput] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [isedit, setIsedit] = useState({ id: null, name: "" });

  const addstd = () => {
    if (!input.trim() || !age.trim() || !address.trim()) return;
    setStudents([
      ...students,
      {
        id: students.length === 0 ? 1 : students[students.length - 1].id + 1,
        name: input,
        age: age,
        address: address,
        check: false,
      },
    ]);
    setInput("");
    setAge("");
    setAddress("");
  };

  const delstd = (id) => {
    setStudents(students.filter((item) => item.id !== id));
  };

  const checkstd = (id) => {
    setStudents(
      students.map((item) =>
        item.id === id ? { ...item, check: !item.check } : item
      )
    );
  };

  // update theo id
  const updatebyid = (id, newName) => {
    setStudents(
      students.map((item) => (item.id === id ? { ...item, name: newName } : item))
    );
  };

  return (
    <div className="app">
      <h1>TODO APP</h1>
      <div className="todoo">
        <input
          className="inputbox"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your Name"
        />
        <input
          className="inputbox"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
        />
        <input
          className="inputbox"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your address"
        />
        <button className="addtodo" onClick={addstd}>
          ADD
        </button>

        <ul>
          {students.map((item) => (
            <Student
              key={item.id}
              std={item}
              delstd={() => delstd(item.id)}
              checkstd={() => checkstd(item.id)}
              isedit={isedit}
              setIsedit={setIsedit}
              updatebyid={updatebyid}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Students;
