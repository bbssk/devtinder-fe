import { BrowserRouter, Route, Routes } from "react-router-dom"
import Body from "./Body"
import Login from "./Login"
import Feed from "./Feed"
import { Profile } from "./Profile"
import { Provider } from "react-redux"
import appStore from "./utils/appStore"


function App() {

  return (
    <>
      {/* <h1>Hello World</h1> */}
      {/* use css from tailwind */}
      {/* <h1 className="text-3xl font-bold underline">Hello World</h1> */}
      <Provider store={appStore}>
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Body></Body>}>
              <Route path="/" element={<Feed />}></Route>
              <Route path="/login" element={<Login />}></Route>
              <Route path="/profile" element={<Profile />}></Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
      
    </>
  )
}

export default App
