import React, { useCallback, useState } from 'react'
import { registerAPI } from '../Api/authentication';
import { useDispatch } from 'react-redux';
import { setLoading } from '../components/Store/Features/Common';
import VerifyCode from './VerifyCode';
import { Link } from 'react-router-dom';

const Register = () => {
    const [values, setValues] = useState({
        email: '',
        password: '',
        // firstName: "",
        // lastName: "",
        // phone: '',
    });
    const [error, setError] = useState('');
    const dispatch = useDispatch();
    const [enableVerify, setEnableVerify] = useState(false);

    const onSubmit = useCallback((e) => {
        e.preventDefault();
        setError('');
        dispatch(setLoading(true));
        registerAPI(values).then(res => {
            if (res?.code === 200) {
                setEnableVerify(true);
            }
        }).catch(err => {
            setError("Invalid or Email already exist!")
        }).finally(() => {
            dispatch(setLoading(false));
        })


    }, [dispatch, values]);

    const handleOnChange = useCallback((e) => {
        e.persist();
        setValues(values => ({
            ...values,
            [e.target.name]: e.target?.value,
        }))
    }, []);

    return (
        <div className='px-7 w-full h-full lg:w-[60%]'>
            {!enableVerify &&
                <>
                    <p className='text-3xl font-bold pb-3 pt-3'>Sign Up</p>
                    <div className='pt-4'>
                        <form onSubmit={onSubmit} autoComplete='off'>
                            {/* <label>FirstName</label>
                            <input type="text" name='firstName' value={values?.firstName} onChange={handleOnChange} placeholder='First Name' className='h-[40px] w-full border p-2 mt-2 mb-4 border-gray-400' required /> */}

                            {/* <label>LastName</label>
                            <input type="text" name='lastName' value={values?.lastName} onChange={handleOnChange} placeholder='Last Name' className='h-[40px] w-full border p-2 mt-2 mb-4 border-gray-400' required autoComplete='off' /> */}

                            <label>Email Address</label>
                            <input type="email" name='email' value={values?.userName} onChange={handleOnChange} placeholder='Email address' className='h-[40px] w-full border p-2 mt-2 mb-4 border-gray-400' required autoComplete='off' />

                            <label>Password</label>
                            <input type="password" name='password' value={values?.password} onChange={handleOnChange} placeholder='Password' className='h-[40px] mt-2 w-full border p-2 border-gray-400' required autoComplete='new-password' />

                            {/* <label>Phone Number</label>
                            <input type='text' name='phone number' value={values?.phone} onChange={handleOnChange} placeholder='Phone Number' className='h-[40px] w-full border p-2 mt-2 mb-4 border-gray-400' required autoComplete='off' /> */}

                            <button className='border w-full rounded-lg h-[40px] mb-4 bg-black text-white mt-4 hover:opacity-80'>Sign Up</button>
                        </form>
                    </div>
                    {error && <p className='text-lg text-red-700'>{error}</p>}
                    <Link to={"/v1/login"} className='underline text-gray-500 hover:text-black'>Already have an  account? Log in</Link>
                </>
            }
            {enableVerify && <VerifyCode email={values?.email} />}
        </div>
    )
}

export default Register