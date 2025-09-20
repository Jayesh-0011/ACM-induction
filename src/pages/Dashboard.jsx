import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "./Navbar";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div>
      <Navbar/>
      
    </div>
  );
}
