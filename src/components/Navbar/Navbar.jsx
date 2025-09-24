import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function TalrnNavbar() {
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img width={100} src="https://talrn.com/assets/img/newlogo.png" alt="logo" className="h-8 w-auto" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Why */}
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 font-medium text-base transition-colors duration-200"
            >
              Why
            </a>

            {/* Industries Dropdown */}
            <div className="relative">
              <button
                className="flex items-center text-gray-700 hover:text-gray-900 font-medium text-base transition-colors duration-200"
                onClick={() => setIsIndustriesOpen(!isIndustriesOpen)}
              >
                Industries
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isIndustriesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Desktop Dropdown menu */}
              {isIndustriesOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsIndustriesOpen(false)}></div>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-20">
                    <div className="py-2">
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200">
                        Technology
                      </a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200">
                        Healthcare
                      </a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200">
                        Finance
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Find iOS Dev */}
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 font-medium text-base transition-colors duration-200"
            >
              Find iOS Dev
            </a>

            {/* Apply as Vendor */}
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 font-medium text-base transition-colors duration-200"
            >
              Apply as Vendor
            </a>

            {/* Hire iOS Dev Button */}
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium text-base transition-colors duration-200">
              Hire iOS Dev
            </button>

            {/* Login */}
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 font-medium text-base transition-colors duration-200"
            >
              Login
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>
            
            {/* Slide-in Menu */}
            <div className={`fixed top-0 left-0 h-full w-80 max-w-[80vw] bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
              isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}>
              {/* Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <img width={100} src="https://talrn.com/assets/img/newlogo.png" alt="logo" className="h-8 w-auto" />
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="px-4 py-6 space-y-4">
                {/* Why */}
                <a 
                  href="#" 
                  className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Why
                </a>

                {/* Industries Mobile Dropdown */}
                <div>
                  <button
                    className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                    onClick={() => setIsMobileIndustriesOpen(!isMobileIndustriesOpen)}
                  >
                    Industries
                    <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${isMobileIndustriesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* Mobile Industries Submenu */}
                  {isMobileIndustriesOpen && (
                    <div className="mt-2 pl-4 space-y-2">
                      <a 
                        href="#" 
                        className="block px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Technology
                      </a>
                      <a 
                        href="#" 
                        className="block px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Healthcare
                      </a>
                      <a 
                        href="#" 
                        className="block px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Finance
                      </a>
                    </div>
                  )}
                </div>

                {/* Find iOS Dev */}
                <a 
                  href="#" 
                  className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Find iOS Dev
                </a>

                {/* Apply as Vendor */}
                <a 
                  href="#" 
                  className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Apply as Vendor
                </a>

                {/* Mobile Hire iOS Dev Button */}
                <div className="pt-4">
                  <button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium text-base transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Hire iOS Dev
                  </button>
                </div>

                {/* Login */}
                <a 
                  href="#" 
                  className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}