import React from 'react'
import textImage from './assets/insta.jpg'
import { useNavigate } from 'react-router-dom';

function Sidebar() {

  const navigate = useNavigate();
  
  return (
    <div className='m-3 position-fixed'>
     
        <div className='d-flex flex-column gap-3'>
                <img className='logo-text' src={textImage} alt='Text image' />
                <div><i className="bi bi-house-door"></i>Home</div>
                <div><i className="bi bi-search"></i>Search</div>
                <div><i className="bi bi-compass"></i>Explore</div>
                <div><i className="bi bi-play-circle"></i>reels</div>
                <div><i className="bi bi-chat-dots"></i>messages</div>
                <div><i className="bi bi-bell"></i>notification</div>
                <div><i className="bi bi-plus-circle"></i>create</div>
                <div onClick={() => {navigate('/profile')}}><i className="bi bi-person-circle"></i>profile</div>
        </div>

        <div className='position-fixed bottom-0 d-flex flex-column gap-3 mt-5 mb-3'>
             <div><i className="bi bi-threads"></i>threads</div>
             <div><i className="bi bi-three-dots"></i>more</div>
         </div>
    
    </div>
    
  )
}

export default Sidebar;