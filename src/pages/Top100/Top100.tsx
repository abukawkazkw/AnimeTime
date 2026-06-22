import { Get100Anime ,GetPopularAnime} from "@/src/api";
import AnimeCard from "@/src/components/AnimeCard";
import ButtonNextPage from "@/src/components/ButtonNextPage";
import { ISchedule } from "@/src/type/realese";
import { image } from "motion/react-client";

import React, { CSSProperties } from 'react'; 

import { useEffect, useState } from "react"
export const bgUrl = "https://anilibria.tv"

export const Top100Anime = () => {
  const [top100,setTop100] = useState<ISchedule>();
  const [currentPage, setCurrentPage] = useState(1);



  const createRelease = async (page: number) => {

    const data = await GetPopularAnime(page, 13);
    console.log('Данные получены:', data);
    
    if (page === 1) {
      setTop100(data);
    } 
    else {
      setTop100(prev => {
        if (!prev) return data;
        return {
          ...prev,
          data: [...prev.data, ...data.data]
        };
      });
    }
    

    

  };

  useEffect(() => {
    createRelease(1);
  }, []);

  const handleNextPage = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    createRelease(nextPage);
  };

  return (
    <div className="newAnime">
      <div className="container center">
        <div className="text-wrapper">
          <h2 className="text-main">Популярное сейчас</h2>
        </div>

        <div className="newAnime-list">
          {top100 && top100.data.map((item) => (
              <div className="all-br">

                <AnimeCard 
              key={item.id}
              poster={`${item.poster.src}`} 
              name={`${item.name.main}`}  
              id={item.id}
            />
            </div>
          ))
          }
          
        </div>
        
        <div className="button_wrapper">
          <ButtonNextPage 
            onClick={handleNextPage} 
          />
        </div>
      </div>
    </div>
  );
};