import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectionProps {
  title: string;
  children: ReactNode;
  highlightTitle?: boolean;
}

export function Section({ title, children, highlightTitle = false }: SectionProps) {
  let lem;
  if (title == "Новинки Сезона") 
    lem = "/newAnime";
  else if (title == "Популярное Сейчас"){
    lem = "/PopularAnime";
  }
  else if (title == "Культовое Аниме"){
    lem = "/CultovoeAnime";
  }
  else if (title == "Топ 100 за все время"){
    lem = "/top100";
  }
  else {
    lem = "/"
  }
  return (
    <section className="section">
      <div className="section-header">
        <h2 className={`section-title ${highlightTitle ? 'section-title--highlight' : ''}`}>
          {title}
          <ChevronRight size={24} className="section-title-icon" />
        </h2>
        <Link to = {lem} className="section-link" >

          Смотреть все
    
        </Link>
      </div>
      
      <div className="section-grid">
        {children}
      </div>
    </section>
  );
}