function SocialButtons() {
  return (
    <div className="flex justify-center space-x-4 mb-6">
      <button className="bg-blue-800 hover:bg-blue-900 text-white w-10 h-10 rounded-full flex items-center justify-center transition duration-200">
        <i className="fab fa-facebook-f"></i>
      </button>
      <button className="bg-red-600 hover:bg-red-700 text-white w-10 h-10 rounded-full flex items-center justify-center transition duration-200">
        <i className="fab fa-google"></i>
      </button>
      <button className="bg-blue-500 hover:bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition duration-200">
        <i className="fab fa-linkedin-in"></i>
      </button>
    </div>
  );
}

export default SocialButtons;
