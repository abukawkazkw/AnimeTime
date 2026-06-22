  import axios from "axios"
  import { ISchedule } from "../type/realese";

  const  $api = axios.create({baseURL: "https://anilibria.top/api/v1"}) ;

  export const getSchedule = async () =>{
    const schedule: ISchedule[] =  (await $api.get("/anime/releases/latest?limit=4&include=id%2Cposter%2Cdescription%2Cname%2Cyear%2Cpublish_day")).data;

    return schedule;
  }

  export const getSchedulePage = async () =>{
    const schedule: ISchedule[] =  (await $api.get("/anime/releases/latest?limit=24&include=id%2Cposter%2Cdescription%2Cname%2Cyear%2Cpublish_day")).data;

    return schedule;
  }
  
  export const getTitle = async (id) =>{
    const Title: ISchedule =  (await $api.get(`/anime/releases/${id}`)).data;

    return Title;
  } 
  export const GetPopularAnime = async (page =1  ,pageSize = 10) =>{
    const schedule: ISchedule = (await $api.get(`/anime/catalog/releases?page=${ page}&limit=${ pageSize}&f%5Btypes%5D=TV&f%5Bseasons%5D=&f%5Byears%5D%5Bfrom_year%5D=2019&f%5Byears%5D%5Bto_year%5D=2026&f%5Bsorting%5D=RATING_DESC&f%5Bage_ratings%5D=&f%5Bpublish_statuses%5D=&f%5Bproduction_statuses%5D=&include=id%2Cname%2Cposter`)).data;
    console.log(schedule)
    return schedule;
  }
  export const Get100Anime = async (page = 1, pageSize = 12) => {
    const schedule: ISchedule = (await $api.get(`anime/catalog/releases?page=${page}&limit=${pageSize}&f%5Btypes%5D=TV&f%5Bseasons%5D=&f%5Byears%5D%5Bfrom_year%5D=0&f%5Byears%5D%5Bto_year%5D=2026&f%5Bsorting%5D=FRESH_AT_DESC&f%5Bage_ratings%5D=&f%5Bpublish_statuses%5D=&f%5Bproduction_statuses%5D=&include=id%2Cname%2Cposter`)).data;
    console.log(schedule);
    return schedule;
}
  
export const GetcultovoeAnime = async (page = 1, pageSize = 10) => {
    const schedule: ISchedule = (await $api.get(`/anime/catalog/releases?page=${page}&limit=${pageSize}&f%5Btypes%5D=TV&f%5Bseasons%5D=&f%5Byears%5D%5Bfrom_year%5D=2000&f%5Byears%5D%5Bto_year%5D=2010&f%5Bsorting%5D=RATING_DESC&f%5Bage_ratings%5D=&f%5Bpublish_statuses%5D=&f%5Bproduction_statuses%5D=&include=id%2Cname%2Cposter`)).data;
    console.log(schedule);
    return schedule;
}