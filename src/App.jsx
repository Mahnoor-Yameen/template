import React,{ useContext }  from 'react';
import { AccountContextVariable } from './GlobalContext/AccountContext';
import UserUI from "./UserUI";
import GuestUI from './GuestUI';
import AdminUI from './AdminUI'
import './App.css'
import './index.css'


export default function App() {

  const AvailableApps = {
    guest: GuestUI,
    user: UserUI,
    admin:AdminUI
  };

  const { account_state } = useContext(AccountContextVariable);
  const AppSelection = (role) => AvailableApps[role] || AvailableApps["guest"]; // Yahaan role ke according component select karna hai.
  const CurrentApp = AppSelection(account_state.role);
  
  return (
    <>
      <CurrentApp />
      {/* <GuestUI/> */}
      {/* <AdminUI/> */}
    </>
  )
}
