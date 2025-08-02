import axios from "axios"


export async function getquizz(params) {
    return await axios.get(`http://127.0.0.1:8000/questions`)
    
}
export async function sendname(username) {
    return await axios.post(`http://127.0.0.1:8000/has_taken_quizz`,{username})
    
}
export async function submitquiz(data) {
    return await axios.post(`http://127.0.0.1:8000/submit_quiz`,data)
    
}