import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  Heart,
  Snowflake,
  Gift,
  Play,
  Pause,
  Mic2,
  Sparkles,
  Headphones,
  BookOpen,
} from "lucide-react";
import christmasSong from "./assets/Sia - Snowman (Lyrics) _ Christmas.mp3";
import firstSightPhoto from "./assets/first sight.jpg";
import unforgettableDayPhoto from "./assets/unforgettable day.png";
import embarrassmentPhoto from "./assets/embarrassment.jpg";
import favoritePhoto from "./assets/my_fav.jpg";
import prettyPhoto from "./assets/pretty.jpg";
import voiceMessage from "./assets/text_msg.m4a";
import voiceMessageMp3 from "./assets/text_msg.mp3";
import "./style.css";
import "./layout.css";

const photos = [
  { src: firstSightPhoto, caption: "My first sight of you 😊" },
  {
    src: unforgettableDayPhoto,
    caption: "Ill never forget this day 🫠",
  },
  { src: embarrassmentPhoto, caption: "This is to embarrass you 😂" },
  { src: favoritePhoto, caption: "My fav pic of you ever 🙃" },
];
const letter = `Hey Juliana 🌸

Merry Christmas! 🎄

I wish you a Merry Christmas, hope you will have a blast today since its the biggest festival in Philippines ✨, i hope this little surprise makes you smile. Just wanted to send a little warmth and make your Christmas a bit more special along with some memories.

Also Ex its been a month since we separated XD , i actually imagined spending a Christmas and new year with you when we were together, either online or IRL. If it was IRL we could have gone to some place where it snows and had fun together, i always wanted to drink a cup of hot chocolate in a freezing temperature with you, i bet you will love hot chocolates, idk why but imagining it makes me happy. I mean Christmas is always about spending time with people we love anyways, though we parted ways I'd still look forward to a day like that as good friends 🙂. But I hope you'll save room for hot chocolate after all the fried items you eat daily 😅

Since we know a lot about each others I'd also like to wish a wonder 2027 and everything you do and wish to be a success including your studies and career which you are super dedicated about, i always loved to listen to you whenever you came back to the boarding house and explain it to me how well you did with your tests and exams, its like a dad listening to his kid's sweet day at school 🤣. I also wish that you lead a good healthy life in the upcoming years since u often have something that's causing issue with your health, so eat well , eat proper meal and take good care of yourself, eat on time, don't skip meals during the night and i also would like you to know if you are hungry you can let me know, I don't mind buying you food. I know we are not in relationship anymore but i don't want you to ever sleep in a empty stomach. Take good care of your granny, her blessings will always stay with you, everyone's gifted to have you around and may happiness always be present in your family. I know you wanted to take good care of your family and prove yourself to them and i wish you all the best in it. Hope all your dreams come true but also never stop grinding you little alien, where every you go, whatever you do jeSUS will always be there for you to protect you and make you succeed or maybe the god will send his guardian angels to guard you and who knows, it could be Raphael the archangel himself 😊, Merry Christmas again!.

Additionally i also hope Juve wont steal your clips anymore or she buys her own stuff, ig if you share this to her it will be sorted 😂 and i want you to take a new year oath that you will drink at least 3 bottle of water per day 🫠 also don't worry about the toppers who look down on your gang cuz I'll pray they learn to treat people with kindness instead 😏

And hey, i might not be involving with your day-to-day things but I'm always there for you too Juliana Belmoro Toress 😉, you can always text me or call me if you feel like it or if u wanna share anything.

Hope you like my little message for you on the Christmas day 😉.

Take Care! 🩵`;
const nightStars = Array.from({ length: 58 }, (_, i) => ({
  left: `${(i * 73.37) % 100}%`,
  top: `${(i * 31.7) % 59}%`,
  size: `${1 + (i % 3)}px`,
  delay: `${-((i * 1.17) % 5)}s`,
}));

const letterLines = letter.split("\n");
const letterLineStarts = [];
let letterOffset = 0;
for (const line of letterLines) {
  letterLineStarts.push(letterOffset);
  letterOffset += line.length + 1;
}

function getLetterLineIndex(charIndex) {
  for (let i = 0; i < letterLines.length; i++) {
    const start = letterLineStarts[i];
    if (
      letterLines[i].trim() &&
      charIndex >= start &&
      charIndex <= start + letterLines[i].length
    ) {
      return i;
    }
  }
  return -1;
}

function LetterText({ highlightedChar = -1, activeLine = -1, lineRefs }) {
  return letterLines.map((line, lineIndex) => {
    let localOffset = 0;
    return (
      <p
        key={lineIndex}
        className={lineIndex === activeLine ? "reading-line" : undefined}
        ref={
          lineRefs
            ? (element) => {
                lineRefs.current[lineIndex] = element;
              }
            : undefined
        }
      >
        {line
          ? line.split(/(\s+)/).map((part, partIndex) => {
              const charIndex = letterLineStarts[lineIndex] + localOffset;
              localOffset += part.length;
              if (!part.trim()) return part;
              const active =
                charIndex <= highlightedChar &&
                highlightedChar < charIndex + part.length;
              return (
                <span
                  key={partIndex}
                  className={
                    active ? "letter-word reading-active" : "letter-word"
                  }
                >
                  {part}
                </span>
              );
            })
          : "\u00a0"}
      </p>
    );
  });
}

function JesusDancer({ guitar = false }) {
  return (
    <svg
      viewBox="0 0 150 190"
      className="character-svg jesus-svg"
      aria-hidden="true"
    >
      <ellipse cx="76" cy="178" rx="43" ry="7" fill="#173f32" opacity=".18" />
      <path
        d="M43 91 Q76 70 111 92 L120 160 Q77 177 31 158Z"
        fill={guitar ? "#9b3e38" : "#f4eee0"}
        stroke="#d7c9a9"
        strokeWidth="2"
      />
      <path
        d="M55 92 Q74 105 96 92 L104 161 Q76 171 47 160Z"
        fill={guitar ? "#b95148" : "#e5d9c4"}
      />
      <path
        d="M76 116 V145 M67 125 H85"
        stroke="#bd9150"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse
        cx="76"
        cy="54"
        rx="39"
        ry="46"
        fill="none"
        stroke="#f5d77f"
        strokeWidth="4"
        opacity=".9"
      />
      <path
        d="M52 42 Q76 17 100 42 Q111 60 99 78 Q89 91 75 90 Q58 88 49 72 Q42 56 52 42Z"
        fill="#d99b70"
      />
      <path
        d="M47 50 Q43 19 76 17 Q107 18 106 51 Q95 34 81 36 Q64 32 47 50Z"
        fill="#60402f"
      />
      <path
        d="M51 66 Q55 97 77 99 Q99 96 103 66 Q97 86 77 86 Q57 84 51 66Z"
        fill="#79513c"
      />
      <circle cx="66" cy="59" r="2.8" fill="#38291f" />
      <circle cx="88" cy="59" r="2.8" fill="#38291f" />
      <path
        d="M69 72 Q77 79 85 71"
        fill="none"
        stroke="#8e4f48"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M47 45 Q76 3 108 45"
        fill="none"
        stroke="#f5d77f"
        strokeWidth="3"
        opacity=".9"
      />
      <g
        className={
          guitar ? "jesus-arms guitar-arms" : "jesus-arms dancing-arms"
        }
      >
        <path
          d="M42 105 Q23 91 17 65 M109 105 Q129 87 132 62"
          fill="none"
          stroke="#d99b70"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
      {guitar ? (
        <g transform="translate(90 87) rotate(-24)">
          <path
            d="M10 36 Q-2 26 7 14 Q16 3 26 15 Q35 27 24 37 Q18 43 10 36Z"
            fill="#d49a45"
            stroke="#714d2d"
            strokeWidth="2"
          />
          <path
            d="M19 19 L60 -15"
            stroke="#8b6037"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path d="M17 17 L60 -17" stroke="#f4e3b8" strokeWidth="1.5" />
          <path
            d="M12 14 L54 -21 M16 18 L58 -17"
            stroke="#fff2cf"
            strokeWidth="1"
          />
        </g>
      ) : (
        <g>
          <path
            d="M25 65 L9 45 M125 62 L142 42"
            stroke="#d99b70"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M9 45 L2 34 M142 42 L149 30"
            stroke="#d99b70"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
      )}
      <path
        d="M48 160 L42 177 M104 160 L112 177"
        stroke="#4a3329"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M34 178 L48 178 M104 178 L119 178"
        stroke="#6d4635"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
function SceneFigure({
  children,
  className,
  label,
  message,
  messages,
  thought = false,
  animate,
  duration = 1.5,
}) {
  const [messageIndex, setMessageIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const messageOptions = messages || [message];
  const currentMessage = messageOptions[messageIndex % messageOptions.length];
  const tilt = className.includes("right") ? -8 : 8;
  const advanceMessage = () =>
    setMessageIndex((index) => (index + 1) % messageOptions.length);
  return (
    <motion.div
      className={`scene-figure ${thought ? "thought-figure" : ""} ${className}`}
      role="img"
      aria-label={`${label}. ${currentMessage}`}
      tabIndex={0}
      animate={reducedMotion ? undefined : animate}
      transition={
        !reducedMotion && animate
          ? { duration, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
      onHoverEnd={advanceMessage}
      onBlur={advanceMessage}
      whileHover={{
        scale: 1.16,
        rotateY: tilt,
        rotateX: -5,
        z: 28,
        transition: { type: "spring", stiffness: 260, damping: 15 },
      }}
      whileTap={{ scale: 1.08 }}
    >
      {children}
      <span className="scene-message" aria-hidden="true">
        {currentMessage}
        {thought && (
          <i className="thought-dots">
            <i />
            <i />
            <i />
          </i>
        )}
      </span>
    </motion.div>
  );
}
function Reindeer({ rudolph = false, className = "" }) {
  return (
    <svg
      className={`reindeer ${className}`}
      viewBox="0 0 220 160"
      aria-hidden="true"
    >
      <g className="deer-legs deer-legs-far">
        <g className="deer-leg leg-hind-far">
          <path
            d="M61 99 Q66 115 58 130 L57 145"
            fill="none"
            stroke="#75472f"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M52 147 H62"
            stroke="#382d26"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
        <g className="deer-leg leg-front-far">
          <path
            d="M122 91 Q128 109 125 126 L128 143"
            fill="none"
            stroke="#75472f"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M123 145 H133"
            stroke="#382d26"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      </g>
      <path
        className="deer-tail"
        d="M48 72 Q32 58 24 66 Q31 80 47 84Z"
        fill="#b98258"
        stroke="#67432e"
        strokeWidth="2"
      />
      <path
        className="deer-body"
        d="M42 75 Q47 48 81 47 Q111 44 136 62 Q150 74 144 98 Q136 116 102 119 Q69 118 49 101 Q39 91 42 75Z"
        fill="#87502f"
        stroke="#563825"
        strokeWidth="2"
      />
      <path
        d="M56 93 Q87 107 133 88 Q129 105 108 111 Q79 114 58 103Z"
        fill="#d4aa7b"
      />
      <circle cx="78" cy="65" r="4" fill="#d8b18a" />
      <circle cx="98" cy="60" r="3" fill="#d8b18a" />
      <g className="deer-head">
        <path
          d="M125 78 Q140 72 145 50 Q149 29 166 28 Q184 29 188 47 Q192 66 179 82 Q167 98 144 98 L129 92Z"
          fill="#a86a43"
          stroke="#67432e"
          strokeWidth="2"
        />
        <path
          d="M147 38 Q137 24 139 11 M152 34 Q166 20 163 7 M139 17 L126 13 M162 15 L176 7 M143 26 L129 30 M160 24 L175 29 M178 37 Q189 25 197 30 M173 42 Q183 35 191 42"
          fill="none"
          stroke="#65442f"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M151 42 Q139 32 134 40 M179 43 Q190 37 198 44"
          fill="none"
          stroke="#87502f"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M146 39 Q135 24 139 11 M153 34 Q167 18 164 6 M140 18 L126 13 M162 14 L177 6 M177 38 Q190 24 198 31"
          fill="none"
          stroke="#d0a878"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M175 57 Q191 53 204 65 Q211 71 204 78 Q192 83 178 74Z"
          fill="#c08356"
          stroke="#67432e"
          strokeWidth="1.5"
        />
        <ellipse cx="176" cy="52" rx="3.4" ry="4" fill="#241b17" />
        <ellipse cx="183" cy="49" rx="2.1" ry="2.7" fill="#f9e3b2" />
        <path
          d="M184 75 Q194 80 203 75"
          fill="none"
          stroke="#563825"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <ellipse
          className={rudolph ? "rudolph-nose" : ""}
          cx="206"
          cy="70"
          rx="8"
          ry="7"
          fill={rudolph ? "#ff3348" : "#573629"}
        />
      </g>
      <path
        d="M126 77 Q143 81 157 69 L160 85 Q147 100 130 94Z"
        fill="#b63f40"
      />
      <path d="M132 88 L145 100 L131 97Z" fill="#f4d36f" />
      <g className="deer-legs deer-legs-near">
        <g className="deer-leg leg-hind-near">
          <path
            d="M69 105 Q73 119 70 132 L72 145"
            fill="none"
            stroke="#95603d"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M67 147 H77"
            stroke="#382d26"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
        <g className="deer-leg leg-front-near">
          <path
            d="M135 94 Q142 109 146 124 L151 138"
            fill="none"
            stroke="#95603d"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M147 140 H157"
            stroke="#382d26"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
function GiftBox({ className }) {
  return (
    <svg
      className={`gift-box ${className}`}
      viewBox="0 0 68 60"
      aria-hidden="true"
    >
      <path d="M8 23 H60 V55 H8Z" fill="#b64243" />
      <path d="M4 17 H64 V27 H4Z" fill="#d95e51" />
      <path d="M29 17 H39 V55 H29Z" fill="#f0ca72" />
      <path
        d="M34 17 C9 16 15 1 26 7 Q32 10 34 17 C36 10 42 2 49 6 Q58 15 34 17Z"
        fill="#f1cc73"
        stroke="#fff0bd"
        strokeWidth="2"
      />
      <path d="M8 31 H60" stroke="#f08c76" strokeWidth="2" opacity=".8" />
    </svg>
  );
}
const treeForms = [
  {
    outer:
      "M60 2 Q52 20 43 31 L54 29 Q45 44 31 56 L45 53 Q35 69 20 83 L39 79 Q28 97 12 114 L34 110 Q23 128 8 146 L38 142 Q30 160 19 178 Q42 173 60 183 Q78 173 101 178 Q90 160 82 142 L112 146 Q97 128 86 110 L108 114 Q92 97 81 79 L100 83 Q85 69 75 53 L89 56 Q75 44 66 29 L77 31 Q68 20 60 2Z",
    inner:
      "M60 35 Q52 49 47 59 L57 57 Q48 72 39 82 L51 79 Q43 94 32 106 L48 103 Q39 119 28 133 L47 130 Q42 147 35 164 Q49 160 60 169 Q71 160 85 164 Q78 147 73 130 L92 133 Q81 119 72 103 L88 106 Q77 94 69 79 L81 82 Q72 72 63 57 L73 59 Q68 49 60 35Z",
  },
  {
    outer:
      "M61 3 Q47 23 38 34 L51 31 Q39 48 27 60 L42 57 Q30 74 17 89 L36 85 Q22 103 6 120 L31 115 Q20 135 9 151 L41 147 Q34 163 25 179 Q46 175 62 184 Q80 174 104 179 Q92 160 85 145 L116 150 Q102 131 89 113 L111 116 Q95 97 82 80 L99 83 Q85 65 74 51 L87 53 Q73 39 66 26 L76 28 Q68 15 61 3Z",
    inner:
      "M61 39 Q51 54 46 64 L57 61 Q47 77 37 88 L51 85 Q40 101 29 114 L47 111 Q39 127 30 141 L50 137 Q45 151 40 165 Q52 162 62 170 Q72 162 87 166 Q80 151 75 136 L95 140 Q84 124 75 108 L91 111 Q81 96 70 82 L84 85 Q74 69 64 58 L75 60 Q68 48 61 39Z",
  },
  {
    outer:
      "M59 1 Q54 18 47 27 L57 26 Q48 40 39 51 L52 49 Q42 64 30 77 L46 74 Q35 90 23 105 L43 102 Q33 119 18 137 L43 134 Q38 153 29 174 Q47 170 59 181 Q73 170 94 175 Q85 155 79 135 L103 138 Q91 120 79 103 L99 106 Q86 89 75 74 L91 77 Q79 62 68 49 L82 51 Q72 39 64 26 L72 27 Q64 16 59 1Z",
    inner:
      "M59 34 Q53 48 49 57 L59 55 Q51 68 43 79 L56 77 Q47 91 37 103 L53 100 Q45 115 35 129 L53 127 Q49 143 43 160 Q53 157 60 166 Q68 157 81 162 Q75 144 71 127 L88 130 Q79 114 71 99 L85 102 Q76 89 67 77 L79 79 Q70 67 62 55 L72 57 Q65 46 59 34Z",
  },
];
function Pine({ className = "", lights = false, variant = 0 }) {
  const form = treeForms[variant % treeForms.length];
  return (
    <svg
      className={`pine ${className}`}
      viewBox="0 0 120 260"
      aria-hidden="true"
    >
      <path d={form.outer} fill="#123f32" />
      <path d={form.inner} fill="#1d6048" />
      <path
        d="M57 15 Q42 37 35 52 M15 112 Q29 109 40 105 M12 144 Q28 142 42 138 M63 15 Q78 37 85 52 M105 112 Q91 109 80 105 M108 144 Q92 142 78 138"
        fill="none"
        stroke="#edf7e9"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".82"
      />
      <path d="M55 181 L65 181 L68 255 L52 255Z" fill="#684b37" />
      <g className="tree-shed-flakes">
        <circle className="shed-flake" cx="31" cy="62" r="2.5" />
        <circle className="shed-flake" cx="82" cy="66" r="2" />
        <circle className="shed-flake" cx="22" cy="96" r="2" />
        <circle className="shed-flake" cx="99" cy="103" r="2.5" />
        <circle className="shed-flake" cx="39" cy="128" r="2" />
        <circle className="shed-flake" cx="83" cy="151" r="2.5" />
        <circle className="shed-flake" cx="56" cy="177" r="2" />
      </g>
      {lights && (
        <>
          <path
            d="M29 94 Q76 112 89 130 Q64 151 31 159 Q62 177 91 178"
            fill="none"
            stroke="#e8c76f"
            strokeWidth="2"
          />
          <g className="tree-bulbs">
            <circle className="bulb bulb-gold" cx="35" cy="96" r="4" />
            <circle className="bulb bulb-red" cx="52" cy="104" r="4" />
            <circle className="bulb bulb-blue" cx="72" cy="114" r="4" />
            <circle className="bulb bulb-green" cx="86" cy="129" r="4" />
            <circle className="bulb bulb-red" cx="76" cy="139" r="4" />
            <circle className="bulb bulb-gold" cx="51" cy="151" r="4" />
            <circle className="bulb bulb-blue" cx="36" cy="159" r="4" />
            <circle className="bulb bulb-green" cx="53" cy="169" r="4" />
            <circle className="bulb bulb-red" cx="80" cy="176" r="4" />
          </g>
          <g className="tree-ribbon">
            <path
              d="M25 92 Q52 108 88 100 M18 128 Q58 145 99 129 M11 164 Q56 180 109 162"
              fill="none"
              stroke="#b53e4a"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M25 92 Q52 108 88 100 M18 128 Q58 145 99 129 M11 164 Q56 180 109 162"
              fill="none"
              stroke="#f3d37b"
              strokeWidth="1"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
          </g>
          <g className="tree-ornaments" stroke="#fff0bd" strokeWidth="1">
            <path
              d="M38 116 V121 M82 139 V144 M56 164 V169 M94 107 V112 M27 146 V151"
              fill="none"
              stroke="#e9d39a"
              strokeWidth="1.5"
            />
            <circle cx="38" cy="124" r="6" fill="#d64f50" />
            <circle cx="82" cy="147" r="6" fill="#78a8c0" />
            <circle cx="56" cy="172" r="6" fill="#d8aa4f" />
            <circle cx="94" cy="115" r="5" fill="#d64f50" />
            <circle cx="27" cy="154" r="5" fill="#dfb950" />
            <path
              d="M35 122 Q38 118 41 122 M79 145 Q82 141 85 145 M53 170 Q56 166 59 170"
              fill="none"
              stroke="#fff4d8"
              strokeWidth="1.5"
            />
          </g>
          <path
            d="M101 117 C113 117 112 131 103 131 C96 131 98 124 103 124"
            fill="none"
            stroke="#fff4d8"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M101 117 C113 117 112 131 103 131 C96 131 98 124 103 124"
            fill="none"
            stroke="#cf4d54"
            strokeWidth="2"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          {variant % 2 === 0 ? (
            <path
              className="tree-star"
              d="M60 2 L66 16 L81 16 L69 25 L73 39 L60 30 L47 39 L51 25 L39 16 L54 16Z"
              fill="#f5d77f"
              stroke="#fff0bd"
              strokeWidth="2"
            />
          ) : null}
        </>
      )}
      <path
        d="M30 237 Q39 227 49 235 Q58 222 68 235 Q78 227 88 238 Q83 248 60 249 Q39 249 30 237Z"
        fill="#f5fbf8"
        stroke="#dcebe5"
        strokeWidth="2"
      />
    </svg>
  );
}
function Snowman() {
  return (
    <svg className="forest-snowman" viewBox="0 0 190 300" aria-hidden="true">
      <defs>
        <radialGradient id="snowman-snow" cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="62%" stopColor="#f2f8fb" />
          <stop offset="100%" stopColor="#bed2de" />
        </radialGradient>
        <linearGradient id="snowman-scarf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#15558e" />
          <stop offset="55%" stopColor="#287db7" />
          <stop offset="100%" stopColor="#49a1d0" />
        </linearGradient>
        <linearGradient id="snowman-hat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#344457" />
          <stop offset="100%" stopColor="#131e2d" />
        </linearGradient>
        <filter
          id="snowman-bulb-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse
        className="snowman-ground-shadow"
        cx="95"
        cy="290"
        rx="56"
        ry="8"
        fill="#18324a"
        opacity=".26"
      />
      <g
        fill="none"
        stroke="#765338"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M62 181 L35 160 L23 143 M37 161 L20 165 M125 181 L153 159 L165 142 M151 160 L168 165" />
      </g>
      <circle
        cx="95"
        cy="239"
        r="51"
        fill="url(#snowman-snow)"
        stroke="#c3d6e0"
        strokeWidth="2"
      />
      <circle
        cx="95"
        cy="169"
        r="38"
        fill="url(#snowman-snow)"
        stroke="#c8dbe5"
        strokeWidth="2"
      />
      <circle
        cx="95"
        cy="103"
        r="30"
        fill="url(#snowman-snow)"
        stroke="#c8dbe5"
        strokeWidth="2"
      />
      <ellipse cx="78" cy="91" rx="7" ry="12" fill="#fff" opacity=".48" />
      <ellipse cx="72" cy="157" rx="8" ry="14" fill="#fff" opacity=".4" />
      <ellipse cx="71" cy="222" rx="10" ry="19" fill="#fff" opacity=".36" />
      <path
        d="M72 69 L76 39 Q97 34 119 40 L123 71Z"
        fill="url(#snowman-hat)"
        stroke="#101c29"
        strokeWidth="2"
      />
      <path
        d="M64 68 Q95 64 131 69 L132 79 Q96 82 62 77Z"
        fill="#1b2737"
        stroke="#101c29"
        strokeWidth="2"
      />
      <path d="M73 66 Q97 70 124 67 L125 73 Q98 76 72 72Z" fill="#c33d49" />
      <path
        d="M78 70 L84 71 M91 71 L97 72 M105 71 L111 71"
        stroke="#f2d47f"
        strokeWidth="2"
      />
      <circle cx="101" cy="96" r="4" fill="#182431" />
      <circle cx="113" cy="102" r="4" fill="#182431" />
      <circle cx="99.5" cy="94.5" r="1.2" fill="#fff" />
      <path
        d="M114 105 L151 99 L118 118Z"
        fill="#ef8734"
        stroke="#ce6425"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M121 108 L145 101"
        fill="none"
        stroke="#f8b25c"
        strokeWidth="1.5"
      />
      <g fill="#4a5967">
        <circle cx="105" cy="116" r="2.2" />
        <circle cx="112" cy="120" r="2.2" />
        <circle cx="120" cy="120" r="2.2" />
        <circle cx="127" cy="117" r="2.2" />
      </g>
      <path
        d="M60 137 Q94 151 130 137 L126 154 Q95 167 57 151Z"
        fill="url(#snowman-scarf)"
        stroke="#174d7d"
        strokeWidth="2"
      />
      <path
        d="M113 148 Q128 144 143 157 L147 225 Q130 235 111 225 L116 185 L100 157Z"
        fill="url(#snowman-scarf)"
        stroke="#174d7d"
        strokeWidth="2"
      />
      <path
        d="M64 144 Q95 157 126 144 M117 157 Q130 162 141 158"
        fill="none"
        stroke="#f1d27b"
        strokeWidth="2"
      />
      <g strokeLinejoin="round">
        <path
          d="M120 189 Q113 184 118 177 Q123 178 126 184 Q128 174 134 177 Q137 183 132 189 Q140 181 142 188 Q140 195 130 197Z"
          fill="#f7bfd3"
          stroke="#fff0f4"
          strokeWidth="1.5"
        />
        <path
          d="M128 195 L128 213 M128 204 Q122 200 119 202 M128 207 Q135 200 139 203"
          fill="none"
          stroke="#bfe39e"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M117 215 Q130 220 141 214"
          fill="none"
          stroke="#f1d27b"
          strokeWidth="2"
        />
      </g>
      <path
        d="M56 205 Q95 229 134 205"
        fill="none"
        stroke="#294d68"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g filter="url(#snowman-bulb-glow)" stroke="#fff" strokeWidth="1">
        <circle
          className="snowman-light snowman-light-a"
          cx="59"
          cy="207"
          r="4"
          fill="#ff6372"
        />
        <circle
          className="snowman-light snowman-light-b"
          cx="73"
          cy="215"
          r="4"
          fill="#ffd45c"
        />
        <circle
          className="snowman-light snowman-light-c"
          cx="87"
          cy="220"
          r="4"
          fill="#78e4ff"
        />
        <circle
          className="snowman-light snowman-light-d"
          cx="103"
          cy="220"
          r="4"
          fill="#9bea85"
        />
        <circle
          className="snowman-light snowman-light-e"
          cx="117"
          cy="215"
          r="4"
          fill="#d39aff"
        />
        <circle
          className="snowman-light snowman-light-f"
          cx="131"
          cy="207"
          r="4"
          fill="#ff9b59"
        />
      </g>
      <g fill="#34404b" stroke="#dbe9ef" strokeWidth="1">
        <circle cx="95" cy="166" r="4.5" />
        <circle cx="95" cy="181" r="4.5" />
        <circle cx="95" cy="196" r="4.5" />
        <circle cx="95" cy="221" r="4.5" />
        <circle cx="95" cy="239" r="4.5" />
      </g>
    </svg>
  );
}
function App() {
  const music = useRef(null),
    voice = useRef(null),
    messageSection = useRef(null),
    letterLineRefs = useRef([]),
    readingActive = useRef(false),
    cursorTrail = useRef(null),
    cursorFrame = useRef(null),
    pointerPosition = useRef({ x: 0, y: 0, angle: 0 });
  const reducedMotion = useReducedMotion();
  const [musicOn, setMusicOn] = useState(false),
    [voiceOn, setVoiceOn] = useState(false),
    [speaking, setSpeaking] = useState(false),
    [showLetter, setShowLetter] = useState(false),
    [highlightedChar, setHighlightedChar] = useState(-1),
    [activeLine, setActiveLine] = useState(-1);
  const scrollBehavior = reducedMotion ? "auto" : "smooth";
  const stopBackground = () => {
    music.current?.pause();
    setMusicOn(false);
  };
  const updateCursorSnow = (event) => {
    if (event.pointerType === "touch") return;
    const previousPosition = pointerPosition.current;
    const deltaX = event.clientX - previousPosition.x;
    const deltaY = event.clientY - previousPosition.y;
    const angle =
      Math.hypot(deltaX, deltaY) > 2
        ? Math.atan2(deltaY, deltaX)
        : previousPosition.angle;
    pointerPosition.current = {
      x: event.clientX,
      y: event.clientY,
      angle,
    };
    if (cursorFrame.current !== null) return;
    cursorFrame.current = window.requestAnimationFrame(() => {
      cursorFrame.current = null;
      const trail = cursorTrail.current;
      if (!trail) return;
      trail.style.setProperty("--cursor-x", `${pointerPosition.current.x}px`);
      trail.style.setProperty("--cursor-y", `${pointerPosition.current.y}px`);
      trail.style.setProperty(
        "--wind-angle",
        `${pointerPosition.current.angle}rad`,
      );
      trail.classList.add("cursor-snow-visible");
    });
  };
  const hideCursorSnow = () => {
    cursorTrail.current?.classList.remove("cursor-snow-visible");
  };
  useEffect(
    () => () => {
      if (cursorFrame.current !== null) {
        window.cancelAnimationFrame(cursorFrame.current);
      }
    },
    [],
  );
  const stopReading = () => {
    readingActive.current = false;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    setHighlightedChar(-1);
    setActiveLine(-1);
  };
  const stopAll = () => {
    stopBackground();
    stopReading();
    voice.current?.pause();
    setVoiceOn(false);
  };
  const readLetter = () => {
    if (
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }
    if (speaking) {
      stopReading();
      return;
    }
    stopAll();
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.rate = 0.94;
    utterance.pitch = 1.08;
    utterance.onboundary = (event) => {
      if (!readingActive.current) return;
      const lineIndex = getLetterLineIndex(event.charIndex);
      if (lineIndex >= 0) setActiveLine(lineIndex);
      if (event.name === "word") setHighlightedChar(event.charIndex);
    };
    utterance.onend = () => {
      if (!readingActive.current) return;
      readingActive.current = false;
      setSpeaking(false);
      setHighlightedChar(-1);
      setActiveLine(-1);
      messageSection.current?.scrollIntoView({
        behavior: scrollBehavior,
        block: "end",
      });
    };
    utterance.onerror = (event) => {
      if (!readingActive.current) return;
      readingActive.current = false;
      setSpeaking(false);
      setHighlightedChar(-1);
      setActiveLine(-1);
      if (event.error !== "canceled" && event.error !== "interrupted") {
        alert("The message could not be read aloud. Please try again.");
      }
    };
    readingActive.current = true;
    messageSection.current?.scrollIntoView({
      behavior: scrollBehavior,
      block: "start",
    });
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };
  useEffect(() => {
    if (!speaking || activeLine < 0) return;
    letterLineRefs.current[activeLine]?.scrollIntoView({
      behavior: scrollBehavior,
      block: "center",
    });
  }, [activeLine, scrollBehavior, speaking]);
  const toggleMusic = async () => {
    if (!music.current) return;
    if (musicOn) {
      stopBackground();
      return;
    }
    try {
      await music.current.play();
    } catch (error) {
      console.error("Could not play the background song.", error);
      alert(
        "Your browser could not start the background song. Please try again.",
      );
    }
  };
  const playVoice = async () => {
    if (voiceOn) {
      voice.current?.pause();
      setVoiceOn(false);
      return;
    }
    stopAll();
    if (!voice.current) return;
    try {
      await voice.current.play();
      setVoiceOn(true);
    } catch (error) {
      console.error("Could not play the voice message.", error);
      alert("The voice message could not be played. Please try again.");
    }
  };
  useEffect(() => {
    const a = voice.current;
    if (!a) return;
    const end = () => setVoiceOn(false);
    a.addEventListener("ended", end);
    return () => a.removeEventListener("ended", end);
  }, []);
  const snowflakes = Array.from({ length: 110 }, (_, i) => ({
    left: `${(i * 37.17) % 100}%`,
    delay: `${-((i * 1.73) % 18)}s`,
    duration: `${9 + ((i * 7) % 13)}s`,
    size: `${2 + (i % 5)}px`,
    drift: `${-35 + (i % 70)}px`,
  }));
  const windGusts = Array.from({ length: 7 }, (_, i) => ({
    top: `${8 + ((i * 19) % 83)}%`,
    delay: `${-((i * 5.3) % 24)}s`,
    duration: `${20 + ((i * 7) % 13)}s`,
  }));
  const groundGusts = Array.from({ length: 6 }, (_, i) => ({
    bottom: `${12 + ((i * 13) % 48)}px`,
    delay: `${-((i * 3.7) % 16)}s`,
    duration: `${8 + ((i * 5) % 10)}s`,
  }));
  return (
    <div
      className="page"
      onPointerMove={updateCursorSnow}
      onPointerLeave={hideCursorSnow}
    >
      <div className="forest-backdrop" aria-hidden="true">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="star-field">
          {nightStars.map((star, i) => (
            <i
              key={i}
              style={{
                left: star.left,
                top: star.top,
                "--star-size": star.size,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
        <div className="moon" />
        <div className="snow-hill snow-hill-far" />
        <div className="snow-hill snow-hill-near" />
        <Pine className="tree tree-a tree-back" lights variant={0} />
        <Pine className="tree tree-b tree-back" lights variant={1} />
        <Pine className="tree tree-c tree-back" lights variant={2} />
        <Pine className="tree tree-d tree-middle" lights variant={1} />
        <Pine className="tree tree-e tree-middle" lights variant={2} />
        <Pine className="tree tree-f tree-middle" lights variant={0} />
        <Pine className="tree tree-g tree-front" lights variant={1} />
        <div className="snow-ground" />
        <div className="snow-layer snow-layer-back" />
        <div className="snow-layer snow-layer-middle" />
        <div className="snow-layer snow-layer-front" />
        <Reindeer className="reindeer-extra" />
        <Reindeer className="reindeer-back-one" />
        <Reindeer className="reindeer-back-two" />
        <Reindeer className="reindeer-rudolph" rudolph />
        {["a", "b", "c", "d", "e", "f", "g"].map((tree) => (
          <GiftBox key={tree} className={`gift-${tree}`} />
        ))}
        <Snowman />
      </div>
      <div id="snow" aria-hidden="true">
        {snowflakes.map((s, i) => (
          <i
            key={i}
            className={`snowflake snowflake-${i % 3}`}
            style={{
              left: s.left,
              animationDelay: s.delay,
              animationDuration: s.duration,
              "--size": s.size,
              "--drift": s.drift,
            }}
          />
        ))}
      </div>
      <div className="snow-wind" aria-hidden="true">
        {windGusts.map((gust, i) => (
          <div
            key={i}
            className="wind-gust"
            style={{
              top: gust.top,
              animationDelay: gust.delay,
              animationDuration: gust.duration,
            }}
          >
            <i />
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
      <div className="ground-wind" aria-hidden="true">
        {groundGusts.map((gust, i) => (
          <div
            key={i}
            className="ground-gust"
            style={{
              bottom: gust.bottom,
              animationDelay: gust.delay,
              animationDuration: gust.duration,
            }}
          >
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
      <nav>
        <span className="brand">
          <Snowflake size={15} /> a tiny christmas corner
        </span>
        <button
          className="music-toggle"
          onClick={toggleMusic}
          aria-label={
            musicOn ? "Stop background music" : "Play background music"
          }
        >
          {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}{" "}
          {musicOn ? "Stop music" : "Play music"}
        </button>
      </nav>
      <div
        className="content-scroll"
        role="region"
        aria-label="Christmas wish content"
        tabIndex={0}
      >
        <header className="hero">
          <div className="hero-stage">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              <span className="eyebrow">A LITTLE FESTIVE SURPRISE FOR</span>
              <h1>
                Juliana<span>♡</span>
              </h1>
              <p className="subtitle">
                A little snow, a little music and few memories
              </p>
              <a className="cta" href="#message">
                Wander into the snow <span>↓</span>
              </a>
            </motion.div>
            <div className="hero-sparkle sparkle-a">✦</div>
            <div className="hero-sparkle sparkle-b">✧</div>
            <div className="hero-sparkle sparkle-c">❄</div>
            <div className="side-scenes">
              <div className="side-scene side-scene-left">
                <SceneFigure
                  className="side-jesus"
                  label="Jesus dancing"
                  message="Merry Christmas!"
                  messages={[
                    "Merry Christmas!",
                    "It’s my 2027th bday!",
                    "Hey, Julina!",
                  ]}
                  thought
                  animate={{ y: [0, -3, 0], rotate: [-1, 1, -1] }}
                  duration={2.2}
                >
                  <JesusDancer />
                </SceneFigure>
              </div>
              <div className="side-scene side-scene-right">
                <SceneFigure
                  className="side-jesus scene-figure-right"
                  label="Jesus playing guitar"
                  message="Merry Christmas!"
                  messages={[
                    "Merry Christmas!",
                    "It’s my 2027th bday!",
                    "Hey, Julina!",
                  ]}
                  thought
                  animate={{ y: [0, -2, 0], rotate: [1, -1, 1] }}
                  duration={2.6}
                >
                  <JesusDancer guitar />
                </SceneFigure>
              </div>
            </div>
          </div>
          <div className="garland">
            <span /> ✦　❄　✧　✦　❄　✧　✦　❄　✧　✦ <span />
          </div>
        </header>
        <main>
          <motion.section
            id="message"
            className="letter-section glass-card"
            ref={messageSection}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="letter-stamp">
              <span>✉</span>
              <i>✦</i>
            </div>
            <span className="eyebrow">A NOTE FOR YOU</span>
            <h2>A little message, just because.</h2>
            <div className="read-aloud-option">
              <p className="read-aloud-note">
                I know it’s a big message and can be hard to read 😂, so I’ve
                added an option to let the computer read it for you 😉
              </p>
              <button className="primary" onClick={readLetter}>
                <Volume2 size={18} />
                {speaking ? "Stop reading" : "Read it to me"}
              </button>
            </div>
            <div className="letter-paper">
              <div className="paper-top">
                A little note, wrapped with a bow <span>♡</span>
              </div>
              <LetterText
                highlightedChar={highlightedChar}
                activeLine={activeLine}
                lineRefs={letterLineRefs}
              />
              <div className="paper-sign">warm wishes, always ✦</div>
            </div>
            <div className="actions">
              <button
                className="secondary"
                onClick={() => {
                  stopAll();
                  setShowLetter((v) => !v);
                }}
              >
                <BookOpen size={17} />
                {showLetter ? "Close note" : "Read quietly"}
              </button>
            </div>
            <a className="primary unlock-memories" href="#memories">
              Unlock memories <span aria-hidden="true">↓</span>
            </a>
          </motion.section>
          <AnimatePresence>
            {showLetter && (
              <motion.div
                className="letter-pop"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
              >
                <button onClick={() => setShowLetter(false)}>×</button>
                <LetterText />
              </motion.div>
            )}
          </AnimatePresence>
          <motion.section
            id="memories"
            className="section memories-section"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-heading">
              <span className="section-icon">
                <Gift size={19} />
              </span>
              <span className="eyebrow">THE MEMORY ORNAMENTS</span>
              <h2>A few little snapshots</h2>
              <p className="intro">
                Tiny moments, dressed up for the holidays. Hover or tap for a
                sprinkle of magic.
              </p>
            </div>
            <div className="photo-grid">
              {photos.map((p, i) => (
                <motion.figure
                  key={p.src}
                  whileHover={{ y: -12, rotate: i % 2 ? 3 : -3, scale: 1.045 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 230, damping: 14 }}
                  className={`polaroid polaroid-${i + 1}`}
                >
                  <div className="photo">
                    <img
                      src={p.src}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement.classList.add("empty");
                      }}
                      alt={p.caption}
                    />
                    <span className="placeholder">
                      <Sparkles />
                      <small>Image unavailable</small>
                    </span>
                    <span className="overlay">
                      <span>❄</span>
                      <span>✦</span>
                      <span>♡</span>
                      <span>✧</span>
                      <b>memory unlocked!</b>
                    </span>
                  </div>
                  <figcaption>{p.caption}</figcaption>
                </motion.figure>
              ))}
            </div>
            <motion.div
              className="special-photo"
              whileHover={{ scale: 1.035, rotate: 0 }}
              transition={{ type: "spring", stiffness: 180 }}
            >
              <img
                src={prettyPhoto}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement.classList.add("special-empty");
                }}
                alt="A special photo"
              />
              <div className="special-placeholder">
                <Heart size={30} />
                <br />
                Your best pic that i have
              </div>
              <div className="heart-float">♡　♥　♡　♥　♡</div>
              <p>You are pretty and i ain't capping about it to you!</p>
            </motion.div>
            <a className="primary voice-message-link" href="#voice-message">
              I've got a voice message for ya 😉
              <span aria-hidden="true">↓</span>
            </a>
          </motion.section>
          <motion.section
            id="voice-message"
            className="voice-section glass-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="voice-orbit">
              <div className="voice-icon">
                <Mic2 />
              </div>
              <i />
              <b />
            </div>
            <span className="eyebrow">ONE LAST THING</span>
            <h2>And hey… a final voice message for yaa 😉</h2>
            <p className="intro">
              A little bonus round — because sometimes it's nicer to hear it in
              someone's own voice.
            </p>
            <div className="voice-player">
              <button
                className="voice-play"
                aria-label={voiceOn ? "Pause voice message" : "Play voice message"}
                onClick={playVoice}
              >
                {voiceOn ? <Pause /> : <Play />}
              </button>
              <div className="voice-wave">
                {Array.from({ length: 19 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <Headphones size={19} />
            </div>
            <audio
              ref={voice}
              preload="metadata"
              onPlay={() => {
                stopBackground();
                setVoiceOn(true);
              }}
              onPause={() => setVoiceOn(false)}
              onEnded={() => setVoiceOn(false)}
            >
              <source
                src={voiceMessage}
                type='audio/mp4; codecs="mp4a.40.2"'
              />
              <source src={voiceMessageMp3} type="audio/mpeg" />
            </audio>
          </motion.section>
        </main>
        <footer>
          <span className="footer-flake">❄</span>
          <p>
            Made with a little festive chaos & lots of good wishes{" "}
            <Heart size={14} fill="currentColor" />
          </p>
          <small>Merry Christmas, Juliana!</small>
        </footer>
      </div>
      <audio
        ref={music}
        src={christmasSong}
        loop
        autoPlay
        preload="auto"
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
        volume={0.4}
      />
      <div ref={cursorTrail} className="cursor-snow" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
