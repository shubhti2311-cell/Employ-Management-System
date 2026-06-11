import React, { Children } from 'react'
import App from '../src/App'
import { createContext,useContext,useState } from 'react';
 export const AuthContext=createContext();

const AuthProvider = (children) => {
  return (
    <AuthContext.Provider value={'task'}>{Children}</AuthContext.Provider>
  )
}

export default AuthContext