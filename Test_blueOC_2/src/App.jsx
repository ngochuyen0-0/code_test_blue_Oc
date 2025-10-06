import { Children, useState } from 'react'
import { useRoutes } from "react-router-dom"
import { router } from './routes'


function App() {
  const element = useRoutes(router)
  return (
    <>
      {element}
    </>
  )
}

export default App
