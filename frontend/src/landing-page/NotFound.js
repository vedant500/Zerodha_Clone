import React from 'react';
import { useNavigate } from "react-router-dom";
function NotFound() {
  const navigate = useNavigate();
    return (
   <div>
      <div className='container'>
                <div className='row text-center'>
                       
                        <h1 className='mt-5 pt-5'>Error 404 Found</h1>
                        <p>click on button</p>
                        <button className='p-2 btn btn-primary fs-5 mb-5'style={{width:"15%" ,margin:"auto"}} onClick={()=> navigate("/")}>Redirect</button>
               </div>
            </div>
   </div>

    )
}


export default NotFound;