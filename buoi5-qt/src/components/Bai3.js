import React, { useEffect, useState } from "react";

const Bai3 = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  
    const Addtodos = () => {
      setTodos([...todos, { id: Date.now(), content: input, status: false }]);
      setInput('');
      console.log(todos);
    };
    const removetodo =(id)=> {
      setTodos(todos.filter((item)=> item.id !== id))
    }
  return (
    <div>
      <div>
        <input type="text" placeholder="nhap vao day" value={input}   onChange={(e) => setInput(e.target.value)}/>
        <button type="submit" onClick={Addtodos}> Add</button>
      </div>
      <ul>
       {todos.map((item)=> (
        <li key={item.id}>
          <span >
            {item.content}
          </span>
          <button onClick={()=> removetodo(item.id)}>Delete</button>
        </li>
       ))

       }
      </ul>
    </div>
  );
};

export default Bai3;
