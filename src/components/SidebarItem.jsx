import React from 'react';

function SidebarItem({ streamer, category, viewers, live }) {
    const formattedViewers = new Intl.NumberFormat('ru-RU').format(viewers);

    return (
        <li className="sidebar-item">
            <img src={`https://i.pravatar.cc/50?img=${streamer.length % 20 + 1}`} 
                 alt={`Аватар ${streamer}`} 
                 className="sidebar-item__avatar" 
            />
            <div className="sidebar-item__content">
                <p className="sidebar-item__streamer-name">{streamer}</p>
                <p className="sidebar-item__category">{category}</p>
            </div>
            
            <div className="sidebar-item__status">
                {live && <span className="viewer-count live">{formattedViewers}</span>}
                {live && <span className="live-dot"></span>}
            </div>
        </li>
    );
}

export default SidebarItem;