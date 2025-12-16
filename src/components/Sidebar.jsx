
import React from 'react';
import SidebarItem from './SidebarItem'; 


const recommendedChannels = [
    { streamer: "JesusAVGN", category: "Просто общение", viewers: 10400, live: true },
    { streamer: "MARA", category: "Просто общение", viewers: 199, live: true },
    { streamer: "OliviaLive", category: "Просто общение", viewers: 11, live: true },
    { streamer: "MariaMoon", category: "Live Music", viewers: 3, live: true },
    { streamer: "NewwMann", category: "Grand Theft Auto V (GTA)", viewers: 89, live: true },
    { streamer: "asmongold", category: "Просто общение", viewers: 8800, live: true },
    { streamer: "JaredFPS", category: "Call of Duty: Warzone", viewers: 148, live: true },
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                <div className="sidebar-nav__item active">
                    <i className="icon icon-home"></i>
                    <span>Главная страница</span>
                </div>
                <div className="sidebar-nav__item">
                    <i className="icon icon-video"></i>
                    <span>Навигация</span>
                </div>
                <div className="sidebar-nav__item">
                    <i className="icon icon-heart"></i>
                    <span>Отслеживаемое</span>
                </div>
            </nav>

            <h4 className="sidebar__title">Рекомендуемые каналы</h4>
            <ul className="sidebar__list">
                {recommendedChannels.map((channel, index) => (
                    <SidebarItem 
                        key={index}
                        streamer={channel.streamer}
                        category={channel.category}
                        viewers={channel.viewers}
                        live={channel.live}
                    />
                ))}
            </ul>
            
            <div className="sidebar-footer">
                <button className="sidebar-footer__button">Показать еще</button>
                <button className="sidebar-footer__button">Свернуть</button>
            </div>
        </aside>
    );
}

export default Sidebar;