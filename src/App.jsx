import React from 'react'
import Header from './components/Header/Header'
import Cards from './companets/Cards/Cards'
import Button from './Compenets/Button/Button'
import Footer from './Companet/Footr/Footer'

function App() {
  return (
    <div>
      <Header/>
      <Cards ism="Omadbek" age="15" kasb="Dasturchi"/>
      <Button matn="click"/>
      <Footer/>
    </div>
  )
}

export default App