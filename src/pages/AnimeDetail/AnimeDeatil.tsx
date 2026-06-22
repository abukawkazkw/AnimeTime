import { useParams } from "react-router-dom";
import React,{useEffect,useState ,useRef} from "react";
import ReactPlayer from 'react-player';
import { getTitle } from "@/src/api";
import { Episode, ISchedule } from "@/src/type/realese";
import { bgUrl } from "../NewAnime";
import VideoPlayer from "@/src/utilscomp/VideoPlayer";


const AnimeDeatil = () => {
  const scrollRef = useRef(null);
  const {id} = useParams()
 const [playerKey, setPlayerKey] = useState(0);
  const [anime,setAnime] = useState<ISchedule>()
  const [actvEp, setActvEp] = useState<number>(1)

  const CreateTitle = async () => 
  {
    const TimeoutTitle = id &&  await  getTitle(id) 
    setAnime(TimeoutTitle) 
  };

  useEffect(() =>
    {

  
     const fetchTitle = async () => {
      try 
      {

        if (!id) {
          console.error("ID не найден в URL");
          return;
        }

        const data = await getTitle(id);
        setAnime(data);
        

      } catch (error) 
      {
        console.error("Ошибка загрузки:", error);
      }
    };

    fetchTitle();
    
  }, [])


  if (!anime) return <div style = {{fontSize: "100px"}} className ="container">Loading...</div>;

    

  const scrollLeft = () => 
  {
    scrollRef.current.scrollBy({ left: -100, behavior: 'smooth' });
  };

  const scrollRight = () => 
  {
    scrollRef.current.scrollBy({ left: 100, behavior: 'smooth' });
  };
  const handleEpisodeClick = (episodeNumber) => {
  setActvEp(episodeNumber);
  // здесь можно ещё что-то сделать, например, загрузить видео
};
const activeEpisode = anime.episodes.find(item => item.sort_order === actvEp);
  return (
  
  <div className="anime-page">
  <div className="anime-page__content">
    <div className="anime-page__container containerr">
      <div className="anime-page__card">
        <div className="anime-page__entity">

          <h1 className="anime-page__title">{`${anime.name.main}`}</h1>

          <div className="anime-page__info">

            <div className="anime-page__poster-wrapper">
              <img src={`${bgUrl}${anime.poster.src}`} alt="" className = "anime--page-img" />

              <div className="anime-page__poster-continue">
                <a href="" className="anime-page__continue-btn">
                  <span>Смотреть онлайн</span>
                </a>
              </div>
              <div className="anime-page__poster-continue  btn-passive">
                <span  className="anime-page__continue-btn">Добавить в список</span>
              </div>
            </div>

            <div className="anime-page__description-wrapper">
              <div className="anime-page__description left">
               <div className="anime-page__description">
                 <span className="anime-page__label-type">Тип</span>
                <span className="anime-page__label-episode">Эпизоды</span>
                <span className="anime-page__label-genres">Жанры</span>
                <span className="anime-page__label-age-rating">Рейтинг</span>
                <span className="anime-page__label-is-released">Статус</span>
                <span className="anime-page__label-original-source">Первосточник</span>
                <span className="anime-page__label-year-season">Сезон</span>
               </div>
              <div className="anime-page__description right">
                 <span className="anime-page__value-type">Сериал</span>
                <span className="anime-page__value-episode">{`${anime.episodes_total}`}</span>
                <span className="anime-page__value-genres">{`${anime.genres.map(item => item.name).join("/")}`}</span>
                <span className="anime-page__value-age-rating">{`${anime.age_rating.label}`}</span>
                <span className="anime-page__value-is-released">{`${anime.is_ongoing == true ? "Выходит" : "Вышел"}`}</span>
                <span className="anime-page__value-original-source">Манга</span>
                <span className="anime-page__value-year">{`${anime.season.description } ${anime.year}`}</span>
              </div>
              </div>

              

            </div>

          </div>

        </div>
        <div className="anime-page__opisaniye">
          <p className =" anime-page__opisaniye__description">
             {`${anime.description}`}
          </p>
        </div>
      </div>
    </div>
    <div className="player_wrapper">
      <div className="player_container containerr">
        <h3 className ="player_wrapper_text">Смотреть аниме "{`${anime.name.main}`}"</h3>
        <div className="player">
          <div className="player_roll" style={{ background: `url(${bgUrl}${activeEpisode.preview.src}` , zIndex: 1, }} >

           {
              anime.episodes.map(item => (
                item.sort_order === actvEp && (
                  
                  <VideoPlayer
                    url={item.hls_1080}
                    poster={`${bgUrl}${activeEpisode.preview.src}`}
                  />
                )
              ))
            }
            
          </div>

          <div className="slider-wrapper">
            <div className="episode-slider">
              <div className ="episode__number">
                <p>Серия N</p>
              </div>
              <button className="slider-btn" onClick={scrollLeft}>
                ←
              </button>

              <div className="episodes-wrapper" ref={scrollRef}>
                {anime.episodes.map((item) => (
                  <div key={item.sort_order}
                      className={`episode-box ${actvEp === item.sort_order ? 'active' : ''}`}
                      onClick={() => handleEpisodeClick(item.sort_order)}
                      >
                    {item.sort_order}
                  </div>
                ))}
              </div>

              <button className="slider-btn" onClick={scrollRight}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
  );
};
export default AnimeDeatil;