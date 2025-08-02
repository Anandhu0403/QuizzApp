import React from 'react'
import OptionContainer from './OptionContainer'

function Question({question,setselectedoption,selectedoption,setcorrectanswer}) {
  if (!question) return <div>No question available.</div>; // <-- guard added
  return (
    <div>
        <h4>Question{question.question}</h4>
     <OptionContainer 
     question={question}
      selectedoption={selectedoption}
       setselectedoption={setselectedoption}
       setcorrectanswer={setcorrectanswer}
       />
    </div>
  )
}

export default Question