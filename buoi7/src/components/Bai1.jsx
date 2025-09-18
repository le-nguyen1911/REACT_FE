import React, { useState, useEffect } from "react";
import axios from "axios";

const Bai1 = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  const [list, setList] = useState([]);

  const getData = () => {
    axios
      .get(url)
      .then((res) => {
        console.log(res.data);
        setList(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <ul>
        {list &&
          list.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
      </ul>
    </div>
  );
};

export default Bai1;
