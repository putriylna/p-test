import React from 'react';
import logo from '../assets/image.png';
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
    return (
        
<header class="fixed w-full z-20 top-0 start-0">
  <nav class="bg-white">
      <div class="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
          <a href="https://flowbite.com" class="flex items-center space-x-3 rtl:space-x-reverse">
          <img src={logo} class="h-12" alt="Flowbite Logo" />
              <span class="self-center text-xl text-heading font-semibold whitespace-nowrap">Putri Yuliana Rahmawati</span>
          </a>
          <div class="flex items-center space-x-6 rtl:space-x-reverse">
              <a href="tel:5541251234" class="text-sm  text-body hover:underline"><b>(+62)</b> 838-3889-4763</a>
              <a href="#" class="text-sm font-medium text-fg-brand hover:underline"><FaWhatsapp size={24} /></a>
          </div>
      </div>
  </nav>
  <nav class="bg-white border-y border-default border-default">
      <div class="max-w-screen-xl px-4 py-3 mx-auto">
          <div class="flex items-center">
              <ul class="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                  <li>
                      <a href="#" class="text-heading hover:underline" aria-current="page">Home</a>
                  </li>
                  <li>
                      <a href="#about" class="text-heading hover:underline">About</a>
                  </li>
                  <li>
                      <a href="#portfolio" class="text-heading hover:underline">Portfolio</a>
                  </li>
                  <li>
                      <a href="#" class="text-heading hover:underline">Contact</a>
                  </li>
              </ul>
          </div>
      </div>
  </nav>
</header>
);
}