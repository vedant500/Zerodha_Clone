import React from 'react';

function Footer() {
    
    return ( 
        <footer style={{backgroundColor:"rgb(250, 250 , 250)"}}>
       
        <div className='container border-top mt-5'>
       <div className='row mt-5'>
        <div className='col-3'>
            <img src='/media/images/logo.svg' style={{width:"55%"}}/>
            <p className='mt-5'>@2010 - 2024 , Not Zerodha Broking Ltd. All rights reserved.</p>
            <p className=' d-flex gap-3 mt-5'><i class="fa-brands fa-twitter"></i>  <i class="fa-brands fa-facebook"></i> <i class="fa-brands fa-instagram"></i>  <i class="fa-brands fa-linkedin"></i>  <i class="fa-brands fa-telegram"></i></p>
        </div>
        <div className='col-3'>
            <p>company</p>
          
            <a style={{textDecoration:"none"}} href='' >About</a><br/>
            <a style={{textDecoration:"none"}}href=''>Products</a><br/>
            <a style={{textDecoration:"none"}}href=''>Pricing</a><br/>
            <a style={{textDecoration:"none"}}href=''>Referral Programme</a><br/>
            <a style={{textDecoration:"none"}}href=''>Careers</a><br/>
            <a style={{textDecoration:"none"}}href=''>Zerodha.tech</a><br/>
            <a style={{textDecoration:"none"}}href=''>Press & media</a><br/>
            <a style={{textDecoration:"none"}}href=''>Zerodha cares (CSR)</a><br/>
            
        </div>
        <div className='col-3'>
            <p>Support</p>
             <a style={{textDecoration:"none"}} href='' >Contact</a><br/>
              <a style={{textDecoration:"none"}} href='' >Support portal</a><br/>
               <a style={{textDecoration:"none"}} href='' >z-Connect blog</a><br/>
                <a style={{textDecoration:"none"}} href='' >List of charges</a><br/>
                 <a style={{textDecoration:"none"}} href='' >Downloads & resources</a><br/>
      
        </div>
        <div className='col-3'>
            <p>Account</p>
             <a style={{textDecoration:"none"}} href='' >Open an account</a><br/>
              <a style={{textDecoration:"none"}} href='' >Fund transfer</a><br/>
               <a style={{textDecoration:"none"}} href='' >60 day challenge</a><br/>
        </div>
       </div>
       <div className='row text-muted mt-5  ' style={{fontSize:"12px"}} >
        <p >  Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd.
             – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
             J.P Nagar 4th Phase, Bengaluru
             - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, 
            for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
            </p>
            <p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, 
                Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>
            <p >Attention investors:  Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020.Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge.
                 Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

             <p >Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets 
                - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>    
       </div>
     
      <div className='container'>
        <div class="container text-center mb-4 text-muted">
      <a style={{textDecoration:"none"}}href="#" class="text-muted me-3">NSE</a>
      <a style={{textDecoration:"none"}} href="#" class="text-muted me-3">BSE</a>
      <a style={{textDecoration:"none"}} href="#" class="text-muted me-3">MCX</a>
      <a style={{textDecoration:"none"}} href="#" class="text-muted me-3">Terms & conditions</a>
      <a style={{textDecoration:"none"}} href="#" class="text-muted me-3">Policies & procedures</a>
      <a style={{textDecoration:"none"}}href="#" class="text-muted me-3">Privacy policy</a>
      <a style={{textDecoration:"none"}}href="#" class="text-muted me-3">Disclosure</a>
      <a style={{textDecoration:"none"}}href="#" class="text-muted me-3">For investor's attention</a>
      <a style={{textDecoration:"none"}}href="#" class="text-muted">Investor charter</a>
    </div>
      </div>
       
       </div>
       
         </footer>
     );
   
}


export default Footer;