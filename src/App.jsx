import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'
import logo2 from './assets/logo2.png'
import sun from './assets/sun.png'
import search from './assets/search.png'
import search2 from './assets/search2.png'
import moon from './assets/moon.png'
import students from './assets/student.json'

function StudentCard(props) {
  const [darkMode, setDarkMode] = useState(false)
  return (
    <div className="student-card">

      <div className="card">
        <img src={props.image} alt={props.name} />
      </div>

      <div className="details">
        <h3>{props.name}</h3>
        <p>{props.course}</p>
        <p>{props.role}</p>
        <p>{props.batch}</p>
      </div>

      <div className='search-box'>
        <button className="search"
        onClick={() => alert(`Student name: ${props.name}\nCourse: ${props.course}\nBatch :${props.batch}`)}>
          <img src={darkMode ? search2 : search} alt="Toggle dark mode" />
          </button></div>

    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

return (
  <>

    <div className={`b1 ${darkMode ? 'dark-mode' : ''}`}>

      <div className="b11">
        <div className="logo">
          <img  src={darkMode ? logo2 : logo} alt="Toggle dark mode" />
        </div>
        <div className="tbox">
          <h1 className="title">STUDENT PROFILES</h1>
        </div>
        <div className="sm">
          <button className="dark" onClick={() => setDarkMode(!darkMode)}>
            <img src={darkMode ? moon: sun} alt="Toggle dark mode" />
          </button>
        </div>
      </div>

      <div className="b12">

        <div className="b21">
          <h2>Batch:-</h2>
          <select className="batch">
            <option value="all">All</option>
            <option value="year">2026-27</option>
          </select>
          <h2>Branch:-</h2>
          <select className="branch">
            <option value="all">All</option>
            <option value="frountend Developer">frountend Developer</option>
            <option value="backend Developer">backend Developer</option>
            <option value="cloud">Cloud</option>
          </select>
        </div>
        
        <div className="b22">
          
          <div className="b3">
            {students.map((student) => (
              <StudentCard
              key={student.id}
              image={student.image}
              name={student.name}
              course={student.course}
              role={student.role}
              batch={student.batch}
    />
  ))}
</div>
        </div>
      </div>
    </div>
    

  </>
)

}

export default App

/*

    <>
      <section id="center">
        <div classNameName="hero">
          <img src={heroImg} classNameName="base" width="170" height="179" alt="" />
          <img src={reactLogo} classNameName="framework" alt="React logo" />
          <img src={viteLogo} classNameName="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          classNameName="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div classNameName="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg classNameName="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img classNameName="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img classNameName="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg classNameName="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  classNameName="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  classNameName="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  classNameName="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  classNameName="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div classNameName="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}
  */

