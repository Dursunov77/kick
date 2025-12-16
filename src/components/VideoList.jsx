
import VideoItem from "./VideoItem";
import { useEffect, useState } from "react"; 
import axios from "axios"; 

function VideoList() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null); 
    
    useEffect(() => {
 
        async function FetchVideos() {
            try {
                const res = await axios.get('https://9d0b569270146f33.mokky.dev/contents'); 
                setVideos(res.data);
            } catch (e) {
                console.error("ОШИБКА API:", e);
                setError("Не удалось получить данные с MokkyDev. Проверьте F12!"); 
            } finally {
                setLoading(false);
            }
        }
        FetchVideos();
    }, []);

 
    if (loading) {
        return <div className="loading-status">Загрузка контента...</div>;
    }

    if (error) {
        return <div className="error-status">ОШИБКА: {error}</div>;
    }
    
    return (
        <div className="video-list">
            {videos.map((video) => (
                // Используем .id, который генерирует MokkyDev
                <VideoItem key={video.id} video={video} /> 
            ))}
        </div>
    );
}

export default VideoList;