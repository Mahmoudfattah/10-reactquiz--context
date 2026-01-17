import { createContext, useContext, useEffect, useReducer } from "react";

const intialStates = {
  questions: [],
  status: "loading",
  points: 0,
  index: 0,
  answer: null,
  secondsRemining: null,
  highScore: 0,
};

const SECS_PER_QUSTION = 30;

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    case "start":
      return {
        ...state,
        status: "active",
        secondsRemining: state.questions.length * SECS_PER_QUSTION,
      };
    case "newAnswer":
      const question = state.questions.at(state.index);
      const IsCorrect = action.payload === question.correctOption;
      return {
        ...state,
        answer: action.payload,
        points: IsCorrect ? state.points + question.points : state.points,
      };
    case "nextQ":
      return {
        ...state,
        answer: null,
        index: state.index + 1,
      };
    case "finish":
      return {
        ...state,
         status: "finish",
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      };

    case "tick":
      return {
        ...state,
        secondsRemining: state.secondsRemining - 1,
        status: state.secondsRemining === 0 ? "finish" : state.status,
      };
    case "reset":
      return {
        ...intialStates, // نبدأ من الحالة الابتدائية
        questions: state.questions, // نحافظ على الأسئلة الموجودة
        status: "ready",
        highScore: state.highScore,
      };
    default:
      throw new Error("unkwon action");
  }
}

const GameContext = createContext();

function GameProvider({ children }) {
  const [
    { questions, status, points, index, answer, secondsRemining, highScore },
    dispatch,
  ] = useReducer(reducer, intialStates);

  const number = questions.length;
  const maxResult = questions.reduce((prev, acc) => {
    return prev + acc.points;
  }, 0);

  function handleStarGame() {
    dispatch({ type: "start" });
  }

  function handleNewAnswer(indexPayload) {
    dispatch({ type: "newAnswer", payload: indexPayload });
  }
  function tickFunction() {
    dispatch({ type: "tick" });
  }
  function NextQ() {
    dispatch({ type: "nextQ" });
  }
  function Finish() {
    dispatch({ type: "finish" });
  }
  function Reset() {
    dispatch({ type: "reset" });
  }

  useEffect(function () {
    fetch(`http://localhost:9000/questions`)
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch(() => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <GameContext.Provider
      value={{
        status,
        questions,
        handleStarGame,
        number,
        points,
        index,
        answer,
        secondsRemining,
        maxResult,
        handleNewAnswer,
        tickFunction,
        NextQ,
        highScore,
        Finish,
        Reset,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

function useGame() {
  const context = useContext(GameContext);
  if (context === undefined)
    throw new Error("useGame was used outside of the GameProvider");
  return context;
}

export { useGame, GameProvider };
