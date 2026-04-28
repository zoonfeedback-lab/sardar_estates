import React from 'react';

export function Footer() {
  return (
    <footer className="bg-sardar-black border-t border-sardar-gray/10 py-12 md:py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded bg-white" />
              <span className="text-xl font-bold tracking-widest text-white uppercase">Sardar Estate</span>
            </div>
            <p className="text-sardar-gray max-w-sm">
              Luxury High-Rise Living at 7,500 FT. Where nature, comfort & investment meet.
              Experience the pinnacle of real estate with Sky Residency Khanspur.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {['Residences', 'Amenities', 'Floor Plans', 'Investment'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sardar-gray hover:text-white transition-colors text-sm hover:underline decoration-sardar-navy-light underline-offset-4">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4 text-sm text-sardar-gray">
              <li>0316 9205409</li>
              <li>info@sardarestate.com</li>
              <li>Sky Residency, Khanspur</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-sardar-gray/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sardar-gray">
            &copy; {new Date().getFullYear()} Sardar Estate. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-sardar-gray hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-sardar-gray hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
