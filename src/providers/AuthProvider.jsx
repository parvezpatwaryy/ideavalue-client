"use client";

import {
 createContext,
 useEffect,
 useState,
} from "react";

import {
 getAuth,
 onAuthStateChanged,
 signOut,
} from "firebase/auth";

import app from "@/firebase/firebase.config";

export const AuthContext =
createContext();

const auth = getAuth(app);

const AuthProvider = ({
 children,
}) => {

 const [user,setUser]=useState(null);

 const [loading,setLoading]=
 useState(true);

 useEffect(()=>{

 const unsubscribe=
 onAuthStateChanged(
 auth,
 currentUser=>{

 setUser(currentUser);

 setLoading(false);

 });

 return ()=>unsubscribe();

 },[]);

 const logOut=()=>{
   return signOut(auth);
 };

 const value={
   user,
   loading,
   logOut
 };

 return(
 <AuthContext.Provider value={value}>

 {children}

 </AuthContext.Provider>
 );

};

export default AuthProvider;