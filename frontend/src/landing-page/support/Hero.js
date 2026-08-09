import React from "react";

function Hero() {
  return (
    <div className="container-fluid " style={{ backgroundColor: "#1E90FF"  ,minHeight: "65vh",
    paddingTop: "60px",
    paddingBottom: "60px"}}>
      <div className="row">
        <div className="col-1"></div>
        <div className="col-5">
          <h1 className="fs-5 mt-5 pt-3" style={{ color: "white" }}>
            Support Portal
          </h1>
          <h4 className="mt-5 " style={{ color: "white" }}>
            Search for an answer or browse help topics
          </h4>
          <h4 style={{ color: "white" }}>To Create a Ticket</h4>
         <span className="w-75 col-12 bg-white text-center p-3 d-block mt-4">
  Eg: how do I activate F&O, why is my order getting rejected..
</span>

          
           <div className="row mt-5">
            <div className="col-4 ">
              <a style={{ color: "white" }} href="">
                Track opening Account
              </a>
            </div>
            <div className="col-4">
                
              <a style={{ color: "white" }} href="">
                Track segment activation
              </a>
            </div>
            <div className="col-4">
              <a style={{ color: "white" }} href="">
                Intraday
              </a>
            </div>
            <div className="row text-center">
              <div className="col-4">
                <a style={{ color: "white" }} href="">
                  margins
                </a>
              </div>
              <div className="col-4">
                <a style={{ color: "white" }} href="">
                  Kite user manual
                </a>
             </div>
            </div>
          </div>
        </div>
        <div className="col-5">
        <a className="d-block text-center text-white" style={{marginRight:"auto"}} href="">Track Tickets</a>
        <h1 className="fs-4 mt-5 text-white ms-2 pt-5">Featured</h1>
        
        <a className='text-white ms-3 'href="">1. Current Takeovers and Delisting - January 2024</a><br/>
        <div className="mt-3">
        <a className='text-white ms-3 'href="">2. Latest Intraday leverages - MIS & CO</a>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
