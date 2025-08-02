import React from 'react'

function NextButton({selectedoption,setquestionindex,setslectedoption,QuestionNum,questionindex,setstudentscore,correctanswer,setloading,SubmitQuiz,studentscore}) {
    if(selectedoption==null)return null
    function nexquestion(){
        if(selectedoption==correctanswer){
            setstudentscore(curr=>curr+5);
        }
        setslectedoption(null);

        setquestionindex(curr=>curr+1)
    }
     function submitquiz() {
        setloading("finished");
        let updatedscore = studentscore;
        if (selectedoption == correctanswer) {
          updatedscore = studentscore + 5;
          setstudentscore(updatedscore);
        }
        SubmitQuiz(updatedscore);
        setslectedoption(null);
      }
    if(questionindex==QuestionNum-1){
        return(
            <div>
        <button className='btn btn-ui'onClick={submitquiz}>Finish Test

        </button>
    </div>

        )
    }
   
  return (
    <div>
        <button className='btn btn-ui' onClick={nexquestion}>Next

        </button>
    </div>
  )
}

export default NextButton