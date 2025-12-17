import { useEffect, useState } from 'react';
import './App.css'
// import axios from 'axios';

function App() {
  const [state, setState] = useState(0);
  const [data, setData] = useState([]);

  let num = 50;
  const plus = () => {
    num++;
    console.log(num);
    setState(prev => prev + 1);
  }

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((data) => setData(data))
    .catch((e) => console.log(e))
  }, []);

  return (
    <div>
      <h1>Состояние:</h1>
      <p>Статичное: 0</p>
      <p>Динамическое: {num}</p>
      <p>{state}</p>
      <button onClick={plus}>plus</button>
      <button>minus</button>

      {
        data?.map((user) => (
          <div key={user.id}>
            <h1>Username: {user.name}</h1>
            <h1>email: {user.email}</h1>
          </div>
        ))
      }
    </div>
  )
}

export default App
