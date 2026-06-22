import { Twitter, Disc as Discord, Youtube, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-logo">
              <span className="footer-logo-text">
                ani<span className="footer-logo-highlight">time</span>
              </span>
            </div>
            <p className="footer-description">
              Крупнейшая база аниме с удобным онлайн просмотром. Смотрите любимые тайтлы в высоком качестве, без рекламы и с быстрой загрузкой. 
            </p>
            <div className="footer-social">
              <a href="#" className="social-link"><Discord size={20} /></a>
              <a href="#" className="social-link"><Twitter size={20} /></a>
              <a href="#" className="social-link"><Youtube size={20} /></a>
              <a href="#" className="social-link"><Github size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
             <div className="footer-links-column">
               <h4 className="footer-links-title">Навигация</h4>
               <a href="#" className="footer-link">Главная</a>
               <a href="#" className="footer-link">Каталог</a>
               <a href="#" className="footer-link">Расписание</a>
               <a href="#" className="footer-link">Случайное аниме</a>
             </div>
             
             <div className="footer-links-column">
               <h4 className="footer-links-title">Информация</h4>
               <a href="#" className="footer-link">О проекте</a>
               <a href="#" className="footer-link">Пользовательское соглашение</a>
               <a href="#" className="footer-link">Правообладателям</a>
               <a href="#" className="footer-link">Контакты</a>
             </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} AniTime. Все права защищены.
          </p>
          <div className="footer-status">
            <span className="status-dot" />
            <span className="status-text">SYSTEM ONLINE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}