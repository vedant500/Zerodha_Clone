import React, { useContext , useEffect} from "react";
import axios from "axios";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import BuyActionWindow from "./BuyActionWindow";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "../context/GeneralContext";
import GeneralContext from "../context/GeneralContext";

const DashboardContent = () => {
  const { isBuyWindowOpen, selectedStockUID } = useContext(GeneralContext);
  useEffect(() => {
  axios.post("http://localhost:3002", {}, {
    withCredentials: true
  })
  .then(res => {
    console.log("User verified");
  })
  .catch(() => {
    window.location.href = "http://localhost:3000/login";
  });
}, []);



 
  return (
    <div className="dashboard-container">
        <WatchList />
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
          
        </Routes>
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <GeneralContextProvider>
      <DashboardContent />
    </GeneralContextProvider>
  );
};

export default Dashboard;
