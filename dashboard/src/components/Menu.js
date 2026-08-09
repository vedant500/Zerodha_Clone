import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Menu = () => {
  const [selectedMenu , setSelectedMenu] =React.useState(0);
  const [isProfileDropdownOpen , setisProfileDropdownOpen] = React.useState(false);
  
  const handleMenuClick =(index)=>{
    setSelectedMenu(index);
  }
  const handleProfileClick = () => {
  setisProfileDropdownOpen(!isProfileDropdownOpen);
};
const menuClass ="menu";
const activeMenuClass ="menu selected";
const handleLogout = async () => {
  try {
    await axios.post(
      "http://localhost:3002/logout",
      {},
      { withCredentials: true }
    );

    // Redirect to login app
    window.location.href = "http://localhost:3000/login";

  } catch (error) {
    console.log("Logout failed:", error);
  }
}
  return(
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{textDecoration:"none"}} to="/"  onClick={()=> handleMenuClick(0)}>
           
            <p className={selectedMenu ===0 ? activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}} to="/orders"  onClick={()=> handleMenuClick(1)}>
           
            <p className={selectedMenu ===1 ? activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}} to="/holdings"  onClick={()=> handleMenuClick(2)}>
           
            <p className={selectedMenu ===2 ? activeMenuClass : menuClass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/positions"  onClick={()=> handleMenuClick(3)}>
           
            <p className={selectedMenu ===3 ? activeMenuClass : menuClass}>Positions</p>
            </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}} to="/funds"  onClick={()=> handleMenuClick(4)}>
           
            <p className={selectedMenu ===4 ? activeMenuClass : menuClass}>Funds</p>
            </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}} to="/apps"  onClick={()=> handleMenuClick(5)}>
           
            <p className={selectedMenu ===5 ? activeMenuClass : menuClass}>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        
        <hr />

<div style={{ padding: "10px" }}>
  <button 
    onClick={handleLogout}
    style={{
      width: "100%",
      padding: "8px",
      backgroundColor: "#ff4d4d",
      color: "white",
      border: "none",
      cursor: "pointer",
      borderRadius: "5px"
    }}
  >
    Logout
  </button>
</div>
     
      
    
</div>
    </div>
  );
};

export default Menu;
