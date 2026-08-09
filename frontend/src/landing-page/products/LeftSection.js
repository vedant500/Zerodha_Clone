import React from 'react';

function LeftSection({imageURL , productName , productDescription , tryDemo , learnMore , googlePay , appStore}) {
    return (  
      <div className='container mt-5 pt-5'>
        <div className='row align-items-center'>
            <div className='col-md-7 me-3'>
            <img src={imageURL}/>
            </div>
            <div className='col-md-4 mt-5 p-3 '>
                <h1 className='mt-5 fw-normal'>{productName}</h1>
                <p className='fs-6 text-muted lh-lg'> {productDescription}</p>
                <div >
                <a className="p-3"href={tryDemo}> tryDemo</a>
                <a href={learnMore}>Learn More</a>
                </div>
                <div className="mt-3">
                <img src='media\images\googlePlayBadge.svg'/>
                <img src='media\images\appstoreBadge.svg'/>
                
                </div>
        
            </div>
        </div>
      </div>
    );
}

export default LeftSection;