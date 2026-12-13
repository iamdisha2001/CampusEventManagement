
import { createContext, useContext, useState } from "react";
import { getData, saveData } from "../utils/storage";

const AuthContext = createContext();
/*For this educational demonstration, we will use a simple role-based demo login.
- Admin email: admin@college.com
- Admin password: admin123
- Students can log in using their name and email.*/
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getData("currentUser", null));

  const login = (email, password, name = "") => {
    let loggedUser;

    if (
      email === "admin@college.com" &&
      password === "admin123"
    ) {
      loggedUser = {
        name: "Administrator",
        email,
        role: "admin",
      };
    } else if (email && password && name.trim()) {
      loggedUser = {
        name: name.trim(),
        email,
        role: "student",
      };
    } else {
      return false;
    }

    setUser(loggedUser);
    saveData("currentUser", loggedUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
