import axios from "axios";
import React, { useEffect, useState } from "react";
import Student from "../student/Student";
import "./Student.css";

const Students = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [edit, setEdit] = useState({ id: null, name: "" });
  const SPU_URL = "https://68ca20f8430c4476c3484e50.mockapi.io/std/student";

  // GET data
  async function GetDATA() {
    try {
      const res = await axios.get(SPU_URL);
      setData(res.data.slice(0, 5));
    } catch (error) {
      console.log(error);
    }
  }

  // DELETE data
  async function daletedata(id) {
    try {
      await axios.delete(`${SPU_URL}/${id}`);
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  // ADD data
  async function adddata() {
    if (!input.trim()) return;
    try {
      const res = await axios.post(SPU_URL, { name: input });
      setData((prev) => [...prev, res.data]);
      setInput("");
    } catch (error) {
      console.log(error);
    }
  }
  // PUT data (cập nhật 1 phần tử trong mảng)
  async function putdata(id, name) {
    try {
      const res = await axios.put(`${SPU_URL}/${id}`, { name });
      setData((prev) => prev.map((item) => (item.id === id ? res.data : item)));
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    GetDATA();
  }, []);

  return (
    <div className="todoapp">
      <ul>
        <input
          type="text"
          className="inputname"
          placeholder="Enter your name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="del" onClick={adddata}>
          ADD
        </button>
        {data.map((item) => (
          <Student
            key={item.id}
            pro={item}
            daletedata={() => daletedata(item.id)}
            edit={edit}
            setEdit={setEdit}
            putdata={putdata}
          />
        ))}
      </ul>
    </div>
  );
};

export default Students;
