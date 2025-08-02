import React, { useEffect } from 'react'
import { submitquiz } from '../../apicalls'

function Timer({timeremaining,settimeremaining,setloading,studentscore,SubmitQuiz}) {

    useEffect(function(){
        const id=setInterval(function(){
            settimeremaining(curr=>curr-1)
        },1000)
        return ()=>clearInterval(id)
    },[])
    if (timeremaining==0){
        setloading("finished")
        
        SubmitQuiz(studentscore)
        
    }
  return (
    <div className='timer'>{"00"}:{timeremaining}
        
    </div>
  )
}

export default Timer