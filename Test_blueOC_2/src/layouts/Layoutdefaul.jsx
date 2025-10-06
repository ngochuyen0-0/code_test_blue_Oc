import Header from './Header'
import FooterLayout from './FooterLayout'
import { Outlet } from 'react-router-dom'

function LayoutDefault() {
  return (
    <div className='container mx-auto min-h-screen flex flex-col'>
      <header>
        <Header />
      </header>
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <Outlet />
        </div>
      </main>
      <footer>
        <FooterLayout />
      </footer>
    </div>
  )
}

export default LayoutDefault
