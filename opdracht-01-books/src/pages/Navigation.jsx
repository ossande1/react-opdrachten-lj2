import { Link, Outlet } from 'react-router';

const Navifation = () => {
    return (
        <>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">Over Ons</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      
      <Outlet />
    </>
    );
}
 
export default Navifation;