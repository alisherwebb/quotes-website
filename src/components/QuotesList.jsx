import React, { useContext, useEffect, useState } from "react";
import useGetData from "../hooks/useGetData";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { BiLike, BiSolidLike } from "react-icons/bi";
import { mainContext } from "../context/MainContext";
import toast from "react-hot-toast";
import { BASE_URL } from "../constants/variables";

function QuotesList() {
  const [quotes, setQuotes] = useState(null);
  const { state, dispatch } = useContext(mainContext);
  const { data } = useGetData();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (data) {
      setQuotes(data.data);
    }
  }, [data]);

  const handleLiked = async function (id) {
    const isLiked = state.likedQuotes.includes(id);
    const quote = quotes.find((q) => q.id === id);
    const updatedLikes = isLiked ? quote.likes - 1 : quote.likes + 1;

    try {
      const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ likes: updatedLikes }),
      });

      if (!response.ok) throw new Error("Like qabul qilinmadi!");

      setQuotes((prev) =>
        prev.map((q) =>
          q.id === id ? { ...q, likes: updatedLikes } : q
        )
      );

      const updatedLikedQuotes = isLiked
        ? state.likedQuotes.filter((numId) => numId !== id)
        : [...state.likedQuotes, id];

      localStorage.setItem("liked-quotes", JSON.stringify(updatedLikedQuotes));
      dispatch({ type: "LIKED", payload: updatedLikedQuotes });
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="container py-10">
      <ul className="flex flex-col gap-6">
        {quotes &&
          quotes.map((quote) => (
            <li
              key={quote.id}
              className="transition-all duration-300"
            >
              <div className="relative flex flex-col gap-3 p-6 rounded-2xl border border-base-300 bg-base-200">
                <p className="text-lg font-medium leading-relaxed">
                   {quote.text[i18n.language.split("-")[0]]}  
                </p>
                <p className="text-sm text-gray-400 italic">
                  {quote.author}
                </p>

                <button
                  onClick={() => handleLiked(quote.id)}
                  className="absolute top-3 right-3 flex items-center gap-2 btn"
                >
                  {state.likedQuotes.includes(quote.id) ? (
                    <BiSolidLike className="text-xl" />
                  ) : (
                    <BiLike className="text-xl" />
                  )}
                  <span>{quote.likes}</span>
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default QuotesList;


// import React, { useContext, useEffect, useState } from 'react'
// import useGetData from '../hooks/useGetData'
// import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom';
// import { BiLike, BiSolidLike } from "react-icons/bi";
// import { mainContext } from '../context/MainContext';
// import toast from 'react-hot-toast';
// import { BASE_URL } from '../constants/variables';

// function QuotesList() {
//     const [quotes, setQuotes] = useState(null);
//     const { state, dispatch } = useContext(mainContext);
//     const { data } = useGetData();
//     const { i18n } = useTranslation();

//     useEffect(() => {
//         if (data) {
//             setQuotes(data.data);
//         }
//     }, [data]);

//     const handleLiked = async function(id) {
//         if (state.likedQuotes.includes(id)) {
//             try {
//                 const response = await fetch(BASE_URL+"/"+id, {
//                     method: "PATCH",
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify({
//                         likes: quotes.find((q)=> q.id === id). likes -1,
//                     })
//                 });
//                 if (!response.ok) {
//                     throw new Error("Like qabul qilinmadi!");
//                 }
//                 const data = await response.json();
//                 setQuotes((prev)=> {
//                     return prev.map((quote)=> {
//                         return quote.id === id ? {...quote, likes: quote.likes - 1} : quote
//                     })
//                 })
//             } catch (error) {
//                 toast.error(error.message);
//             }
//             localStorage.setItem(
//                 "liked-quotes",
//                 JSON.stringify(state.likedQuotes.filter((numId) => numId != id))
//             );
//             dispatch({
//                 type: "LIKED",
//                 payload: state.likedQuotes.filter((numId) => numId != id),
//             });
//         } else {
//             try {
//                 const response = await fetch(BASE_URL+"/"+id, {
//                     method: "PATCH",
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify({
//                         likes: quotes.find((q)=> q.id === id). likes +1,
//                     })
//                 });
//                 if (!response.ok) {
//                     throw new Error("Like qabul qilinmadi!");
//                 }
//                 const data = await response.json();
//                 setQuotes((prev)=> {
//                     return prev.map((quote)=> {
//                         return quote.id === id ? {...quote, likes: quote.likes + 1} : quote
//                     });
//                 });
//             } catch (error) {
//                 toast.error(error.message);
//             }
//             localStorage.setItem(
//                 "liked-quotes",
//                 JSON.stringify([...state.likedQuotes, id])
//             );
//             dispatch({type: "LIKED", payload: [...state.likedQuotes, id] })
//         }
//     };

//   return (
//     <div className="container">
//         <ul className="flex flex-col gap-6">
//             {quotes &&
//               quotes.map((quote) => {
//                 return (
//                     <li key={quote.id}
//                     >
//                         <Link className="flex flex-col py-6 px-6 border border-primary shadow-md rounded-md relative" to="/">
//                             <div className="flex flex-col mb-6">
//                                 <p className="mb-2">{quote.text[i18n.language.split("-")[0]]}</p>
//                                 <p>{quote.author}</p>

//                                 <button onClick={()=> handleLiked(quote.id)} className="btn absolute top-2 right-2"
//                                 >
//                                     <span>
//                                         {state.likedQuotes.includes(quote.id) ? (<BiSolidLike className="text-xl" />) : (
//                                             <BiLike className="text-xl" />
//                                         )}
//                                     </span>
//                                     <span>{quote.likes}</span>
//                                 </button>
//                             </div>
//                         </Link>
//                     </li>
//                 );
//             })}
//         </ul>
//     </div>
//   );
// }

// export default QuotesList;
