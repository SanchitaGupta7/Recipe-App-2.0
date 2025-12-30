import { Link } from "react-router";

export default function Navbar() {
  return (
    <div className="navbar sticky top-0 z-50 bg-base-200 text-base-content shadow-lg ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><Link to="/browse">Browse More</Link></li>
        <li><Link to="/saved">View Saved</Link></li>
      </ul>
    </div>
    <Link to="/" className="btn btn-ghost text-xl pt-7 pb-7 pr-7"><img height="50" width="50" src="/logo.jpg"></img> Kitchen Notes</Link>
  </div>
  <div className="navbar-end hidden lg:flex ">
    <ul className="menu menu-horizontal text-md px-1">
      <li><Link to="/browse">Browse More</Link></li>
      <li><Link to="/saved">View Saved</Link></li>
    </ul>
  </div>
</div>
  )
}