import "../../styles/style.css";
import { useNavigate } from "react-router-dom";
import { useGalleryEffects } from "../shared/useGalleryEffects.js";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";

import us1 from "../assets/us/us1.jpeg";
import us2 from "../assets/us/us2.jpeg";
import us3 from "../assets/us/us3.jpeg";
import us4 from "../assets/us/us4.jpeg";
import us5 from "../assets/us/us5.jpeg";
import us6 from "../assets/us/us6.jpeg";
import us7 from "../assets/us/us7.jpeg";
const usImages = [
  { src: us1},
  { src: us2},
  { src: us3},
  { src: us4},
  { src: us5},
  { src: us6},
  { src: us7},
];
export default function GalleryPage() {
  const navigate = useNavigate();
  useGalleryEffects();

  return (
    <div className="bg-gradient-to-b from-white via-pink-50 to-purple-50 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="petal petal-1"></div>
        <div className="petal petal-2"></div>
        <div className="petal petal-3"></div>
        <div className="petal petal-4"></div>
        <div className="petal petal-5"></div>
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center relative z-10 py-12 px-4">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-pink-300 mb-4">
            I've made Something For You Baccha
          </h2>
          <p className="text-gray-600 text-lg">A Little Sorry Book💭</p>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          <div className="text-5xl animate-float">🌻</div>
          <div
            className="text-5xl animate-float"
            style={{ animationDelay: "0.5s" }}
          >
            🌷
          </div>
          <div
            className="text-5xl animate-float"
            style={{ animationDelay: "1s" }}
          >
            🤍
          </div>
        </div>

        <div className="w-full max-w-4xl">
          <div
            id="gallery-container"
            className="rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl bg-white/30"
          >
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl aspect-square md:aspect-video flex items-center justify-center min-h-96">
              <Swiper
                effect="cards"
                loop={true}
                grabCursor={true}
                modules={[EffectCards]}
                className="w-[80vw] max-w-md"
              >
                {usImages.map((item, idx) => (
                  <SwiperSlide
                    key={idx}
                    className="flex flex-col items-center bg-gradient-to-tr from-rose-100 to-pink-100 rounded-xl p-4 shadow-lg"
                  >
                    <img
                      src={item.src}
                      alt={`Memory ${idx + 1}`}
                      className="rounded-xl h-80 w-full mb-4"
                    />
                    
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-8 my-16">
          <div
            className="text-4xl animate-heartbeat"
            style={{ animationDelay: "0.1s" }}
          >
            💕
          </div>
          <div
            className="text-4xl animate-heartbeat"
            style={{ animationDelay: "0.3s" }}
          >
            💕
          </div>
          <div
            className="text-4xl animate-heartbeat"
            style={{ animationDelay: "0.5s" }}
          >
            💕
          </div>
        </div>

        <div className="w-32 h-1 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 rounded-full mb-12 opacity-60"></div>

        <p className="text-center text-gray-600 max-w-2xl mb-12 leading-relaxed font-light">
          Every moment with you is a moment I want to remember forever.
          <br />
          These are the pieces of my apology made by me.
        </p>

        <button
          id="nextBtn"
          className="px-8 py-4 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-full text-lg font-semibold shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 fade-in"
          onClick={() => {
            document.body.style.opacity = "0";
            document.body.style.transition = "opacity 0.8s ease-out";
            setTimeout(() => navigate("/letter"), 800);
          }}
        >
          One Last Thing... 💜
        </button>

        <div className="mt-16">
          <div className="inline-block text-5xl animate-butterfly">🦋</div>
          <div
            className="inline-block text-5xl animate-butterfly ml-12"
            style={{ animationDelay: "0.5s" }}
          >
            🦋
          </div>
        </div>

        <a
          href="/"
          className="mt-12 text-gray-500 hover:text-gray-700 transition-colors text-sm"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          ← Back to beginning
        </a>
      </div>

      <div id="sparkles" className="fixed pointer-events-none"></div>
    </div>
  );
}
