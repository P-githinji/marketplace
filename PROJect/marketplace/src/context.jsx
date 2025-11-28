import { createContext, useState, useEffect } from "react";

export const ItemContext = createContext()

export const ItemProvider=({ children })=>{

const  [items, setItems] =useState([]);
const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

 useEffect(()=>{

if (!token) return; 

fetch("http://127.0.0.1:8000/api/items/",

  {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  }
)
.then(response=> response.json())
.then(data => setItems(data))
.catch(err => console.error("Upload error:", err))


  },[token])

const addItem = (item)=>{
    setItems((prevItems)=>[...prevItems, item])
};

//login helper
const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setIsLoggedIn(true);
  };

  

return (
<ItemContext.Provider value = {{items,addItem,token, isLoggedIn, login}}>

{ children }

</ItemContext.Provider>

)



}

 ;