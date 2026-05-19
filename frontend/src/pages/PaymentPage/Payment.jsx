import React, { useState } from 'react'
import CheckOutForm from './CheckOutPayment';
import { loadStripe } from '@stripe/stripe-js';
import { fetchUserDetails } from '../../Api/userInfo';
import { setLoading } from '../../components/Store/Features/Common';
import { useDispatch, useSelector } from 'react-redux';
import { Elements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe('pk_test_51OwHAFSFmZUxKFRwibNN7UCFgC8x2GIUiVE67kPbXRDaP5u63Ou2bj6asql36wwzeAlGAKvF5LEryHThzPaypIoY00tO42ENZC')

const Payment = (props) => {

    const options = {
        mode: "payment",
        amount: 1000,
        currency: 'inr',

        appearance: {
            theme: 'flat'
        },

    };
    return (
        <div>
            
            <Elements stripe={stripePromise} options={options}>
                <CheckOutForm {...props} />
            </Elements>
        </div>
    )
}

export default Payment