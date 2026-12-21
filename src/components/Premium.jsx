import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { BASE_URL } from '../utils/constants'

const Premium = () => {
  const user = useSelector((store) => store.user)
  const [isUserPremium, setIsUserPremium] = useState(false)

  // asks the backend if the logged in user is premium (set by the razorpay webhook)
  const verifyPremiumUser = async () => {
    const res = await axios.post(BASE_URL + "/premium/verify", {}, { withCredentials: true })
    setIsUserPremium(res.data.isPremium) // { isPremium: true | false }
  }

  // check once when the page opens
  useEffect(() => {
    verifyPremiumUser()
  }, [])

  const handleBuyClick = async (type) => {
    const order = await axios.post(BASE_URL + "/payment/create", {
      membershipType: type,
    },
      { withCredentials: true })

    // order details come back from our backend (saved payment + keyId)
    const { keyId, amount, currency, notes, orderId } = order.data

    // razorpay checkout options: https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/build-integration/
    const options = {
      key: keyId, // public key id (never the secret)
      amount, // in paise
      currency,
      name: "Dev Tinder",
      description: "Connect to other developers",
      order_id: orderId, // id of the order created by the backend
      prefill: {
        name: user?.firstName + " " + user?.lastName,
        email: user?.emailId,
      },
      theme: {
        color: "#F37254",
      },
      // runs in the browser after a successful payment
      handler: verifyPremiumUser,
    }

    //it should open razorpay dialog box
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  // already premium: hide the buy page and show a message (after all hooks above)
  if (isUserPremium) {
    return <h1 className='text-center text-2xl font-bold my-10'>You are already a premium user</h1>
  }

  return (
    <div className='flex flex-col items-center my-10'>
      <h1 className='text-3xl font-bold mb-8'>Premium Memberships</h1>

      {/* two membership blocks side by side (stack on small screens) */}
      <div className='flex flex-wrap justify-center gap-8'>

        {/* Silver membership */}
        <div className='card bg-base-300 w-80 shadow-sm'>
          <div className='card-body'>
            <h2 className='card-title justify-center text-2xl'>Silver Membership</h2>
            <ul className='list-disc list-inside my-4 space-y-2'>
              <li>Chat with other people</li>
              <li>100 connection requests per day</li>
              <li>Blue tick on your profile</li>
              <li>Valid for 3 months</li>
            </ul>
            {/* <div className='card-actions justify-center'>
              <button onClick={() => handleBuyClick("silver")} className='btn btn-secondary'>Buy Silver</button>
            </div> */}
          </div>
        </div>

        {/* Gold membership */}
        <div className='card bg-base-300 w-80 shadow-sm'>
          <div className='card-body'>
            <h2 className='card-title justify-center text-2xl'>Gold Membership</h2>
            <ul className='list-disc list-inside my-4 space-y-2'>
              <li>Chat with other people</li>
              <li>Unlimited connection requests per day</li>
              <li>Blue tick on your profile</li>
              <li>Valid for 6 months</li>
            </ul>
            {/* <div className='card-actions justify-center'>
              <button onClick={() => handleBuyClick("gold")} className='btn btn-primary'>Buy Gold</button>
            </div> */}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Premium
