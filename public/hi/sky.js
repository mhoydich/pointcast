/* The thousand or so brightest stars, and where to look for them. window.SKY, for /stars/ and anything else that wants a real sky.
   Positions and brightness are from the Hipparcos catalogue by way of d3-celestial (Olaf Frohn, BSD-3-Clause). Good to about a tenth of a degree, which is less than the width of a finger held out.
   It never asks the phone where it is. A place is a guess from the clock's time zone, and somebody can pick another one. */
(() => {
'use strict';
const A = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_', P = 'I0Q310AH4DH90Gc2cqE09d6AOF0InfjoF0qE5mMG08D_T5H0wKQXsJ0B4MBfK0aFoYeK0wbWAYL0IqxZ9N04XC9aN0TCHbtO1CZoS2P1Kh-McQ16KifzR0czFLUR10Y8AoS0TtBm6S0Vd6ANS0IR2aGT0lIdLiU0AKDhLV0cXPBiV0TkrIpV16ETYGV0wEWgAW1COc7DW0GEyVaW0wx2FJW0dF9VJW0wLmFBW1JYQpvX1H95nkX0zn5JnX1BTWryX1HJ3MdX0AaonXY1HMLAsY0Gk_GjY16F_l-Y08ir7TY1EHhbrY0cNKCZY1JsUBrY0x6m_kZ1IH1PdZ0APESxZ0g5geLZ07RZd3Z0l1yPcZ0KoTMfa1BbeJ4a0I0OgLa0136iga01FTSaa0wdcwNa1IyaFLa0dkvaTa0v8NkZa0z5Wl3a01VXbBa0l2Xrba0HXsEcb0ILWHnb12OnAxb0GfZfVb0RONGZb1JZlpXb1HsLkJb0V1pq6b0HlsoJb0YEmVvc0w0Qr1c0HaSC_c0IgiNzc16ivJpc16dDF9c0ocwH0c0ITRq2c1HdLfdc09v-ZWd0ylEI8d161BGzd0-Vkp5d1HjpQQd0vzWf-d0yJlLbe0AursFe0JO_CSe1JtPi4e0VzZbPe0y86XTe0KiKSFe0vb9FCe0ITzdIf0lgwOzf16EoPgf0mWOD-f0IWjPmf0UooLOf1BemSgf0nf-YIf1856dPf07F6Jug0OF_jEg08XYNhg0U3qrQg0Hb6cYg09dyGgg0oDDhog08SmERg1JXg7Rg0skjIlg16JRIqg12myLPg1BqkZng04hJUhg0vhlrtg0YSb97g0GXtVVg1KEwTvg0wZbIyg0IdcQJg0nlHXdh0vDiUCh0ai1deh0ej_b7h0eWhB7h0Tkiobh0YfaHNh0oEcOdh0miWhEh0e194Yh0hiHL-h16nGMzh1B0cbPh0yLhNNh12gT9Sh1EAQhLh0zkTCGh06kmEHh06A7eai1CYnZvi1Kw6QHi0F5IA7i0hqhm2i0VH1e0i0ces7bi1ExVAbi1G7xHhi0ap6OXi1BJuYyi0BYVjdi0CgdMji16AbkEi0zhdMvi16vQU1i058Ep1i0zQ68ti0Gybgli0yIEE0i12XLQ8i0UwxVui05AbRCj0aF0dWj1CQ2eSj0lmHLBj1BZWNmj0glTHlj16owaxj045miRj1FTnlqj1HexvYj1Ii-IUj16wPIjj0d9wm_j0zGwLKj0AIpNXj0AWTNzj0UDRlaj08Y47oj0scnjdj09q2fyk0VsHQlk0FHzexk0cRgkmk1HpEu3k0YmoIxk1BNpY7k0gSuQFk0gUx9ck0It0FCk0iFcJIk0ON-n4k1HjHC6k06k0erk0ed-H2k0IOyiEk0pPPBkl1Jk0j5l0eHhGfl12PToNl1HjktNl0Yo2MPl1BDekgl08dE8vl0MCuYUl0wDbO3l0mjFZLl0vlZIrl16ubgll0V_5xcl0JezHZl0ohVULl0vmzU-l18vIv5l0JI99-l0_rrVjl04J-Gcm12bdMWm0geCN0m0noehdm0qA65dm0h1mg-m01kKN7m0vz6QOm05DwQFm0mRI76m0Gf7qzm0YCBCRm0XS6A4m0GGge0m0ckUBzm062yFPm0-8Fjpm0zWiqHm1HjuGem16lzSXm0vo-MAm1BBK9om14T-bVm0lKtNAm1255sem0HERV9m0wI1abm0cMhrbm1HppX6n04f1G7n0oNQYIn0gaDVon1KEvZYn0wRRACn0GYUXDn1KxAqin0JBybfn1C3xGcn0-AjaSn1CatHBn0IeZDUn0otMr-n0JyXZsn0y52gWn1FghIMn0olPfsn0etL8Tn0xOVB2n0GRQeKn0loyUGn04RRlGo1H2CqZo0H33SOo0KLCDAo0Geihro097HX9o0KauGvo0IR0bzo0libjro0e4eQLo0KImM4o0AUAhmo1He6kMo09nDFgo1DyrDmo0dIEKSo0AJadqo0cyutYo0JrIcxo1Ayvelo0y9xSXo0aPrZXo0lQYCco1JoEhto0qoaOVo1Bx8YDo0yBycqo1CM4ZGo0NUpKho0ggDUno18l0QXo18BUJ_o0aFRQko0mcDFeo0omyvso0Yrk8Uo0x0tStp0K64Dip0aUCQlp0Sj0IVp16Kfehp0cOAmmp1Hcmgop09e-J7p0oJUbup0cs9RYp0F4NnIp01E7Tap0wFKO1p0mVcWep1KWzAXp0T3lT5p0KIMi4p0cN8DCp1JPNHdp1JffL_p0nkkARp067afip0797ZDp1CR9Rcp0gYn6ap0slN8_p0x44bTp11ACeZp1CKhIWp12j6Gyp16zRl2p01VN8Hp0st0bCp0WBZbZq1CPQsQq1Hg3bUq18mJECq06xzV_q05fFgMq0RfkLQq0nbYsuq0YtnBEq0iCyX_q0wNHKDq13qncbq1AzmOUq051fpAq0H5ADfq0aDSkcq08Q19nq0GVOm-q1HvoQ4q0F8uOHq0alwgPq0e-6XAq11D5Wtq0wFsQzq0mK_Haq12gHXbq18mLZPq0vr8YHq049USeq0aA0eaq1CF_pIq08uEldq0V9DZTq1CdPWhq1KlkqDq0Yvs4Vq0uz0TJq054zSKq0Khfcpq0eugjXq0VOCFGq1JlUWzq0vEr9or0XFdObr0mHITVr0rouOHr1Bp_oOr0Vy4ntr0k7cptr0zA1l8r0zBicFr1CF4V4r0wMV8Vr1LN9FQr1JiuB0r06t6bgr0WvCO2r0Fw_f0r0yJ46yr1LJqfur0cQHq_r1HT3B5r0GdAaur09tTSdr058Rlyr0zT2iAr0jU9hDr1H8YLir0bKPMUr12fZZlr18pRo-r0Vrymdr0VCGL8r0aRwB7r0GfwfMr0R_0mWr015RW-r11Osj5r0pUlufr0Yi3Wjr0vl6mMr0eRrQ0r0gbGH2r0IdT3vr039-8zr149-hUr0zBybhr1CNoASr0GS8ZJr0lSLEsr1JXS6Mr0smLgEr0emdOWr1Bqqu-r0YBIGzs0fFSDss0_G_K7s0ORLH1s1JXVups0YXhEls0IgXbas18n3dls0enaT4s172Xjhs01CNQws0aEkJPs0OhN9Ns1EiA3zs03lrjFs0exeVWs05A2egs1CNOFes1JbIG4s0IdGT_s1KgYLds16r0WMs040RFls0-53css07QMfFs0leYEhs0ozpFws0d7sSrs0aIQNPs0AOfWqs0gWvVms1KrBiUs0VPnVcs0gUHCes0Ia3H_s0IAqY8s1CMUUds0gXGE9s0IeFFHs0ofbQls0nhZmTs0ejMg_s0epePfs1BujXts0Z1BGUs0-44EZs0-7moms0zCIUps0aKY6Cs1LTkB2s0Gg-Ofs16m2X2s0v33CNs0-KWScs0rKdLjs12NKcTs0Ntukes0V5Vvls0HHeP9s0AB3mzt0zF-Gnt0OO2kst1HOW9st0GphGCt1BplHZt1Bs1mzt0V-NOst05BlJwt0aFejwt08JR7rt1LN7JSt13WXDOt0IgHK2t0orN65t0xx-GYt0dyleOt0yAeikt0zvXmDt0V5LOWt0KGgTnt0rRm5ht0GZopYt1H-7BJt1GO78Pt1LUPZlt0lhDP5t164do1t0zCiUrt0aIsdJt0cJLMUt0AdDIat0Igmqqt0YhZEAt0tnw6dt0xsfgot0VNbM9t13WONDt0UogbMt04olTzt0467i2t1FDVrVt0ENQgEt0NYRBht0TmGWut0vsqa1t0W_-YSt11BCTat0aVOYKt1KcToRt09yFVzt058Qneu0zMA4gu0LNKGru1JUHY9u0latbdu09cGIYu0Id1ERu0oyuRAu05DBapu0wKHfZu0cUSPju0SWo7ru0sWq9Fu0TdIJVu0IjKD6u06c3Ttu1KePFvu0oeoB6u0Mx-qmu0J27eeu016J7bu0h76W7u0K87Ncu0aIQRku0APYAyu0GTLPVu0SoTldu0quHPtu0Fu_d2u0yE-ZJu0wgBcSu184Jkju017JnVu0zKtFXu12nIEZu1Dp7I0u0Q79Hru0aIrQSu0AN0Gju1JQIQku0gSG43u0LVQAGu00fe8Ru1Ep6IXu0QzODFu0d767ku0hBLnDu0zG7ZRu0wWFZ6u1Kr8H7u1BtfMRu0Fx_GSu0dEPTEu0wHIdBu0cgPQ3u0ntON1u0Fyk34u0u_7X_u119Oacu1CA4eWu1CN0Y1u0gWK92u0TfUh9u0RgafZu0Rv_f7u0yxOjQu0kJCVqu0rkPjDu0e_8lmu01GCeHv0cJzhJv0cgtRzv00kWNQv0v1UsNv0HADJ8v0axRTEv05bwSMv1Kc4mOv09iIJTv16xLqHv0JyUMOv10atJmv0Io2dJv0eEjY7v0wLCNtv12Rwj3v0jiCl5v0eylaKv0yzAKRv109JrJv0EBpdxv1CijzAv1IsfsPv0JvB8mv0x7bjdv0zA5Nlv0aL2Evv12gzIwv0ohuPSv0vmxvMv0Yo6UJv17oL9vv0xoRj7v0qtNgwv0Vuok0v0Vz-Tsv050v8yv1GKcgHv0cZCfwv0PajKGv0IbQWZv1Kh4l-v0eib4Sv03ozIqv0Qvyqvv0Jw5nXv0V34-gv1I6YF2v0a7JR4v0KWq3pv0LXWkiv0Ci4Jgv16lBRRv18-3Snv053O7Xw1GAznvw0zCGZdw1CCJkgw0zDlSuw0aMMlMw0pYOHjw0Icawww1Iw1rkw0J36mow014iZGw118vGiw0a9WOJw0aBODiw0XD4tbw0ENyaDw0NkzIHw16m4dhw0ewrs-w0J2pYpw117LZcw0KBNZAw1CCNaSw1CCZeAw1CY-EGw0IerE-w0opjG4w1BtQbkw0W-bYHw11Bre7w1CPfyww00RuKzw02kZLOw0vrxq6w0Vu_Q1w0Fx7how0yzfGXw0d9fW9w1CEDRKw0mSQCFw1JViJyw0gfzxfw1Ii3Q6w0vwzR4w05y4KWw10_2lOw012dLaw156bZ0w0KA1eiw1CAAIew0aBpcNw1CG0mLw08NGXDw0gT9epw0lU-Vjw0lVZ9Kw0IXRQFw0UcFBzw0Is8RZw0FN9Amw0GcY2Gw0uf6jIw09h0Obw16t2Vcw049en8w0zCUP0w0aEncdw1CGigVw08NPRBw0gPQeAw0lW99Vw0TZ7cEw0Pa-KHw0IdeGWw0okHRRw18JxZBw0BYNEcw0IcWFtw0ok1MYw0vmO9Nw0xmuiqw0q1fh_w011kgQw013Apcw0HFL8ew0XHRNhw0AMG4Tw0LOkBYw0GPfETw1JbQFow0IfiGtw0okXXUw0vn_jNw0qo6cTw0ev_cAw0yx_mzw0k8Xd0w07CxZAw0wHZDAw0GIZqnw0pLi7cw1LNVY4w0gXDg3w0PepLIw0okn-nw1In2A9w0xpPjZw0qw0KGw101Q9dx1G1xBax0-5wZ9x0K9Nn3x0zAudsx1CD1U3x0aDxRPx0mFvJTx0OIWPyx0ALkUyx0rbdHNx0IqJVYx0406Ttx11GlJWx0OJWN8x0ATMG_x1JmPdPx0erLJTx1BZ7U1x1Krlxdx0J-VOgx05-pIZx1553FYx0-ADtIx0EEuZNx0wFmdDx0wH4Xex0rLSWrx0BR1ZZx0le8Wlx1Kj4Zdx0vkHOVx0vqTcPx1AqVcDx1AuvD0x0i2ZeKx01KpMnx12LlPAx12oY86x0xwbCSx0iIECyx0GJAgmx0ccNHzx0IkjfIx0elygkx0eupiPx0Vziwpx0J-8Slx05-BKRx15GMbFx0wHiPXx0AJHG8x12JJMex0ALzHgx12TSdBx0ldaM3x0gg4Ydx18m5WTx0vxkoax0k-UeKx0yA3Rix0aBMTHx0aDEp6x0EpIjwx0qrTM9x1BsPhSx0VtHbMx0WtTUDx050gPHx0K2AYix11BQAwx14CUH7x0DGuq-x0pKCO4x00LsHwx12MAI-x12coE4x0opyenx1M4XXyy117XKUy0bDuRny0mGYb3y0wN4XCy0gO0HLy1JSGBYy0GSj3Ny0LU5Uiy0li6ONy0vpNw4y0YqCYdy046etzy0HAQUyy0aDxX1y0wOPoMy1HTsNuy0SWND_y0IhuF6y0tz0KKy107MPPy0a8wgKy00DHWcy0wHGKQy0AHUYcy0rLGEVy12OF6Cy0GP6fJy0lPZoWy1HVdFyy0Icugay09duUTy0nufZZy0ZwyHyy0d1_nAy0HAj9vy14BsbZy1CI8Wsy0rR1Vty19f2Awy0MhlOuy0vzWXMy11zeNZy055RvDy0HCALQy0aHzaiy0cJEFOy12L0IBy12R0iXy0jd9bry09qInsy0VuKN7y0Fv-gDy0V_DWey11_FQry05008iy1GF5XTy0wFZC2y0_NQBqy0GRcC5y1JVUdBy0lancDy09s2fuy1MuRRzy05vIOFy0Fx3KHy10xIk7y00yUlly0k0qj4y013Cgiy11FXjxy08PJJEy02PmACy0Gfsc_y18rTu8y0YtJDYy0ivfP5y0Fxu8wy1G_mqSy0H7UgPy07ZhAKy0IZl93y0IcCRFy1KeDfby09mWFgy1DpeQLy1BtMqTy0JvLePy0yy1lLy0k1Q9dy1G2Ekcy01G0Uwy00KLJay12byoQy09kXUCy0vlTM6y1BtSi-y0VzvnZy01E9hty08HaNry0APRVby0gPXiyy0jPYuqy1Hdecoy09eZOzy0nf2Ivy0orDMLy1BzfZMy0y-eaYy0y0BPry0K9Lqxy0EDYJOy0DIhxNy00J_aHy0BQKpDy1HfcG1y0ohbNQy16mNLuy00vtvMy0JxcmYy0kxmnby0k7eiTz0zAdABz14Fjfqz1COJjgz00U1eDz0lcWFxz0okxFTz06tgfez1MuJmyz0V9gHhz0ahpa_z0ehpNgz0vlDvfz0YoSe3z0ep2Hcz0Qr3eZz1MEwUHz0wQJFTz1JSdAUz0GZEAiz0Iazt0z0YhEM4z16l1T7z0v-GeSz0y1sFdz0-9wIlz0aAFvMz0EEYX6z0wN8stz1HPJV1z0gRYCSz1JTvAZz0GgDfHz0RgOM_z16n-k5z0qqJN9z1B_WM0z15BVnuz0zQvRMz0gTCIpz02dMc1z09f8IEz0ogMl5z0epbtNz0Y', N = 'Sirius|Canopus|Arcturus|Rigil Kentaurus|Vega|Capella|Rigel|Procyon|Achernar|Betelgeuse|Hadar|Altair|Acrux|Aldebaran|Spica|Antares|Pollux|Fomalhaut|Mimosa|Deneb|Toliman|Regulus|Adhara|Castor|Gacrux|Shaula|Bellatrix|Elnath|Miaplacidus|Alnilam|Alnair|Alnitak|Regor|Alioth|Mirfak|Kaus Australis|Dubhe|Wezen|Alkaid|Avior|Sargas|Menkalinan|Atria|Alhena|Alsephina|Peacock|Polaris|Mirzam|Alphard|Hamal|Algieba|Diphda|Nunki|Menkent|Alpheratz|Mirach|Saiph|Kochab|Tiaki|Rasalhague|Algol|Almach|Denebola|Navi|Muhlifain|Naos|Aspidiske|Alphecca|Suhail|Mizar|Sadr|Shedar|Eltanin|Mintaka|Caph||Dschubba|Larawag|Men||Merak|Izar|Enif|Mula|Ankaa|Phecda|Sabik|Scheat|Aludra|Alderamin|Markeb|Aljanah|Markab|Menkar|Saik|Alnair|Zosma|Acrab|Arneb||Gienah|Ascella'.split('|'), K = '|Andromeda|Antlia|Apus|Aquila|Aquarius|Ara|Aries|Auriga|Boötes|Canis Major|Canis Minor|Canes Venatici|Caelum|Camelopardalis|Capricornus|Carina|Cassiopeia|Centaurus|Cepheus|Cetus|Chamaeleon|Circinus|Cancer|Columba|Coma Berenices|Corona Austrina|Corona Borealis|Crater|Crux|Corvus|Cygnus|Delphinus|Dorado|Draco|Equuleus|Eridanus|Fornax|Gemini|Grus|Hercules|Horologium|Hydra|Hydrus|Indus|Leo Minor|Lacerta|Leo|Lepus|Libra|Lupus|Lynx|Lyra|Monoceros|Musca|Norma|Octans|Ophiuchus|Orion|Pavo|Pegasus|Perseus|Phoenix|Pictor|Piscis Austrinus|Pisces|Puppis|Pyxis|Reticulum|Sculptor|Scorpius|Scutum|Serpens Cauda|Sextans|Sagitta|Sagittarius|Taurus|Telescopium|Triangulum Australe|Triangulum|Tucana|Ursa Major|Ursa Minor|Vela|Virgo|Volans|Vulpecula'.split('|');
const {sin, cos, asin, atan2, PI} = Math, D = PI / 180, two = (i) => A.indexOf(P[i]) * 64 + A.indexOf(P[i + 1]);
/* brightest first: {ra, dec} in degrees, mag (smaller is brighter), name if it has one people use, con for the constellation it belongs to */
const stars = []; for (let i = 0; i < P.length; i += 7) stars.push({ra: two(i) / 4096 * 360, dec: two(i + 2) / 4095 * 180 - 90, mag: A.indexOf(P[i + 4]) / 10 - 1.5, name: N[i / 7] || '', con: K[two(i + 5)]});
const places = `America/Los_Angeles los angeles 34.05 -118.24
America/Tijuana tijuana 32.52 -117.04
America/Phoenix phoenix 33.45 -112.07
America/Denver denver 39.74 -104.99
America/Boise boise 43.62 -116.2
America/Chicago chicago 41.88 -87.63
America/Mexico_City mexico city 19.43 -99.13
America/Monterrey monterrey 25.69 -100.32
America/New_York new york 40.71 -74.01
America/Detroit detroit 42.33 -83.05
America/Indiana/Indianapolis indianapolis 39.77 -86.16
America/Toronto toronto 43.65 -79.38
America/Winnipeg winnipeg 49.9 -97.14
America/Edmonton edmonton 53.55 -113.49
America/Vancouver vancouver 49.28 -123.12
America/Halifax halifax 44.65 -63.58
America/St_Johns st. john’s 47.56 -52.71
America/Anchorage anchorage 61.22 -149.9
Pacific/Honolulu honolulu 21.31 -157.86
America/Puerto_Rico san juan 18.47 -66.11
America/Havana havana 23.11 -82.37
America/Jamaica kingston 17.97 -76.79
America/Santo_Domingo santo domingo 18.49 -69.93
America/Guatemala guatemala city 14.63 -90.51
America/El_Salvador san salvador 13.69 -89.22
America/Costa_Rica san josé 9.93 -84.08
America/Panama panama city 8.98 -79.52
America/Bogota bogotá 4.71 -74.07
America/Caracas caracas 10.48 -66.9
America/Guayaquil guayaquil -2.19 -79.89
America/Lima lima -12.05 -77.04
America/La_Paz la paz -16.49 -68.12
America/Santiago santiago -33.45 -70.67
America/Argentina/Buenos_Aires buenos aires -34.6 -58.38
America/Montevideo montevideo -34.9 -56.16
America/Asuncion asunción -25.26 -57.58
America/Sao_Paulo são paulo -23.55 -46.63
America/Fortaleza fortaleza -3.73 -38.53
America/Manaus manaus -3.12 -60.02
Atlantic/Reykjavik reykjavík 64.15 -21.94
Europe/Dublin dublin 53.35 -6.26
Europe/London london 51.51 -0.13
Europe/Lisbon lisbon 38.72 -9.14
Europe/Madrid madrid 40.42 -3.7
Europe/Paris paris 48.86 2.35
Europe/Brussels brussels 50.85 4.35
Europe/Amsterdam amsterdam 52.37 4.9
Europe/Berlin berlin 52.52 13.4
Europe/Zurich zurich 47.38 8.54
Europe/Rome rome 41.9 12.5
Europe/Vienna vienna 48.21 16.37
Europe/Prague prague 50.08 14.44
Europe/Warsaw warsaw 52.23 21.01
Europe/Budapest budapest 47.5 19.04
Europe/Belgrade belgrade 44.79 20.45
Europe/Copenhagen copenhagen 55.68 12.57
Europe/Stockholm stockholm 59.33 18.07
Europe/Oslo oslo 59.91 10.75
Europe/Helsinki helsinki 60.17 24.94
Europe/Tallinn tallinn 59.44 24.75
Europe/Riga riga 56.95 24.11
Europe/Vilnius vilnius 54.69 25.28
Europe/Kyiv kyiv 50.45 30.52
Europe/Kiev kyiv 50.45 30.52
Europe/Bucharest bucharest 44.43 26.1
Europe/Sofia sofia 42.7 23.32
Europe/Athens athens 37.98 23.73
Europe/Istanbul istanbul 41.01 28.98
Europe/Moscow moscow 55.76 37.62
Africa/Casablanca casablanca 33.57 -7.59
Africa/Algiers algiers 36.74 3.06
Africa/Tunis tunis 36.81 10.18
Africa/Cairo cairo 30.04 31.24
Africa/Lagos lagos 6.52 3.38
Africa/Accra accra 5.6 -0.19
Africa/Dakar dakar 14.72 -17.47
Africa/Nairobi nairobi -1.29 36.82
Africa/Addis_Ababa addis ababa 9.03 38.74
Africa/Johannesburg johannesburg -26.2 28.05
Asia/Jerusalem jerusalem 31.77 35.21
Asia/Beirut beirut 33.89 35.5
Asia/Amman amman 31.95 35.93
Asia/Baghdad baghdad 33.31 44.37
Asia/Riyadh riyadh 24.71 46.68
Asia/Kuwait kuwait city 29.38 47.98
Asia/Qatar doha 25.29 51.53
Asia/Dubai dubai 25.2 55.27
Asia/Tehran tehran 35.69 51.39
Asia/Karachi karachi 24.86 67.01
Asia/Kolkata mumbai 19.08 72.88
Asia/Calcutta mumbai 19.08 72.88
Asia/Colombo colombo 6.93 79.86
Asia/Kathmandu kathmandu 27.72 85.32
Asia/Dhaka dhaka 23.81 90.41
Asia/Yangon yangon 16.87 96.2
Asia/Bangkok bangkok 13.76 100.5
Asia/Ho_Chi_Minh ho chi minh city 10.82 106.63
Asia/Saigon ho chi minh city 10.82 106.63
Asia/Kuala_Lumpur kuala lumpur 3.14 101.69
Asia/Singapore singapore 1.35 103.82
Asia/Jakarta jakarta -6.21 106.85
Asia/Manila manila 14.6 120.98
Asia/Hong_Kong hong kong 22.32 114.17
Asia/Shanghai shanghai 31.23 121.47
Asia/Taipei taipei 25.03 121.57
Asia/Seoul seoul 37.57 126.98
Asia/Tokyo tokyo 35.68 139.65
Australia/Perth perth -31.95 115.86
Australia/Adelaide adelaide -34.93 138.6
Australia/Darwin darwin -12.46 130.84
Australia/Brisbane brisbane -27.47 153.03
Australia/Sydney sydney -33.87 151.21
Australia/Melbourne melbourne -37.81 144.96
Australia/Hobart hobart -42.88 147.33
Pacific/Auckland auckland -36.85 174.76
Pacific/Fiji suva -18.14 178.44`.split('\n').map((l) => { const [, zone, name, lat, lon] = l.match(/^(\S+) (.+) (-?[\d.]+) (-?[\d.]+)$/); return {zone, name, lat: +lat, lon: +lon}; });
/* the place for this phone's time zone, or the nearest guess from the clock */
function here() {
  let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* old phones */ }
  const lon = -new Date(new Date().getFullYear(), 0, 1).getTimezoneOffset() / 4;
  return places.find((p) => p.zone === zone) || {zone, name: '', lat: 40, lon};
}
/* how high (alt, 0 is the horizon and 90 straight up) and which way (az, 0 north, 90 east, 180 south, 270 west), in degrees */
function altaz(ra, dec, date, lat, lon) {
  const h = (280.46061837 + 360.98564736629 * ((+date - 946728e6) / 864e5) + lon - ra) * D, d = dec * D, l = lat * D;
  return {alt: asin(sin(l) * sin(d) + cos(l) * cos(d) * cos(h)) / D, az: ((atan2(-cos(d) * sin(h), sin(d) * cos(l) - cos(d) * sin(l) * cos(h)) / D) + 360) % 360};
}
function sun(date) {
  const n = (+date - 946728e6) / 864e5, g = (357.528 + .9856003 * n) * D, l = (280.46 + .9856474 * n + 1.915 * sin(g) + .02 * sin(2 * g)) * D, e = 23.439 * D;
  return {ra: (atan2(cos(e) * sin(l), cos(l)) / D + 360) % 360, dec: asin(sin(e) * sin(l)) / D};
}
const dark = (date, lat, lon) => { const s = sun(date); return altaz(s.ra, s.dec, date, lat, lon).alt < -9; };
/* the next evening, by this phone's clock, that a spot in the sky is well up after dark: {date, alt, az, nights} with nights 0 for tonight, or null if it never is from there */
function next(ra, dec, lat, lon, from = new Date()) {
  let low = null;
  for (let day = 0; day < 366; day += day < 7 ? 1 : 3) for (const hour of [21, 20, 22, 19, 23]) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + day, hour); if (date < from && day === 0 && hour < from.getHours()) continue;
    if (!dark(date, lat, lon)) continue;
    const a = altaz(ra, dec, date, lat, lon); if (a.alt > 25) return {date, ...a, nights: day}; if (a.alt > 10 && (!low || a.alt > low.alt + 6)) low = {date, ...a, nights: day};
  }
  return low;
}
/* said the way somebody would say it in a yard */
const way = (az) => ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(az / 45) % 8];
const height = (alt) => (alt > 72 ? 'almost straight up' : alt > 52 ? 'high up' : alt > 32 ? 'about halfway up' : alt > 18 ? 'about two fists above the horizon, with your arm held out' : 'low down');
window.SKY = {stars, places, here, altaz, sun, dark, next, way, height};
})();
