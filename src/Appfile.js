import Navbar from "./Components/navbar"
import Searchbar from "./Components/search"
import Perfumelist from "./Components/product"
import About from "./Components/about"
import Footer from "./Components/footer"


function App() {
  
  return(
  <div>
    <Navbar></Navbar>
    <Searchbar></Searchbar>
    <Perfumelist></Perfumelist>
    <About></About>
    <Footer></Footer>
  </div>
  
  )

}

  export default App