import React from 'react'

function Progress({username,QuestionNum,questionIndex}) {
  return (
    <div>
         <header className="progress">
      <progress max={QuestionNum} value={questionIndex + 1} />
      <p>
        Question <strong>{questionIndex + 1}</strong> / {QuestionNum}
      </p>

      <p>
        Hi, <strong style={{ textTransform: "uppercase" }}>{username}</strong>
      </p>
    </header>

    </div>
  )
}

export default Progress