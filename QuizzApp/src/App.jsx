import { useEffect, useState } from 'react'
import Header from './components/Header'
import Loader from './components/Loader'
import Main from './components/Main'
import Error from './components/Error'
import StartScreen from './components/StartScreen'
import Question from './components/Question'
import { getquizz, submitquiz } from '../apicalls'
import NextButton from './components/NextButton'
import FinishedScreen from './components/FinishedScreen'
import Progress from './components/Progress'
import Footer from './components/Footer'
import Timer from './components/Timer'

function App() {
 const[loading,setloading]=useState("loading")
 const[error,seterror]=useState(null)
 const[questions,setquestion]=useState([])
 const[username,setusername]=useState("")
 const[questionindex,setquestionindex]=useState(0)
 const[selectedoption,setslectedoption]=useState(null)
 const[correctanswer,setcorrectanswer]=useState(null)
 const[studentscore,setstudentscore]=useState(0)
const[timeremaining,settimeremaining]=useState(null)
const secperquestion=10;
 const QuestionNum=questions.length
  const quizTotalScore=QuestionNum*5
function reload(){
  setloading("finished")
}
async function SubmitQuiz(updatedscore) {
  const StudentDetail={
  username:username,score:updatedscore
}  
  let res=await submitquiz(StudentDetail)
  console.log(res.data)
  
}
async function fetchquestions(){
  if(localStorage.getItem("username")){
    return reload()
  }
   let res=await getquizz() 
    let d=res.data
    setquestion(d)
    setloading("ready")
  }

 useEffect(()=>{fetchquestions()},[])
  // warning not to reload the page or refresh the browser
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = ""; // Required for some browsers to display the warning
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);
  return (
    <div className="app">
    <>
      <Header/>
        <h4>Score:{studentscore}</h4>
      <Main>
        {loading==="loading"&&<Loader/>}
        {error && <Error error={error}/>}
        {loading==="ready"&&<StartScreen username={username} setusername={setusername} QuestionNum={QuestionNum} setloading={setloading}
         settimeremaining={settimeremaining} secperquestion={secperquestion}/>}
        </Main>
      {loading=="active" && 
      <>
      <Progress
      QuestionNum={QuestionNum} 
      questionIndex={questionindex} 
      username={username} 
      />
        <Question 
          question={questions[questionindex]} 
          selectedoption={selectedoption} 
          setselectedoption={setslectedoption}
          setcorrectanswer={setcorrectanswer} // fixed spelling
        />
        <Footer>
          <Timer timeremaining={timeremaining} settimeremaining={settimeremaining} 
          setloading={setloading} SubmitQuiz={SubmitQuiz} studentscore={studentscore} />
        </Footer>
        </>
      }
      {loading==="active" &&(
      <NextButton selectedoption={selectedoption} 
      setquestionindex={setquestionindex} 
      setslectedoption={setslectedoption}
       QuestionNum={QuestionNum}
       questionindex={questionindex}
       setstudentscore={setstudentscore}
       correctanswer={correctanswer}
       setloading={setloading}
       studentscore={studentscore}
       SubmitQuiz={SubmitQuiz}/>
       )}
       {loading =="finished" && <FinishedScreen 
      studentscore={studentscore} 
       quizTotalScore={quizTotalScore}
        setloading={setloading}
        setstudentscore={setstudentscore}
        setslectedoption={setslectedoption}
        setquestionindex={setquestionindex}
        setcorrectanswer={setcorrectanswer}
        setusername={setusername}
        />}
    </>
    </div>
  )
}

export default App
