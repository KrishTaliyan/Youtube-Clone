function Landingpage() {
  return (
    <div className="min-h-screen bg-blue-400">
      <nav className="flex justify-between items-center px-8 py-4 shadow bg-purple-500">
        <img
      src="/myphoto.jpg"
      alt="Krish"
      className="w-10 h-10 rounded-full object-cover border"
    />
        <h1 className="text-3xl font-bold text-red-900">Krish</h1>
        <ul className="flex gap-6 font-medium">
          <li className="hover:text-yellow-500 underline cursor-pointer">Home</li>
          <li className="hover:text-red-500 underline cursor-pointer">Features</li>
          <li className="hover:text-blue-900 underline cursor-pointer">Pricing</li>
          <li className="hover:text-green-500 underline cursor-pointer">Contact</li>
        </ul>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
          Login
        </button>
      </nav>
      <section className="flex flex-col items-center justify-center text-center mt-20 px-6">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Build Your Dream Website 
        </h1>

        <p className="text-gray-900 text-lg max-w-2xl mb-8">
          Create fast, modern and responsive websites using React and Tailwind CSS.
          Perfect for developers and startups.
        </p>
        <div className="flex gap-4">
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-600">
            Get Started
          </button>

          <button className="border px-6 py-3 rounded-lg text-lg hover:bg-gray-100">
            Learn More
          </button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-20 px-10">
        <div className="bg-blue-200 p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">Fast Performance</h2>
          <p className="text-gray-900 font-semibold">
            Optimized React apps with lightning-fast speed.
          </p>
        </div>

        <div className="bg-blue-200 p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">Responsive Design</h2>
          <p className="text-gray-900 font-semibold">
            Looks perfect on mobile, tablet, and desktop.
          </p>
        </div>

        <div className="bg-blue-200 p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">Easy to Customize</h2>
          <p className="text-gray-900 font-semibold">
            Modify components and styles easily.
          </p>
        </div>
      </section>
      <section className="bg-gray-900 text-white mt-20">
  <div className="max-w-6xl mx-auto px-8 py-10 grid md:grid-cols-4 gap-8">

    
    <div>
      <h2 className="text-2xl font-bold text-blue-400 mb-3">MyBrand</h2>
      <p className="text-gray-400">
        Building modern websites with React & Tailwind CSS.
      </p>
    </div>  
    <div>
      <h3 className="font-semibold mb-3">Quick Links</h3>
      <ul className="space-y-2 text-gray-400">
        <li className="hover:text-white cursor-pointer">Home</li>
        <li className="hover:text-white cursor-pointer">Features</li>
        <li className="hover:text-white cursor-pointer">Pricing</li>
        <li className="hover:text-white cursor-pointer">Contact</li>
      </ul>
    </div>  
    <div>
      <h3 className="font-semibold mb-3">Resources</h3>
      <ul className="space-y-2 text-gray-400">
        <li className="hover:text-white cursor-pointer">Blog</li>
        <li className="hover:text-white cursor-pointer">Docs</li>
        <li className="hover:text-white cursor-pointer">Support</li>
        <li className="hover:text-white cursor-pointer">FAQ</li>
      </ul>
    </div> 
    <div>
      <h3 className="font-semibold mb-3">Follow Us</h3>
      <div className="flex gap-4 text-gray-400">
        <span className="hover:text-white cursor-pointer">Facebook</span>
        <span className="hover:text-white cursor-pointer">Twitter</span>
        <span className="hover:text-white cursor-pointer">LinkedIn</span>
      </div>
    </div>
  </div>
  <div className="border-t border-gray-700 text-center py-4 text-gray-400">
    © 2026 MyBrand. All rights reserved.
  </div>
</section>
    </div>
  );
}

export default Landingpage;
