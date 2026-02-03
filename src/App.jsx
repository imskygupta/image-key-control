import React, { useEffect, useState } from 'react'
import 'animate.css';

const images=  [
  "/images/img1.jpg",
  "/images/img2.jpg",
  "/images/img3.jpg",
  "/images/img4.jpg",
  "/images/img5.jpg",
  "/images/img6.jpg",
]

const App = () => {
  const [index , setIndex] = useState(0); 
  const onkeydown= (e)=>{
      if(e.code=== "ArrowRight")
      {
        setIndex((i)=>Math.min(i+1 , images.length-1 ))
      }
      if(e.code=== "ArrowLeft")
      {
        setIndex((i)=>Math.max(i-1 , 0 ))
      }
     
  }
  useEffect(()=>{
    window.addEventListener("keydown", onkeydown)
    return ()=>{
      window.removeEventListener("keydown", onkeydown)
    }
  }, [])

  return (
    <div>
      <img 
      key={index}
      src={images[index]} 
      className='fixed top-0 left-0 w-full h-full object-cover animate__animated animate__fadeIn' />

      <div className=' animate__animated animate__slideInUp fixed bottom-0 left-0 z-10 flex justify-center w-full py-12 gap-8 bg-black/80 rounded-t-full shadow-xl '>
        {
          images.map((src, i)=>(
            <img 
            key={i}
            src={src}
            className={`w-[150px] rounded-lg ${index=== i ? "border border-white scale-120 transition duration-300 border-2 shadow-lg":"" } `}
            />
          ))
        }
      </div>
    </div>
  )
}

export default App