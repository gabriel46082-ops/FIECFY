const SkeletonGenre = ({quantity = 3}) => {
  return (
    <>
    <div className='flex flex-wrap gap-5'>

    {Array.from({length: quantity}).map((_,index) => (
<div key={index} className="bg-zinc-700 transition-color rounded-full m-3 h-10 flex w-70 animate-pulse" ></div>
    
    ))}

    </div>

    </>
  )
}

export default SkeletonGenre