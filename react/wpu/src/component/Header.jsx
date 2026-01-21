import '../style/header.css'
import { NavLink } from "react-router-dom";
export default function Header(){
  return(
    <header id='header'>
      <h2>MyWebsite</h2>
      <nav>
        <ul className="menu">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "active link" : "link"}>App</NavLink></li>
          <li><NavLink to="/appwaifu" className={({ isActive }) => isActive ? "active link" : "link"}>AppWaifu</NavLink></li>
          <li><NavLink to="/apptodo" className={({ isActive }) => isActive ? "active link" : "link"}>AppToDo</NavLink></li>
          <li><NavLink to="/apptes" className={({ isActive }) => isActive ? "active link" : "link"}>AppTes</NavLink></li>
          <li><NavLink to="/tictactoe" className={({ isActive }) => isActive ? "active link" : "link"}>TicTacToe</NavLink></li>

        </ul>
      </nav>
    </header>
  );
}