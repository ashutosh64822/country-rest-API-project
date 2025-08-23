import { Suspense } from 'react'
import './App.css'
import Countries from './components/mainBody/countries/Countries'
import Nav from './components/nav/Nav'
import Footer from './components/footer/Footer'

const fetchPromise = fetch('https://countriesnow.space/api/v0.1/countries/flag/images')
  .then(res => res.json())

function App() {

  return (
    <>
      <Nav></Nav>
      <Suspense fallback={<h1>Loading...❤️</h1>}>

        <Countries fetchPromise={fetchPromise}></Countries>
      </Suspense>
      <Footer></Footer>
    </>
  )
}

export default App
