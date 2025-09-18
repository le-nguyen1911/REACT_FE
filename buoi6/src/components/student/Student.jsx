import React from "react";
import "./student.css";

const Student = (props) => {
  const { std, delstd, isedit, setIsedit, updatebyid, checkstd } = props;

  const handler_edit = () => {
    setIsedit({ id: std.id, name: std.name });
  };

  // xử lý Enter để update
  const handlerkeydow = (e) => {
    if (e.key === "Enter") {
      updatebyid(isedit.id, isedit.name);
      setIsedit({ id: null, name: "" }); 
    }
  };

  const checkedit = isedit.id === std.id;

  return (
    <li>
      <div className="check" onClick={checkstd}>
      </div>

      <span onDoubleClick={handler_edit}>
        {checkedit ? (
          <input
            type="text"
            value={isedit.name}
            onChange={(e) => setIsedit({ ...isedit, name: e.target.value })}
            onKeyDown={handlerkeydow}
          />
        ) : (
          std.name
        )}
      </span>

      <span>{std.age}</span>
      <span>{std.address}</span>

      <button className="Dell" onClick={delstd}>
        <i className="fa-solid fa-xmark"></i>
      </button>
    </li>
  );
};

export default Student;
