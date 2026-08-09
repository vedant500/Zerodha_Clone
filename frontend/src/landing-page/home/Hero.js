import React from 'react';

function Hero() {
    return ( 
        
            <div className='container'>
                <div className='row text-center'>
                        <div className='col-1'></div>
                        <div className='col-10  pt-5'>
                        <img src='media\images\homeHero.png' alt='heroImage' className=' image-fluid mb-5 mt-5 ms-5 pt-5' style={{width:"100%"}}/>
                        </div>
                        <div className='col-1'></div>
                        <h1 className='mt-5 pt-5'>Invest in everything</h1>
                        <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                        <button className='p-3 btn btn-primary fs-5 mb-5'style={{width:"15%" ,margin:"auto"}}>Sign up for free</button>
               </div>
            </div>
     
     );
}

export default Hero;