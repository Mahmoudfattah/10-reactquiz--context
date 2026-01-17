// import React from "react";
// import { useGame } from "../context/GameContext";

// export default function Options() {


// const { questions, answer } = useGame()
  
//   const hasAnswered = answer !== null;
//   return (
//     <div className="options">
//       {questions.options.map((option, index) => (
//         <button
//           className={`btn btn-option ${index === answer ? 'answer':''}
//           ${hasAnswered ? index === questions.correctOption ? 'correct' : 'wrong' : '' } `}
//           onClick={() => dispatch({ type: "newAnswer", payload: index })}
//           key={option}
//           disabled={hasAnswered}
//         >
//           {option}
//         </button>
       
//       ))}
//      {/* { hasAnswered && <button className='btn btn-ui' onClick={()=> dispatch({type:'nextQ'})} >next</button>}//anthor solution but the design not the same */}
//     </div>
//   );
// }


import React from "react";
import { useGame } from "../context/GameContext";
  
export default function Options() {
  const {questions,answer,index,handleNewAnswer} = useGame()
      const question = questions[index]
    const isAnswered = answer !==null
      return (
    <div className="options">
   
   {
    question.options.map((option,indexOfOption)=>
    <button key={indexOfOption}
    className={`btn-option btn ${indexOfOption === answer ? 'answer': ''} 
    ${isAnswered? indexOfOption === question.correctOption ? 'correct' : 'wrong' :'' }
    `}
    disabled={isAnswered}
    onClick={()=>handleNewAnswer(indexOfOption)}
    >
      {option}
    </button>
    )


   }
   
    
     {/* { hasAnswered && <button className='btn btn-ui' onClick={()=> dispatch({type:'nextQ'})} >next</button>}//anthor solution but the design not the same */}
    </div>
  );
}
