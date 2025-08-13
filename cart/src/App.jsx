import React, { useState } from 'react'

function App() {
  
  const [data, setData] = useState([
    {name : "Oppo K13 5G", price : 16499,ID : "id1", img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=80", isCart : false},
    {name : "Motorola G45 5G", price : 10999, ID : "id2",img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/k/t/x/-original-imahbgpzbumfzkbh.jpeg?q=80", isCart : false},
    {name : "Motorola G85 5G", price : 14999, ID : "id3",img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/f/k/e/-original-imahbfd4zqn9zazz.jpeg?q=80", isCart : false},
    {name : "Realme P3 5G", price : 14999, ID : "id4",img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/r/l/c/-original-imah3xk892aj9gck.jpeg?q=80", isCart : false},
    {name : "Vivo T4 5G", price : 20499, ID : "id5",img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/n/l/u/-original-imah2fjd7wfd9ksh.jpeg?q=80", isCart : false},

  ])
  return (
    <div className={` h-screen w-full flex justify-center items-center gap-8 border-black bg-neutral-600`}>
       <div className={`bg-slate-200 flex justify-center items-center gap-8 h-[300px] w-[950px]`}>
        <h1 className={`font-bold absolute top-[155px] left-[225px] text-lg`}>Best Deals on Smartphones</h1>
           {data.map((val, index)=>{
        return <div  key={val.ID} className={`p-4 shadow-lg shadow-emerald-950 rounded-lg bg-white h-60 w-36 `}>
           <img className={`hover:scale-110 transition-all mb-3`} src= {val.img} /> 
           <h1 className={`text-sm`}>{val.name}</h1>
           <h1 className={`font-bold`}>{val.price}</h1>
           {val.isCart? <button onClick={()=> setData(prev =>            
            prev.map(value => {
              return {...value, isCart : false}
            })
           )} className={`bg-slate-300 text-amber-800 px-2 py-1 text-xs`}> In cart </button> : <button onClick={()=> setData(prev => 
            prev.map(value => {
                     return {...value, isCart : true}
            })
           )}className={`bg-blue-900 text-white px-2 py-1 text-xs`}> Add to cart</button>}
        </div>
       })}
       </div>
       
    </div>
  )
}

export default App