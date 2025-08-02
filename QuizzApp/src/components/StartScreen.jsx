import React, { useState } from 'react'
import { sendname } from '../../apicalls'
import Error from './Error';

function StartScreen({QuestionNum,username,setusername,setloading,settimeremaining,secperquestion}) {
    const [error,seterror]=useState(null)
   async function SubmitUsername(){
       try {
    let res = await sendname(username);
    console.log(res);
    setloading("active");
    localStorage.setItem("username",username)
    settimeremaining(secperquestion*QuestionNum)
    seterror(null); 
  } catch (err) {
    
    if (err.response && err.response.data && err.response.data.error) {
      seterror(err.response.data.error);
    } else {
      seterror("An unexpected error occurred");
    }
  }
    }
  return (
    <div className='start'>
        <h2>Welcome to the React Quizz!!</h2>
        <h3>{QuestionNum} questions to test your fluency</h3>
        {error && <Error error={error}/>}
        <input 
        placeholder='Enter username'
        className='btn btn-ui'
        value={username}
        onChange={(e)=>{setusername(e.target.value)}}
        style={{marginBottom:"20px",textTransform:"uppercase"}}
        />
        <button className='btn btn-ui'onClick={SubmitUsername} disabled={username===""}>Let's start</button>

    </div>
  )
}

export default StartScreen