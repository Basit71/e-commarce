import React from 'react'
import { Mail, MapPin, Phone, Instagram, Facebook, Twitter } from "lucide-react";

function Footer() {
  return (
<>
<footer id='contact' className='scroll-mt-24 bg-gray-900 text-gray-200'>
  <div className='max-w-6xl mx-auto px-6 md:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
    <div>
      <h2 className='text-xl font-bold'>MOTION<span className="text-gray-400">.</span></h2>
      <p className='text-sm mt-3 text-gray-400'>
        Performance and style for every step. Minimal, intentional, and built for motion.
      </p>
    </div>

    <div>
      <h3 className='font-semibold mb-3'>Customer Care</h3>
      <ul className='space-y-2 text-sm text-gray-400'>
        <li>Shipping & Returns</li>
        <li>Warranty</li>
        <li>Size Guide</li>
        <li>FAQs</li>
      </ul>
    </div>

    <div>
      <h3 className='font-semibold mb-3'>Contact</h3>
      <ul className='space-y-2 text-sm text-gray-400'>
        <li className='flex items-center gap-2'><Mail size={16}/> support@motion.com</li>
        <li className='flex items-center gap-2'><Phone size={16}/> +1 (555) 123-4567</li>
        <li className='flex items-center gap-2'><MapPin size={16}/> 100 Motion Ave, NY</li>
      </ul>
      <div className='flex gap-4 mt-4 text-gray-300'>
        <a href="#" aria-label="Instagram"><Instagram /></a>
        <a href="#" aria-label="Facebook"><Facebook /></a>
        <a href="#" aria-label="Twitter"><Twitter /></a>
      </div>
    </div>
  </div>
  <div className='border-t border-gray-800 py-4 text-center text-xs text-gray-500'>
    © {new Date().getFullYear()} MOTION. All rights reserved.
  </div>
</footer>
</>
  )
}

export default Footer
