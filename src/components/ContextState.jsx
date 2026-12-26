import { createContext, useState } from 'react';

export const MyContext = createContext(null);

export const MyProvider = ({ children }) => {
    const [rows,setrows]=useState([])
    const [isDis,setDis]=useState('')
    const [storeId,setStoreId]=useState(localStorage.getItem('storeId')||null)
    const [authToken,setAuthToken]=useState(localStorage.getItem('authToken')||null)
    const [userRole,setUserRole]=useState(localStorage.getItem('userRole')||null)
  return (
    <MyContext.Provider value={{ rows,setrows,isDis,setDis,authToken,setAuthToken,storeId,setStoreId,userRole,setUserRole }}>
      {children}
    </MyContext.Provider>
  );
};

// export const useMyContext = () => useContext(MyContext);