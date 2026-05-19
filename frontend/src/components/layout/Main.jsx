import React from 'react'
import Navigation from '../Navigation'
import { Outlet } from 'react-router-dom'
import Spinner from '../Spinner';
import { useSelector } from 'react-redux';


const Main = () => {

  const isLoading = useSelector((state)=> state?.commonState?.loading);
  return (
    <div>
        <Navigation />
        <Outlet />
        {isLoading && <Spinner />}
    </div>
  )
}

export default Main