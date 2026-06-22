import { GetPopularAnime, getSchedulePage,Get100Anime, } from "@/src/api";
import AnimeCard from "@/src/components/AnimeCard";
import ButtonNextPage from "@/src/components/ButtonNextPage";
import { ISchedule } from "@/src/type/realese";
import { image } from "motion/react-client";

import React, { CSSProperties } from 'react'; 

import { useEffect, useState } from "react"
export const bgUrl = "https://anilibria.tv"

export const PopularAnime = () => {
  const [p, setp] = useState<ISchedule>();
  const [currentPage, setCurrentPage] = useState(1);



  const createRelease = async (page: number) => {

    const data = await Get100Anime(page, 13);
    console.log('Данные получены:', data);
    
    if (page === 1) {
      setp(data);
    } 
    else {
      setp(prev => {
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
          {
          p && p.data.map((item) => (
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