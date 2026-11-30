

const SkeletonCompCard = ({quantity = 4}) => { 
  return (

<>
<div className="flex flex-wrap gap-4 p-5">
    {Array.from({length: quantity}).map((index) => (

        <div key={index} className="flex flex-row items-center bg-zinc-800 rounded-md overflow-hidden"> 
      <div className="w-20 h-20 object-cover bg-zinc-700 mr-5 animate-pulse"></div>
      <div className="w-70 h-7 rounded-full bg-zinc-700 px-4 animate-pulse"></div>
    </div>

    ))}
</div>
     
</>
  )
}

export default SkeletonCompCard