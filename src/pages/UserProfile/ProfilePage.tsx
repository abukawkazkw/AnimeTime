import React, { useState, useEffect } from 'react';


// --- ТИПИЗАЦИЯ ---
interface AnimeStats {
  watched: number;
  planned: number;
  dropped: number;
  onHold: number;
  watching: number;
}

interface AnimeItem {
  id: string;
  title: string;
  progress: string;
  score: string | number; // Добавили оценку для красоты списка
}

interface UserLists {
  watching: AnimeItem[];
  watched: AnimeItem[];
  planned: AnimeItem[];
  dropped: AnimeItem[];
  onHold: AnimeItem[];
}

interface UserProfile {
  id: string;
  username: string;
  avatarUrl: string;
  status: string;
  stats: AnimeStats;
  lists: UserLists;
}

type TabType = 'watching' | 'watched' | 'planned' | 'dropped' | 'onHold';

export const Profile = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<TabType>('watched'); // По умолчанию откроем "Просмотрено"
 
  useEffect(() => {
    // TODO: Запрос к API
    setTimeout(() => {
      setUser({
        id: '666',
        username: 'Kira_Nightmare',
        avatarUrl: 'https://i.pinimg.com/1200x/72/65/e8/7265e868fdd66dc5756a6a7f61c286b5.jpg',
        status: 'Один в темноте...',
        stats: { watched: 142, planned: 34, dropped: 12, onHold: 5, watching: 3 },
        lists: {
          watching: [
            { id: '1', title: 'Jujutsu Kaisen 2nd Season', progress: '12/24', score: '-' },
            { id: '2', title: 'Chainsaw Man', progress: '3/12', score: '-' }
          ],
          watched: [
            // Много данных для демонстрации скролла
            { id: '3', title: 'Tokyo Ghoul', progress: '12/12', score: 8 },
            { id: '4', title: 'Neon Genesis Evangelion', progress: '26/26', score: 10 },
            { id: '8', title: 'Serial Experiments Lain', progress: '13/13', score: 9 },
            { id: '9', title: 'Paranoia Agent', progress: '13/13', score: 8 },
            { id: '10', title: 'Perfect Blue', progress: '1/1', score: 10 },
            { id: '11', title: 'Monster', progress: '74/74', score: 10 },
            { id: '12', title: 'Elfen Lied', progress: '13/13', score: 7 },
            { id: '13', title: 'Another', progress: '12/12', score: 7 },
          ],
          planned: [
            { id: '5', title: 'Texhnolyze', progress: '0/22', score: '-' },
            { id: '14', title: 'Ergo Proxy', progress: '0/23', score: '-' }
          ],
          dropped: [
            { id: '6', title: 'Sword Art Online', progress: '14/25', score: 3 },
            { id: '15', title: 'Mirai Nikki', progress: '8/26', score: 4 }
          ],
          onHold: [
            { id: '7', title: 'Berserk (1997)', progress: '10/25', score: '-' }
          ]
        }
      });
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) return <div className="profile-loading">ИНИЦИАЛИЗАЦИЯ...</div>;
  if (!user) return <div className="error-text">ОШИБКА ДОСТУПА.</div>;

  const maxStat = Math.max(...Object.values(user.stats));

  const tabTranslations: Record<TabType, string> = {
    watching: 'Смотрю',
    watched: 'Просмотрено',
    planned: 'В планах',
    dropped: 'Брошено',
    onHold: 'Отложено'
  };

  return (
    <div className="profile-page">
      
      {/* ВЕРХНЯЯ ЧАСТЬ: Профиль + Статистика (Две колонки) */}
      <div className="profile-top-tier">
        
        {/* Карточка */}
        <aside className="profile-sidebar">
          <div className="profile-card">
            <div className="avatar-wrapper">
              <img src={user.avatarUrl} alt="Avatar" className="profile-avatar" />
            </div>
            <h1 className="profile-username">{user.username}</h1>
            <p className="profile-status">"{user.status}"</p>
            <div className="slash-divider"></div>
            
            <div className="profile-actions">
              <button className="btn-aggressive">Изменить</button>
              <button className="btn-ghost">Выйти</button>
            </div>
          </div>
        </aside>

        {/* Статистика и Достижения */}
        <main className="profile-overview">
          <section className="content-section">
            <h2 className="section-title">Аналитика</h2>
            <div className="stats-grid">
              {Object.entries(user.stats).map(([key, value]) => {
                const percent = (value / maxStat) * 100;
                return (
                  <div className="stat-row" key={key}>
                    <span className="stat-name">{tabTranslations[key as TabType]}</span>
                    <div className="stat-bar-container">
                      <div className="stat-bar-fill" style={{ '--target-width': `${percent}%` } as React.CSSProperties}></div>
                    </div>
                    <span className="stat-number">{value}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="content-section achievements-section">
            <h2 className="section-title">Достижения</h2>
            <div className="achievements-warning">
              <span className="warning-icon">⚠</span>
              <p>ДАННЫЕ ЗАСЕКРЕЧЕНЫ / В РАЗРАБОТКЕ</p>
              <div className="noise-overlay"></div>
            </div>
          </section>
        </main>
      </div>

      {/* НИЖНЯЯ ЧАСТЬ: Полноценный список во всю ширину */}
      <div className="profile-database-tier">
        <h2 className="database-title">База данных субъекта</h2>
        
        {/* Липкие табы */}
        <div className="sticky-tabs-container">
          {(Object.keys(tabTranslations) as TabType[]).map((tab) => (
            <button 
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tabTranslations[tab]} <span className="tab-count">[{user.lists[tab].length}]</span>
            </button>
          ))}
        </div>

        {/* Список (Таблица) */}
        <div className="massive-anime-list">
          <div className="list-header">
            <span>Название</span>
            <span>Прогресс</span>
            <span>Оценка</span>
          </div>

          <div className="list-body">
            {user.lists[activeTab].length > 0 ? (
              user.lists[activeTab].map(anime => (
                <div className="massive-anime-item" key={anime.id}>
                  <span className="anime-title">{anime.title}</span>
                  <span className="anime-progress">{anime.progress}</span>
                  <span className="anime-score">{anime.score}</span>
                </div>
              ))
            ) : (
              <div className="empty-list">ЗАПИСЕЙ НЕ НАЙДЕНО.</div>
            )}
          </div>
          
          <div className="list-footer">/// КОНЕЦ ФАЙЛА ///</div>
        </div>
      </div>

    </div>
  );
};