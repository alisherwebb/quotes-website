import React, { useContext } from "react";
import toast from "react-hot-toast";
import { BASE_URL } from "../constants/variables";
import { mainContext } from "../context/MainContext";
import { Link, useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { t } from "i18next";

function CreateQuote() {
  const { state } = useContext(mainContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const date = new Date();
    const formData = new FormData(e.target);

    const dataObj = {
      author: formData.get("author"),
      text: {
        uz: formData.get("text-uz"),
        en: formData.get("text-en"),
        ru: formData.get("text-ru"),
      },
      likes: 0,
      time: date.toISOString(),
      createdUser: state.userInfo.email,
    };

    try {
      const request = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataObj),
      });
      if (!request.ok) {
        throw new Error("Ma'lumot yuklanmadi! Qayta urinib ko'ring");
      }
      toast.success("Ma'lumot yuklandi!");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
    e.target.reset();
  };

  return (
    <div className="min-h-screen flex justify-center items-center mr-2 ml-2">
      <div className="w-full max-w-[650px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl dark:border-gray-700 p-8 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link
            className="inline-flex items-center gap-2 text-red-500 font-medium border-2 rounded-md py-1 px-2"
            to="/"
          >
            <IoMdArrowRoundBack size={22} />
            {t("orqaga")}
          </Link>
          
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full flex flex-col gap-5 mt-2"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="text-uz"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              {t("uzbIqtibos")}
            </label>
            <input
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-transparent focus:outline-none focus:border-blue-500 transition-all text-gray-900 dark:text-gray-100"
              id="text-uz"
              type="text"
              placeholder={t("uzbchaIqtibos")}
              name="text-uz"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="text-en"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              {t("engIqtibos")}
            </label>
            <input
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-transparent focus:outline-none focus:border-blue-500 transition-all text-gray-900 dark:text-gray-100"
              id="text-en"
              type="text"
              placeholder={t("engchaQuote")}
              name="text-en"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="text-ru"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              {t("rusIqtibos")}
            </label>
            <input
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-transparent focus:outline-none focus:border-blue-500 transition-all text-gray-900 dark:text-gray-100"
              id="text-ru"
              type="text"
              placeholder={t("ruschaQuote")}
              name="text-ru"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="text-author"
              className="font-medium text-gray-700 dark:text-gray-300"
            >
              {t("iqtibosCreator")}
            </label>
            <input
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-transparent focus:outline-none focus:border-blue-500 transition-all text-gray-900 dark:text-gray-100"
              id="text-author"
              type="text"
              placeholder={t("creatorName")}
              name="author"
              required
            />
          </div>

          <button
            className="btn bg-blue-600 rounded-xl"
            type="submit"
          >
            {t("createQuote")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateQuote;

// import React, { useContext } from 'react'
// import toast from 'react-hot-toast'
// import { BASE_URL } from '../constants/variables'
// import { mainContext } from '../context/MainContext';
// import { Link, useNavigate } from 'react-router-dom';
// import { IoMdArrowRoundBack } from "react-icons/io";
// import { t } from 'i18next';

// function CreateQuote() {
//     const { state } = useContext(mainContext);
//     const navigate = useNavigate();

//     const handleSubmit = async (e)=> {
//         e.preventDefault()
//         const date = new Date();
//         const formData = new FormData(e.target);

//         const dataObj = {
//             author: formData.get("author"),
//             text: {
//                 uz: formData.get("text-uz"),
//                 en: formData.get("text-en"),
//                 ru: formData.get("text-ru"),
//             },
//             likes: 0,
//             time: date.toISOString(),
//             createdUser: state.userInfo.email
//         };

//         try {
//             const request  = await fetch(BASE_URL, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(dataObj),
//             });
//             if(!request.ok) {
//                 throw new Error("Ma'lumot yuklanmadi! Qayta urinib ko'ring")
//             }
//             toast.success("Ma'lumot yuklandi!")
//             navigate("/");
//         } catch(error) {
//             toast.error(error.message)
//         }
//         e.target.reset();
//     };

//   return (
//     <div className="py-10">
//         <div className="container">
//             <Link className="btn inline-flex items-center btn-active mb-10" to="/">
//               <IoMdArrowRoundBack />
//               {t("orqaga")}
//             </Link>
//         </div>
//         <div className="container flex items-center justify-center">
//             <form onSubmit={handleSubmit} className="w-full max-w-[600px] flex flex-col gap-4">
//                 <div className="flex flex-col gap-1">
//                     <label htmlFor="text-uz">
//                         {t("uzbIqtibos")}
//                     </label>
//                     <input
//                        className="input w-full"
//                        id="text-uz"
//                        type="text"
//                        placeholder={t("uzbchaIqtibos")}
//                        name="text-uz"
//                        required
//                     />
//                 </div>
//                 <div className="flex flex-col gap-1">
//                     <label htmlFor="text-en">
//                         {t("engIqtibos")}
//                     </label>
//                     <input
//                        className="input w-full"
//                        id="text-en"
//                        type="text"
//                        placeholder={t("engchaQuote")}
//                        name="text-en"
//                        required
//                     />
//                 </div>
//                 <div className="flex flex-col gap-1">
//                     <label htmlFor="text-ru">
//                       {t("rusIqtibos")}
//                     </label>
//                     <input
//                        className="input w-full"
//                        id="text-ru"
//                        type="text"
//                        placeholder={t("ruschaQuote")}
//                        name="text-ru"
//                        required
//                     />
//                 </div>
//                 <div className="flex flex-col gap-1">
//                     <label htmlFor="text-ru">
//                         {t("iqtibosCreator")}
//                     </label>
//                     <input
//                        className="input w-full"
//                        id="text-author"
//                        type="text"
//                        placeholder={t("creatorName")}
//                        name="author"
//                        required
//                     />
//                 </div>
//                 <button className="btn btn-primary" type="submit">{t("createQuote")}</button>
//             </form>
//         </div>
//     </div>
//   );
// }

// export default CreateQuote;
