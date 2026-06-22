import { getSchedulePage } from "@/src/api";
import AnimeCard from "@/src/components/AnimeCard";
import { ISchedule } from "@/src/type/realese";
import { image } from "motion/react-client";

import React, { CSSProperties } from 'react'; 

import { useEffect, useState } from "react"
export const bgUrl = "https://anilibria.tv"
export const NewAnime = () => {
  
  const [newAnime, setNewAnime] = useState<ISchedule[]>([]);

  const createRelease = async () => {
    const data = await getSchedulePage();
    console.log('1. Данные получены:', data);
    setNewAnime(data);
  }

  useEffect(() => {
    createRelease();
  }, [])

  return (
    <div className="newAnime">
      <div className="container">
        <div className="text-wrapper">
          <h2 className="text-main">Новинки Сезона</h2>
        </div>

        <div className="newAnime-list  " >
          {/* Теперь правильно отображаем данные из newAnime */}
          {newAnime && newAnime.map((item) => (
            
              <div className="all-br">
                
              <AnimeCard poster= {`${item.poster.src}`} name={`${item.name.main}`}  id = {item.id}></AnimeCard>
              
              </div>

               
      
          ))}
          
          
          </div>
          
        </div>
      </div>
   
  );
};