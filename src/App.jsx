import { useContext, useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/navbar'
import { Outlet } from 'react-router-dom'
import { ThemeContext } from './ThemeProvider'



  






function App() {
  // const [count, setCount] = useState(0)
  
  const{dark,setDark}=useContext(ThemeContext);
  
  // Initialize cart from localStorage or empty array
  const [cartItems,setCartItems]=useState(() => {
    const savedCart = localStorage.getItem('shopkart-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('shopkart-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product){
    console.log("Adding",product);
    setCartItems([...cartItems,product])
    alert("product is added to cart");
  }

  function removeFromcart(index){
    const updatedCart=cartItems.filter((item,i) =>i !== index);
    setCartItems(updatedCart);
  }
  return (
    <>

      <div className={dark? "dark":"light"}>
      <Navbar cartCount={cartItems.length}/>
      <Outlet context={{cartItems,addToCart,removeFromcart}}/>
      
      </div>
   
      
      
      
    </>
  )
}

export default App
