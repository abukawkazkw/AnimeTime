import { Search, User } from 'lucide-react';
import  ButtonImage from "../media/img/light.png"
import logo from  "../media/img/1778842363940-019e2b44-2f58-7f49-b817-61da4ff5854d 1.png"
import { Link, NavLink } from 'react-router-dom';
export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        
        {/* Logo */}
        <div className="logo">
           <Link to = "/"> <img src={logo} alt="" className="logo-img" /></Link>
          <div className="logo-pulse" />
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">

            <NavLink to="/" className="nav-link nav-link--active">Главная</NavLink>
            <NavLink to="/catalog" className="nav-link">Каталог</NavLink>
            <NavLink to="/top-anime" className="nav-link">Топ аниме</NavLink>
            <NavLink to="/schedule" className="nav-link">Расписание</NavLink>
            <NavLink to="/news" className="nav-link">Новости</NavLink>
          

        </nav>

        {/* User Actions */}
        <div className="user-actions">
          <button className="search-btn">
             <Search size={20} />
          </button>
          <Link to ="/login">
          <button className="login-btn style={{ width: '33', height: '73' }}>" >
            
            <span>Войти</span>
          </button>
          </Link>
        </div>

      </div>
    </header>
  );
}