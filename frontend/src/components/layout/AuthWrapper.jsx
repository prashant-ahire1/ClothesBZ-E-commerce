import React from 'react'
import { Outlet } from 'react-router-dom'
import Navigation from '../Navigation'
import Spinner from '../Spinner'
import { useSelector } from 'react-redux'

const AuthWrapper = () => {
      const isLoading = useSelector((state)=> state?.commonState?.loading);
  return (
    <div>
        <Navigation variant="auth" />
        <div className='flex'>
            <div className='w-[50%] lg:w-[35%] hidden md:inline py-2'>
              {/* <img src={BckgImage} className='bg-cover w-full bg-center' alt='shoppingimage'/> */}
            </div>
            <div>
            <Outlet />
            </div>
            {isLoading && <Spinner />}
        </div>
    </div>
  )
}

export default AuthWrapper