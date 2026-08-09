import React from "react";
import Tooltip from "@mui/material/Tooltip";
import { watchlist } from "../data/data";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import BarChartIcon from "@mui/icons-material/BarChart";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { useContext } from "react";
import GeneralContext from "../context/GeneralContext";





const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => (
          <WatchListItem stock={stock} key={index} />
        ))}
      </ul>
    </div>
  );
};

export default WatchList;
    
const WatchListItem = ({ stock }) => {
  
  const { openBuyWindow } = useContext(GeneralContext); 
  return (

    <li>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="item-info">
          <span className={stock.isDown ? "down" : "up"}>
            {stock.percent}
          </span>
          <span>
            {stock.isDown ? (
              <KeyboardArrowDownIcon className="down" />
            ) : (
              <KeyboardArrowUpIcon className="up" />
            )}
          </span>
          <span className={stock.isDown ? "down" : "up"}>{stock.price}</span>
        </div>
        </div>
      

       <div className="actions">
        <span>
          <Tooltip title="Buy" arrow placement="top">
        <button onClick={() => {
          openBuyWindow(stock.name); 
          }}
          >
            B
          </button>
          
          </Tooltip>
          <Tooltip title="Sell" arrow placement="top">
            <button className="sell">S</button>
          </Tooltip>
          <Tooltip title="Chart" arrow placement="top">
            <button className="action">
              <BarChartIcon className="icon" />
            </button>
          </Tooltip>
          <Tooltip title="More" arrow placement="top">
            <button className="action">
              <MoreHorizIcon className="icon" />
            </button>
          </Tooltip>
          <Tooltip title="Delete" arrow placement="top">
            <button className="action">
              <DeleteOutlineIcon className="icon" />
            </button>
          </Tooltip>
        </span>
      </div>
    </li>
  );
};









 
