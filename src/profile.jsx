import React, { useEffect, useState } from 'react'
import axios from 'axios'

function profile() {

    const [profile, setProfile] = useState(null);

    const [followers, setFollowers] = useState([]);

    const [unfollowed, setUnfollowed] = useState(0);

    useEffect(()=> {
        axios.get('http://localhost:3001/profile')
        .then(data => {setProfile(data.data); console.log(data)})
        .catch(err => console.log(err))

        axios.get('http://localhost:3001/followers')
        .then(data => setFollowers(data.data))
        .catch(err => console.log(err))

    },[unfollowed])


    function HandleOnChange(e){
        setProfile(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleUpdate = async() => {
        axios.put('http://localhost:3001/profile', profile)
        .then(console.log('Updated'))
        .catch(err => console.log(err))
    }


    const handleUnfollow = async(id) => {
        axios.delete(`http://localhost:3001/followers/${id}`)
        .then(alert('Unfollowed'))
        .then(setUnfollowed(!unfollowed))
        .catch(err => console.log(err))
    }


  return (
    <div className='m-5'>
        {profile ? (
            <div>
                <img src={profile.image} className='Profile rounded-circle' />
                <h5>{profile.username}</h5>

                <input type="text"
                        value={profile.username}
                        name="username"
                        className='form-control'
                        onChange={HandleOnChange}

                />

                <input type='text'
                        name='image'
                        value={profile.image}
                        className='form-control'
                        onChange={HandleOnChange}
                />

                <button className='btn btn-primary my-4' onClick={handleUpdate}>
                    Update Profile

                </button>


            </div>
        ):(
            <div>Loading Profile</div>
        )}

        {followers.length > 0 ? (
            followers.map(follower => (
                <div key={follower.id} className='d-flex align-items-center gap-3 my-2'>
                    {follower.username}
                    <button className='btn btn-danger ms-auto btn-sm' onClick={()=>{handleUnfollow(follower.id)}}>Unfollow</button>
                    </div>
            ))
        ):(
            <div> Loading followers</div>
        )}

    </div>
  )
}

export default profile
