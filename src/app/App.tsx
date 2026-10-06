import '../css/app.css'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './screens/HomePage'
import ProductPage from './screens/ProductPage'


function App() {
  const isHome: boolean=true;
  return (
    <>
     <Header />
     {isHome ? <HomePage />: <ProductPage />}
     <Footer />
    </>
  )
}

export default App
