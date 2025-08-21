import React from "react"
import { decodeHTML } from 'entities';
import clsx from "clsx"


export default function QuizPage(){ 
    const [questions, setQuestions] = React.useState([])
    const [checkAnswers, setCheckAnswers] = React.useState(false)
    const [isChecked, setIsChecked] = React.useState([])
    const [gameNo, setGameNo] = React.useState(1)
    const [loading, setLoading] = React.useState(true)

    let optionsSelected = questions.filter(item => item.user_selection !== "").length
    let score = questions.filter(item => item.user_selection === item.correct_answer).length
   

    React.useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=5&difficulty=medium&type=multiple")
        .then(res => res.json())
        .then(json =>{
            let newQuestions = []
            let Questions = json.results
            
            Questions.map(item => {
                newQuestions.push({
                    question: item.question,
                    options: [...item.incorrect_answers, item.correct_answer],
                    correct_answer: item.correct_answer,
                    user_selection:""
                })
            })
            for(let item of newQuestions){
                for(let i = item.options.length - 1; i>0; i--){
                    const j = Math.floor(Math.random() * (i + 1));
                    [item.options[j], item.options[i]] = [item.options[i], item.options[j]]
                }
            

            setQuestions(newQuestions);
            setloading(false)
            }
        })
        
    }, [gameNo])


    function checkHandler(){
       optionsSelected === 5 ?
        setCheckAnswers(true)
       : alert("Please answer all questions")

    }

    function handleNewGame(){
        setloading(true)
        setCheckAnswers(false)
        setIsChecked([])
        setGameNo(prev => ++prev)
       
    }
    function setloading(){
        return setLoading(prev=> !prev)
    }
    

    return <>
      {!loading ? (<div className = "Quiz-Container">
            {
            questions.map((item, index) =>
            <div className = "Question-Container" key = {index}>
                <h2 className = "Question">
                    
                    {decodeHTML(item.question)}
                    
                    </h2>
                <div className = "Option-Container">
                        {item.options.map(option => <>
                        
                            <input className ="Option" id = {option} type = "radio" 
                            key = {option}
                            name = {index}
                            value = {option}
                            disabled = {checkAnswers ? true : false}
                            onChange = {
                                (e) => {
                                    setQuestions(prev => prev.map(i => i.question === item.question ? {...i, user_selection: e.target.value} : i ));
                                }
                            }
                            />
                                <label htmlFor = {option} 
                            className = {
                                clsx({
                                "optionLabel": true,
                                "Unselected-WrongOption": checkAnswers && option !== item.correct_answer && item.user_selection !== option,
                                "Correct-Answer": option === item.correct_answer && checkAnswers,
                                "Incorrect-Answer": option !== item.correct_answer && checkAnswers && item.user_selection === option
                            })}>

                                {decodeHTML(option)}

                            </label>
                        </>)}
                </div>
            </div>
            )}
            {!checkAnswers && questions.length> 0 && !loading ?<button className = "Check-Answer" onClick = {checkHandler}>Check Answer</button>: !loading?
            <div className = "Endgame-Container">
                <h1 className = "score">
              You scored {score}/5 correct answers.  
             </h1>
             <button className = "New-Game" onClick = {handleNewGame}>new Game</button>
             </div>:null
             }
        </div> ) : <h1 className = "Loading"> 🖕 LOADING 🖕</h1>}
    </>
} 