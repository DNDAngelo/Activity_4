import { Link, Outlet } from 'react-router-dom';

function Navigation() {
  return (
    <div>
      <nav>
        <ul>
          <li>
           <button> <Link to="/">Home</Link> </button>  
          </li>
          <li>
         <button><Link to="/price-checker">Price Checker</Link></button>
          </li>
        </ul>
      </nav>
    
      <Outlet />
    </div>
  );
}
export default Navigation;