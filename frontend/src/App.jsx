import { useState } from 'react'
import axios from 'axios'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [jokes,setjoke] = useState([])
  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>{
      setjoke(response.data);
    })
    .catch((error)=>{
      console.log(error);
    })
  })
  return (
    <>
      <h1>Jokes ki pathsala</h1>
      <p>Jokes:{jokes.length}</p>
      
      {
        jokes.map((jokes,index)=>(
          <div key={jokes.id}>
            <p>{jokes.joke}</p>
            
          </div>
        ))
      }
    </>
  )
}

export default App
