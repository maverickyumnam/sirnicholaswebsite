import React from 'react'
import Name from '../components/Name'
import Age from '../components/Age'
import Operator from '../components/Operator' 
import { useState } from 'react'
import './styles.css';

const App = () => {
  const [word,setWord] = useState("");
  const [result, setResult] = useState(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const handleSearch=async (e) => {
    e.preventDefault();
    if (!word.trim()) return;
  setLoading(true);
  setError("");
  setResult(null);
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/dictionary/${encodeURIComponent(word.trim())}`);
    if(!response.ok){
      if(response.status === 404)
        throw new Error("Word not found in the dictionary");
      
      throw new Error("Khngdaba error")
}
  const data = await response.json();  
  setResult(data);
  }
  catch (error){
    setError(error.message);

  }
  
  finally{
    setLoading(false)
  }

  }  
  return (
    <div className = 'container'>
      <h1>Dictionary</h1>
      <form onSubmit={handleSearch}> 
        <input type="text" 
        placeholder='Enter a word'
        onChange={(e) => setWord(e.target.value)}
        autoFocus 
        />
        <div className='search'>
        <button type='submit' className ='button'>Search</button>
        </div>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {
        result &&(
          <div className='result'>
            <h2>{result.word}</h2>
            <p>{result.meaning}</p>
          </div>
          )
      }
    </div>
  )
  }
  


export default App