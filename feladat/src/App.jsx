import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const interval = useRef(null)
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [postIndex, setPostIndex] = useState(0);

  // --- GOMB ESEMÉNYEK ---
  useEffect(() => {
    const startButton = document.querySelector('button:nth-of-type(1)');
    const stopButton = document.querySelector('button:nth-of-type(2)');
    const clearButton = document.querySelector('button:nth-of-type(3)');

    const startTimer = () => {
      if (interval.current === null) {
        interval.current = setInterval(() => {
          setCount(count => count + 1)
        }, 1000)
      }
    }

    const stopTimer = () => {
      clearInterval(interval.current)
      interval.current = null
    }

    const clearTimer = () => {
      setCount(0)
    }

    startButton.addEventListener('click', startTimer)
    stopButton.addEventListener('click', stopTimer)
    clearButton.addEventListener('click', clearTimer)

    // takarítás
    return () => {
      startButton.removeEventListener('click', startTimer)
      stopButton.removeEventListener('click', stopTimer)
      clearButton.removeEventListener('click', clearTimer)
    }

    return () => {
      clearInterval(interval.current)
    }

  }, [])

  //figyeljük az input mező változását és tároljuk localStorage-ban
  useEffect(() => {
    const inputField = document.querySelector('input[type="number"]');

    const handleInputChange = (event) => {
      localStorage.setItem('inputValue', event.target.value);
      console.log('Input érték mentve:', event.target.value);
    }

    inputField.addEventListener('input', handleInputChange);

    // betöltéskor állítsuk be az input mező értékét a localStorage-ból
    const savedValue = localStorage.getItem('inputValue');
    if (savedValue) {
      inputField.value = savedValue;
      console.log('Betöltött érték:', savedValue);
    }

    // takarítás
    return () => {
      inputField.removeEventListener('input', handleInputChange);
    }
  }, [])


// Az API hívás ChatGPT kompletten, így már látom, hogy kell!
useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/comments",
          { signal }
        );

        if (!response.ok) {
          throw new Error("Hálózati hiba történt.");
        }

        const json = await response.json();
        setData(json);

      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    // Cleanup → ha a komponens eltűnik, megszakítjuk a fetch-et
    return () => {
      controller.abort();
    };
  }, []);


  return (
    <>
    <div id="app">
      <div>{count} másodperc</div>
      <button>Start</button>
      <button>Stop</button>
      <button>Clear</button>
      <input  type="number" value={postIndex} onChange={e => setPostIndex(Number(e.target.value))}/>
    </div>
        <div>
      <h1>API adatok:</h1>
      <ul>
        {data[postIndex] && (
          <li key={data[postIndex].id}>
            Poszt név: {data[postIndex].name} <br />
            Email: {data[postIndex].email} <br />
            Poszt: {data[postIndex].body}
          </li>
       )}
     </ul>
    </div>
    </>
  )
}

export default App

