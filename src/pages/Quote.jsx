import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "../constants/variables";
import toast from "react-hot-toast";
import { mainContext } from "../context/MainContext";

function Quote() {
  const { id: paramsId } = useParams();
  const [data, setData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { state } = useContext(mainContext);
  const navigate = useNavigate();

  const getData = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/${id}`);
      const data = await res.json();
      setData(data);
    } catch (error) {
      toast.error("Xatolik yuz berdi!");
    }
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(`${BASE_URL}/${paramsId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Quote muvaffaqiyatli o‘chirildi!");
        navigate("/");
      } else {
        toast.error("O‘chirishda xatolik yuz berdi!");
      }
    } catch (error) {
      toast.error("Server bilan aloqa yo‘q!");
    }
  };

  useEffect(() => {
    getData(paramsId);
  }, [paramsId]);

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#f9f9f9] px-4">
      {data && (
        <div className="bg-white p-10 rounded-xl shadow-md text-center w-full max-w-[600px] border border-gray-200">
          <p className="text-gray-700 mb-1 text-sm tracking-wide uppercase">
            Muallif
          </p>
          <p className="text-gray-900 italic text-base font-medium mb-4">
            {data.author?.uz || data.author?.en || data.author?.ru}
          </p>

          <h2 className="text-xl text-gray-800 leading-relaxed mb-6">
            “{data.text?.uz || data.text?.en || data.text?.ru}”
          </h2>

          <div className="text-sm text-gray-600 mb-2">
            <span className="font-medium">Foydalanuvchi: </span>
            {data.createdUser}
          </div>

          {data.displayName && (
            <div className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Ism: </span>
              {data.displayName}
            </div>
          )}

          <div className="text-sm text-gray-600 mb-6">
            <span className="font-medium">Likes: </span>
            {data.likes}
          </div>

          {state.userInfo.email === data.createdUser && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-red-500 text-white w-full py-2.5 rounded-md font-medium"
            >
              O‘chirish
            </button>
          )}
        </div>
      )}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/40">
          <div className="bg-white p-6 rounded-xl shadow-md w-[300px] text-center border border-gray-200">
            <h3 className="text-base text-gray-800 font-medium mb-5">
              Rostdan ham o‘chirmoqchimisiz?
            </h3>
            <div className="flex justify-center gap-3">
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-2 rounded-md font-medium "
              >
                Ha
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md font-medium "
              >
                Yo‘q
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quote;
