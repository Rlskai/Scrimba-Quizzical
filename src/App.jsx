
import './App.css'
import StartPage from "./StartPage.jsx"
import QuizPage from "./QuizPage.jsx"
import React from "react"

function App() {
  const [StartGame, setStartGame] = React.useState(false)
  


  function handleStart(){
    setStartGame(true)
  }

  return (
      <main className = "Game-Container">
        <section className = "top-right-blob"/>
        <div className = "bottom-left-blob"/>
        {!StartGame ? <StartPage handleStart={handleStart} /> : <QuizPage/>}
      </main>
  )
}

export default App
