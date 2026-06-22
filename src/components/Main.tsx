import { Header } from './Header';
import { Hero } from './Hero';
import { SearchBar } from './SearchBar';
import { Section } from './Section';



import { Get100Anime, GetcultovoeAnime, GetPopularAnime, getSchedule } from '../api';
import {useEffect ,useState} from "react"
import AnimeCard from './AnimeCard';
import { ISchedule } from '../type/realese';

// Массив настроек секций – упрощает добавление/удаление блоков
const SECTIONS_CONFIG = [
   { title: 'Новинки сезона',    dataKey: 'new' },
  { title: 'Популярное Сейчас', dataKey: 'popular' },
 
  { title: 'Культовое Аниме',   dataKey: 'cult' },
  { 
    title: 'Топ 100 за все время', 
    dataKey: 'popular',
    highlightTitle: true,
    // Пример особой обработки данных: разворачиваем массив
    transformData: (data) => [...data].reverse()
  }
];




const listAnime  = [
  {newAnime: "./"}
]

const Main = () => {
   
  const [dal,setDal]  = useState<ISchedule[]>([])
  const [popularAnime,setPopularAnime] =  useState<ISchedule>()
  const [popularNewAnime,setPopularNewAnime] =  useState<ISchedule>()
  const [cultovoeAnime,setcultovoeAnime] =  useState<ISchedule>()
  const daldal = async () => 
    {
      
      const data = await getSchedule()
      const popular = await GetPopularAnime(1,4)
      const popularNewAnime = await Get100Anime(1,4);
      const cult = await GetcultovoeAnime (1,4);
      setcultovoeAnime(cult)
      setPopularNewAnime(popularNewAnime)
      setDal(data)
      setPopularAnime(popular)
   
    }

  useEffect(()=>
    {
      daldal()
    },[])

    const LogisticCard  = (title:string) =>
    {
      if(title == 'Новинки сезона')
      {
      
                
              return  dal && dal.map((item) => 
                (
                <div className="all-br">
                          <AnimeCard key={item.id} poster ={`${item.poster.src}`}   name ={`${item.name.main}`}id = {item.id} classs="anime-card-image_s"></AnimeCard>
                      </div>
                ))
      
      }
      else if (title =="Популярное Сейчас")
      {
        return  popularNewAnime && popularNewAnime.data.map((item) => (
                <div className="all-br">
                          <AnimeCard key={item.id} poster ={`${item.poster.src}`}   name ={`${item.name.main}`}id = {item.id} classs="anime-card-image_s"></AnimeCard>
                      </div>
              ))
      }
      else if(title == "Культовое Аниме"){

        
            
              return cultovoeAnime && cultovoeAnime.data.map((item) => (
                      <div className="all-br">
                          <AnimeCard key={item.id} poster ={`${item.poster.src}`}   name ={`${item.name.main}`}id = {item.id} classs="anime-card-image_s"></AnimeCard>
                      </div>
                      
 
              ))
            
       
      }
      else if(title == "Топ 100 за все время")
      {

              return  popularAnime && popularAnime.data.map((item) => (
                <div key={item.id} className= "MainAnime-cardWrapper container" >
                        <AnimeCard key={item.id} poster ={`${item.poster.src}`}   name ={`${item.name.main}`}id = {item.id} classs="anime-card-image_s"></AnimeCard>
                </div>
              ))

      }
      else 
      {
        return <span>Sosi nety danih</span>
      }
    }
  

  return (
    
    <div className="app-container">
      <main className="app-main">

        <SearchBar />
        
        <div className="sections-wrapper">
          {SECTIONS_CONFIG.map((section, idx) => {
            

            return (
              //!Cекция взавимости от сколько секций мы хотим столько и получиться регулируем с помошью
              //!Массива созданные сверху
              <Section
             
                title={section.title}
                highlightTitle={section.highlightTitle}
              >
              {
              LogisticCard(section.title)
              }
                
              
              
                
              </Section>
            );
          })}

        </div>
      </main>

    </div>
  );
};

export default Main;  