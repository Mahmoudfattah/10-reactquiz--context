// import React, { useEffect } from 'react'



// export default function Timer({secondRemining ,dispatch}) {
//     const min = Math.floor(secondRemining / 60);
//     const sec = secondRemining % 60
 
//     useEffect(function(){
//    const id = setInterval(
//         function(){
//             dispatch({type:'tick'})
//         },
//     1000)

//     return ()=> clearInterval(id)
// },[dispatch])

//   return (
//     <div className='timer'>
//         {min < 10 && '0'}
//         {min}
//         :
//         {sec < 10 && '0'}
//         {sec}
//         </div>
//   )
// }



import React, { useEffect } from 'react'
import { useGame } from '../context/GameContext'



export default function Timer() {

  const { secondsRemining,tickFunction} = useGame()

  const min = Math.floor(secondsRemining / 60)
  const sec = secondsRemining % 60
   
  
  useEffect(function(){
  const id = setInterval(
       ()=> tickFunction(),
    1000)

    return ()=> clearInterval(id)

 

   
},[tickFunction])

  return (
    <div className='timer'>
        {min < 10 && '0'}
        {min}
        :
        {sec < 10 && '0'}
        {sec}
        </div>
  )
}

