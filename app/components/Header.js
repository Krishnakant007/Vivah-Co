// // import React from 'react'

// // function Header() {
// //   return (
// //     <div>
      
// //     </div>
// //   )
// // }

// // export default Header





// 'use client'

// import { useState } from 'react'
// import Link from 'next/link'
// import { Menu, X, Heart } from 'lucide-react'

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   return (
//     <header className="sticky top-0 z-50 bg-white shadow-lg">
//       <nav className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between">
//           {/* Logo */}
//           <div className="flex items-center space-x-2">
//             <Heart className="h-8 w-8 text-red-700" fill="#8B0000" />
//             <span className="text-2xl font-bold text-red-700">
//               Hindu<span className="text-yellow-600">Matrimony</span>
//             </span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link href="/" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Home
//             </Link>
//             <Link href="/search" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Search
//             </Link>
//             <Link href="/plans" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Wedding Plans
//             </Link>
//             <Link href="/success-stories" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Success Stories
//             </Link>
//             <Link href="/contact" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Contact
//             </Link>
//             <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition">
//               Register Free
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden mt-4 pb-4">
//             <div className="flex flex-col space-y-4">
//               <Link href="/" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Home
//               </Link>
//               <Link href="/search" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Search
//               </Link>
//               <Link href="/plans" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Wedding Plans
//               </Link>
//               <Link href="/success-stories" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Success Stories
//               </Link>
//               <Link href="/contact" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Contact
//               </Link>
//               <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition w-full">
//                 Register Free
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   )
// }










// 'use client'

// import { useState } from 'react'
// import Link from 'next/link'
// import { Menu, X } from 'lucide-react'
// import Image from 'next/image'

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   return (
//     <header className="sticky top-0 z-50 bg-white shadow-lg">
//       <nav className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between">
//           {/* Logo from public folder */}
//           <div className="flex items-center space-x-2">
//             <Image
//               src="/logo.jpg"
//               alt="Hindu Matrimony Logo"
//               width={40}
//               height={40}
//               className="h-8 w-auto"
//               priority
//             />
//             <span className="text-2xl font-bold text-red-700">
//               Hindu<span className="text-yellow-600">Matrimony</span>
//             </span>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link href="/" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Home
//             </Link>
//             <Link href="/search" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Search
//             </Link>
//             <Link href="/plans" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Wedding Plans
//             </Link>
//             <Link href="/success-stories" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Success Stories
//             </Link>
//             <Link href="/contact" className="text-gray-700 hover:text-red-700 font-medium transition">
//               Contact
//             </Link>
//             <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition">
//               Register Free
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden mt-4 pb-4">
//             <div className="flex flex-col space-y-4">
//               <Link href="/" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Home
//               </Link>
//               <Link href="/search" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Search
//               </Link>
//               <Link href="/plans" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Wedding Plans
//               </Link>
//               <Link href="/success-stories" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Success Stories
//               </Link>
//               <Link href="/contact" className="text-gray-700 hover:text-red-700 font-medium transition">
//                 Contact
//               </Link>
//               <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition w-full">
//                 Register Free
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   )
// }








'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden' }}>
              <img 
                src="/logo.jpg" 
                alt="Hindu Matrimony Logo" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <span style={{ fontSize: '1.5rem', fontWeight: '700', color: '#8B0000' }}>
              Hindu<span style={{ color: '#FFD700' }}>Matrimony</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700 transition">
              Home
            </Link>
            <Link href="/search" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700 transition">
              Search
            </Link>
            <Link href="/plans" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700 transition">
              Wedding Plans
            </Link>
            <Link href="/success-stories" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700 transition">
              Success Stories
            </Link>
            <Link href="/contact" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700 transition">
              Contact
            </Link>
            <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition font-medium">
              Register Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col gap-4">
              <Link href="/" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700">
                Home
              </Link>
              <Link href="/search" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700">
                Search
              </Link>
              <Link href="/plans" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700">
                Wedding Plans
              </Link>
              <Link href="/success-stories" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700">
                Success Stories
              </Link>
              <Link href="/contact" style={{ color: '#374151', fontWeight: '500' }} className="hover:text-red-700">
                Contact
              </Link>
              <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition font-medium w-full">
                Register Free
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}