import React, { useContext, useEffect, useState } from "react";
import useGetData from "../hooks/useGetData";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

import { mainContext } from "../context/MainContext";
import toast from "react-hot-toast";
import { BASE_URL } from "../constants/variables";

function QuotesList() {
  const [skipApi, setSkipApi] = useState(0);
  const [quotes, setQuotes] = useState([]);
  const { state, dispatch } = useContext(mainContext);
  const { data, loading } = useGetData(skipApi);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (data) {
      if (!quotes) {
        setQuotes(...data.data);
      } else {
        setQuotes([...quotes, ...data.data]);
      }
    }
  }, [data]);

  const changeSkip = () => {
    setSkipApi((prev) => prev + 5);
  };

  const handleLiked = async function (id) {
    if (state.likedQuotes.includes(id)) {
      try {
        const response = await fetch(BASE_URL + "/" + id, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            likes: quotes.find((q) => q.id === id).likes - 1,
          }),
        });
        if (!response.ok) {
          throw new Error("Like qabul qilinmadi!");
        }
        const data = await response.json();
        setQuotes((prev) => {
          return prev.map((quote) => {
            return quote.id === id
              ? { ...quote, likes: quote.likes - 1 }
              : quote;
          });
        });
      } catch (error) {
        toast.error(error.message);
      }
      localStorage.setItem(
        "liked-quotes",
        JSON.stringify(state.likedQuotes.filter((numId) => numId != id))
      );
      dispatch({
        type: "LIKED",
        payload: state.likedQuotes.filter((numId) => numId != id),
      });
    } else {
      try {
        const response = await fetch(BASE_URL + "/" + id, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            likes: quotes.find((q) => q.id === id).likes + 1,
          }),
        });
        if (!response.ok) {
          throw new Error("Like qabul qilinmadi!");
        }
        const data = await response.json();
        setQuotes((prev) => {
          return prev.map((quote) => {
            return quote.id === id
              ? { ...quote, likes: quote.likes + 1 }
              : quote;
          });
        });
      } catch (error) {
        toast.error(error.message);
      }
      localStorage.setItem(
        "liked-quotes",
        JSON.stringify([...state.likedQuotes, id])
      );
      dispatch({ type: "LIKED", payload: [...state.likedQuotes, id] });
    }
  };

  if (!skipApi && loading) {
    return (
      <div className="flex justify-center">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="container">
      <ul className="flex flex-col gap-6">
        {quotes &&
          quotes.map((quote) => {
            return (
              <li key={quote.id}>
                <Link
                  className="flex flex-col py-6 px-6 border border-primary shadow-md rounded-md relative"
                  to={`/quote/${quote.id}`}
                >
                  <div className="flex flex-col mb-6">
                    <p className="mb-2">
                      {quote.text[i18n.language.split("-")[0]]}
                    </p>
                    <p>{quote.author}</p>

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleLiked(quote.id);
                      }}
                      className="btn absolute top-2 right-2 z-10"
                    >
                      <span>
                        {state.likedQuotes.includes(quote.id) ? (
                          <FaHeart className="text-xl" />
                        ) : (
                          <FaRegHeart className="text-xl" />
                        )}
                      </span>
                      <span>{quote.likes}</span>
                    </button>
                  </div>
                </Link>
              </li>
            );
          })}
      </ul>

      {data && quotes && data.total !== quotes.length && (
        <button
          onClick={changeSkip}
          class="mt-4 w-full bg-gray-400 text-black btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl"
        >
          {loading ? (
            <div className="flex justify-center">
              <span className="loading loading-spinner loading-sm"></span>
            </div>
          ) : (
            "Yana Ko'rsatish 10"
          )}
        </button>
      )}
    </div>
  );
}

export default QuotesList;
