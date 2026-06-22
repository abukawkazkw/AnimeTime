import { GetcultovoeAnime } from "@/src/api";
import AnimeCard from "@/src/components/AnimeCard";
import ButtonNextPage from "@/src/components/ButtonNextPage";
import { ISchedule } from "@/src/type/realese";
import { image } from "motion/react-client";

import React, { CSSProperties } from 'react'; 

import { useEffect, useState } from "react"
export const bgUrl = "https://anilibria.tv"
export const AnimeCult = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [Cult, setCult] = useState<ISchedule>();

  const createRelease = async (page:number) => {
    const data = await GetcultovoeAnime(page,10);
    if(page === 1)
    {
    setCult(data);
    } 
    else{
       setCult(prev => {
        if (!prev) return data;
        return {
          ...prev,
          data: [...prev.data, ...data.data]
        };
      });
    }
    console.log('1. Данные получены:', data);
    
  }

  useEffect(() => {
    createRelease(1);
  }, [])
  const handleNextPage = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    createRelease(nextPage);
  };
  return (
    <div className="newAnime">
      <div className="container">

          <div className="text-wrapper">
            <h2 className="text-main">Новинки Сезона</h2>
          </div>

          <div className="newAnime-list  " >
            {/* Теперь правильно отображаем данные из newAnime */}
            {Cult && Cult.data.map((item) => (  
                  <div className="all-br">

                <AnimeCard 
              key={item.id}
              poster={`${item.poster.src}`} 
              name={`${item.name.main}`}  
              id={item.id}
            />
            </div>
            ))}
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