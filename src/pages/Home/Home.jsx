import React, { useEffect } from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const Home = () => {

  useEffect(() => {
    // On first click anywhere, unmute the YouTube video
    const unmuteOnClick = () => {
      const iframe = document.querySelector(".banner-video iframe");
      if (iframe) {
        iframe.contentWindow.postMessage(
          '{"event":"command","func":"unMute","args":""}', 
          '*'
        );
      }
    };

    document.addEventListener("click", unmuteOnClick, { once: true });

    return () => {
      document.removeEventListener("click", unmuteOnClick);
    };
  }, []);

  return (
    <div className='home'>
      <Navbar />

      <div className='hero'>
        {/* YouTube video embed */}
        <div className='banner-video'>
          <iframe
            src="https://www.youtube.com/embed/80dqOwAOhbo?autoplay=1&mute=1&loop=1&playlist=80dqOwAOhbo&controls=0&showinfo=0&modestbranding=1&enablejsapi=1"
            frameBorder="0"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="Hero Video"
          ></iframe>
        </div>

        <div className='hero-caption'>
          <img src={hero_title} alt='' className='caption-img' />
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            Repellendus voluptatem laborum ab, error expedita cum amet iure
            voluptatum animi sit eius nulla voluptate architecto aliquam minus
            quidem hic. Mollitia, enim.
          </p>

          <div className="hero-btns">
            <button className='btn'>
              <img src={play_icon} alt="" />Play
            </button>
            <button className='btn dark-btn'>
              <img src={info_icon} alt="" />More Info
            </button>
          </div>
        </div>
      </div>

      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCards title={"Only on Netflix"} category={"popular"} />
        <TitleCards title={"Upcoming"} category={"upcoming"} />
        <TitleCards title={"Popular for you"} category={"now_playing"} />
      </div>

      <Footer />
    </div>
  )
}

export default Home
