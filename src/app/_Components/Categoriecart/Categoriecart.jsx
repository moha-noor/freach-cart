import React from 'react'


export default function Categoriecart({cat} ){




  return (
    <>
    <div className='text-center shadow-[0_4px_20px_rgba(34,197,94,0.6)] border border-green-500'>
    <div key={cat._id}>
        <img className='w-[18.75rem] h-[18.75rem]' src={cat.image} alt={cat.name} />
    </div>
    
    <h1>{cat.name}</h1>
    
    
    
    </div>
    
    </>
  )
}
