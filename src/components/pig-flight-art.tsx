/** Hero illustration: the Fatpig mascot taking flight. Labelled for screen readers as an image. */
export function PigFlightArt() {
  return (
    <svg
      className="art"
      viewBox="0 0 540 440"
      aria-label="A winged pink pig taking flight"
      role="img"
    >
      <g
        stroke="#191716"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="#fffef8"
      >
        <path id="cloud" strokeWidth="3" d="M18 112q-2-20 21-21c1-39 59-45 64 0q27-4 30 21Z" />
        <use href="#cloud" transform="translate(351 243) scale(1.2)" />
        <path
          d="M5 413Q157 358 92 335C45 320 45 403 174 310"
          fill="none"
          strokeDasharray="9 12"
          strokeWidth="3"
        />
        <g transform="rotate(-17 280 230)">
          <path d="M297 158Q300 23 260 38Q241 48 249 96L206 137Z" />
          <g fill="#ff84ae">
            <path d="M157 269L97 311Q95 339 124 346L204 298M291 300L346 365Q371 367 378 340L347 280" />
            <path d="M136 194C87 202 75 146 101 149C129 153 91 198 66 155" fill="none" />
            <path d="M359 154Q397 80 413 113L413 179Z" />
            <path
              fill="#ff98ba"
              d="M412 177C371 79 150 78 111 203Q100 245 128 284L86 298Q72 321 98 342L174 319Q227 349 303 326L358 368Q391 365 391 335L362 301Q427 276 434 210Z"
            />
            <path d="M311 163Q294 78 321 92Q364 109 370 138" />
            <ellipse cx="429" cy="224" rx="53" ry="44" />
          </g>
          <g fill="#191716" stroke="none">
            <ellipse cx="359" cy="188" rx="7" ry="11" />
            <ellipse cx="411" cy="222" rx="7" ry="14" />
            <ellipse cx="448" cy="222" rx="7" ry="14" />
            <path d="M108 292L123 336L97 343Q72 322 86 298ZM374 314L339 355L358 368Q392 367 391 335Z" />
          </g>
          <path d="M330 238q8 27 36 16M344 162q8-7 16-5" fill="none" />
          <ellipse cx="313" cy="217" rx="20" ry="11" fill="#f55d91" stroke="none" />
          <path d="M263 205C279 125 206 114 157 46Q135 27 129 64Q125 104 161 135C115 103 96 135 145 175C100 158 121 224 211 231Q250 232 263 205Z" />
          <path d="M161 135l28 17m-44 23 36 14" fill="none" />
        </g>
      </g>
    </svg>
  )
}
