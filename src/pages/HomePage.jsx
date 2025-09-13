export default function HomePage({ triggerPanic }) {
  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6 text-blue-700 text-center">
        Welcome to Tourist Safety System
      </h1>
      <p className="mb-8 text-gray-700 text-center">
        Your safety is our top priority! In case of emergency, press the panic button.
      </p>
      <button
        onClick={triggerPanic}
        className="bg-red-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-red-700 transition duration-300 text-xl"
      >
        🚨 Panic Button
      </button>
    </div>
  );
}
