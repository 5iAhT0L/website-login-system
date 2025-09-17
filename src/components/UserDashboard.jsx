function UserDashboard({ currentUser, handleLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome Back!</h1>
        <p className="text-center text-gray-600 mb-6">You are successfully logged in</p>

        <div className="bg-blue-50 p-6 rounded-lg mb-6">
          <h2 className="text-xl font-semibold text-blue-800 mb-2">User Information</h2>
          <p className="text-gray-700">
            <span className="font-medium">Name:</span> {currentUser.fullName || currentUser.name}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Email:</span> {currentUser.email}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Username:</span>{" "}
            {currentUser.username || currentUser.email}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Age:</span> {currentUser.age}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 cursor-pointer"
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
}

export default UserDashboard;
