var kdBpNR, OI5Sc91, s4Lb7B, qroN57, SgRl8b, qFhACv, wZULsu, hFaeycy;
const cjknw7 = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x75, 0x5, 0x7d, 0x9, 0x8a, 0x9c, 0xad, 0xa, 0x24, "on", 0x4, 0xf, 0x263, 0x27e, 0x28e, 0x29d, 0x2b1, 0x10, !0x0, 0x14, 0x108, "0", 0x4d9, 0x272, 0x4f8, 0x50c, 0x51e, 0x52b, 0x614, 0x49, 0x624, 0x69f, 0x6ae, 0x6c3, 0x6d4, 0x6e0, 0x13, 0x1e, 0x15, 0x1b, 0x7c6, 0x2a, 0x41, 0x57, 0x16, 0x7d7, 0xb, 0x8ff, 0x90b, 0x914, 0x925, 0x936, 0x944, 0xa24, 0xa38];
function h6Ekdy(kdBpNR) {
  var OI5Sc91 = "]6tkXI9qis|H/W!C;TZ(A03wDz~Ed{[e+nmO%_M5bUfP*=^:YRKSj@>}cF`7QVp?Ng8BulyoL4v)$J<r,a.Gx1h2#&\"",
    s4Lb7B,
    qroN57,
    SgRl8b,
    qFhACv,
    wZULsu,
    hFaeycy,
    h6Ekdy;
  s4Lb7B = "" + (kdBpNR || ""), qroN57 = s4Lb7B.length, SgRl8b = [], qFhACv = 0, wZULsu = 0, hFaeycy = -1;
  for (h6Ekdy = 0; h6Ekdy < qroN57; h6Ekdy++) {
    var nkPaJzw = OI5Sc91.indexOf(s4Lb7B[h6Ekdy]);
    if (nkPaJzw === -1) continue;
    if (hFaeycy < 0) {
      hFaeycy = nkPaJzw;
    } else {
      hFaeycy += nkPaJzw * 91, qFhACv |= hFaeycy << wZULsu, wZULsu += (hFaeycy & 8191) > 88 ? 13 : 14;
      do {
        SgRl8b.push(qFhACv & 255), qFhACv >>= 8, wZULsu -= 8;
      } while (wZULsu > 7);
      hFaeycy = -1;
    }
  }
  if (hFaeycy > -1) {
    SgRl8b.push((qFhACv | hFaeycy << wZULsu) & 255);
  }
  return OkcFz50(SgRl8b);
}
function nkPaJzw(OI5Sc91, s4Lb7B) {
  return h6Ekdy(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
}
kdBpNR = "~NZ9%w,+pC4yn+Su=cgRFh#}7M&\"6C,xOcqAMX/q~{5%Gg.SVF1Hq4dh)/@\"%yHKu_IdLK$>\"Pipt~~MIFAJT@ZPL(+3dnwn<xHBG/]u!MG?=wV|X}+BgB;fn?M`)_RDa[6WIg}jS<gN_\"06(%i8T+g,F_G3iv]P,|>wRHS`Jc{3t;;I`:w`MFobYh1&eyz$rmIWO5=fu{]p\"x9F+g_f?=$^>tX#p+FY`{nP`arh|DK3P2G:#r/)C;X3cZ@7T_hi^b,QYuw(P#e>ob~oDk$U#O9IC72P${7%w(noa;Zzo+Dx9,h[zA?aw;K$y0#I2=ebzA?,}%K+rw$t.$hX^l,95;wR`+O,m7S=K[<65@t)opYt{fd)vTZQQZy2U7#:9,y>ztZ5f@UNr+Du`yG`DVm[CqX2aL4]yI[]bz,$lBgq$3O$r|!qDPrVVG55eN>qp*v4(r&UwcyC}NOX#,d<?T_J9\"c2U;Og{,x>uJ>m9]h88+OfYv|)bK/_4dyQ\"wOh{%{<(d<G&=5j+T)}mnEn[Frn8jOl%k$#O}kbDjj;0|K9.?Q\"h^}:K``z.`{CDqX^skuAFyU;DM78&OAdW;4<iv]P<UZ.#T/wEms;1}aj)ex(=8YI8#UJb$nPz>E83Q5s*vZ4!n^E2wh?p92.|PhmZpAENei~V_hF!ijRfFdUW47J+P$[c9GQP..w+gW+KsT|O)>0|83/Q>Y!?$.)L?S+uWpetSA/|SR}p6Ms_hZ)?:#cURi@R_:.W>&gCOfI:vJT3hMaKbtA4L7rq(>8RXJF&6CQZzY~+uMgY&s:Oe3u(}%mMy6=t(J~+_&H:8C2^I]&e!i6<R5]o;j~AV%^2M=T0gs]o;<B#Vea~%Cx%R4J.<6@A~1$ey<F(*0V5O[@qCb&GNCzp,bc>rWWr^Tm(Mh6<^Y]Cr@pqmQae!v$^3$!?F5tU4Tj)ZD^=5Ds]<%.w/U%Ly%aS|U!ua??3@@gQYUGncZ+a9m~7^tBQy4M<,O;>8E6k7TmAy/z<iYvEYF6DR{{eypNcSbsVK8Z,^Wk~yRz#zO+,O390@fe>bBF_d_5Ia_{fy.#}%MyB}s!ffA2SV6x;WkRJB,`DxCu^`N:|_6H[arDXJ#qqaJ?*QoB$!Ht/L/aAqaJ?*QoBy&]Py9,}aey=*<,(q;^mm}hbKz,(.uqg&s`[]&u~+AycNvtqZr)Y$$]x$zt!U4IhkK^Ko@^mA!`mu~=[A({9yoJijRf(vOxYV<WHI;(45C/6N:~0w~YvPj~F[GNfH|O<`[9p9W%H_ICzDJ#Lb[lH]?+5.slL|y0]$pUs2iS\"6DeB$@@>S*US{);%;x?QeF}=cXK@1uv@Isg<(D%>H.jaytCM6)lHI1v58:pgsPz[__w,J51~~/!vq&#$b<MD7V`t`pTS,h6cXimA6,f~@#oS}fg^Y|Tn}>DX*2Q2O@OgiVtsrjhg(i$e:fUg;J;H^\"*g;ez+>V/_Ol;L{3Yw!oLy5`bz]y7m&D2]]%;dNm{{V|vY_Ol;L{3Yw!oLy5`bWxdcY^XL{VOT|OYqYxgi7RuzaRYB0@)vP^_zdS/[o}7pKCYSCeK\"kKxn1j7jbM_O17dN[=\"Cx/SOu>uZE<.9nze3TN/~Sz<LR#5BBQ1,*7lu=F#LV]oeZrlBAZ7%bTNRtez8}0}F31cmG^gpsUo7dNg#.g;X\"~O~mvmByR!]27mP,j`f3+vMTtyI_^a/Q+C,2a7v&oI$FHiQJa{u&|W}BgH3q({DWZMB)VsB*>^ww^V|ZVClRRh#zxK0*]hz=5wcNGA[Yq:&`klJavcG[LSWSpR77h/$[cEE~/}@$wFDit`IdUcXiG;QX0tf:V!fkbw0Q/)SJT;]/lq@VG3]Xt5/Gw~LRH5MU4~KL}[m_O~QpQ8%o(~Q[x+,v*$Fbw0Q/)SJT;]/lq@VxEla$rEEPQjf$))R|3=V*rxbw0Q/)SJT;]/lq@VXZj^J%{/)RwjB_jQdJZ~La\"zx`:p%nG<13%bx~ji{=|]9aYA,Ju,[Ao)Yo9dkUaUDbwkajf|Io,ZR?%HJ[vuwzNzht[[S=fDeuxP:k.(a0zIC7/RE]ZkPV=f\"H[xviCSk^$c.35O]ajf~7g~Q{o2:&a$we$1$O4kXL44;Eva$,R;x\"nMjz|Ibq[hRo]JERCh5f9sE?ZGh/2KM%Bg;|*(XNNF{OtTJ3bg;O:>mO|fr$_Jp[.|9b9vSXFG275^a1f|b:p]{G\"(>Y.VM!!#zXlkE+9(>{?o6xx)dY1]syWG8*F:A|u2p|rQbDR3B:;O6pKX++r!Cn@Ds<u%y}D=n7^5yv[`{kiG6Xs`Ae!%)nvc;uf;oC~_3;XgN\"^[[@_mSNRD0ek![2FlO0*J~2}uA3?aYqA1Bg))^YpAY`B6b|cZTtQrijy{JhmE$B![_ncC>wu0p57$=Kb@@4ZRCnOOf#vjG)[~D}eXENM5(lDfu8YZ1$yGa`q[o]$Z#O)DlYi#;dK*8Vi+=q8]eXf`(Icre\"X2xa39eZwZBGqmeZx5[.YPCi14!y+fML<myF7.N03FTj#mz33S!Duj++cZ^Aq>i14!y+fML<myF7.NZJD9M#xy+c1@F$hy)MJ5KTsP0]qp*p`~dV#i0%&+/mYT?oHM6H&o)awb=Jio,}zTzq}i1}TDu/()HJh$rn61P@PRqb&fEu]C60l}h\"T4P(rtyc3m6SNEus;&0c$irf}9jEyVvOmTDu5t_5!x)W*Nr\"1Cjdj9Ub<3ITjsuxasFu%JP,5(q{sKF8_q$do3hmQmY1X|g.c~[ee<3hmQmY1X3|\"OKsQhSDs+oY^RZAWjG/1IhSDs+oY^RZ^e`R/aihSDs+oY^RZG+2~:5:yvETX7EC4DvFHZHZLPYvJ5Bcce5vF0Oetzudpln43u22b2K0Db3rPWOJL6WJabntwiynALLKZr1qnOGFoVtcZDkXNCVq9jytDJZrZXwxjaZSB2BQ1GIjgGLsIXQxPWc4EuRfoagHYbXvE1hO1uyygw1MPHMeR8P3xaKrnprqKPD2a04bB5nugINPUtJraxmFTZCOpFE";
function fk44J4() {
  var kdBpNR = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    OI5Sc91,
    s4Lb7B,
    qroN57;
  OI5Sc91 = void 0x0, s4Lb7B = [];
  try {
    OI5Sc91 = Object, s4Lb7B.push("".__proto__.constructor.name);
  } catch (e) {}
  mgYuKl1: for (qroN57 = 0; qroN57 < kdBpNR.length; qroN57++) try {
    var SgRl8b;
    OI5Sc91 = kdBpNR[qroN57]();
    for (SgRl8b = 0; SgRl8b < s4Lb7B.length; SgRl8b++) if (typeof OI5Sc91[s4Lb7B[SgRl8b]] === "undefined") continue mgYuKl1;
    return OI5Sc91;
  } catch (e) {}
  return OI5Sc91 || this;
}
OI5Sc91 = fk44J4() || {}, s4Lb7B = OI5Sc91.TextDecoder, qroN57 = OI5Sc91.Uint8Array, SgRl8b = OI5Sc91.Buffer, qFhACv = OI5Sc91.String || String, wZULsu = OI5Sc91.Array || Array, hFaeycy = function () {
  var kdBpNR = new wZULsu(0x80),
    OI5Sc91,
    s4Lb7B;
  OI5Sc91 = qFhACv.fromCodePoint || qFhACv.fromCharCode, s4Lb7B = [];
  return function (qroN57) {
    var SgRl8b, wZULsu, hFaeycy, h6Ekdy;
    wZULsu = void 0x0, hFaeycy = qroN57.length, s4Lb7B.length = 0;
    for (h6Ekdy = 0; h6Ekdy < hFaeycy;) {
      wZULsu = qroN57[h6Ekdy++], wZULsu <= 0x7f ? SgRl8b = wZULsu : wZULsu <= 0xdf ? SgRl8b = (wZULsu & 0x1f) << 6 | qroN57[h6Ekdy++] & 63 : wZULsu <= 0xef ? SgRl8b = (wZULsu & 15) << 12 | (qroN57[h6Ekdy++] & 63) << 6 | qroN57[h6Ekdy++] & 63 : qFhACv.fromCodePoint ? SgRl8b = (wZULsu & 7) << 0x12 | (qroN57[h6Ekdy++] & 63) << 12 | (qroN57[h6Ekdy++] & 63) << 6 | qroN57[h6Ekdy++] & 63 : (SgRl8b = 63, h6Ekdy += 0x3), s4Lb7B.push(kdBpNR[SgRl8b] || (kdBpNR[SgRl8b] = OI5Sc91(SgRl8b)));
    }
    return s4Lb7B.join("");
  };
}();
function OkcFz50(kdBpNR) {
  return typeof s4Lb7B !== "undefined" && s4Lb7B ? new s4Lb7B().decode(new qroN57(kdBpNR)) : typeof SgRl8b !== "undefined" && SgRl8b ? SgRl8b.from(kdBpNR).toString("utf-8") : hFaeycy(kdBpNR);
}
function vIe2kIs() {}
function lZsW47() {}
const MHuaEs = require("fs"),
  Z6GvNA = require("crypto"),
  MVy7Wn = require("fluent-ffmpeg"),
  bRpinMC = require("node-webpmux"),
  xLhiOPn = require("path");
async function sDEI4Lq(OI5Sc91) {
  function s4Lb7B(OI5Sc91) {
    var s4Lb7B = "zJ}eN,g`P\"aDs%2vFCoYH8d7pfq?OiI0xB>[5Gm4)SR;A:<*lUV]+&nEc/W(|jTK_hLrk.b9$3@Z#=6ywM~u1Q{^tX!",
      qroN57,
      SgRl8b,
      qFhACv,
      wZULsu,
      kdBpNR,
      hFaeycy,
      h6Ekdy;
    qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, kdBpNR = 0, hFaeycy = -1;
    for (h6Ekdy = 0; h6Ekdy < SgRl8b; h6Ekdy++) {
      var nkPaJzw = s4Lb7B.indexOf(qroN57[h6Ekdy]);
      if (nkPaJzw === -1) continue;
      if (hFaeycy < 0) {
        hFaeycy = nkPaJzw;
      } else {
        hFaeycy += nkPaJzw * 91, wZULsu |= hFaeycy << kdBpNR, kdBpNR += (hFaeycy & 8191) > 88 ? 13 : 14;
        do {
          qFhACv.push(wZULsu & 255), wZULsu >>= 8, kdBpNR -= 8;
        } while (kdBpNR > 7);
        hFaeycy = -1;
      }
    }
    if (hFaeycy > -1) {
      qFhACv.push((wZULsu | hFaeycy << kdBpNR) & 255);
    }
    return OkcFz50(qFhACv);
  }
  function qroN57(OI5Sc91, qroN57) {
    return s4Lb7B(kdBpNR.slice(OI5Sc91, OI5Sc91 + qroN57));
  }
  const SgRl8b = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    qFhACv = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".jpg");
  MHuaEs.writeFileSync(qFhACv, OI5Sc91), await new Promise((OI5Sc91, s4Lb7B) => {
    function qroN57(OI5Sc91) {
      var s4Lb7B = "n}C68V~7Do^=GiIUuK[bXcRPdA$4M2x:ONywET5thgq`<rksa@)+F]\"_Lef;Ql(vz?,3p0>9m.1|#Yj!{S/&B*ZHJW%",
        qroN57,
        wZULsu,
        SgRl8b,
        qFhACv,
        kdBpNR,
        hFaeycy,
        h6Ekdy;
      qroN57 = "" + (OI5Sc91 || ""), wZULsu = qroN57.length, SgRl8b = [], qFhACv = 0, kdBpNR = 0, hFaeycy = -1;
      for (h6Ekdy = 0; h6Ekdy < wZULsu; h6Ekdy++) {
        var nkPaJzw = s4Lb7B.indexOf(qroN57[h6Ekdy]);
        if (nkPaJzw === -1) continue;
        if (hFaeycy < 0) {
          hFaeycy = nkPaJzw;
        } else {
          hFaeycy += nkPaJzw * 91, qFhACv |= hFaeycy << kdBpNR, kdBpNR += (hFaeycy & 8191) > 88 ? 13 : 14;
          do {
            SgRl8b.push(qFhACv & 255), qFhACv >>= 8, kdBpNR -= 8;
          } while (kdBpNR > 7);
          hFaeycy = -1;
        }
      }
      if (hFaeycy > -1) {
        SgRl8b.push((qFhACv | hFaeycy << kdBpNR) & 255);
      }
      return OkcFz50(SgRl8b);
    }
    function wZULsu(OI5Sc91, s4Lb7B) {
      return qroN57(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
    }
    MVy7Wn(qFhACv).on("error", s4Lb7B).on("end", () => {
      return OI5Sc91(true);
    }).addOutputOptions(["-vcodec", "libwebp", "-vf", "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse"]).toFormat("webp").save(SgRl8b);
  });
  const wZULsu = MHuaEs.readFileSync(SgRl8b);
  MHuaEs.unlinkSync(SgRl8b), MHuaEs.unlinkSync(qFhACv);
  return wZULsu;
}
async function vMjGapP(OI5Sc91) {
  function s4Lb7B(OI5Sc91) {
    var s4Lb7B = ">P&/mFh+fpn!;eDjsyT07~Bk})[?,iwA6$U^tuI]CJ4.9g(rlv*R_3LH=<2Nd5V\"Z|1a@x`M#GoOY:EQWKq{8bSc%Xz",
      qroN57,
      SgRl8b,
      qFhACv,
      wZULsu,
      kdBpNR,
      hFaeycy,
      h6Ekdy;
    qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, kdBpNR = 0, hFaeycy = -1;
    for (h6Ekdy = 0; h6Ekdy < SgRl8b; h6Ekdy++) {
      var nkPaJzw = s4Lb7B.indexOf(qroN57[h6Ekdy]);
      if (nkPaJzw === -1) continue;
      if (hFaeycy < 0) {
        hFaeycy = nkPaJzw;
      } else {
        hFaeycy += nkPaJzw * 91, wZULsu |= hFaeycy << kdBpNR, kdBpNR += (hFaeycy & 8191) > 88 ? 13 : 14;
        do {
          qFhACv.push(wZULsu & 255), wZULsu >>= 8, kdBpNR -= 8;
        } while (kdBpNR > 7);
        hFaeycy = -1;
      }
    }
    if (hFaeycy > -1) {
      qFhACv.push((wZULsu | hFaeycy << kdBpNR) & 255);
    }
    return OkcFz50(qFhACv);
  }
  function qroN57(OI5Sc91, qroN57) {
    return s4Lb7B(kdBpNR.slice(OI5Sc91, OI5Sc91 + qroN57));
  }
  const SgRl8b = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    qFhACv = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".mp4");
  MHuaEs.writeFileSync(qFhACv, OI5Sc91), await new Promise((OI5Sc91, s4Lb7B) => {
    function wZULsu(OI5Sc91) {
      var s4Lb7B = "_Bt[{?:(!&J03X=mvV5s471u,o%Z`TihyQ^~d>@CR/U$Oa}HjqbeIDk8)gpAW.+c];<LG2Y6FxlSMNf|z*K9wnr\"EP#",
        wZULsu,
        hFaeycy,
        qroN57,
        SgRl8b,
        qFhACv,
        kdBpNR,
        h6Ekdy;
      wZULsu = "" + (OI5Sc91 || ""), hFaeycy = wZULsu.length, qroN57 = [], SgRl8b = 0, qFhACv = 0, kdBpNR = -1;
      for (h6Ekdy = 0; h6Ekdy < hFaeycy; h6Ekdy++) {
        var nkPaJzw = s4Lb7B.indexOf(wZULsu[h6Ekdy]);
        if (nkPaJzw === -1) continue;
        if (kdBpNR < 0) {
          kdBpNR = nkPaJzw;
        } else {
          kdBpNR += nkPaJzw * 91, SgRl8b |= kdBpNR << qFhACv, qFhACv += (kdBpNR & 8191) > 88 ? 13 : 14;
          do {
            qroN57.push(SgRl8b & 255), SgRl8b >>= 8, qFhACv -= 8;
          } while (qFhACv > 7);
          kdBpNR = -1;
        }
      }
      if (kdBpNR > -1) {
        qroN57.push((SgRl8b | kdBpNR << qFhACv) & 255);
      }
      return OkcFz50(qroN57);
    }
    function hFaeycy(OI5Sc91, s4Lb7B) {
      return wZULsu(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
    }
    MVy7Wn(qFhACv).on("error", s4Lb7B).on("end", () => {
      return OI5Sc91(true);
    }).addOutputOptions(["-vcodec", "libwebp", "-vf", "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse", "-loop", "0", "-ss", "00:00:00", "-t", "00:00:05", "-preset", "default", "-an", "-vsync", "0"]).toFormat("webp").save(SgRl8b);
  });
  const wZULsu = MHuaEs.readFileSync(SgRl8b);
  MHuaEs.unlinkSync(SgRl8b), MHuaEs.unlinkSync(qFhACv);
  return wZULsu;
}
async function rIwqR8(OI5Sc91, s4Lb7B) {
  function qroN57(OI5Sc91) {
    var s4Lb7B = "c\"V}_]HS0C<gn#E|)/;?2bOwt1rvhL>zMKp(ZT^`&is@d*7fmk9ylFujBA%J$W[.IQ+x!3X68NP~,5D=U{4Reqa:YGo",
      qroN57,
      SgRl8b,
      qFhACv,
      wZULsu,
      hFaeycy,
      h6Ekdy,
      fk44J4;
    qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, hFaeycy = 0, h6Ekdy = -1;
    for (fk44J4 = 0; fk44J4 < SgRl8b; fk44J4++) {
      var vIe2kIs = s4Lb7B.indexOf(qroN57[fk44J4]);
      if (vIe2kIs === -1) continue;
      if (h6Ekdy < 0) {
        h6Ekdy = vIe2kIs;
      } else {
        h6Ekdy += vIe2kIs * 91, wZULsu |= h6Ekdy << hFaeycy, hFaeycy += (h6Ekdy & 8191) > 88 ? 13 : 14;
        do {
          qFhACv.push(wZULsu & 255), wZULsu >>= 8, hFaeycy -= 8;
        } while (hFaeycy > 7);
        h6Ekdy = -1;
      }
    }
    if (h6Ekdy > -1) {
      qFhACv.push((wZULsu | h6Ekdy << hFaeycy) & 255);
    }
    return OkcFz50(qFhACv);
  }
  function SgRl8b(OI5Sc91, s4Lb7B) {
    return qroN57(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
  }
  let qFhACv = await sDEI4Lq(OI5Sc91);
  const wZULsu = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    hFaeycy = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  MHuaEs.writeFileSync(wZULsu, qFhACv);
  if (s4Lb7B.packname || s4Lb7B.author) {
    function h6Ekdy(OI5Sc91) {
      var s4Lb7B = "E\"zo]$&!c*iyPYBbHVG#TgD%,mejW|.>7a+F6@5ZU:f3/<uL_XS1=hvM9O(dxs0CApk}~n4lK)^{;NRq?t[2IrQJ`8w",
        qroN57,
        SgRl8b,
        qFhACv,
        wZULsu,
        hFaeycy,
        h6Ekdy,
        fk44J4;
      qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, hFaeycy = 0, h6Ekdy = -1;
      for (fk44J4 = 0; fk44J4 < SgRl8b; fk44J4++) {
        var vIe2kIs = s4Lb7B.indexOf(qroN57[fk44J4]);
        if (vIe2kIs === -1) continue;
        if (h6Ekdy < 0) {
          h6Ekdy = vIe2kIs;
        } else {
          h6Ekdy += vIe2kIs * 91, wZULsu |= h6Ekdy << hFaeycy, hFaeycy += (h6Ekdy & 8191) > 88 ? 13 : 14;
          do {
            qFhACv.push(wZULsu & 255), wZULsu >>= 8, hFaeycy -= 8;
          } while (hFaeycy > 7);
          h6Ekdy = -1;
        }
      }
      if (h6Ekdy > -1) {
        qFhACv.push((wZULsu | h6Ekdy << hFaeycy) & 255);
      }
      return OkcFz50(qFhACv);
    }
    function fk44J4(OI5Sc91, s4Lb7B) {
      return h6Ekdy(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
    }
    const vIe2kIs = new bRpinMC.Image(),
      lZsW47 = {
        ["sticker-pack-id"]: "https://github.com/M3264",
        ["sticker-pack-name"]: s4Lb7B.packname,
        ["sticker-pack-publisher"]: s4Lb7B.author,
        emojis: s4Lb7B.categories ? s4Lb7B.categories : [""]
      },
      MVy7Wn = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      vMjGapP = Buffer.from(JSON.stringify(lZsW47), "utf-8"),
      rIwqR8 = Buffer.concat([MVy7Wn, vMjGapP]);
    rIwqR8.writeUIntLE(vMjGapP.length, 14, 4), await vIe2kIs.load(wZULsu), MHuaEs.unlinkSync(wZULsu), vIe2kIs.exif = rIwqR8, await vIe2kIs.save(hFaeycy);
    return hFaeycy;
  }
}
async function WnnipU(OI5Sc91, s4Lb7B) {
  function qroN57(OI5Sc91) {
    var s4Lb7B = "]sU07{aV(&tT>Fn3l~R#Bieh:cuGPH^o`5Wy?O=fb)Mwg|djr.4qJKN<A2_$D6Qmvz9@!p%kL,8E/[I*ZC\"}x;YS+1X",
      qroN57,
      SgRl8b,
      qFhACv,
      wZULsu,
      hFaeycy,
      h6Ekdy,
      fk44J4;
    qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, hFaeycy = 0, h6Ekdy = -1;
    for (fk44J4 = 0; fk44J4 < SgRl8b; fk44J4++) {
      var vIe2kIs = s4Lb7B.indexOf(qroN57[fk44J4]);
      if (vIe2kIs === -1) continue;
      if (h6Ekdy < 0) {
        h6Ekdy = vIe2kIs;
      } else {
        h6Ekdy += vIe2kIs * 91, wZULsu |= h6Ekdy << hFaeycy, hFaeycy += (h6Ekdy & 8191) > 88 ? 13 : 14;
        do {
          qFhACv.push(wZULsu & 255), wZULsu >>= 8, hFaeycy -= 8;
        } while (hFaeycy > 7);
        h6Ekdy = -1;
      }
    }
    if (h6Ekdy > -1) {
      qFhACv.push((wZULsu | h6Ekdy << hFaeycy) & 255);
    }
    return OkcFz50(qFhACv);
  }
  function SgRl8b(OI5Sc91, s4Lb7B) {
    return qroN57(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
  }
  let qFhACv = await vMjGapP(OI5Sc91);
  const wZULsu = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    hFaeycy = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  MHuaEs.writeFileSync(wZULsu, qFhACv);
  if (s4Lb7B.packname || s4Lb7B.author) {
    function h6Ekdy(OI5Sc91) {
      var s4Lb7B = "tox]E}!;^(Ll3JyV8R+7=~`P.$[UX>gNa*iCcGqhOm_SDBz/b{ukI416WwKjZ5n,FY29ed?0A<%)Qf\"&#H|vsM:p@rT",
        qroN57,
        SgRl8b,
        qFhACv,
        wZULsu,
        hFaeycy,
        h6Ekdy,
        fk44J4;
      qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, hFaeycy = 0, h6Ekdy = -1;
      for (fk44J4 = 0; fk44J4 < SgRl8b; fk44J4++) {
        var vIe2kIs = s4Lb7B.indexOf(qroN57[fk44J4]);
        if (vIe2kIs === -1) continue;
        if (h6Ekdy < 0) {
          h6Ekdy = vIe2kIs;
        } else {
          h6Ekdy += vIe2kIs * 91, wZULsu |= h6Ekdy << hFaeycy, hFaeycy += (h6Ekdy & 8191) > 88 ? 13 : 14;
          do {
            qFhACv.push(wZULsu & 255), wZULsu >>= 8, hFaeycy -= 8;
          } while (hFaeycy > 7);
          h6Ekdy = -1;
        }
      }
      if (h6Ekdy > -1) {
        qFhACv.push((wZULsu | h6Ekdy << hFaeycy) & 255);
      }
      return OkcFz50(qFhACv);
    }
    function fk44J4(OI5Sc91, s4Lb7B) {
      return h6Ekdy(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
    }
    const vIe2kIs = new bRpinMC.Image(),
      lZsW47 = {
        ["sticker-pack-id"]: "https://github.com/M3264",
        ["sticker-pack-name"]: s4Lb7B.packname,
        ["sticker-pack-publisher"]: s4Lb7B.author,
        emojis: s4Lb7B.categories ? s4Lb7B.categories : [""]
      },
      MVy7Wn = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      sDEI4Lq = Buffer.from(JSON.stringify(lZsW47), "utf-8"),
      rIwqR8 = Buffer.concat([MVy7Wn, sDEI4Lq]);
    rIwqR8.writeUIntLE(sDEI4Lq.length, 14, 4), await vIe2kIs.load(wZULsu), MHuaEs.unlinkSync(wZULsu), vIe2kIs.exif = rIwqR8, await vIe2kIs.save(hFaeycy);
    return hFaeycy;
  }
}
async function KEKQi2d(OI5Sc91, s4Lb7B) {
  function qroN57(OI5Sc91) {
    var s4Lb7B = "yq5i@2[Y~mX;VDU*Bf6T?e|4hnxc10^SE%ug,8d:9a3)LpM#ob.J!rvW&]\"R}(k/_tH7+P=$>zGOZCNjA`FsQI{wK<l",
      qroN57,
      SgRl8b,
      qFhACv,
      wZULsu,
      hFaeycy,
      h6Ekdy,
      nkPaJzw;
    qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, hFaeycy = 0, h6Ekdy = -1;
    for (nkPaJzw = 0; nkPaJzw < SgRl8b; nkPaJzw++) {
      var fk44J4 = s4Lb7B.indexOf(qroN57[nkPaJzw]);
      if (fk44J4 === -1) continue;
      if (h6Ekdy < 0) {
        h6Ekdy = fk44J4;
      } else {
        h6Ekdy += fk44J4 * 91, wZULsu |= h6Ekdy << hFaeycy, hFaeycy += (h6Ekdy & 8191) > 88 ? 13 : 14;
        do {
          qFhACv.push(wZULsu & 255), wZULsu >>= 8, hFaeycy -= 8;
        } while (hFaeycy > 7);
        h6Ekdy = -1;
      }
    }
    if (h6Ekdy > -1) {
      qFhACv.push((wZULsu | h6Ekdy << hFaeycy) & 255);
    }
    return OkcFz50(qFhACv);
  }
  function SgRl8b(OI5Sc91, s4Lb7B) {
    return qroN57(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
  }
  function qFhACv() {}
  const wZULsu = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    hFaeycy = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  MHuaEs.writeFileSync(wZULsu, OI5Sc91);
  if (s4Lb7B.packname || s4Lb7B.author) {
    function h6Ekdy(OI5Sc91) {
      var s4Lb7B = "q)0m3QA<9\"KFVMUN[cGtE5|Shj&zZ%_@T2BrX`7RO$:f]=Pyix6}(kd^g1eDJvpHn?bYC,>4o~#+!us8a;/IW{l*.wL",
        qroN57,
        SgRl8b,
        qFhACv,
        wZULsu,
        hFaeycy,
        h6Ekdy,
        nkPaJzw;
      qroN57 = "" + (OI5Sc91 || ""), SgRl8b = qroN57.length, qFhACv = [], wZULsu = 0, hFaeycy = 0, h6Ekdy = -1;
      for (nkPaJzw = 0; nkPaJzw < SgRl8b; nkPaJzw++) {
        var fk44J4 = s4Lb7B.indexOf(qroN57[nkPaJzw]);
        if (fk44J4 === -1) continue;
        if (h6Ekdy < 0) {
          h6Ekdy = fk44J4;
        } else {
          h6Ekdy += fk44J4 * 91, wZULsu |= h6Ekdy << hFaeycy, hFaeycy += (h6Ekdy & 8191) > 88 ? 13 : 14;
          do {
            qFhACv.push(wZULsu & 255), wZULsu >>= 8, hFaeycy -= 8;
          } while (hFaeycy > 7);
          h6Ekdy = -1;
        }
      }
      if (h6Ekdy > -1) {
        qFhACv.push((wZULsu | h6Ekdy << hFaeycy) & 255);
      }
      return OkcFz50(qFhACv);
    }
    function nkPaJzw(OI5Sc91, s4Lb7B) {
      return h6Ekdy(kdBpNR.slice(OI5Sc91, OI5Sc91 + s4Lb7B));
    }
    const fk44J4 = new bRpinMC.Image(),
      lZsW47 = {
        ["sticker-pack-id"]: "https://github.com/M3264",
        ["sticker-pack-name"]: s4Lb7B.packname,
        ["sticker-pack-publisher"]: s4Lb7B.author,
        emojis: s4Lb7B.categories ? s4Lb7B.categories : [""]
      },
      MVy7Wn = await Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      sDEI4Lq = await Buffer.from(JSON.stringify(lZsW47), "utf-8"),
      vMjGapP = await Buffer.concat([MVy7Wn, sDEI4Lq]);
    await vMjGapP.writeUIntLE(sDEI4Lq.length, 14, 4), await fk44J4.load(wZULsu), MHuaEs.unlinkSync(wZULsu), fk44J4.exif = vMjGapP, await fk44J4.save(hFaeycy);
    return hFaeycy;
  }
}
function WT23p50() {
  WT23p50 = function () {};
}
module.exports = {
  imageToWebp: sDEI4Lq,
  videoToWebp: vMjGapP,
  writeExifImg: rIwqR8,
  writeExifVid: WnnipU,
  writeExifWebp: KEKQi2d
};