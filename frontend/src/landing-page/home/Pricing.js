import React from 'react';

function Pricing() {
    return (  
    <div className='container'>
        <div className='row mb-5'>
            <div className='col-4 mt-5 p-3 '>
                <h1 className='fs-2'>Unbeatable pricing</h1>
                <p className='mt-5'>We pioneered the concept of discount broking and price trasparency in india. Flat fees and no hidden charges</p>
                <a href=''>see pricing</a>
            </div>
            <div className='col-2'></div>
            <div className='col-6'>
                <div className='row text-center mt-5'>
                    <div className='col border p-3'>
                        <h1 className='mb-3'>₹0</h1>
                        <p>Free equity delivery and direct mutual funds</p>
                    </div>
                    <div className='col border p-3'>
                        <h1 className='mb-3'>₹20</h1>
                        <p>Intraday and F&O</p>
                    </div>
                </div>
            </div>


           
        </div>
    </div>
    );
}

export default Pricing;