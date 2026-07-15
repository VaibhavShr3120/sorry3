import { useNavigate } from "react-router-dom";
import "../../styles/style.css";
import { useLetterEffects } from "../shared/useLetterEffects.js";

export default function LetterPage() {
  const navigate = useNavigate();

  useLetterEffects();

  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-pink-50 overflow-x-hidden">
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
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
        <div className="glow glow-3"></div>
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center relative z-10 py-12 px-4">
        <div className="flex justify-center gap-6 mb-12 animate-fade-in">
          <div className="text-6xl animate-float">🌻</div>
          <div
            className="text-6xl animate-float"
            style={{ animationDelay: "0.5s" }}
          >
            🌷
          </div>
          <div
            className="text-6xl animate-float"
            style={{ animationDelay: "1s" }}
          >
            🤍
          </div>
        </div>

        <div className="w-full max-w-2xl">
          <div className="backdrop-blur-xl bg-white/40 border border-white/60 rounded-3xl p-8 md:p-12 shadow-2xl mb-8 animate-fade-in h-100 overflow-y-scroll">
            <div
              id="letter-text"
              className="text-gray-700 leading-relaxed font-light text-lg space-y-6 min-h-48"
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: `
                  <p>
                    Babyyy... ❤️ <br>
                    May be mere words abhi enough na ho aapko mujhpe
                    dobara believe karwane ke liye... aur honestly mujhe ye baat
                    samajh aa chuki hai. Isliye is baar main words se kuch prove nahi
                    karna chahta. Is baar mere actions aapko yakeen dilayenge. Time ke
                    saath, har chhoti chhoti cheez se, har decision se, har situation
                    ko handle karne ke tareeke se... main aapko khud feel karwaunga ki
                    main sach me improve ho raha hoon.
                    <br>
                    Mujhe ab samajh aa gaya hai
                    baccha... aap isliye hurt nahi hote ki mistakes ho jaati hain, aap
                    isliye hurt hote ho kyuki main un situations ko sahi tareeke se
                    handle nahi karta. Rone dhone, overreact karne ya galat baatein
                    bolne se kuch solve nahi hota... aur ye baat mujhe ab sach me
                    samajh aa gayi hai. Abse jab bhi life me koi difficult situation
                    aayegi, main usse maturity se deal karunga. Main khud ko mentally
                    itna strong banaunga ki problems se bhaagne ki jagah unka saamna
                    karun. Main sirf better boyfriend hi nahi, ek better insaan bhi
                    banna chahta hoon.
                    <br>
                    Babyy... mujhe pata hai ki trust sirf "I
                    promise" bolne se wapas nahi aata. Trust har roz earn karna padta
                    hai. Aur main wahi karunga. Har din thoda thoda improve karunga.
                    Mere actions, meri consistency aur mera behaviour hi aapko ye feel
                    karwayega ki main badal raha hoon. Main chahta hoon ki ek din aap
                    khud smile karke bolo... "Haan, ye wahi insaan hai... bas ab aur
                    bhi better ban gaya hai."
                    <br>
                    Mere kabaddi mat ki kasam babyy... main
                    dil se bol raha hoon. Is baar main sirf bolunga nahi... karke
                    dikhaunga. I'll make you believe in me again. I'll become someone
                    jispe aap bina dare trust kar sako... someone jo aapko kabhi
                    regret feel na karwaye. I want you to feel proud of me... proud of
                    the person I'm becoming.
                    <br>
                    Aur ek aur baat babyy... main khud ko har
                    tarah se improve karunga. Chahe mujhe therapy leni pade, khud pe
                    kaam karna pade, apni soch badalni pade, ya life ke naye lessons
                    seekhne pade... main sab karunga. Main har din apne kal wale
                    version se better banne ki koshish karunga. Aur haan... main
                    Bhagwan se bhi judunga. Pehle main bahut si cheezon ko ignore
                    karta tha, but ab mujhe realise hua hai ki faith bhi insaan ko
                    strength deta hai. Main puja bhi karunga, gratitude bhi seekhunga,
                    aur khud ko andar se bhi better banaunga.
                    <br>
                    Main nahi jaanta ki aap
                    mujhe kitna time baad believe kar paoge.... Bas ek chance chahta hoon ki
                    main apne actions se aapko ye feel karwa saku ki jis ladke se aap
                    pyaar karti ho... woh har din aur better ban raha hai. Mere words
                    nahi babyy... is baar sirf mere actions bolenge. I love you so
                    much, babyy. ❤️
                  </p>
                `,
              }}
            ></div>

            <span
              id="typingCursor"
              className="inline-block w-1 h-6 bg-pink-400 ml-1 animate-blink"
            ></span>
          </div>

          <div
            id="emotionalCard"
            className="backdrop-blur-xl bg-gradient-to-br from-pink-200/40 to-purple-200/40 border border-white/60 rounded-3xl p-8 md:p-12 shadow-xl opacity-0 pointer-events-none transition-all duration-1000"
            style={{ transform: "translateY(20px)" }}
          >
            <div className="space-y-6 text-gray-800 leading-relaxed font-light">
              <p>
                Maybe you remember every website I ever made. They weren't just
                lines of code—they were little pieces of me trying to show you
                how I see the world.
              </p>
              <p>
                Every animation I crafted carried hope. Every button I designed
                held a wish. Every page I built was another memory I wanted us
                to keep forever.
              </p>
              <p>
                I don't know what tomorrow holds. I don't know if this changes
                anything. But if there's one thing that never wavered through
                all my mistakes...
              </p>
              <p>
                ...it's that every time I built something, I was secretly
                building another reason for you to smile.
              </p>
              <p>Below are all the little memories I created for you. ❤️</p>

              <div className="mt-6 flex flex-col gap-3 text-left">
                <a
                  href="https://vaibhavshr3120.github.io/sorry/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  💌 The First "Sorry" Website
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/roseday/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  🌹 Rose Day Surprise
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/teddy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  🧸 Teddy Day Gift
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/SorryAgain/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  🤍 Another Chance (Sorry Again)
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/sorryy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  💞 One More Apology
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/Manana/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  🥺 Manaana Mission
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/sixMonths/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  🎉 Our Six Months Together
                </a>

                <a
                  href="https://vaibhavshr3120.github.io/ProposeDay/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  💍 Propose Day
                </a>

                <a
                  href="https://birthday-eight-ashen.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  🎂 Your Birthday Surprise
                </a>

                <a
                  href="https://jersey-psi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 hover:underline transition"
                >
                  💖 Just Because I Love You
                </a>
              </div>

              <p className="text-center text-2xl pt-6">💜</p>
            </div>
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <p className="text-gray-500 italic text-lg">
              "Some stories deserve another chapter."
            </p>
            <div className="flex justify-center gap-6 mt-8">
              <div className="text-4xl animate-heartbeat">💕</div>
              <div
                className="text-4xl animate-heartbeat"
                style={{ animationDelay: "0.3s" }}
              >
                💕
              </div>
              <div
                className="text-4xl animate-heartbeat"
                style={{ animationDelay: "0.6s" }}
              >
                💕
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex gap-4 justify-center flex-wrap">
          <a
            href="/gallery"
            className="px-6 py-3 bg-white/50 hover:bg-white/70 text-gray-700 rounded-full transition-all duration-300 backdrop-blur-sm"
            onClick={(e) => {
              e.preventDefault();
              navigate("/gallery");
            }}
          >
            ← Back
          </a>
          <a
            href="/"
            className="px-6 py-3 bg-white/50 hover:bg-white/70 text-gray-700 rounded-full transition-all duration-300 backdrop-blur-sm"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            Start Over
          </a>
        </div>

        <div className="mt-12">
          <div className="inline-block text-5xl animate-butterfly">🦋</div>
          <div
            className="inline-block text-5xl animate-butterfly ml-12"
            style={{ animationDelay: "0.5s" }}
          >
            🦋
          </div>
        </div>
      </div>

      <div id="sparkles" className="fixed pointer-events-none"></div>
    </div>
  );
}
