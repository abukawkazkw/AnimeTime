

import { Route, Routes } from "react-router-dom";
import Main from "./components/Main.tsx";

import { Layout } from "./components/layout";
import { Login } from "./pages/Login";
import { Hero } from "./components/Hero.tsx";
import { NewAnime } from "./pages/NewAnime";
import AnimeDeatil from "./pages/AnimeDetail/AnimeDeatil.tsx";
import { PopularAnime } from "./pages/Popular/PopularAnime.tsx";
import { AnimeCult } from "./pages/AnimeCultovoe/AnimeCult.tsx";
import { Top100Anime } from "./pages/Top100/Top100.tsx";
import {  Profile } from "./pages/UserProfile/ProfilePage.tsx";



export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route  path="/" element={<Layout/>}>
          <Route path = "/" element={<><Hero/> <Main/>   </>}>  </Route>
          <Route path="/serials/:id" element={<AnimeDeatil/> }></Route>
          <Route path = "/PopularAnime" element={<PopularAnime/>}> </Route>
          <Route path = "/CultovoeAnime" element={<AnimeCult />}> </Route>
          <Route path = "/top100" element={<Top100Anime />}> </Route>
          <Route path = "/news" element={<Profile />}> </Route>
          
        </Route>
        <Route  path="/Login" element={<Layout/>}>
          <Route path = "/Login" element={<Login/>}>  </Route>
        </Route>
        <Route  path="/newAnime" element={<Layout/>}>
          <Route path = "/newAnime" element={<NewAnime/>}>  </Route>
        </Route>
      </Routes>
    </div>
  );
}