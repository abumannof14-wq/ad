import { useState } from 'react'
import Dis from "./components/Distibuted"
import Idk from "./components/Idk"
import Footer from "./components/Footer"
import Nav from './components/Nav'
import Header from './components/Header'
import KeyCapabilities from './components/KeyCapabilities'

function App() {
  return (
    <>
      <Nav />
      <Header />
      <div>
        <Dis />
        <Idk />
        <KeyCapabilities />
      </div>
      <Footer />
    </>
  )
}

export default App