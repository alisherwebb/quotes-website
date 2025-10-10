import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../constants/variables";
import toast from "react-hot-toast";
import { mainContext } from "../context/MainContext";

function Quote() {
  const { id: paramsId } = useParams();
  const [data, setData] = useState(null);
  const {state} = useContext(mainContext)

  const getData = async (id) => {
    try {
      const res = await fetch(BASE_URL + "/" + id);
      const data = await res.json();
      setData(data);
    } catch (error) {
      toast.error("Xatolik yuz berdi", error);
    }
  };

  useEffect(() => {
    getData(paramsId);
  }, []);
  return (
    <div>
      {data && (
        <div>
          <h2>{data.author}</h2>
          <h2>{data.createdUser}</h2>
        </div>
      )}

    {data && state.userInfo.email === data.createdUser && (
        <button className="btn btn-active btn-error">Delete</button>
    )}

    </div>
  );
}

export default Quote;
