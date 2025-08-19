function Header() {
  return (
    <div className="text-center p-6 bg-gray-100 rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        This is Header
      </h1>
      <p className="text-lg text-gray-600 mb-4">
        This is header about React
      </p>
      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        Click me
      </button>
    </div>
  )
}

export default Header;