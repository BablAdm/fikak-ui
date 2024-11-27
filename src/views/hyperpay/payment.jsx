'use client'

const Payment = ({ url, integrity }) => {
  return (
    <div>
      {/* <script src={url} integrity={integrity} crossOrigin='anonymous'></script> */}
      <form
        action='/payment-completed' // Specify your callback or success page here
        className='paymentWidgets'
        data-brands='VISA MASTER AMEX'
      ></form>
    </div>
  )
}

export default Payment
