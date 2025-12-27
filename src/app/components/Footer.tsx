export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img src="https://www.radio2pir.com/images/logotop1.png" alt="Radio 2PIR Logo" className="h-10" />
              <span className="text-2xl font-bold text-white">Radio 2PIR</span>
            </div>
            <p className="text-gray-400 mb-6">Your voice, your music, your community. Broadcasting since 2010.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-500">📱</a>
              <a href="#" className="text-gray-400 hover:text-yellow-500">📺</a>
              <a href="#" className="text-gray-400 hover:text-yellow-500">👥</a>
              <a href="#" className="text-gray-400 hover:text-yellow-500">💬</a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-yellow-500">Home</a></li>
              <li><a href="#about-us" className="text-gray-400 hover:text-yellow-500">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-yellow-500">Services</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-yellow-500">Products</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-400 hover:text-yellow-500">Outside Hoarding</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-yellow-500">Ambient Media</a></li>
              <li><a href="/podcast" className="text-gray-400 hover:text-yellow-500">Podcasts</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe for updates on shows, events, and offers</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-gray-800 border border-gray-600 rounded-l-lg px-4 py-3 w-full focus:outline-none focus:border-yellow-500 text-white"
              />
              <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 rounded-r-lg">
                <span>📨</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2023 Radio 2PIR Media Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
