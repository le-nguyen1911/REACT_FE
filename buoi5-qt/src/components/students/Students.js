import React, { useEffect, useState } from "react";
import "./students.css";
import Student from "../student/Student";

const Students = () => {
  const [students, setStudents] = useState(() => {
    const storedData = localStorage.getItem("list");
    return storedData
      ? JSON.parse(storedData)
      : [
          {
            id: 1,
            name: "Lê Minh Tuấn",
            age: 21,
            address: "Hà Nội",
            check: false,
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
            age: 22,
            address: "Huế",
            check: false,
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
            address: "hồ Chí Minh",
            check: true,
          },
        ];
  });
  useEffect(()=>{
    localStorage.setItem('list', JSON.stringify(students));
  },[students])
  const [input, setInput] = useState("");
  // const [age, setAge] = useState("");
  // const [address, setAddress] = useState("");
  const [active, setActive] = useState(2)   
  const inputvalue = () => {
    if (!input.trim()) return;
    setStudents([
      ...students,
      {
        id: students.length ===0? 1:students[students.length-1].id +1,
        name: input,
        // age: age,
        // address: address,
        check: false,
      },
    ]);
    setInput("");
    // setAge("");
    // setAddress("");
  };
  const removestudent = (id) => {
    const newstd = students.filter((item) => item.id !== id);
    setStudents(newstd);
    console.log(students);
  };
  const checkstudent = (id) => {
    setStudents(
      students.map((item) =>
        item.id === id ? { ...item, check: !item.check } : item
      )
    );
  };
  const checkall =()=> {
    setStudents(students.map((item)=>(
      {...item, check: true}
    )))
  }

  const del=()=>{
    setStudents(students.filter((item)=>(
      item.check !== true
    )))
  }
  const  activeft=()=> {
    if(active===0){
      return students.filter((item)=>(
        item.check === true
      ))
    }
    else if(active===1){
          return students.filter((item)=>(
        item.check === false
      ))
    }
  else if(active===2){
    return students
  }
  }
  return (
    <div className="todoapp">
      <div className="todoct">
        <h1>Todoapp</h1>
        <div>
          <input
            type="text"
            className="inputbox"
            placeholder="nhap ten vao day"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btnadd" type="submit" onClick={inputvalue}>
            Add
          </button>
          <button className="checkall" onClick={del}> Xoa</button>
          <button className="checkall" onClick={checkall}>Check all</button>
          <button className="checkall" onClick={() => setActive(0)}>Filter check</button>
          <button className="checkall" onClick={() => setActive(1)}>Filter no check</button>
          <button className="checkall" onClick={() => setActive(2)}>No filter</button>


        </div>

        <ul>
          {activeft().map((item) => (
            <Student
              key={item.id}
              pro={item}
              removestudent={() => removestudent(item.id)}
              checkstudent={() => checkstudent(item.id)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Students;
