import Dashboard from "./components/Dashboard"
import Footer from "./components/pages/CMS/Footer"
import Header from "./components/pages/CMS/Header"
import Hero from "./components/pages/CMS/Hero"
import TopCategory from "./components/pages/CMS/TopCategory"
import Coupan from "./components/pages/Coupan"
import Add from "./components/pages/Page/Add"
import All from "./components/pages/Page/All"
import AddProduct from "./components/pages/Posts/AddProduct"
import AllProducts from "./components/pages/Posts/AllProducts"
import Products from "./components/pages/Posts/Products"
import ProductAdd from "./components/pages/Products/ProductAdd"
import ProductAll from "./components/pages/Products/ProductAll"
import ProductBrand from "./components/pages/Products/ProductBrand"

import ProductCategory from "./components/pages/Products/ProductCategory"
import General from "./components/pages/Setting/General"
import Media from "./components/pages/Setting/Media"
import AddUsers from "./components/pages/Users/AddUsers"
import AllUsers from "./components/pages/Users/AllUsers"
import VideoAll from "./components/pages/Video/All"
import VideoAdd from "./components/pages/Video/Add"
import Layout from "./Layout"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Orders from "./components/pages/Orders"
import Payment from "./components/pages/E-Commerce/Payment"
import Email from "./components/pages/E-Commerce/Email"
import Account from "./components/pages/E-Commerce/Account"
import Visibility from "./components/pages/E-Commerce/Visibility"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to /admin */}
        <Route path="/" element={<Navigate to="/admin" replace />} />

        {/* Admin layout */}
        <Route path="/admin" element={<Layout />}>
          {/* Default admin page */}
          <Route index element={<Dashboard />} />
          <Route path="post/all/" element={< AddProduct />} />
          <Route path="post/add/" element={< AllProducts/>} />
          <Route path="post/category/" element={<Products />} />
          <Route path="page/add/" element={<Add/>} />
          <Route path="page/all/" element={<All/>} />
          <Route path="products/all/" element={<ProductAll/>} />
          <Route path="products/add/" element={<ProductAdd/>} />
          <Route path="products/category/" element={<ProductCategory/>} />
          <Route path="products/brand/" element={<ProductBrand/>} />
          <Route path="coupon/" element={<Coupan/>} />
          <Route path="order/" element={<Orders/>} />
          <Route path="cms/hero/" element={<Hero/>} />
          <Route path="cms/top-category/" element={<TopCategory/>} />
          <Route path="cms/header/" element={<Header/>} />
          <Route path="cms/footer/" element={<Footer/>} />
          <Route path="setting/general/" element={<General/>} />
          <Route path="setting/media/" element={<Media/>} />
          <Route path="users/add/" element={<AddUsers/>} />
          <Route path="users/all/" element={<AllUsers/>} />
          <Route path="video/all/" element={<VideoAll/>} />
          <Route path="video/add/" element={<VideoAdd/>} />
          <Route path="e-commerce/payment/" element={<Payment/>} />
          <Route path="e-commerce/email/" element={<Email/>} />
          <Route path="e-commerce/account-privacy/" element={<Account/>} />
          <Route path="e-commerce/visibility/" element={<Visibility/>} />

        </Route>
      
      </Routes>
    
    </BrowserRouter>
  )
}

export default App
