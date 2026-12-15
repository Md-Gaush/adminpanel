import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdOutlineAddPhotoAlternate,
  MdReportGmailerrorred,
} from "react-icons/md";
import { LuShoppingCart } from "react-icons/lu";
import { FaLayerGroup } from "react-icons/fa";
import { IoCube } from "react-icons/io5";
import { BsFolderPlus } from "react-icons/bs";
import { FiUsers } from "react-icons/fi";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isPostActive = location?.pathname?.startsWith("/admin/post/");
  const isPageActive = location?.pathname?.startsWith("/admin/page/");
  const isProductsActive = location?.pathname?.startsWith("/admin/products/");
  const isCmsActive = location?.pathname?.startsWith("/admin/cms/");
  const isSettingActive = location?.pathname?.startsWith("/admin/setting/");
  const isUserActive = location?.pathname?.startsWith("/admin/users/");
  const isVideoActive = location?.pathname?.startsWith("/admin/video/");
  const isEActive = location?.pathname?.startsWith("/admin/e-commerce/");

  const menuItem =
    "flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer transition";
 

  return (
    <div className="flex flex-col h-full   display ">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center gap-2 font-bold text-xl">
        <img
          src="https://img.freepik.com/premium-vector/ecommerce-logo-design_624194-151.jpg?w=2000"
          alt="logo"
          className="h-12 w-14 rounded-xl"
        />
        <span>E-Comm</span>
      </div>

      <hr />

      {/* MAIN */}
      <div className="mx-5 mt-2 space-y-2">
        <p className="text-xs text-gray-400">MAIN HOME</p>

        <NavLink
          end
          to="/admin"
          className={({ isActive }) =>
            `${menuItem} ${
              isActive
                ? "text-blue-500 bg-blue-50"
                : "text-gray-700 hover:text-blue-500"
            }`
          }
        >
          <MdOutlineDashboard className="text-2xl" />
          <span className="font-semibold">Dashboard</span>
        </NavLink>
      </div>

      {/* ALL PAGES */}
      <div className="mx-5 mt-6 space-y-2">
        <p className="text-xs text-gray-400 tracking-widest">ALL PAGE</p>

        <Accordion type="single" collapsible className="w-full space-y-0.5">
          {/* Post */}
          <AccordionItem value="ecommerce" className="border-none">
            <AccordionTrigger
              className={`px-2 rounded-lg ${
                isPostActive ? "bg-blue-200 text-blue-800 " : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <LuShoppingCart className="text-2xl" />
                <span className="font-semibold">Posts</span>
              </div>
            </AccordionTrigger>

            <AccordionContent className="mt-1">
              <ol className="ml-10 space-y-2 text-sm ">
                <NavLink
                  to="post/all/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-100 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li className="">Add</li>
                </NavLink>
                <NavLink
                  to="post/add/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>All</li>
                </NavLink>
                <NavLink
                  to="post/category/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Categories</li>
                </NavLink>
              </ol>
            </AccordionContent>
          </AccordionItem>

          {/* PAGES*/}
          <AccordionItem value="category" className="border-none">
            <AccordionTrigger
              className={`px-2 rounded-lg ${
                isPageActive ? "bg-blue-200 text-blue-800 " : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <FaLayerGroup className="text-2xl" />
                <span className="font-semibold">Pages</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="mt-1">
              <ol className="ml-10 space-y-1 ">
                <NavLink
                  to="page/all/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>All</li>
                </NavLink>

                <NavLink
                  to="page/add/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Add</li>
                </NavLink>
              </ol>
            </AccordionContent>
          </AccordionItem>

          {/* Products*/}
          <AccordionItem value="attributes" className="border-none">
            <AccordionTrigger
              className={`px-2 rounded-lg ${
                isProductsActive ? "bg-blue-200 text-blue-800" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <IoCube className="text-2xl" />
                <span className="font-semibold">Products</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="mt-2">
              <ol className="ml-10 space-y-2 text-sm">
                <NavLink
                  to="products/all/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>All Products</li>
                </NavLink>
                <NavLink
                  to="products/add/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Add Products</li>
                </NavLink>
                <NavLink
                  to="products/category/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Categories</li>
                </NavLink>
                <NavLink
                  to="products/brand/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Brands</li>
                </NavLink>
              </ol>
            </AccordionContent>
          </AccordionItem>

           {/* coupon */}
          <Accordion className="mx-2">
            <NavLink
              to="coupon"
              className={({ isActive }) =>
                `block p-3 rounded-xl cursor-pointer  ${
                  isActive ? "bg-blue-200 text-blue-600" : "hover:bg-blue-400"
                }`
              }
            >
              Coupon
            </NavLink>
          </Accordion>

          {/* CMS */}
          <AccordionItem value="order" className="border-none">
            <AccordionTrigger  className={`px-2 rounded-lg ${
                isCmsActive ? "bg-blue-200 text-blue-800" : ""
              }`}>
              <div className="flex items-center gap-2">
                <BsFolderPlus className="text-2xl" />
                <span className="font-semibold">CMS</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className='mt-1'>
              <ol className="ml-10 space-y-2 text-sm">
              <NavLink
                  to="cms/hero"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Hero</li>
                </NavLink>
             
                <NavLink
                  to="cms/top-category"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Top-Category</li>
                </NavLink>
                
                <NavLink
                  to="cms/header"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Header</li>
                </NavLink>
                <NavLink
                  to="cms/footer/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Footer</li>
                </NavLink>
            
              </ol>
            </AccordionContent>
          </AccordionItem>

          {/* Setting */}
          <AccordionItem value="setting" className="border-none">
            <AccordionTrigger className={`px-2 rounded-lg ${isSettingActive ? "bg-blue-200 text-blue-800" : ""}`}>
              <div className="flex items-center gap-2">
                <FiUsers className="text-2xl" />
                <span className="font-semibold">Setting</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className='mt-2'>
              <ol className="ml-10 space-y-2 text-sm">
              <NavLink
                  to="setting/general/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Genral</li>
                </NavLink>
                <NavLink
                  to="setting/media/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Media</li>
                </NavLink>
                
                
              </ol>
            </AccordionContent>
          </AccordionItem>

           {/* Users */}
          <AccordionItem value="users" className="border-none">
            <AccordionTrigger className={`px-2 rounded-lg ${isUserActive ? "bg-blue-200 text-blue-800" : ""}`}>
              <div className="flex items-center gap-2">
                <FiUsers className="text-2xl" />
                <span className="font-semibold">Users</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className='mt-2'>
              <ol className="ml-10 space-y-2 text-sm">
              <NavLink
                  to="users/all/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>All</li>
                </NavLink>
                <NavLink
                  to="users/add/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Add-New</li>
                </NavLink>
                
                
              </ol>
            </AccordionContent>
          </AccordionItem>

         {/* Video */}
         <AccordionItem value="video" className="border-none">
            <AccordionTrigger className={`px-2 rounded-lg ${isVideoActive ? "bg-blue-200 text-blue-800" : ""}`}>
              <div className="flex items-center gap-2">
                <FiUsers className="text-2xl" />
                <span className="font-semibold">Video</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className='mt-2'>
              <ol className="ml-10 space-y-2 text-sm">
              <NavLink
                  to="video/all/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>All</li>
                </NavLink>
                <NavLink
                  to="video/add/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Add-New</li>
                </NavLink>
                
                
              </ol>
            </AccordionContent>
          </AccordionItem>

             {/* Order */}
         <Accordion className="mx-2">
            <NavLink
              to="order"
              className={({ isActive }) =>
                `block p-3 rounded-xl cursor-pointer ${
                  isActive ? "bg-blue-200" : "hover:bg-blue-400"
                }`
              }
            >
             Order
            </NavLink>
          </Accordion>

        {/* E-Commerce */}
           <AccordionItem value="e-commerce" className="border-none mb-4">
            <AccordionTrigger className={`px-2 rounded-lg ${isEActive ? "bg-blue-200 text-blue-800" : ""}`}>
              <div className="flex items-center gap-2">
                <FiUsers className="text-2xl" />
                <span className="font-semibold">E-Commerce</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className='mt-2'>
              <ol className="ml-10 space-y-2 text-sm">
              <NavLink
                  to="e-commerce/payment/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Payment</li>
                </NavLink>
                <NavLink
                  to="e-commerce/email/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Email</li>
                </NavLink>
                <NavLink
                  to="e-commerce/account-privacy/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Account & Privacy</li>
                </NavLink>
                <NavLink
                  to="e-commerce/visibility/"
                  className={({ isActive }) =>
                    `block cursor-pointer ${
                      isActive
                        ? "text-blue-500 bg-blue-50 font-semibold"
                        : "text-red-700 hover:text-blue-500"
                    }`
                  }
                >
                  <li>Visibility</li>
                </NavLink>
                
                
              </ol>
            </AccordionContent>
          </AccordionItem>



        </Accordion>
      </div>

    
    </div>
  );
};

export default Sidebar;
