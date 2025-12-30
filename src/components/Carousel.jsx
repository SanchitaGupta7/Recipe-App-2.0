import { Link } from "react-router";

export default function Carousel() {
  return (
    <div className="carousel w-full h-[90vh] text-black">
    <div id="slide1" className="h-[90vh] hero flex flex-col items-center justify-center carousel-item relative w-full"
    style={{
        backgroundImage: "url(/hero1.jpg)",
    }}>
        <div className="hero-content text-neutral-200 drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)] text-center">
            <div className="w-full ">
                <h1 className="mb-7 text-5xl font-bold">Welcome to Kitchen Notes!</h1>
                <Link to="/browse" className="btn">Get Started</Link>
            </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
    </div>
    <div id="slide2" className=" h-[90vh] hero flex flex-col items-center justify-center carousel-item relative w-full"
    style={{
        backgroundImage: "url(/hero2.jpg)",
    }}>
        <div className="hero-content text-center">
            <div className="w-full text-neutral-50 drop-shadow-[0_4px_8px_rgba(0,0,0,0.75)]">
                <h1 className="mb-7 text-5xl font-bold">View amazing new recipes.</h1>
                <Link to="/browse" className="btn ">Browse Recipes</Link>
            </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">❮</a>
            <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
    </div>
    <div id="slide3" className="h-[90vh] hero flex flex-col items-center justify-center carousel-item relative w-full"
    style={{
        backgroundImage: "url(/hero3.jpg)",
    }}>
        <div className="hero-content text-center">
            <div className="w-full text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
                <h1 className="mb-7 text-5xl font-bold">Save your favourite recipes.</h1>
                <Link to="/saved" className="btn ">View Saved Recipes</Link>
            </div>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
    </div>
</div>
  )
}