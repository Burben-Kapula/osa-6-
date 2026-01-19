import { useContext } from 'react'
import NotificationContext from './NotificationContext'

const NotificationMessage = () => {
  const { notification } = useContext(NotificationContext)

  if (!notification) return null

  return (
    <div style={{ border: '1px solid', padding: 10, marginBottom: 10 }}>
      {notification}
    </div>
  )
}

export default NotificationMessage
