import React from 'react'
import { useParams } from 'react-router-dom';

const Users = () => {
    const {username} =  useParams();
  return (
    <div>
        <span>Accessing Dynamic Param as {username}</span>
    </div>
  );
};

export default Users