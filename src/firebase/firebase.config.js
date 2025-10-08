import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAuamCZ07pKMxYJqoLrY5KaLbcY7-6wGy8",
  authDomain: "quote-project-f7e22.firebaseapp.com",
  projectId: "quote-project-f7e22",
  storageBucket: "quote-project-f7e22.appspot.com",
  messagingSenderId: "300320198297",
  appId: "1:300320198297:web:e699812f105bb63c923208",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyBNL_k7XRSycF6h6mOn3ywy4OJBmuMYQk4",
//   authDomain: "cuote-project.firebaseapp.com",
//   projectId: "cuote-project",
//   storageBucket: "cuote-project.firebasestorage.app",
//   messagingSenderId: "720944032451",
//   appId: "1:720944032451:web:3fea05e575cd3313e95076"
// };

// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
