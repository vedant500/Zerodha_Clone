import React from "react";

function Universe() {
  return (
    <div className="container">
      
      <div className="row">
        <h1 className="fs-5 p-3 mt-5 mb-5 text-center text-muted">
          Want to know more about our technology stack? Check out the{" "}
          <a 
            href="https://zerodha.tech" 
          
          >
            Zerodha.tech
          </a>{" "}
          blog
        </h1>
      </div>

      <div className="row text-center mt-5 mb-5 p-5">
        <h2 className="fs-3">The Zerodha Universe</h2>
        <h3 className="fs-6 text-muted mt-3">
          Extend your trading and investment experience even further with our partner platforms
        </h3>
      </div>

      <div className="row mt-5 align-items-center text-center mt-5 p-5">
        
        <div className="col-md-4 col-sm-12 mb-4">
          <img src="media/images/zerodhaFundhouse.png" alt="Zerodha Fund House" style={{ width: "50%" }} />
          <p className="mt-4">
            Our asset management venture that is creating simple and transparent index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-md-4 col-sm-12 mb-4">
          <img src="media/images/sensibullLogo.svg" alt="Sensibull" style={{ width: "50%" }} />
          <p className="mt-4">
            Options trading platform built for analysis, strategy building, and execution.
          </p>
        </div>

        <div className="col-md-4 col-sm-12 mb-4">
          <img src="media/images/smallcaseLogo.png" alt="Smallcase" style={{ width: "50%" }} />
          <p className="fs-6 text-muted mt-4 lh-lg">
            Thematic investing platform that helps you invest in diversified baskets of stocks and ETFs.
          </p>
        </div>

      </div>
      <div className="row">
     <button className='p-3 btn btn-primary fs-5 mb-5'style={{width:"15%" ,margin:"auto"}}>Sign up for free</button>
     </div>
    </div>
  );
}

export default Universe;
