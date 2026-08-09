import React from 'react';

function CreateTicket() {
    return (  
       <div className='container mt-5'>
        <div className='row mt-5 p-5'>
            <h1 className='fs-3 p-3 ms-5' >To create a ticket , select a relevant topic</h1>
            <div className='col-4'>
                <h1 className='fs-4 mt-5 p-5'><i class="fa-solid fa-plus"></i> Account Opening</h1>
                <div className='mx-4 mt-3 ms-5' style={{lineHeight:"35px"}}>
                <a href=''>Online Account Opening</a><br/>
                <a href=''> Offline Account Opening</a><br/>
                <a href=''>Company,Partnership and HUF Account</a><br/>
                <a href=''> NRI Account Opening</a><br/>
                <a href=''>Charges At Zerodha</a><br/>
                <a href=''>Getting Started</a><br/>
                </div>
            </div>
            <div className='col-4'> 
                <h1 className='fs-4 mt-5 p-5'><i class="fa-solid fa-user"></i> Your Zerodha Account</h1>
                <div className='mx-4 mt-3 ms-5' style={{lineHeight:"35px"}}>
                <a href=''>Login Credentials</a><br/>
                <a href=''> Account Modification</a><br/>
                <a href=''>DP id and Booking details</a><br/>
                <a href=''> Your Profile</a><br/>
                <a href=''>Transfer and conversion of shares</a><br/>
                <a href=''>Getting Started</a><br/>
                </div>
            </div>
            <div className='col-4'>
                <h1 className='fs-4 mt-5 p-5'><i class="fa-solid fa-chart-column"></i> Your Zerodha Account</h1>
                 <div className='mx-4 mt-3 ms-5' style={{lineHeight:"35px"}}>
                <a href=''>Margin/Leverage , product and order types</a><br/>
                <a href=''>Kite and Web and mobile</a><br/>
                <a href=''>Trading FAQ's</a><br/>
                <a href=''>Corporate actions</a><br/>
                <a href=''>Kite API's</a><br/>
                <a href=''>Getting Started</a><br/>
                </div>
            </div>
            <div className='row'>
                <div className='col-4'>
                <h1 className='fs-4 mt-5 p-5'><i class="fa-solid fa-chart-column"></i> Funds</h1>
                 <div className='mx-4 mt-3 ms-5' style={{lineHeight:"35px"}}>
                <a href=''>Margin/Leverage , product and order types</a><br/>
                <a href=''>Kite and Web and mobile</a><br/>
                <a href=''>Trading FAQ's</a><br/>
                <a href=''>Corporate actions</a><br/>
                <a href=''>Kite API's</a><br/>
                <a href=''>Getting Started</a><br/>
                </div>
                
                </div>
                <div className='col-4'>
                <h1 className='fs-4 mt-5 p-5'><i class="fa-solid fa-arrows-rotate"></i> Console</h1>
                 <div className='mx-4 mt-3 ms-5' style={{lineHeight:"35px"}}>
                <a href=''>Margin/Leverage , product and order types</a><br/>
                <a href=''>Kite and Web and mobile</a><br/>
                <a href=''>Trading FAQ's</a><br/>
                <a href=''>Corporate actions</a><br/>
                <a href=''>Kite API's</a><br/>
                <a href=''>Getting Started</a><br/>
                </div>
                </div>
                <div className='col-4'>
                <h1 className='fs-4 mt-5 p-5'><i class="fa-regular fa-circle"></i>  Coin</h1>
                 <div className='mx-4 mt-3 ms-5' style={{lineHeight:"35px"}}>
                <a href=''>Margin/Leverage , product and order types</a><br/>
                <a href=''>Kite and Web and mobile</a><br/>
                <a href=''>Trading FAQ's</a><br/>
                <a href=''>Corporate actions</a><br/>
                <a href=''>Kite API's</a><br/>
                <a href=''>Getting Started</a><br/>
                </div>
                </div>
                </div>

            </div>
        </div>
        
      
    );
}

export default CreateTicket;