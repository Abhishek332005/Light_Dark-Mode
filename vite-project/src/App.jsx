import React , {useState, useEffect} from 'react'

function App() {

const[theme, setTheme] = useState('light')

useEffect (()=>{
  document.body.className = theme
},[theme])

const toggleTheme =() =>{
  setTheme(prevTheme => (prevTheme === 'light' ? 'dark' :'light'))
}


  return ( 
    <>
    <div style = {{
      color: theme === 'light' ? 'black': 'white',
      backgroundColor: theme === 'light' ? 'white' :'black',
      height: '100vh',
      paddingTop: '50px',
      textAlign:'center'

    }}>
     <h1>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</h1>
     <button onClick= {toggleTheme}>
      Switch to {theme === 'light' ? 'Dark': 'Light'} Mode
     </button>
    </div>
    </>
   );
}

export default App;