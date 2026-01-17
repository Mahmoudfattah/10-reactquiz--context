import React from 'react'
import { useGame } from '../context/GameContext'

export default function NextQuestion( ) {
  
 const {number,index,answer,NextQ,Finish} = useGame()
  
 if(answer === null) return null

 if(index < number-1) return (
   <button className='btn btn-ui' onClick={NextQ}>Next</button>
  )

  if (index === number-1)
    return (
   <button className='btn btn-ui' onClick={Finish}>Finish</button>
  )

}
