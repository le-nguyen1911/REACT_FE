import React from "react";
import "./Student.css";

const Student = (props) => {
  const { pro, removestudent, checkstudent } = props;
  return (
    <div>
      <li
        onClick={checkstudent}
        style={
          pro.check
            ? {
                backgroundImage:
                  "linear-gradient(to top, #fad0c4 0%, #ffd1ff 100%)",
              }
            : {}
        }
      >
        <span className="bg-#fad0c">
          <button className="btncheck ">
            {pro.check && <i className="fa-solid fa-check"></i>}
          </button>
          {pro.name}
        </span>
        {/* <span> age: {pro.age}</span>
        <span> address: {pro.address}</span> */}

        <button
          className="del"
          onClick={(e) => {
            e.stopPropagation();
            removestudent();
          }}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      </li>
    </div>
  );
};

export default Student;
