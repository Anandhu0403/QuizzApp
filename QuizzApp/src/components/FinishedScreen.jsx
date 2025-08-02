import React from 'react'

function FinishedScreen({
  quizTotalScore,
  studentscore,
  setloading,
  setcorrectanswer,
  setstudentscore,
  setslectedoption,
  setquestionindex,
  setusername,

}) {
  function restart(){
    setloading("ready")
    setquestionindex(0)
    setslectedoption(null)
    setcorrectanswer(null)
    setstudentscore(0)
    setusername(null)
    localStorage.removeItem("username")

  }
const quizzpercentage = quizTotalScore > 0 ? Math.round((studentscore / quizTotalScore) * 100) : 0;
const username=localStorage.getItem("username")
  return (
    <div>
          <p className="result">
        Hi{" "}
        <span style={{ textTransform: "uppercase" }}>{username}</span>, you
        scored <strong>{studentscore}</strong> out of {quizTotalScore} (
   {quizzpercentage} %)
      </p>
      <p className="highscore">(HighScore: {studentscore} points)</p>

      <button className="btn btn-ui" onClick={restart}>Restart Quiz</button>
    </div>
  )
}

export default FinishedScreen