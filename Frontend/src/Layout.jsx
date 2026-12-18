import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="flex h-screen">

    {/* Sidebar */}
    <div className="w-64 bg-white border-r overflow-y-auto">
      <Sidebar />
    </div>

    {/* Main */}
    <div className="flex flex-col w-full">

      {/* Header */}
      <div className="h-16 border-b bg-white sticky top-0 z-10">
        <Header />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 overflow-y-auto  p-6 bg-gray-100 relative"> 
        <Outlet />
      </div>

    </div>
  </div>
  )
}

export default Layout