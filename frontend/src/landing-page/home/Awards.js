import React from 'react';

function Awards () {
    return ( 
        
     <div className='container'>
        <div className='row'>
            <div className='col-6 mt-5 p-5 mb-5'>
                <img src='media\images\largestBroker.svg' alt='AwardImage' className='mt-5'/>
            </div>
            <div className='col-6 mt-5 p-5'>
                <h1 className='mt-5'>Largest stock broker in India</h1>
                <p className='mb-5'>2+ million Zerodha clients contribute over 15% in all retail volumes
                    in india daily by trading nd investing in: </p>
                    <div className='row '>
                        <div className='col-6 '>
                    <ul className="d-flex flex-column gap-2">
                        <li >Future and options</li>
                        <li>Commodity and derivatives</li>
                        <li>currency and deriatives</li>
                     </ul>
                     </div>
                     <div className='col-6 '>
                        <ul className="d-flex flex-column gap-2">
                        <li>Stock and ipo</li>
                        <li>Direct mutual funds</li>
                        <li>Bonds and government</li>
                     </ul>
                    
                     </div>
                </div>
                <img src='media\images\pressLogos.png' alt='pressLogo' className='p-3 mb-5'style={{width:"90%"}}/>
            </div>
            
        </div>
     </div>
     );
}

export default Awards ;
