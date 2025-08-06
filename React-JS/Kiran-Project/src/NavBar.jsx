import React from 'react'
import {Link} from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact Us</Link>  
        <Link to="/userss">Userss</Link>
        <Link to="/user">product</Link>
    </div>
  )
}

export default NavBar