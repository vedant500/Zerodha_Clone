import React from 'react';

function Education() {
    return (  
        <div className='container'>
            <div className='row'>
                <div className='col p-5'>
                    <img src='media\images\education.svg' className='mt-5'/>
                </div>
                <div className='col p-5'>
                    <h1 className='mt-5 fs-2'>Free and open market education</h1>
                    <p className=' mt-5'>Varsity , the largest online stock market education book in the world covering everything from the basics to advanced trading</p>

                    <a href=''  style={{textDecoration:"none"}}>Versity <i class="fa-solid fa-arrow-right"></i></a>
                    <p className='mt-5'> TradingQ&A , the most active trading and investment community in india for all your market related queries</p>
                    <a href=''  style={{textDecoration:"none"}}>TradingQ&A<i class="fa-solid fa-arrow-right"></i></a>               
                </div>
            </div>
        </div>
    );
}

export default Education;