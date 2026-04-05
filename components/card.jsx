import React from 'react'
import { Bookmark } from 'lucide-react'
const card = () => {
  return (
    <div className='card'>
        <div className="top">
          <img src="https://imgs.search.brave.com/R2sy_8tEyN3xPSljdMF5DQbFsamUITQiFoSp9E2WKZA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTAv/ODE2LzgwOS9zbWFs/bC9hbWF6b24tdHJh/bnNwYXJlbnQtaWNv/bi1mcmVlLXBuZy5w/bmc" alt="" />
          <button>Save <Bookmark  size={12}/></button>
        </div>
        <div className="center">
          <h3>Amazon <span> 5 days ago</span></h3>
          <h2>Senior UI/UX Designer </h2>
          <div id ='tag'>
            <h4>Part Time</h4>
            <h5>Senior Level</h5>
          </div>
        </div>
        <div className="bottom">
          
            <div>

              <h3>$120/hr</h3>
              <p>Mumbai,India</p>
            </div>
           
            <button>Apply Now</button>
          </div>
        </div>
  )
}

export default card