import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home/Home"
import Shop from "./pages/Shop/Shop"
import Cart from "./pages/Cart/Cart"
import NavBar from "./components/Navbar/Navbar";

function App(){

  const [cartItems, setCartItems] = useState([]);

  const addItem = (product) => {
    if(!cartItems.some((item) => item.id === product.id)){
      setCartItems([...cartItems, {...product, quantity: 1}]);
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id 
          ? { ...item, quantity: item.quantity + 1}
          : item
        )
      )
    }
  }

  const adjustQuantity = (productId, amount) => {
    setCartItems(
      cartItems.map((item) => 
        item.id === productId
        ? { ...item, quantity: item.quantity + amount}
        : item
      )
      .filter((item) => item.quantity > 0)
    )
  }

  const removeItem = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId))
  }

  return(
    <BrowserRouter>
        <NavBar cartItems ={cartItems} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop addItem={addItem}/>} />
          <Route path="/cart" element={<Cart cartItems={cartItems} removeItem={removeItem} adjustQuantity={adjustQuantity}/>} />
        </Routes>
      
    </BrowserRouter>
  )
}

export default App