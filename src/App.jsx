import { BrowserRouter, Route, Routes } from "react-router-dom"
import NavBar from "./NavBar"


function App() {

  return (
    <>
      {/* <h1>Hello World</h1> */}
      {/* use css from tailwind */}
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<div>Base Page</div>}></Route>
          <Route path="/login" element={<div>Login Page</div>}></Route>
          <Route path="/test" element={<div>Test Page</div>}></Route>
        </Routes>
      </BrowserRouter>
      <h1 className="text-3xl font-bold underline">Hello World</h1>
      <NavBar></NavBar>

    </>
  )
}

export default App
