import React from 'react'

const Bai5 = () => {
    localStorage.setItem("index_active",1)

    const handler = (index) => {
        localStorage.setItem("index_active", index)
    }
  return (
    <div>
      <button onClick={()=>handler(3)}> CHASKD</button>
    </div>
  )
}

export default Bai5




// import React, { useState } from 'react'

// const Bai3 = () => {
//   const [todos, setTodos] = useState([]) // danh sách todo
//   const [input, setInput] = useSta te('') // ô input

//   // Thêm todo mới
//   const addTodo = () => {
//     if (input.trim() === '') return
//     setTodos([...todos, { id: Date.now(), text: input, done: false }])
//     setInput('')
//   }

//   // Xoá todo
//   const deleteTodo = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id))
//   }

//   // Đánh dấu hoàn thành
//   const toggleTodo = (id) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id ? { ...todo, done: !todo.done } : todo
//       )
//     )
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Todo List</h1>
//       <div>
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Nhập việc cần làm..."
//         />
//         <button onClick={addTodo}>Thêm</button>
//       </div>

//       <ul>
//         {todos.map((todo) => (
//           <li
//             key={todo.id}
//             style={{
//               textDecoration: todo.done ? 'line-through' : 'none',
//               marginBottom: '8px',
//             }}
//           >
//             <span
//               onClick={() => toggleTodo(todo.id)}
//               style={{ cursor: 'pointer' }}
//             >
//               {todo.text}
//             </span>
//             <button
//               onClick={() => deleteTodo(todo.id)}
//               style={{ marginLeft: '10px' }}
//             >
//               ❌
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default Bai3
