import React, { useState, useEffect } from 'react'

const DateTime = () => {

  const [dateTime, setDateTime] = useState("")



  useEffect(() => {

    const updateTime = () => {
      const now = new Date()
      

      const weekday = now.toLocaleDateString('en-US', { weekday: 'short' })
      const day = now.toLocaleDateString('en-US', { day: '2-digit' })
      const month = now.toLocaleDateString('en-US', { month: 'short' })

      const time = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })

      setDateTime(`${weekday} ${day} ${month} ${time}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])




  return <div>{dateTime}</div>
}

export default DateTime