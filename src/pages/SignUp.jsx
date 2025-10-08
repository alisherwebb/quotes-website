import React, { useContext, useRef } from "react";
import { FcGoogle } from "react-icons/fc";
import { useTranslation } from "react-i18next";
import { mainContext } from "../context/MainContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function SignUp() {
  const passwordInputRef = useRef();
  const passwordAgainInputRef = useRef();
  const { dispatch } = useContext(mainContext);
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    if (formData.get("password") !== formData.get("password-again")) {
      passwordAgainInputRef.current.classList.add("input-error");
      passwordInputRef.current.classList.add("input-error");
      passwordAgainInputRef.current.value = "";
      passwordInputRef.current.value = "";
      toast.error(t("ikki xil parol"));
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.get("email"),
        formData.get("password")
      );

      const user = userCredential.user;

      await updateProfile(user, {
        photoURL:
          "https://api.dicebear.com/9.x/initials/svg?seed=" +
          formData.get("email"),
        displayName: formData.get("fullname"),
      });

      dispatch({
        type: "LOGIN",
        payload: user,
      });
      toast.success(t("welcome"));
    } catch (error) {
      const errorMessage = error.message;
      toast.error(errorMessage);
    }
    e.target.reset();
  };

  const handleGoogleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        dispatch({ type: "LOGIN", payload: user });
      })
      .catch(() => {});
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#252c3d]">
      <div className="w-full max-w-[420px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-8 flex flex-col gap-6">
        <h2 className="text-3xl text-center font-bold text-gray-800 dark:text-white tracking-wide">
          {t("ro'yhatdan o'tish")}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <input
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 focus:outline-none focus:border-blue-500 transition-all bg-transparent text-gray-900 dark:text-gray-100"
              type="text"
              name="fullname"
              placeholder="Full name"
              autoComplete="off"
              required
            />
            <input
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 focus:outline-none focus:border-blue-500 transition-all bg-transparent text-gray-900 dark:text-gray-100"
              type="email"
              name="email"
              placeholder="Email"
              autoComplete="off"
              required
            />
            <input
              ref={passwordInputRef}
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 focus:outline-none focus:border-blue-500 transition-all bg-transparent text-gray-900 dark:text-gray-100"
              type="password"
              name="password"
              placeholder="Password"
              autoComplete="off"
              required
            />
            <input
              ref={passwordAgainInputRef}
              className="input w-full border-2 border-gray-200 dark:border-gray-700 rounded-xl p-3 focus:outline-none focus:border-blue-500 transition-all bg-transparent text-gray-900 dark:text-gray-100"
              type="password"
              name="password-again"
              placeholder="Repeat password"
              autoComplete="off"
              required
            />
          </div>

          <Link
            className="text-sm text-blue-400 underline"
            to="/login"
          >
            {t("kirish")}
          </Link>

          <button
            onClick={handleGoogleLogin}
            className="btn flex justify-center items-center gap-2 border rounded-xl"
            type="button"
          >
            <FcGoogle size={22} />
            <span>Google</span>
          </button>

          <button
            className="py-[7px] rounded-xl bg-blue-600 text-white font-bold"
            type="submit"
          >
            {t("ro'yhatdan o'tish")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;

// import React, { useContext, useRef } from 'react'
// import { FcGoogle } from "react-icons/fc";
// import { useTranslation } from 'react-i18next';
// import { mainContext } from '../context/MainContext';
// import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, updateProfile } from "firebase/auth";
// import { auth } from '../firebase/firebase.config';
// import { Link } from 'react-router-dom';
// import toast from 'react-hot-toast';

// function SignUp() {
//     const passwordInputRef = useRef();
//     const passwordAgainInputRef = useRef();
//     const { dispatch } = useContext(mainContext);
//     const { t } = useTranslation();

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const formData = new FormData(e.target)

//         if (formData.get("password") !== formData.get("password-again")) {
//             passwordAgainInputRef.current.classList.add("input-error")
//             passwordInputRef.current.classList.add("input-error")
//             passwordAgainInputRef.current.value = "";
//             passwordInputRef.current.value = "";
//             toast.error(t("ikki xil parol"));
//             return;
//         }

//         try {
//             const userCredential = await createUserWithEmailAndPassword(
//                 auth,
//                 formData.get("email"),
//                 formData.get("password"))

//                 const user = userCredential.user;

//                 await updateProfile(user, {
//                     photoURL: "https://api.dicebear.com/9.x/initials/svg?seed="+ formData.get("email"),
//                     displayName: formData.get("fullname"),
//                 });

//                 dispatch({
//                     type: "LOGIN",
//                     payload: user,
//                   });
//                   toast.success(t("welcome"));

//         } catch(error) {
//             const errorMessage = error.message;
//             toast.error(errorMessage);
//         };
//         e.target.reset()
//     };

//     const handleGoogleLogin = () => {
//         const provider = new GoogleAuthProvider();
//           signInWithPopup(auth, provider)
//           .then((result) => {
//             const user = result.user;
//             dispatch({ type: "LOGIN", payload: user });
//           })
//           .catch((error) => {
//             const errorMessage = error.message;
//           });
//     }

//     return (
//       <div className="w-full h-full grow flex justify-center items-center">
//           <div className="w-full max-w-[400px] flex flex-col gap-6 shadow-2xl py-8 px-8">
//               <h2 className="text-3xl text-center font-bold">{t("ro'yhatdan o'tish")}</h2>
//               <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//                   <div className="flex flex-col gap-2">
//                      <input
//                           className="input w-full"
//                           type="text"
//                           name="fullname"
//                           placeholder="Fullname"
//                           autoComplete="off"
//                           required
//                       />
//                       <input
//                           className="input w-full"
//                           type="email"
//                           name="email"
//                           placeholder="Email"
//                           autoComplete="off"
//                           required
//                       />
//                       <input
//                           ref={passwordInputRef}
//                           className="input w-full"
//                           type="password"
//                           name="password"
//                           placeholder="Password"
//                           autoComplete="off"
//                           required
//                       />
//                       <input
//                           ref={passwordAgainInputRef}
//                           className="input w-full"
//                           type="password"
//                           name="password-again"
//                           placeholder="Password-Again"
//                           autoComplete="off"
//                           required
//                       />
//                   </div>
//                   <Link className="link" to="/login">
//                      {t("kirish")}
//                   </Link>
//                   <button
//                     onClick={handleGoogleLogin}
//                     className="btn btn-neutral"
//                     type="submit"
//                   >
//                       <FcGoogle />
//                       <span>Google</span>
//                   </button>
//                   <button className="btn btn-primary" type="submit">
//                       {t("kirish")}
//                   </button>
//               </form>
//           </div>
//       </div>
//     );
// };

// export default SignUp;
