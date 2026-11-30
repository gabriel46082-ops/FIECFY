import React from 'react'

const SkeletonCards = ({quantity = 8}) => {
  return (
    <>
    <div className='flex flex-wrap gap-6'>
    {Array.from({length: quantity}).map((_,index) => (

<div key={index} className=" rounded-lg p-4 bg-zinc-800 transition-colors animate-pulse">
        <div className='w-50 bg-zinc-600 h-50 animate-pulse'></div>
            <div className="w-70 h-10 bg-zinc-500 rounded-full mt-5 animate-pulse"></div>
            <div className="w-50 h-10 bg-zinc-500 rounded-full mt-5 animate-pulse"></div>
       </div>
    ))}  
 
       </div>
        
        
    </>
  )
}

export default SkeletonCards

