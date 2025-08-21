export default function StartPage(props){
    return <>
        <h1 className = "Quizzical">
            Quizzical
        </h1>
        <p className = "Quizzical-description">
            Test your knowledge
        </p>
        <button onClick = {props.handleStart} className = "Start-Quiz">
            Start Quiz
        </button>
    </>
}