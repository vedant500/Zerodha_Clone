import React from 'react';

function Brokerage() {
    return ( 
        <div className='container mt-5 p-5'>
            <div className='row'>
                <div className='col-8'>
                    <h1 className='fs-4 text-center 'style={{color:"light-blue"}}>Brokerage calculator</h1>
                    <ul class="text-muted lh-lg mt-4 p-3">
  <li>
    Call & Trade and RMS auto-squareoff attract additional charges of ₹50 + GST per order.
  </li>
  <li>
    Digital contract notes will be sent via e-mail.
  </li>
  <li>
    Physical copies of contract notes, if required, are charged at ₹20 per contract note. Courier charges apply.
  </li>
  <li> 
    For NRI (non-PIS) accounts, brokerage is 0.5% or ₹100 per executed equity order, whichever is lower.
  </li>
   <li>
    For NRI (PIS) accounts, brokerage is 0.5% or ₹200 per executed equity order, whichever is lower.
    </li>
    </ul>
               
                </div>
                <div className='col-4'>
                <h1 className='fs-4 text-center' style={{color:"light-blue"}}>List of Charges</h1>
            </div>
            </div>
            
        </div>
     );
}

export default Brokerage;