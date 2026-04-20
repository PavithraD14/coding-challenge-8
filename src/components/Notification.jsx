import React from 'react'


function Notification({ type, title, message }) {
  const styles = {
    success: 'bg-green-100 text-green-700 border-green-400 max-w-md mx-auto text-center',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-400 max-w-md mx-auto text-center',
    info: 'bg-blue-100 text-blue-700 border-blue-400 max-w-md mx-auto text-center',
    error: 'bg-red-100 text-red-700 border-red-400 max-w-md mx-auto text-center',
  }

  return (
    <div className={`border p-4 rounded-lg mb-4 ${styles[type]}`}>
      <h3 className='font-bold'>{title}</h3>
      <p>{message}</p>
    </div>
  )
}

export default Notification