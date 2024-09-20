export const AccountReducer=(account_state,action)=>{
    switch (action.type) {
        case "LOGIN":
            return {...account_state, role:action.role, email:action.email, username:action.username, joining:action.joining}
    
        case "LOGOUT":
                return {...account_state, role:null, email:null, username:null, joining:null}
    
        default:
            return account_state;
    }
}