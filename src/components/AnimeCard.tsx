
import { Link } from "react-router-dom";
import { bgUrl } from "../pages/NewAnime";
import { ISchedule } from "../type/realese";


const AnimeCard = (props: 
  { poster?:string, name?:string, code?: string, classs?: string , id?:number }

)  => {
  return ( 
    
    
        <div className="newAnime-listt" >
          {/* Теперь правильно отображаем данные из newAnime */}
          
            
        
   
            <div key={ props.id} className={`anime-item `}id ="main-imgAnime">

              <img className = {`newAnime-img ${props.classs  }`} src={`${bgUrl}${props.poster }`} alt="" />
              
          </div> 
         <Link  to ={`/serials/${props.id}`}  className = "newText">{props.name}</Link>  
  
              
       
        </div>
    
  );
};
export default AnimeCard;