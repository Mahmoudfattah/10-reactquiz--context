// import React from "react";
// import Options from "./Options";

// export default function Questions({ questions, dispatch, answer }) {
//   // console.log(questions);

//   return (
//     <>
//       <h4>{questions.question} </h4>
//       <Options questions={questions} dispatch={dispatch} answer={answer} />
//       {/* <button >test</button> */}
//     </>
//   );
// }

import React from "react";
import Options from "./Options";
import { useGame } from "../context/GameContext";

export default function Questions() {

   const {questions,index} = useGame()
   const question = questions[index]
    //  console.log(questions);
  return (
    <>
      <h4>{question.question} </h4>
      <Options />
      {/* <button >test</button> */}
    </>
  );
}

