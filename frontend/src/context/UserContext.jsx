import axios from "axios";
import React from "react";
import { createContext } from "react";
import { useContext } from "react";

import { useState } from "react";
import AuthContext from "./AuthContext";
import { useEffect } from "react";
import { authDataContext } from "./AuthContext";
export const UserDataContext = createContext();

function UserContext({ children }) {
  const [userData, setUserData] = useState(null);
  const { serverUrl } = useContext(authDataContext);
  const value = { userData, setUserData };
  async function getCurrentUser() {
    try {
      const result = await axios.get(serverUrl + "/api/user/currentUser", {
        withCredentials: true,
      });
      setUserData(result.data);
    } catch (error) {
      setUserData(null);
      console.log(error.message);
    }
  }

  useEffect(() => {
    getCurrentUser();
  }, []);
  return (
    <div>
      <UserDataContext.Provider value={value}>
        {children}
      </UserDataContext.Provider>
    </div>
  );
}

export default UserContext;
