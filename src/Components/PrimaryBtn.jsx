import React from 'react'

export default function PrimaryBtn({text, btn}) {
  return (
    <button onClick={btn} className='bg-orange-500 py-2 px-3 text-white rounded-sm' >{text}</button>
  )
}
