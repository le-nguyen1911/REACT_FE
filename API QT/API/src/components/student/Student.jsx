import React from "react";

const Student = (props) => {
  const { pro, daletedata, putdata, edit, setEdit } = props;

  const handle_edit = () => {
    setEdit({ id: pro.id, name: pro.name });
  };

  const handle_keydow = (e) => {
    if (e.key === "Enter") {
      putdata(edit.id, edit.name);
      setEdit({ id: null, name: "" });
    }
  };

  return (
    <li key={pro.id}>
      {edit.id === pro.id ? (
        <input
          type="text"
          value={edit.name}
          onChange={(e) => setEdit({ ...edit, name: e.target.value })}
          onKeyDown={handle_keydow}
        />
      ) : (
        <span onClick={handle_edit}>
          {pro.id}: {pro.name}
        </span>
      )}
      <span>
        <button className="delstd" onClick={() => daletedata(pro.id)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </span>
    </li>
  );
};

export default Student;
