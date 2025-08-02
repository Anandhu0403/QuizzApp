import React from 'react'

function OptionContainer({question,setselectedoption,selectedoption,setcorrectanswer}) {
    const options=question.options
    function selectAnswer(index,option){
        setselectedoption(index)
        if(option.is_correct ==true){
            setcorrectanswer(index)
        }
    }
  return (
    <div className="options">
      {options.map((option, index) => (
        <button
          key={option.id}
          className={`btn btn-option ${
            selectedoption === index ? "answer correct" : ""
          } `}
          onClick={() => selectAnswer(index, option)}
        >
          {option.option}
        </button>
      ))}
    </div>
  );
};
export default OptionContainer