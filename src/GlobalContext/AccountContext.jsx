import React, { useReducer, useEffect, createContext } from 'react'
import Cookies from 'js-cookie';
import { AccountReducer } from './AccountReducer'
export const AccountContextVariable=createContext("initial value")

export default function AccountContextProvider({children}) {

    const InitialData={
      role: Cookies.get('role') || null, //shru main ya to undefined hoga ya to jo cookiies se milega
      email: Cookies.get('email') || null, //shru main ya to undefined hoga ya to jo cookiies se milega
      joining:  null, //shru main ya to undefined hoga ya to jo cookiies se milega
      username:  null, //shru main ya to undefined hoga ya to jo cookiies se milega
    }


    const [account_state,account_dispatch]=useReducer(AccountReducer, InitialData)

    useEffect(()=>{
      Cookies.set('role', account_state.role)
      Cookies.set('email', account_state.email)

  },[account_state.role, account_state.email])

  return (
    <AccountContextVariable.Provider value={{account_state,account_dispatch}}>
          { children}
    </AccountContextVariable.Provider>
  )
}
