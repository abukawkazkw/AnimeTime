import { HERO_ANIME } from '../mockData';
import { Play, Info } from 'lucide-react';
import { motion } from 'motion/react';
import sss from"../media/img/racer 2.png"

export function Hero() {
  console.log('Banner image path:', HERO_ANIME.bannerImage);
  
  return (
   <div className="content">
          
     <div className="hero-container">
      <div className="hero-inner">
        {/* Background Image */}

      
           
            
        
          <img className="hero-image-alt"  src={sss} alt="" />



      <div className="hiro-comp">
         {/* Content */}
        <div className="hero-content">
         
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hero-title"
          >
            Смотреть Аниме <br />
            <span className="hero-title-gradient">
              В Высоком Качестве
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hero-description"
          >
            {HERO_ANIME.description} Новинки сезона, культовая классика и эксклюзивные онгоинги. Без рекламы.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hero-buttons"
          >
            <button className="hero-button-primary">
              <Play className="hero-icon" fill="currentColor" size={18} />
              Начать просмотр
            </button>
            <button className="hero-button-secondary">
              <Info size={18} />
              Подробнее
            </button>
          </motion.div>
        </div>
      </div>
       
        

      </div>
    </div>
   </div>
  );
}