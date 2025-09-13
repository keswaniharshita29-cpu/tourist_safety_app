export default function AlertsPage({ alerts }) {
  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600 mb-6 text-center">Alerts</h1>
      {alerts.length === 0 ? (
        <p className="text-gray-700 text-center">No alerts yet. Stay safe!</p>
      ) : (
        <ul className="space-y-4">
          {alerts.map((alert) => (
            <li
              key={alert.id}
              className="bg-white p-4 rounded-lg shadow-md border-l-4 border-red-600"
            >
              <p className="font-semibold">{alert.message}</p>
              <p className="text-gray-500 text-sm">Time: {alert.time}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
