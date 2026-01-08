import { Greeting } from './components/greeting/greeting'
import { Header } from './components/header/header'
import { Footer } from './components/footer/footer'

function App() {
  

  return (
    <div>
      <Header text='Props er cool (siger Kasper)' />
      <Greeting text='Hej godt nytår'/>
      <Greeting text='Jeg hedder Greta'/>
      <Greeting text='jeg er ved at uddanne mig som webudvikler'/>
      <Footer />
   </div>
  )
}

export default App
