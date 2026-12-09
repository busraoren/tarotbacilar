// Alaturka Mısır temasının orijinal SVG çizimleri.
// Hepsi bu projeye özel, sabit (statik) metinlerdir; kullanıcı girdisi içermez.
// Paylaşılan gradyan/desen kimlikleri (#gold, #hier, #back ...) EgyptDefs içinde tanımlıdır.

export const DEFS = `
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .8  0 0 0 0 .5  0 0 0 .7 -.25"/></filter>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe19a"/><stop offset=".5" stop-color="#d9a03e"/><stop offset="1" stop-color="#8a5a1c"/></linearGradient>
<linearGradient id="goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d27c"/><stop offset="1" stop-color="#7a4c16"/></linearGradient>
<pattern id="hier" width="230" height="30" patternUnits="userSpaceOnUse">
<g fill="none" stroke="#e8b85a" stroke-width="1.6">
<path d="M8 15 Q22 4 36 15 Q22 26 8 15Z"/><circle cx="22" cy="15" r="3.5" fill="#e8b85a"/><path d="M8 20 Q4 26 9 28"/>
<circle cx="62" cy="9" r="5"/><path d="M62 14V28M54 19H70"/>
<path d="M84 10q5-6 10 0t10 0t10 0M84 18q5-6 10 0t10 0t10 0M84 26q5-6 10 0t10 0t10 0"/>
<path d="M140 26L146 6L152 26M143 17h6"/><circle cx="146" cy="5" r="2.5" fill="#e8b85a"/>
<ellipse cx="180" cy="16" rx="8" ry="6" fill="#e8b85a" fill-opacity=".35"/><path d="M172 16h-8M188 16h8M180 10V6M180 22v4"/>
<path d="M208 8q8 0 8 8t-8 8h-8"/><path d="M200 8h16"/>
</g>
</pattern>
<pattern id="col" width="60" height="230" patternUnits="userSpaceOnUse">
<g fill="none" stroke="#e8b85a" stroke-width="1.6" stroke-opacity=".75">
<path d="M12 22Q30 8 48 22Q30 36 12 22Z"/><circle cx="30" cy="22" r="4" fill="#e8b85a"/>
<circle cx="30" cy="62" r="7"/><path d="M30 69V96M18 78H42"/>
<path d="M12 120q6-7 12 0t12 0t12 0M12 130q6-7 12 0t12 0t12 0"/>
<path d="M18 176L30 142L42 176M24 162h12"/>
<ellipse cx="30" cy="205" rx="12" ry="9" fill="#e8b85a" fill-opacity=".3"/><path d="M18 205h-8M42 205h8"/>
</g>
</pattern>
<pattern id="stone" width="40" height="13" patternUnits="userSpaceOnUse"><path d="M0 12.5H40M20 0V12.5" stroke="#000" stroke-opacity=".38" fill="none"/></pattern>
<radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset=".5" stop-color="#e8943a" stop-opacity=".18"/><stop offset="1" stop-color="#e8943a" stop-opacity="0"/></radialGradient>
<radialGradient id="moon" cx="40%" cy="38%" r="70%"><stop offset="0" stop-color="#fff0c4"/><stop offset=".6" stop-color="#f3bf6a"/><stop offset="1" stop-color="#c4762a"/></radialGradient>
<radialGradient id="glowf" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb84a" stop-opacity=".8"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0604"/><stop offset=".55" stop-color="#2b1509"/><stop offset="1" stop-color="#7a3c14"/></linearGradient>
<linearGradient id="lit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d79a4e"/><stop offset="1" stop-color="#7a4a22"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1f0e"/><stop offset="1" stop-color="#1a0d06"/></linearGradient>
<linearGradient id="dune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5223"/><stop offset="1" stop-color="#2b160a"/></linearGradient>
<g id="flameG"><path d="M0 0C-13-16-6-30 0-48C6-30 13-16 0 0Z" fill="#ff8a1f"/><path d="M0 0C-7-9-3-18 0-30C3-18 7-9 0 0Z" fill="#ffd36a"/></g>
<g id="camel"><ellipse cx="58" cy="56" rx="34" ry="13"/><circle cx="46" cy="42" r="10"/><circle cx="70" cy="42" r="10"/><path d="M88 52C100 44 100 30 98 20" fill="none" stroke="#0d0805" stroke-width="9" stroke-linecap="round"/><ellipse cx="105" cy="17" rx="10" ry="5" transform="rotate(18 105 17)"/><path d="M26 54C16 58 16 72 20 80" fill="none" stroke="#0d0805" stroke-width="3"/><path d="M38 64V98M47 64V98M72 64V98M81 64V98" stroke="#0d0805" stroke-width="4.5"/></g>
<g id="cat"><path d="M28 178C16 130 24 84 40 64H62C78 84 86 130 74 178Z" fill="url(#goldv)"/><path d="M74 172C100 172 104 140 88 136" fill="none" stroke="#b97d2a" stroke-width="7" stroke-linecap="round"/><ellipse cx="51" cy="48" rx="17" ry="16" fill="url(#gold)"/><path d="M36 42L32 12L48 32ZM66 42L70 12L54 32Z" fill="url(#gold)"/><path d="M37 36L36 20L44 31ZM65 36L66 20L58 31Z" fill="#7a4c16"/><path d="M40 46q5-5 9 0M55 46q5-5 9 0" stroke="#2a1608" stroke-width="2.2" fill="none"/><path d="M38 47L30 50M64 47L72 50" stroke="#2a1608" stroke-width="1.8"/><path d="M49 55h4l-2 3Z" fill="#7a2a1a"/><path d="M34 70Q51 90 68 70" fill="none" stroke="#2a8a8a" stroke-width="5"/><path d="M36 76Q51 96 66 76" fill="none" stroke="#fbe19a" stroke-width="3"/><path d="M42 82q9 10 18 0" fill="none" stroke="#c4402a" stroke-width="3"/><path d="M40 100v78M62 100v78" stroke="#8a5a1c" stroke-width="1.2" opacity=".6"/><rect x="14" y="176" width="76" height="10" rx="2" fill="#6a4010"/></g>
<g id="back"><rect x="1" y="1" width="98" height="168" rx="6" fill="#3a1c0c" stroke="#e8b85a" stroke-width="2"/><rect x="7" y="7" width="86" height="156" rx="3" fill="none" stroke="#b9822e" stroke-width="1"/><path d="M12 12L88 158M88 12L12 158M12 85H88M50 12V158" stroke="#7a4a22" stroke-width="1" opacity=".8"/><circle cx="50" cy="85" r="26" fill="#2a1408" stroke="#e8b85a" stroke-width="1.5"/><circle cx="50" cy="85" r="10" fill="#e8b85a"/><path d="M50 52V60M50 110V118M17 85H25M75 85H83M27 62l6 6M67 102l6 6M73 62l-6 6M33 102l-6 6" stroke="#e8b85a" stroke-width="1.8"/><path d="M50 20l7 10h-14ZM50 150l7-10h-14Z" fill="#e8b85a"/><path d="M12 12h14M74 12h14M12 158h14M74 158h14" stroke="#e8b85a" stroke-width="2"/></g>
<g id="torch"><rect x="-4" y="0" width="8" height="150" fill="#3a2010"/><path d="M-16 0H16L10 -22H-10Z" fill="url(#goldv)"/><circle cx="0" cy="-20" r="46" fill="url(#glowf)"/><g transform="translate(0 -18)" class="flame"><use href="#flameG"/></g></g>
`;

/** Ana sayfa kahraman sahnesi: dev ay, piramitler, kervan, Bastet, sütunlar, meşaleler. */
export const HERO_SCENE = `
<rect width="1440" height="820" fill="url(#sky)"/>
<g fill="#ffe9b8"><circle class="tw" cx="90" cy="60" r="1.8"/><circle class="tw" cx="210" cy="140" r="1.2"/><circle class="tw" cx="330" cy="70" r="1.6"/><circle class="tw" cx="450" cy="190" r="1.2"/><circle class="tw" cx="540" cy="50" r="1.8"/><circle class="tw" cx="960" cy="70" r="1.6"/><circle class="tw" cx="1080" cy="170" r="1.2"/><circle class="tw" cx="1190" cy="60" r="1.8"/><circle class="tw" cx="1300" cy="130" r="1.4"/><circle class="tw" cx="1380" cy="210" r="1.2"/><circle class="tw" cx="640" cy="30" r="1"/><circle class="tw" cx="800" cy="38" r="1.3"/><circle class="tw" cx="150" cy="260" r="1"/><circle class="tw" cx="1260" cy="290" r="1"/></g>
<circle cx="720" cy="250" r="340" fill="url(#halo)"/>
<circle cx="720" cy="250" r="170" fill="url(#moon)"/>
<g fill="#b9692a" opacity=".38"><circle cx="672" cy="205" r="24"/><circle cx="772" cy="290" r="32"/><circle cx="700" cy="318" r="14"/><circle cx="762" cy="198" r="11"/><circle cx="650" cy="270" r="9"/><circle cx="800" cy="236" r="7"/></g>
<path d="M590 130Q720 70 850 130" fill="none" stroke="#fff3cf" stroke-opacity=".25" stroke-width="2"/>
<path d="M0 560Q200 500 420 548T820 530T1160 552T1440 520V680H0Z" fill="#4a2410"/>
<g>
<polygon points="150,640 250,520 350,640" fill="url(#shade)"/><polygon points="250,520 350,640 250,640" fill="url(#lit)" opacity=".7"/><polygon points="150,640 250,520 350,640" fill="url(#stone)"/>
<polygon points="400,640 570,400 740,640" fill="url(#shade)"/><polygon points="570,400 740,640 570,640" fill="url(#lit)"/><polygon points="400,640 570,400 740,640" fill="url(#stone)"/>
<polygon points="700,640 890,430 1080,640" fill="url(#shade)"/><polygon points="890,430 700,640 890,640" fill="url(#lit)"/><polygon points="700,640 890,430 1080,640" fill="url(#stone)"/>
<polygon points="1120,640 1210,540 1300,640" fill="url(#shade)"/><polygon points="1210,540 1120,640 1210,640" fill="url(#lit)" opacity=".7"/><polygon points="1120,640 1210,540 1300,640" fill="url(#stone)"/>
</g>
<g stroke="#0d0805" fill="none" stroke-linecap="round">
<g transform="translate(1330 660)"><path d="M0 0Q-8-60 6-120" stroke-width="7"/><path d="M6-120Q-30-140-56-116M6-120Q-20-160-50-160M6-120Q20-166 52-158M6-120Q44-142 62-114M6-120Q10-170 0-176" stroke-width="4"/></g>
<g transform="translate(1385 676) scale(.8)"><path d="M0 0Q8-60-6-120" stroke-width="7"/><path d="M-6-120Q30-140 56-116M-6-120Q20-160 50-160M-6-120Q-20-166-52-158M-6-120Q-44-142-62-114" stroke-width="4"/></g>
<g transform="translate(90 670)"><path d="M0 0Q8-50-4-100" stroke-width="7"/><path d="M-4-100Q30-120 54-98M-4-100Q18-138 46-136M-4-100Q-22-142-50-134M-4-100Q-40-120-58-96" stroke-width="4"/></g>
</g>
<path d="M0 650Q240 610 520 646T1020 640T1440 622V820H0Z" fill="url(#dune)"/>
<g fill="#0d0805"><g transform="translate(330 596) scale(.7)"><use href="#camel"/></g><g transform="translate(410 604) scale(.62)"><use href="#camel"/></g><g transform="translate(480 610) scale(.55)"><use href="#camel"/></g></g>
<path d="M0 730Q300 690 640 724T1440 700V820H0Z" fill="#1d0f07"/>
<g stroke="#c98a4a" stroke-opacity=".12" fill="none"><path d="M60 760q60-8 120 0M320 780q80-10 160 0M700 764q70-8 140 0M1050 786q80-10 170 0M1260 752q50-6 100 0"/></g>
<g transform="translate(250 580) scale(.95)"><use href="#cat"/></g>
<g transform="translate(1100 580) scale(-.95 .95) translate(-100 0)"><use href="#cat"/></g>
<g>
<rect x="0" y="0" width="112" height="820" fill="#1b0f07"/><rect x="8" y="30" width="96" height="790" fill="#2a1609" stroke="#b9822e" stroke-opacity=".5"/><rect x="26" y="50" width="60" height="740" fill="url(#col)"/>
<path d="M0 0H112V34Q56 54 0 34Z" fill="#3a2010" stroke="#b9822e" stroke-opacity=".6"/>
<rect x="1328" y="0" width="112" height="820" fill="#1b0f07"/><rect x="1336" y="30" width="96" height="790" fill="#2a1609" stroke="#b9822e" stroke-opacity=".5"/><rect x="1354" y="50" width="60" height="740" fill="url(#col)"/>
<path d="M1328 0H1440V34Q1384 54 1328 34Z" fill="#3a2010" stroke="#b9822e" stroke-opacity=".6"/>
</g>
<g transform="translate(150 280)"><use href="#torch"/></g>
<g transform="translate(1290 280)"><use href="#torch"/></g>
`;

export const CANDLE = `<circle cx="20" cy="22" r="26" fill="url(#glowf)"/><g transform="translate(20 28) scale(.45)" class="flame"><use href="#flameG"/></g><rect x="12" y="30" width="16" height="62" rx="2" fill="#e8d3a0"/><path d="M12 36Q14 52 12 58M28 40Q26 54 28 62" stroke="#c9a96a" stroke-width="2" fill="none"/><ellipse cx="20" cy="94" rx="18" ry="5" fill="url(#gold)"/>`;

export const CUP = `<path class="steam" d="M34 16q-6-6 0-12M46 16q-6-6 0-12" stroke="#f3e2b8" fill="none"/><ellipse cx="42" cy="58" rx="38" ry="9" fill="#e8d3a0" stroke="#8a5a1c"/><path d="M14 24H70Q68 50 56 54H28Q16 50 14 24Z" fill="#f3e2b8" stroke="#8a5a1c"/><path d="M70 30q14 0 10 12q-3 6-12 6" fill="none" stroke="#8a5a1c" stroke-width="3"/><ellipse cx="42" cy="24" rx="28" ry="5" fill="#3a1c0c"/><path d="M26 34q16 8 32 0" stroke="#2a8a8a" fill="none"/>`;

export const ANKH = `<circle cx="15" cy="11" r="8" fill="none" stroke="url(#gold)" stroke-width="4"/><path d="M15 19V50M4 30H26" stroke="url(#gold)" stroke-width="4"/>`;

/** Açık Güneş kartı (yüz). Tüm viewBox 0 0 100 170. */
export const SUN_CARD = `<rect x="1" y="1" width="98" height="168" rx="6" fill="#f3e2b8" stroke="#b9822e" stroke-width="2"/><rect x="7" y="7" width="86" height="156" rx="3" fill="#7fb6c9" stroke="#7a4c16"/><rect x="7" y="110" width="86" height="53" fill="#d9a85a"/><circle cx="50" cy="62" r="22" fill="#ffd05a"/><g stroke="#f0a020" stroke-width="3"><path d="M50 26V14M50 110V98M14 62H26M74 62H86M24 36l8 8M76 88l-8-8M76 36l-8 8M24 88l8-8"/></g><circle cx="44" cy="58" r="2" fill="#7a3b1d"/><circle cx="56" cy="58" r="2" fill="#7a3b1d"/><path d="M42 68q8 7 16 0" stroke="#7a3b1d" fill="none" stroke-width="2"/><path d="M16 110Q30 100 40 112M60 112Q72 100 86 110" stroke="#7a4c16" fill="none" stroke-width="2"/><path d="M14 150h72" stroke="#7a4c16"/><text x="50" y="159" text-anchor="middle" font-family="serif" font-weight="700" font-size="10" fill="#3a2010">GÜNEŞ</text>`;

export const ANGEL_CARD = `<rect x="1" y="1" width="98" height="168" rx="6" fill="#1d2a3a" stroke="#e8b85a" stroke-width="2"/><rect x="7" y="7" width="86" height="156" rx="3" fill="none" stroke="#b9822e"/><path d="M50 70Q20 40 8 70Q24 66 36 82Q44 90 50 90Q56 90 64 82Q76 66 92 70Q80 40 50 70Z" fill="url(#gold)"/><circle cx="50" cy="104" r="11" fill="#f3e2b8"/><path d="M40 118Q50 150 60 118Z" fill="#f3e2b8"/><ellipse cx="50" cy="90" rx="14" ry="4" fill="none" stroke="#fbe19a" stroke-width="2"/>`;

export const KATINA_CARD = `<rect x="1" y="1" width="98" height="168" rx="6" fill="#f3e2b8" stroke="#b9822e" stroke-width="2"/><path d="M50 40C30 20 14 44 50 80C86 44 70 20 50 40Z" fill="#a8261a"/><text x="12" y="26" font-family="serif" font-size="18" fill="#a8261a">K</text><text x="88" y="156" text-anchor="end" font-family="serif" font-size="18" fill="#a8261a" transform="rotate(180 82 150)">K</text><path d="M50 100l10 16h-20ZM50 124c-14 0-14 18 0 26c14-8 14-26 0-26Z" fill="#2a1608"/>`;

export const LOGO = `<circle cx="26" cy="26" r="24" fill="#1a0f07" stroke="url(#gold)" stroke-width="2"/><path d="M26 9L42 41H10Z" fill="none" stroke="#e8b85a" stroke-width="1.5"/><path d="M14 33H38M18 25H34" stroke="#b9822e"/><circle cx="26" cy="29" r="4" fill="#e8b85a"/><path d="M20 29q6-6 12 0" stroke="#1a0f07" fill="none"/>`;

export const EYE = `<path d="M4 16Q32-8 60 16Q32 40 4 16Z" fill="none" stroke="#e8b85a" stroke-width="2"/><circle cx="32" cy="16" r="7" fill="#e8b85a"/><circle cx="32" cy="16" r="3" fill="#0d0805"/><path d="M32 30Q28 36 20 36M32 30Q38 34 36 28" stroke="#e8b85a" fill="none" stroke-width="2"/>`;

/** Yorumcu portreleri. Hepsi viewBox 0 0 210 250. */
export const PORTRAIT_AYSEL = `<path d="M10 250V100Q10 6 105 6T200 100V250Z" fill="#5a3418" stroke="url(#gold)" stroke-width="3"/><path d="M20 250V102Q20 16 105 16T190 102V250Z" fill="#3b2210"/><circle cx="105" cy="110" r="90" fill="url(#glowf)" opacity=".45"/>
<path d="M30 250Q36 186 105 176Q174 186 180 250Z" fill="#7a3b4a"/><path d="M52 250V204M70 250V190M88 250V182M122 250V182M140 250V190M158 250V204" stroke="#c97a8a" stroke-width="4" opacity=".6"/>
<path d="M86 164H124V184Q105 196 86 184Z" fill="#e0b08a"/>
<circle cx="105" cy="108" r="46" fill="#e8bd96"/><circle cx="105" cy="52" r="20" fill="#cfc8bd"/>
<path d="M56 100Q58 56 105 52Q152 56 154 100Q146 74 105 72Q64 74 56 100Z" fill="#d9d2c6"/>
<circle cx="86" cy="108" r="13" fill="none" stroke="#6a4010" stroke-width="2.5"/><circle cx="124" cy="108" r="13" fill="none" stroke="#6a4010" stroke-width="2.5"/><path d="M99 108H111" stroke="#6a4010" stroke-width="2.5"/>
<circle cx="86" cy="109" r="3.2" fill="#3a2010"/><circle cx="124" cy="109" r="3.2" fill="#3a2010"/>
<path d="M74 92Q86 86 98 92M112 92Q124 86 136 92" stroke="#9a948a" stroke-width="2.5" fill="none"/>
<path d="M92 134Q105 146 118 134" stroke="#a8261a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="76" cy="128" r="7" fill="#e8908a" opacity=".5"/><circle cx="134" cy="128" r="7" fill="#e8908a" opacity=".5"/>
<g transform="translate(16 190)"><ellipse cx="26" cy="46" rx="26" ry="7" fill="#e8d3a0" stroke="#8a5a1c"/><path d="M6 14H46Q44 40 34 44H18Q8 40 6 14Z" fill="#f3e2b8" stroke="#8a5a1c"/><path d="M46 20q12 0 8 10q-3 5-10 5" fill="none" stroke="#8a5a1c" stroke-width="3"/><ellipse cx="26" cy="14" rx="20" ry="4" fill="#3a1c0c"/><path class="steam" d="M18 8q-5-6 0-12M30 8q-5-6 0-12" stroke="#f3e2b8" fill="none"/></g>
<g transform="translate(140 196)"><circle cx="22" cy="28" r="20" fill="#c0506a"/><path d="M8 20Q22 30 36 18M6 30Q22 40 38 28" stroke="#f0a0b4" fill="none" stroke-width="2"/><path d="M4 4L40 50M40 4L6 50" stroke="#e8c98a" stroke-width="3" stroke-linecap="round"/><path d="M22 48Q10 52 20 56" stroke="#c0506a" fill="none" stroke-width="2"/></g>`;

export const PORTRAIT_FERIDE = `<path d="M10 250V100Q10 6 105 6T200 100V250Z" fill="#3a1c24" stroke="url(#gold)" stroke-width="3"/><path d="M20 250V102Q20 16 105 16T190 102V250Z" fill="#2a1218"/><circle cx="105" cy="110" r="90" fill="url(#glowf)" opacity=".3"/>
<path d="M22 250Q30 186 105 178Q180 186 188 250Z" fill="#17171c"/><path d="M82 180L105 216L128 180" fill="#8a2a3a" stroke="#0a0a0c" stroke-width="2"/><path d="M60 190L82 250M150 190L128 250" stroke="#2c2c34" stroke-width="3"/>
<path d="M44 108Q36 60 80 44Q120 34 156 54Q176 80 166 170L150 150L148 108ZM62 110L48 190Q70 200 80 176Z" fill="#1c0e0a"/>
<path d="M86 160H124V184Q105 196 86 184Z" fill="#dba684"/>
<ellipse cx="105" cy="108" rx="43" ry="48" fill="#e2b090"/>
<path d="M62 100Q70 56 112 56Q146 60 150 96Q132 72 100 78Q76 84 62 100Z" fill="#1c0e0a"/>
<path d="M76 108q10-7 22 0M112 108q10-7 22 0" stroke="#1a0a06" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 108L102 105M134 108L142 104" stroke="#1a0a06" stroke-width="2.5"/><circle cx="87" cy="111" r="3" fill="#2a1408"/><circle cx="123" cy="111" r="3" fill="#2a1408"/>
<path d="M74 97Q86 92 98 98M112 98Q124 92 138 98" stroke="#1c0e0a" stroke-width="3" fill="none"/>
<path d="M100 120Q105 130 110 122" stroke="#b98060" fill="none" stroke-width="2"/>
<path d="M90 138Q105 146 122 136Q114 148 104 148Q94 148 90 138Z" fill="#b01c2c"/><path d="M90 138Q105 134 122 136" stroke="#6a0a14" fill="none"/>
<circle cx="52" cy="140" r="14" fill="none" stroke="url(#gold)" stroke-width="3.5"/><circle cx="158" cy="140" r="14" fill="none" stroke="url(#gold)" stroke-width="3.5"/>
<g transform="rotate(-14 132 148)"><rect x="118" y="140" width="50" height="6" rx="2" fill="#f3e8d0"/><rect x="118" y="140" width="10" height="6" fill="#c97a2a"/><circle cx="168" cy="143" r="3" fill="#ff7a2a"/></g>
<path class="steam" d="M170 134Q184 120 172 104Q162 90 178 76M176 138Q196 124 186 108" fill="none" stroke="#d8d0c4" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<path d="M28 210q8-6 18 0M158 214q10-6 20 0" stroke="#4a4a54" fill="none"/>`;

export const PORTRAIT_FRANCESCO = `<path d="M10 250V100Q10 6 105 6T200 100V250Z" fill="#6a4a1a" stroke="url(#gold)" stroke-width="3"/><path d="M20 250V102Q20 16 105 16T190 102V250Z" fill="#4a3010"/><circle cx="105" cy="110" r="90" fill="url(#glowf)" opacity=".55"/>
<path d="M24 250Q32 190 105 180Q178 190 186 250Z" fill="#e8dcc0"/><path d="M80 182L105 232L130 182" fill="#d6c8a4"/><path d="M60 190Q105 226 150 190" stroke="url(#gold)" stroke-width="3" fill="none"/><circle cx="105" cy="222" r="5" fill="url(#gold)"/>
<path d="M66 196Q105 214 144 196L150 214Q105 236 60 214Z" fill="#2a8a8a"/>
<path d="M88 164H122V186Q105 196 88 186Z" fill="#d9a884"/>
<ellipse cx="105" cy="110" rx="42" ry="48" fill="#e0ad88"/>
<path d="M58 98Q44 50 88 36Q112 24 142 38Q170 54 152 98Q150 70 126 64Q96 56 72 70Q62 80 58 98Z" fill="#2a1408"/>
<path d="M70 52Q90 22 134 34Q146 40 150 54Q120 40 70 52Z" fill="#3a1c0c"/>
<g transform="translate(0 -2)"><path d="M70 60Q105 48 142 60" stroke="#1a0a06" stroke-width="5" fill="none"/><rect x="72" y="52" width="30" height="12" rx="5" fill="#111" transform="rotate(-6 87 58)"/><rect x="108" y="50" width="30" height="12" rx="5" fill="#111" transform="rotate(-4 123 56)"/></g>
<path d="M74 100Q86 94 98 100M112 100Q124 94 136 100" stroke="#2a1408" stroke-width="3.5" fill="none"/>
<path d="M78 108q8-6 16 0M116 108q8-6 16 0" stroke="#1a0a06" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="86" cy="112" r="3" fill="#2a1408"/><circle cx="124" cy="112" r="3" fill="#2a1408"/>
<path d="M100 120Q105 128 111 121" stroke="#b98060" fill="none" stroke-width="2"/>
<path d="M82 132Q105 160 128 132Q105 140 82 132Z" fill="#fff"/><path d="M82 132Q105 140 128 132" stroke="#8a3a2a" fill="none" stroke-width="2"/>
<path d="M66 124Q68 160 92 168Q105 172 118 168Q142 160 144 124Q138 148 105 154Q72 148 66 124Z" fill="#2a1408" opacity=".38"/>
<circle cx="72" cy="132" r="7" fill="#e8908a" opacity=".4"/><circle cx="138" cy="132" r="7" fill="#e8908a" opacity=".4"/>
<g fill="#e8b85a"><circle cx="40" cy="60" r="2"/><circle cx="170" cy="78" r="2.4"/><circle cx="30" cy="150" r="2"/><path d="M178 150l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>`;

/** Telefon hero sahnesi (390x600): ay, üç piramit, palmiye ve meşale. */
export const HERO_SCENE_MOBILE = `
<rect width="390" height="600" fill="url(#sky)"/>
<g fill="#ffe9b8"><circle class="tw" cx="40" cy="30" r="1.5"/><circle class="tw" cx="110" cy="70" r="1.2"/><circle class="tw" cx="330" cy="40" r="1.6"/><circle class="tw" cx="360" cy="120" r="1.2"/><circle class="tw" cx="70" cy="150" r="1"/><circle class="tw" cx="290" cy="170" r="1"/></g>
<circle cx="195" cy="150" r="170" fill="url(#halo)"/>
<circle cx="195" cy="150" r="82" fill="url(#moon)"/>
<g fill="#b9692a" opacity=".38"><circle cx="172" cy="128" r="12"/><circle cx="220" cy="172" r="16"/><circle cx="184" cy="188" r="7"/></g>
<path d="M0 250Q100 220 200 244T390 232V330H0Z" fill="#4a2410"/>
<polygon points="20,330 80,262 140,330" fill="url(#shade)"/><polygon points="80,262 140,330 80,330" fill="url(#lit)" opacity=".7"/><polygon points="20,330 80,262 140,330" fill="url(#stone)"/>
<polygon points="110,330 200,218 290,330" fill="url(#shade)"/><polygon points="200,218 290,330 200,330" fill="url(#lit)"/><polygon points="110,330 200,218 290,330" fill="url(#stone)"/>
<polygon points="260,330 320,270 380,330" fill="url(#shade)"/><polygon points="320,270 260,330 320,330" fill="url(#lit)" opacity=".7"/><polygon points="260,330 320,270 380,330" fill="url(#stone)"/>
<path d="M0 330Q120 306 230 326T390 318V600H0Z" fill="#241309"/>
<g stroke="#0d0805" fill="none" stroke-linecap="round"><g transform="translate(352 340)"><path d="M0 0Q-5-34 4-68" stroke-width="5"/><path d="M4-68Q-18-80-32-66M4-68Q-12-90-30-90M4-68Q12-92 30-88M4-68Q26-80 36-64" stroke-width="3"/></g></g>
<g transform="translate(26 270)"><rect x="-3" y="0" width="6" height="64" fill="#3a2010"/><path d="M-11 0H11L7-14H-7Z" fill="url(#goldv)"/><circle cx="0" cy="-14" r="30" fill="url(#glowf)"/><g transform="translate(0 -12) scale(.6)" class="flame"><use href="#flameG"/></g></g>
`;

/** Alt sekme çubuğu simgeleri (24x24, stroke) */
export const TAB_ICONS = {
  home: "M3 11L12 3L21 11V21H3Z",
  tarot: "M7 3H17V21H7Z M12 8V16",
  angel: "M12 6Q4 2 2 10Q8 8 12 14Q16 8 22 10Q20 2 12 6Z",
  katina: "M12 4C6 2 3 9 12 20C21 9 18 2 12 4Z",
  comment: "M4 4H20V16H12L7 21V16H4Z",
};
