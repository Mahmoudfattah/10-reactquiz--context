import React from 'react'
import { useGame } from '../context/GameContext'
import StartScreen from './StartScreen'
import Loader from './Loader'
import Progress from './Progress'
import Questions from './Questions'
import Timer from './Timer'
import NextQuestion from './NextQuestion'
import Footer from './Footer'
import FinishScreen from './FinishScreen'

export default function Main() {
    const {status} = useGame()
  return (
    <main className='main'>
      {status === 'loading' && 
       <Loader/>
       }
      {status === 'ready' && 
       <StartScreen/>
       }
      {status === 'error' && 
       <Error/>
       }
      {status === 'active' && <>
       <Progress/>
       <Questions/>
       <Footer>
       <Timer/>
       <NextQuestion/>
     </Footer>

       </>
       }
       {status === 'finish' && 
       <FinishScreen/>
       }
        </main>
  )
}
