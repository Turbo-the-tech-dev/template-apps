import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

function HomePage() {
  return (
    <div className="home">
      <h1>Web Application</h1>
      <p>Welcome to the main web app.</p>
    </div>
  )
}

export default App
