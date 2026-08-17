import React, { createContext, useReducer } from "react";


export const ContentContext = createContext();
export const contentReducer = (state,action) =>{
    switch(action.type){
        case 'SET_CONTENT':
            return {
                contents:action.payload
            }
        default:
            return state
    }
}


export const ContentContextProvider = ({children}) =>{
    const [state,dispatch] = useReducer(contentReducer,{
        contents:null
    })

    return (
        <ContentContext.Provider value={{...state,dispatch}}>
            {children}
        </ContentContext.Provider>
    )
}