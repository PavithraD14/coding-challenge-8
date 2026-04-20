import { notifications } from './data/notificationData'
import Notification from './components/Notification'

function App() {
  return (
    <div className="p-8">
      {notifications.map(data => (
        <Notification
          key={data.id}
          type={data.type}
          title={data.title}
          message={data.message}
        />
      ))}
    </div>
  )
}

export default App