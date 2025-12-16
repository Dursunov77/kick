
import VideoList from "./components/VideoList";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar"; 
import "./assets/css/style.css";

function App() {
    return(
        <>
            <Header />
            <div className="main-layout"> 
                <Sidebar />
                <main className="content-area">
                    <VideoList />
                </main>
            </div>
        </>
    );
}

export default App;