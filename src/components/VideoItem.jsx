
import React from 'react';

function VideoItem({ video }){
    
    const { 
        title, 
        streamer, 
        viewers, 
        live, 
        thumbnail, 
        avatar,
        category 
    } = video;


    const formattedViewers = new Intl.NumberFormat('ru-RU').format(viewers);

    return (
        <div className="video-card">
            
            <div className="video-card__thumbnail-wrapper">

                <img src={thumbnail} alt={`Обложка: ${title}`} className="video-card__thumbnail" />
                

                {live && (
                    <div className="video-card__status live">LIVE</div>
                )}

                <div className="video-card__status viewers">{formattedViewers}</div>
            </div>
            
            <div className="video-card__data">

                <img 
                    src={avatar} 
                    alt={`Аватар ${streamer}`} 
                    className="video-card__avatar" 
                />
                

                <div className="video-card__content">
                    
                    <h5 className="video-card__title">{title}</h5>
                    <p className="video-card__streamer">{streamer}</p>
                    

                    <p className="video-card__category">{category}</p>
                    
                </div>
            </div>
        </div>
    );
}

export default VideoItem;