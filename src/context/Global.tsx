import React, { createContext, useState, useContext } from 'react';

// Создаём контекст
const GlobalContext = createContext();
const  baseUrl = "http(s)://api.anilibria.tv/v3/"
export const  GlobalContextProvider = ({children}) =>
{ 
  //?Изначальные данные
  const initialState = {
    popularAnime:[],
    newAnime:[] ,
    top100anime:[],
    cultovieAnime:[],
    pictures  :[] ,
    isSearch: false,
    resultSearch:[],
    loaaind:false,
  }

  return(
    <GlobalContext.Provider value = {"hello"} >
      {children}
    </GlobalContext.Provider>
  );
}
export const UseGlobalContextExport  = () => {
  return useContext(GlobalContext)
}