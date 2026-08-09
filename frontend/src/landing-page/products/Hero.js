import React from 'react';

function Hero() {
    return ( 
        <div className='container'>
            <div className='text-center mt-5 p-3 border-bottom mb-5'>
                <h1 className='pt-5 mt-5'>Technology</h1>
                <h3 className='text-muted mt-3 fs-5'>Sleek , modern and intitutive trading platforms</h3>
                <p className='mt-3 mb-5'>Check out our {""}
                    <a href='' style={{textDecoration:"none"}}>
                        Investment offferings{""}
                        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </a>
                </p>
            </div>
        </div>
     );
}

export default Hero;