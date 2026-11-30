import React from 'react'

const Underline = ({bg = "bg-[#E9C284]"}) => {
  return (
    <div className="flex flex-col w-3/10 mx-auto my-1">
            <div className={`w-1/4 my-0.5 mx-auto h-1 ${bg}`}></div>
            <div className={`w-full my-0.5 mx-auto h-1 ${bg}`}></div>
            <div className={`w-1/4 my-0.5 mx-auto h-1 ${bg}`}></div>
    </div>
  )
}

export default Underline