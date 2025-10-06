import {Link} from 'react-router-dom'
function header() {
  return (
    <div className='container bg-gray-800'>
      <ul className='flex justify-content-around p-4 text-white gap-4 '>
        <li className="hover:bg-blue-300 px-4 py-3 rounded cursor-pointer">
          <Link to="/test2">Home</Link>
        </li>
        <li className="hover:bg-blue-300 px-4 py-3 rounded cursor-pointer">
          <Link to="/test1">Test 1</Link>
        </li>
        <li className="hover:bg-blue-300 px-4 py-3 rounded cursor-pointer">
          <Link to="/test2">Test 2</Link>
        </li>
        <li className="hover:bg-blue-300 px-4 py-3 rounded cursor-pointer">
          <Link to="/test3">Test 3</Link>
        </li>
      </ul>
    </div>
  )
}

export default header
