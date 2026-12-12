var trpODb, FHizPgC, kEyEiCi, QOLTZ56, bLxpPL, HGlqhG, iwYejh, VRzJKOS;
const yeDDhEQ = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x5, 0x4, 0xd4, 0x9, "\u0324", "\u0317", "\u0316", "\u032E", 0x173, 0xb, null, 0x183, "l", 0x3, "_", "\u1660", "\u0250", "n", "\u2200", "\u2229", "\u01DD", "o", "\u018E", "O", 0xbd, 0xda, "\u0308", 0x1f6, 0x205, "\n", 0x26c, 0x15e, "\u0300", "\u0301", "\u0302", 0x289, 0x2d0, 0x2fe, "a", "b", "d", "c", "\u0254", "e", "f", "g", "h", "j", "k", "\u029E", "p", "q", "r", "t", "y", "B", "C", "\u0186", "D", "\u15E1", "E", "F", "G", "J", "K", "\u22CA", "L", "P", "Q", "R", 0x2, "&", ";", "[", "]", "(", ")", "{", "}", "?", "<", ">", "\xE4", "\u0252", "\xDF", "\xB4", "`", "\xE9", "\u0258", "\xE1", "\xF3", "\xF2", "\xFA", "\xF9", "\xC9", "\xC1", "\xC0", "\xD3", "\xD2", "\xDA", "\xD9", "\xE8", "\xE0", "\xC8", "\xEA", "\xE2", "\xCA", "\u1D13", 0xf, 0x311, 0x10, 0x31a, 0x37c, 0x388, 0x31b, 0x14, 0x39b, 0x344, 0x446, 0x35c, 0x35d, 0x47c, 0x462, 0x4c9, 0x4d3, 0x4e3, 0x168, 0x64, 0x565, 0x300, 0x361, 0x532, 0x4b2, 0x46e, !0x0, 0x525, 0x548, 0x331, 0x621, 0xa0, 0x202f, 0x631, 0x659, 0x20dd, 0x21, 0x690, 0x20de, 0x20e3, 0x717, 0x731, "i", "m", "\u028D", "\u027E", "s", "u", "v", "w", "z", "A", "\u0190", "M", "N", "S", "T", "U", "V", "W", "Y", "Z", 0x74e, 0x17, "\u214B", "\u0105", "\xF6", "\u0585", "\xFC", "\u0574", "\xC4", "\u023A", "\xD6", "\u0DA7", "\xDC", "\u0531", "\u04BD", "\xF4", "\xFB", "\xC2", "\xD4", "\xDB", 0x770, 0x648, "H", "\u029C", "I", "X", "x", "\u028F", 0xa6, 0xa, !0x1, 0xd800, 0xdc00];
function ou_Lrd4(trpODb) {
  var FHizPgC = "kNJ(H}P|A8Ev>4%pI<hy6?b=fL`o*W#QXmTC[~a$wcUD0MgOd^z35j7rB.nV!G&@KY{F:2,Ri/+xtSq)eZ;\"1slu]9_",
    kEyEiCi,
    QOLTZ56,
    bLxpPL,
    HGlqhG,
    iwYejh,
    VRzJKOS,
    ou_Lrd4;
  kEyEiCi = "" + (trpODb || ""), QOLTZ56 = kEyEiCi.length, bLxpPL = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
  for (ou_Lrd4 = 0; ou_Lrd4 < QOLTZ56; ou_Lrd4++) {
    var Nv4Z4YK = FHizPgC.indexOf(kEyEiCi[ou_Lrd4]);
    if (Nv4Z4YK === -1) continue;
    if (VRzJKOS < 0) {
      VRzJKOS = Nv4Z4YK;
    } else {
      VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
      do {
        bLxpPL.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
      } while (iwYejh > 7);
      VRzJKOS = -1;
    }
  }
  if (VRzJKOS > -1) {
    bLxpPL.push((HGlqhG | VRzJKOS << iwYejh) & 255);
  }
  return VWwqtL(bLxpPL);
}
function Nv4Z4YK(FHizPgC, kEyEiCi) {
  return ou_Lrd4(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
}
trpODb = ",<2w,|N[w~N=E[/(Y(7YmI/\"+E$*>u06W)kB9rF}HP[jxW^sBk[sp$7As2W</bdYrasbd,Y!EuA}(w%5j{(]?^ogsL|*{}%z=X*|!G6Mu><=SU5nN:[s>y&A[(j|k(~lhGhUquY|O/@%qI*kpXYg4X.:[SDe$y|[6TYE;KEE2T6/YBEkxskh}0eTc*4`$1$eTxjS(o?6s/6_edDs!A13u+dagfC$&HOX`(af<w#z\"#O!{+_ZV*pH+:=665XbG*uG84tv|.#S6DavRmAW^sM^})NI*[#S)F?`86<P9mtjpS&,`<U4cu#6v@n,4EU75Y7Py3}q^aeJ9`!aTXy\"H&XBxxb6FqRBMh**&HOX`(U%&*`,3/+(#i1u&nJ(@q()kY>/>uL#]}T`p[<E}TGTolO4VLzl%b:4<TB]Zro9>:NO:q3m!4lT+AW+YnP3r&=r(0k5,D[)&tfl|)7Z.@/t^\"a\">s{;dP<?g+~s03@(7Qm9my*e<xi|(n8|Poeyq:kU6k&zOx3DQu=>OKs!I3M|=!&Dt1xU%T6e9~3([*yL^/up6l9~ly1MNMaS02zW3S.)d?[4u3E=]T\"JH99Y;Kc*yD9]Nr%K%s79CRB(EQje{sDXC>NsI7\")cjnY{2*:e7,YJm}swmH{^DrO}r7p#wdtw#A7NxUu#nYhBxP@9TApcN3kQJL?/xN<OR|f3>,Q5V`IB)X[w*G]$=Nj7)jcxib,a+MnsQL]MfU9(z4hOJjo)|(6*U|$B0K>^I,lS6U+4y{TN`\"g.rE%.Qr?=]{~A=v&I?+^H$}Ueq\"l2E7D<l;}HCc_N9+Xo&KA)>r5|?gd^mSEQ4_!q[:t)[gc\"b8OGy*zs$cpp2khBG=+v>(Q)*{A#eC9_n@te7[&.p1Z>mJCMXns&+qY1fktDQjR_z]6GTdnQDU@x+r>{PWG1n[FeVia5|4Ub`%a?!k`|2^Mx7?NF.ip8yzL5IA}\"#p;~vkefmq:!ZL`Bu#nt;YX^rwTUk)1FBp$Sq<KizoFNN{!ko_Ma8nAOk>rDVHUeb)j^N5xn6(j_DqrcuZV{)j}?TkL34K5,+*}H%@~r|_@~6Pe\"OqQCcA;k>J%geH(9:G1n[FeVia5|4E^CFUU8=LH*E%K;jv@F||35i^,NQg+[yvH`(NH2/O?5ABn6=*NJ?@\"^()!>ucq\"G=u)&{=K3kFNx~2P#Y>9v./.V&>CAvF0=EE}T)*I.UtG(b7Ol&g]:g(?n;wrrb#:]zmeZ^nP9oryx_&_#kWe}~hbTl%Q<_kNWe}~hb)Z@&vYTj0B_/zT1s,;BO]8<.[D$9MN`C@uL._L(`.%)~4HlEv983A(+)f9b?+^H$}Ueq\"l2R/;$EEVT2<#]J9v%\"M|aIQ*C^.=Hq[74`o>a5eX{_/KK[b6&?t^.=Hq[iD@f`37G0cEIig.Da{RzkK;?_G]}KB+3_4p?PyQy{cd&rwO]82zNXn#mw,,SHcEjxaV.,~^V,F~Hf_n1Gw>)2jAG#l%pYMg2BfAuQC&B$jEt?+^H$}Ueq\"l2pbc830dy$;~]LT=3PJDQ4hAd[?UOO12bBZb__J`HTi^Pp<7^!e]0/K,n$_kYgOx5(Hk#]8|r,Q.mS4n#o\"p~+UupT(4$.=#2^/[:qQWf=Aju&nJ<g)eHRCh#qzm<>V;=e*ZYL=rxy1[|$}Ti^DZ1Nw&]+51ASnqxcPrv>Lt5}F_J4Vp0<(couEnpr_F+[:(R>3qiX.t7K^[ok?idv^:><,)ME.sOXby_S3Xi?bF9}=~D`$r:=K]>Rq7%Ncjdj`6N*LTxa(Nk&!yB.|p\"i]E47qmd9\"O/83@TF2_[$bq~v\"Dpw8Xc8hZbzEoRCTUr}`=c~~M@IGWARLAmiCwoWdDeq*bghX\"Lkm8<HW:tfjroG3NF\"L5tRdJo?E#czYu+i|.s@sKuEp`LS0[t!X@A%_5EE@^^{EN{Ve2M]WDfwf^8O:tTHQ]u788swjqsE.6O~>uK_u%<2QeqIsG6/xSENvh~aO,1YN1a1U~gg]kEy(9vR4a&Jkcs!a*v9lpi>]LzWSgBbr\">7!%gH:a`md[S&l|P^TH{DnnZ1fAIj,,rlaB[uz/|[bhzR\"eP9;px1z^BBq:7&:)4,JlGyS3nVM3OKQNoSK1W8Xe2PlfW8t32aov9H8R1ZVyOmmy1UEzTPvdjNhDWDNC9adaZ0T5XXFM2OrhpyAYs6AsrEcgPSqd8KM9ASG3ga1MuXLwgHqRoEZo972xCiWMZ6RRjEeU9R";
function SRzGWz() {
  var trpODb = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    FHizPgC,
    kEyEiCi,
    QOLTZ56;
  FHizPgC = void 0x0, kEyEiCi = [];
  try {
    FHizPgC = Object, kEyEiCi.push("".__proto__.constructor.name);
  } catch (e) {}
  TcIpMw: for (QOLTZ56 = 0; QOLTZ56 < trpODb.length; QOLTZ56++) try {
    var bLxpPL;
    FHizPgC = trpODb[QOLTZ56]();
    for (bLxpPL = 0; bLxpPL < kEyEiCi.length; bLxpPL++) if (typeof FHizPgC[kEyEiCi[bLxpPL]] === "undefined") continue TcIpMw;
    return FHizPgC;
  } catch (e) {}
  return FHizPgC || this;
}
FHizPgC = SRzGWz() || {}, kEyEiCi = FHizPgC.TextDecoder, QOLTZ56 = FHizPgC.Uint8Array, bLxpPL = FHizPgC.Buffer, HGlqhG = FHizPgC.String || String, iwYejh = FHizPgC.Array || Array, VRzJKOS = function () {
  var trpODb = new iwYejh(0x80),
    FHizPgC,
    kEyEiCi;
  FHizPgC = HGlqhG.fromCodePoint || HGlqhG.fromCharCode, kEyEiCi = [];
  return function (QOLTZ56) {
    var bLxpPL, iwYejh, VRzJKOS, ou_Lrd4;
    iwYejh = void 0x0, VRzJKOS = QOLTZ56.length, kEyEiCi.length = 0;
    for (ou_Lrd4 = 0; ou_Lrd4 < VRzJKOS;) {
      iwYejh = QOLTZ56[ou_Lrd4++], iwYejh <= 0x7f ? bLxpPL = iwYejh : iwYejh <= 0xdf ? bLxpPL = (iwYejh & 0x1f) << 6 | QOLTZ56[ou_Lrd4++] & 63 : iwYejh <= 0xef ? bLxpPL = (iwYejh & 15) << 12 | (QOLTZ56[ou_Lrd4++] & 63) << 6 | QOLTZ56[ou_Lrd4++] & 63 : HGlqhG.fromCodePoint ? bLxpPL = (iwYejh & 7) << 0x12 | (QOLTZ56[ou_Lrd4++] & 63) << 12 | (QOLTZ56[ou_Lrd4++] & 63) << 6 | QOLTZ56[ou_Lrd4++] & 63 : (bLxpPL = 63, ou_Lrd4 += 3), kEyEiCi.push(trpODb[bLxpPL] || (trpODb[bLxpPL] = FHizPgC(bLxpPL)));
    }
    return kEyEiCi.join("");
  };
}();
function VWwqtL(trpODb) {
  return typeof kEyEiCi !== "undefined" && kEyEiCi ? new kEyEiCi().decode(new QOLTZ56(trpODb)) : typeof bLxpPL !== "undefined" && bLxpPL ? bLxpPL.from(trpODb).toString("utf-8") : VRzJKOS(trpODb);
}
function VfwxZY() {}
function zvsl0gH() {}
module.exports = new xlTyZZH();
function xlTyZZH() {
  function FHizPgC(FHizPgC) {
    var kEyEiCi = "Y#(P]B~^yT9m!Nb*6:ai`vk&el+5cx.=|Z08Az?<$MwEjC@gD1qrnJusVOIp_4R\"LSQFG>X%2hU[H,3{}/7dt;)foWK",
      QOLTZ56,
      bLxpPL,
      trpODb,
      HGlqhG,
      iwYejh,
      VRzJKOS,
      ou_Lrd4;
    QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
    for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
      var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
      if (Nv4Z4YK === -1) continue;
      if (VRzJKOS < 0) {
        VRzJKOS = Nv4Z4YK;
      } else {
        VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
        do {
          trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
        } while (iwYejh > 7);
        VRzJKOS = -1;
      }
    }
    if (VRzJKOS > -1) {
      trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
    }
    return VWwqtL(trpODb);
  }
  function kEyEiCi(kEyEiCi, QOLTZ56) {
    return FHizPgC(trpODb.slice(kEyEiCi, kEyEiCi + QOLTZ56));
  }
  this.tools = {
    flip: {
      init: function () {
        function FHizPgC(FHizPgC) {
          var kEyEiCi = "q/E[6<Vhve0$!:o*W)yOIaZ7w>%XPK@3fm]B=~`MN{,i8R|jn^r5\"}Ft+(L&bQ9CcSudADT.xgG4#YHp_?JsUl;k21z",
            QOLTZ56,
            bLxpPL,
            trpODb,
            HGlqhG,
            iwYejh,
            VRzJKOS,
            ou_Lrd4;
          QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
          for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
            var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
            if (Nv4Z4YK === -1) continue;
            if (VRzJKOS < 0) {
              VRzJKOS = Nv4Z4YK;
            } else {
              VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
              do {
                trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
              } while (iwYejh > 7);
              VRzJKOS = -1;
            }
          }
          if (VRzJKOS > -1) {
            trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
          }
          return VWwqtL(trpODb);
        }
        function kEyEiCi(kEyEiCi, QOLTZ56) {
          return FHizPgC(trpODb.slice(kEyEiCi, kEyEiCi + QOLTZ56));
        }
        for (i in this.map) {
          function QOLTZ56(FHizPgC) {
            var kEyEiCi = "$u7}+2yN?aoL1I^6`0zpT&8[r(tFC3Q_AHxV|w,fEY~jgDJBS=WKk%#sOvb@Z/\"MnGe9U:qhR{>c<im.d4]lX!;5)*P",
              QOLTZ56,
              bLxpPL,
              trpODb,
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4;
            QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
            for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
              var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
              if (Nv4Z4YK === -1) continue;
              if (VRzJKOS < 0) {
                VRzJKOS = Nv4Z4YK;
              } else {
                VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
                do {
                  trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
                } while (iwYejh > 7);
                VRzJKOS = -1;
              }
            }
            if (VRzJKOS > -1) {
              trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
            }
            return VWwqtL(trpODb);
          }
          function bLxpPL(FHizPgC, kEyEiCi) {
            return QOLTZ56(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          this.map[this.map[i]] = i;
        }
      },
      encode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56;
        function bLxpPL(FHizPgC) {
          var QOLTZ56 = "@U*;e/&KGuYi=0$!s>8?{xrO9FVR^`H}Tb|]%f1.JX#64c7nCDkSw3qvB<(P\"M[2LN)AQoz5lhEjW+_tyZ:adm~,Igp",
            bLxpPL,
            HGlqhG,
            ou_Lrd4,
            Nv4Z4YK,
            SRzGWz,
            VfwxZY,
            zvsl0gH;
          bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
          for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
            var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
            if (xlTyZZH === -1) continue;
            if (VfwxZY < 0) {
              VfwxZY = xlTyZZH;
            } else {
              VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
              do {
                ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
              } while (SRzGWz > 7);
              VfwxZY = -1;
            }
          }
          if (VfwxZY > -1) {
            ou_Lrd4.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
          }
          return VWwqtL(ou_Lrd4);
        }
        function HGlqhG(FHizPgC, kEyEiCi) {
          return bLxpPL(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
        }
        kEyEiCi = [], QOLTZ56 = void 0x0;
        for (var iwYejh = 0, VRzJKOS = FHizPgC.length; iwYejh < VRzJKOS; iwYejh++) {
          function ou_Lrd4(FHizPgC) {
            var QOLTZ56 = "Z>G9I/Hv@<qMP}_j?BhVWF%5D|^(yC[kn)eOLS1m8~$glU*2ftuwXb6aQ74A3E.xp`&cT#\";+=:d0{s]iYzNRrJ!K,o",
              bLxpPL,
              HGlqhG,
              ou_Lrd4,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY,
              zvsl0gH;
            bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
            for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
              var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
              if (xlTyZZH === -1) continue;
              if (VfwxZY < 0) {
                VfwxZY = xlTyZZH;
              } else {
                VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                do {
                  ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                } while (SRzGWz > 7);
                VfwxZY = -1;
              }
            }
            if (VfwxZY > -1) {
              ou_Lrd4.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
            }
            return VWwqtL(ou_Lrd4);
          }
          function Nv4Z4YK(FHizPgC, kEyEiCi) {
            return ou_Lrd4(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          QOLTZ56 = FHizPgC.charAt(iwYejh);
          if (iwYejh > 0 && (QOLTZ56 == "̤" || QOLTZ56 == "̗" || QOLTZ56 == "̖" || QOLTZ56 == "̮")) {
            function SRzGWz(FHizPgC) {
              var QOLTZ56 = "G|^5.@LePS%{E&KzI;+Qw~Dm27Nh}B/c13b4ypx*`C>[U(s$0uMYAWRirnlXf\"<]!6qjv_aTOd9Z8H=J#FV,?ogkt:)",
                bLxpPL,
                HGlqhG,
                ou_Lrd4,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                ou_Lrd4.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(ou_Lrd4);
            }
            function VfwxZY(FHizPgC, kEyEiCi) {
              return SRzGWz(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            QOLTZ56 = this.map[FHizPgC.charAt(iwYejh - 1) + QOLTZ56], kEyEiCi.pop();
          } else {
            function zvsl0gH(FHizPgC) {
              var QOLTZ56 = "I<k+Pz}4Mmlsbg2y]#w@qT~?d3h>7R,`=0/Artf;&$pZxJiF)86eO:o.^%WENSVYnj1_a[B\"U{KuGQLC9cD|(Hv!X*5",
                bLxpPL,
                HGlqhG,
                ou_Lrd4,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                ou_Lrd4.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(ou_Lrd4);
            }
            function xlTyZZH(FHizPgC, kEyEiCi) {
              return zvsl0gH(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            QOLTZ56 = this.map[QOLTZ56];
            if (typeof QOLTZ56 == "undefined") {
              function VhmqnhI(FHizPgC) {
                var QOLTZ56 = "G+7FDo%p19XjZTv\"Ks>L@(r4t2I)[Hm.~d=Pg]{/eO;z:h5`qlYJEU,}^?CW8ByiN#_cw<&!3u0VMnA|aQxb$6kfRS*",
                  bLxpPL,
                  HGlqhG,
                  ou_Lrd4,
                  Nv4Z4YK,
                  SRzGWz,
                  VfwxZY,
                  zvsl0gH;
                bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
                for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                  var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                  if (xlTyZZH === -1) continue;
                  if (VfwxZY < 0) {
                    VfwxZY = xlTyZZH;
                  } else {
                    VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                    do {
                      ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                    } while (SRzGWz > 7);
                    VfwxZY = -1;
                  }
                }
                if (VfwxZY > -1) {
                  ou_Lrd4.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
                }
                return VWwqtL(ou_Lrd4);
              }
              function ALkLxT6(FHizPgC, kEyEiCi) {
                return VhmqnhI(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
              }
              QOLTZ56 = FHizPgC.charAt(iwYejh);
            }
          }
          kEyEiCi.push(QOLTZ56);
        }
        return kEyEiCi.reverse().join("");
      },
      decode: function (FHizPgC) {
        var QOLTZ56, bLxpPL;
        function HGlqhG(FHizPgC) {
          var bLxpPL = "3]W[=a^z(pIESc<)G_jew9*r4s0;v|tJZ\"xqoln2k.&>Lg5FM?O:mA{BTV8D/U~`b1,y#$P6XiNHfhu!@+d7K%}YCRQ",
            HGlqhG,
            iwYejh,
            Nv4Z4YK,
            SRzGWz,
            zvsl0gH,
            xlTyZZH,
            TLcFtX;
          HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, Nv4Z4YK = [], SRzGWz = 0, zvsl0gH = 0, xlTyZZH = -1;
          for (TLcFtX = 0; TLcFtX < iwYejh; TLcFtX++) {
            var ofsCLF = bLxpPL.indexOf(HGlqhG[TLcFtX]);
            if (ofsCLF === -1) continue;
            if (xlTyZZH < 0) {
              xlTyZZH = ofsCLF;
            } else {
              xlTyZZH += ofsCLF * 91, SRzGWz |= xlTyZZH << zvsl0gH, zvsl0gH += (xlTyZZH & 8191) > 88 ? 13 : 14;
              do {
                Nv4Z4YK.push(SRzGWz & 255), SRzGWz >>= 8, zvsl0gH -= 8;
              } while (zvsl0gH > 7);
              xlTyZZH = -1;
            }
          }
          if (xlTyZZH > -1) {
            Nv4Z4YK.push((SRzGWz | xlTyZZH << zvsl0gH) & 255);
          }
          return VWwqtL(Nv4Z4YK);
        }
        function iwYejh(FHizPgC, QOLTZ56) {
          return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
        }
        QOLTZ56 = [], bLxpPL = void 0x0;
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          function Nv4Z4YK(FHizPgC) {
            var bLxpPL = "x+0i\"!</?~&:B)arLA(%o3jcQdtYDZl>M7}XPq]EFbu@O15sJzUp#gN_fRT|[4;n*I,y`mG9e$K82kW6CH{Vv=Swh^.",
              HGlqhG,
              iwYejh,
              Nv4Z4YK,
              SRzGWz,
              zvsl0gH,
              xlTyZZH,
              TLcFtX;
            HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, Nv4Z4YK = [], SRzGWz = 0, zvsl0gH = 0, xlTyZZH = -1;
            for (TLcFtX = 0; TLcFtX < iwYejh; TLcFtX++) {
              var ofsCLF = bLxpPL.indexOf(HGlqhG[TLcFtX]);
              if (ofsCLF === -1) continue;
              if (xlTyZZH < 0) {
                xlTyZZH = ofsCLF;
              } else {
                xlTyZZH += ofsCLF * 91, SRzGWz |= xlTyZZH << zvsl0gH, zvsl0gH += (xlTyZZH & 8191) > 88 ? 13 : 14;
                do {
                  Nv4Z4YK.push(SRzGWz & 255), SRzGWz >>= 8, zvsl0gH -= 8;
                } while (zvsl0gH > 7);
                xlTyZZH = -1;
              }
            }
            if (xlTyZZH > -1) {
              Nv4Z4YK.push((SRzGWz | xlTyZZH << zvsl0gH) & 255);
            }
            return VWwqtL(Nv4Z4YK);
          }
          function SRzGWz(FHizPgC, QOLTZ56) {
            return Nv4Z4YK(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          bLxpPL = FHizPgC.charAt(VRzJKOS);
          if (VRzJKOS > 0 && (bLxpPL == "̤" || bLxpPL == "̗" || bLxpPL == "̖" || bLxpPL == "̮")) {
            bLxpPL = this.map[FHizPgC.charAt(VRzJKOS - 1) + bLxpPL], QOLTZ56.pop();
          } else {
            function zvsl0gH(FHizPgC) {
              var bLxpPL = "F4AcVP5TCz@|7W}f_Z2M9#o&D?Hvhgb:1eQ=n>aJ%(\"K8d^E{/rwy;OIk[t3)l+NUSxiX.6*<q~]pu0jLBG!msY$`,R",
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                zvsl0gH,
                xlTyZZH,
                TLcFtX;
              HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, Nv4Z4YK = [], SRzGWz = 0, zvsl0gH = 0, xlTyZZH = -1;
              for (TLcFtX = 0; TLcFtX < iwYejh; TLcFtX++) {
                var ofsCLF = bLxpPL.indexOf(HGlqhG[TLcFtX]);
                if (ofsCLF === -1) continue;
                if (xlTyZZH < 0) {
                  xlTyZZH = ofsCLF;
                } else {
                  xlTyZZH += ofsCLF * 91, SRzGWz |= xlTyZZH << zvsl0gH, zvsl0gH += (xlTyZZH & 8191) > 88 ? 13 : 14;
                  do {
                    Nv4Z4YK.push(SRzGWz & 255), SRzGWz >>= 8, zvsl0gH -= 8;
                  } while (zvsl0gH > 7);
                  xlTyZZH = -1;
                }
              }
              if (xlTyZZH > -1) {
                Nv4Z4YK.push((SRzGWz | xlTyZZH << zvsl0gH) & 255);
              }
              return VWwqtL(Nv4Z4YK);
            }
            function xlTyZZH(FHizPgC, QOLTZ56) {
              return zvsl0gH(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
            }
            bLxpPL = this.map[bLxpPL];
            if (typeof bLxpPL == "undefined") {
              function TLcFtX(FHizPgC) {
                var bLxpPL = "}QrzvA[d/aCRZy(UDTN.>17nw5@W%f]mO|KESFxe,c\"<G{&*`X=bP3Yk+:HVsg?4#;MIhlp_tq6!~uo^920)$LijJB8",
                  HGlqhG,
                  iwYejh,
                  Nv4Z4YK,
                  SRzGWz,
                  zvsl0gH,
                  xlTyZZH,
                  TLcFtX;
                HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, Nv4Z4YK = [], SRzGWz = 0, zvsl0gH = 0, xlTyZZH = -1;
                for (TLcFtX = 0; TLcFtX < iwYejh; TLcFtX++) {
                  var ofsCLF = bLxpPL.indexOf(HGlqhG[TLcFtX]);
                  if (ofsCLF === -1) continue;
                  if (xlTyZZH < 0) {
                    xlTyZZH = ofsCLF;
                  } else {
                    xlTyZZH += ofsCLF * 91, SRzGWz |= xlTyZZH << zvsl0gH, zvsl0gH += (xlTyZZH & 8191) > 88 ? 13 : 14;
                    do {
                      Nv4Z4YK.push(SRzGWz & 255), SRzGWz >>= 8, zvsl0gH -= 8;
                    } while (zvsl0gH > 7);
                    xlTyZZH = -1;
                  }
                }
                if (xlTyZZH > -1) {
                  Nv4Z4YK.push((SRzGWz | xlTyZZH << zvsl0gH) & 255);
                }
                return VWwqtL(Nv4Z4YK);
              }
              function ofsCLF(FHizPgC, QOLTZ56) {
                return TLcFtX(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
              }
              function PcTdeTh() {}
              bLxpPL = FHizPgC.charAt(VRzJKOS);
            }
          }
          QOLTZ56.push(bLxpPL);
        }
        return QOLTZ56.reverse().join("");
      },
      map: {
        a: "ɐ",
        b: "q",
        c: "ɔ",
        d: "p",
        e: "ǝ",
        f: "\u025F",
        g: "\u0253",
        h: "\u0265",
        i: "\u0131",
        j: "ɾ",
        k: "ʞ",
        l: "l",
        m: "\u026F",
        n: "u",
        r: "\u0279",
        t: "\u0287",
        v: "\u028C",
        w: "ʍ",
        y: "\u028E",
        A: "∀",
        B: "ᙠ",
        C: "Ɔ",
        D: "ᗡ",
        E: "Ǝ",
        F: "\u2132",
        G: "\u2141",
        J: "\u017F",
        K: "⋊",
        L: "\u02E5",
        M: "W",
        P: "\u0500",
        Q: "\u038C",
        R: "\u1D1A",
        T: "\u22A5",
        U: "∩",
        V: "\u039B",
        Y: "\u2144",
        [1]: "\u21C2",
        [2]: "\u1105",
        [3]: "Ɛ",
        [4]: "\u3123",
        [5]: "\u078E",
        [6]: "9",
        [7]: "\u3125",
        ["&"]: "⅋",
        ".": "\u02D9",
        "\"": "\u201E",
        [";"]: "\u061B",
        ["["]: "]",
        ["("]: ")",
        ["{"]: "}",
        ["?"]: "\xBF",
        "!": "\xA1",
        "'": ",",
        ["<"]: ">",
        "\u203E": "_",
        "\xAF": "_",
        "\u203F": "\u2040",
        "\u2045": "\u2046",
        "\u2234": "\u2235",
        "\r": "\n",
        ["ß"]: "ᙠ",
        ["̈"]: "̤",
        ["ä"]: "ɐ" + "̤",
        ["ö"]: "o" + "̤",
        ["ü"]: "n" + "̤",
        ["Ä"]: "∀" + "̤",
        ["Ö"]: "O" + "̤",
        ["Ü"]: "∩" + "̤",
        ["´"]: " \u0317",
        ["é"]: "ǝ" + "̗",
        ["á"]: "ɐ" + "̗",
        ["ó"]: "o" + "̗",
        ["ú"]: "n" + "̗",
        ["É"]: "Ǝ" + "̗",
        ["Á"]: "∀" + "̗",
        ["Ó"]: "O" + "̗",
        ["Ú"]: "∩" + "̗",
        ["`"]: " \u0316",
        ["è"]: "ǝ" + "̖",
        ["à"]: "ɐ" + "̖",
        ["ò"]: "o" + "̖",
        ["ù"]: "n" + "̖",
        ["È"]: "Ǝ" + "̖",
        ["À"]: "∀" + "̖",
        ["Ò"]: "O" + "̖",
        ["Ù"]: "∩" + "̖",
        "^": " \u032E",
        ["ê"]: "ǝ" + "̮",
        ["â"]: "ɐ" + "̮",
        ["ô"]: "o" + "̮",
        ["û"]: "n" + "̮",
        ["Ê"]: "Ǝ" + "̮",
        ["Â"]: "∀" + "̮",
        ["Ô"]: "O" + "̮",
        ["Û"]: "∩" + "̮"
      }
    },
    mirror: {
      init: function () {
        for (i in this.map) this.map[this.map[i]] = i;
      },
      encode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56, bLxpPL;
        function HGlqhG(FHizPgC) {
          var QOLTZ56 = "!:nTG+Nd}JBz&Rreo5a[<EM*Z\"(c9j>6sIY3#=lfbD07H]P4W1q;Ot)$%gVvC@F^Q,K~Lw2`./k?hxiUX|p{Au_8Smy",
            bLxpPL,
            HGlqhG,
            iwYejh,
            Nv4Z4YK,
            SRzGWz,
            VfwxZY,
            zvsl0gH;
          bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
          for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
            var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
            if (xlTyZZH === -1) continue;
            if (VfwxZY < 0) {
              VfwxZY = xlTyZZH;
            } else {
              VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
              do {
                iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
              } while (SRzGWz > 7);
              VfwxZY = -1;
            }
          }
          if (VfwxZY > -1) {
            iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
          }
          return VWwqtL(iwYejh);
        }
        function iwYejh(FHizPgC, kEyEiCi) {
          return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
        }
        kEyEiCi = [], QOLTZ56 = void 0x0, bLxpPL = [];
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          function Nv4Z4YK(FHizPgC) {
            var QOLTZ56 = "[ukQ=]I<TOSz5a;^(A\")|hcyCv0@N71p?X3Ygn_#P$/dKbU4Jf6xq:e.2%FrMmRj&8D*!sLBwit+~W}`>,GHZ{EVlo9",
              bLxpPL,
              HGlqhG,
              iwYejh,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY,
              zvsl0gH;
            bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
            for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
              var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
              if (xlTyZZH === -1) continue;
              if (VfwxZY < 0) {
                VfwxZY = xlTyZZH;
              } else {
                VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                do {
                  iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                } while (SRzGWz > 7);
                VfwxZY = -1;
              }
            }
            if (VfwxZY > -1) {
              iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
            }
            return VWwqtL(iwYejh);
          }
          function SRzGWz(FHizPgC, kEyEiCi) {
            return Nv4Z4YK(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          QOLTZ56 = FHizPgC.charAt(VRzJKOS);
          if (VRzJKOS > 0 && (QOLTZ56 == "̈" || QOLTZ56 == "̀" || QOLTZ56 == "́" || QOLTZ56 == "̂")) {
            function VfwxZY(FHizPgC) {
              var QOLTZ56 = "s<GpDxjYTM=Vq\"CW^l.`(EkQ%$@/t{75iU+Le~b!P|cIg},Od>R:0?[f2h*16Huwz)Nn9;4JrKa8S_#o3&mZBFyAXv]",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function zvsl0gH(FHizPgC, kEyEiCi) {
              return VfwxZY(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            QOLTZ56 = this.map[FHizPgC.charAt(VRzJKOS - 1) + QOLTZ56], kEyEiCi.pop();
          } else {
            function xlTyZZH(FHizPgC) {
              var QOLTZ56 = "86FoOm_9n+$a/vcZ&(}zEs]q:@1LG.%Tbw{!Q)DVU>SJX7#=,0[rYjBtPH4<fxiKNW*?;\"|AeuM3p2^hI~lCy5d`Rkg",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function gicP2k(FHizPgC, kEyEiCi) {
              return xlTyZZH(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            QOLTZ56 = this.map[QOLTZ56];
            if (typeof QOLTZ56 == "undefined") {
              function y7txog7(FHizPgC) {
                var QOLTZ56 = "tRl\".i`1[XFTZ&3;qf2aO:Guw,0LJ?$_c#UWIPz)DhBHo(9m*=~Np6/>b%nVS+{dk4gYs!x5EQ]r7<CMe|AvK8^j@}y",
                  bLxpPL,
                  HGlqhG,
                  iwYejh,
                  Nv4Z4YK,
                  SRzGWz,
                  VfwxZY,
                  zvsl0gH;
                bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
                for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                  var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                  if (xlTyZZH === -1) continue;
                  if (VfwxZY < 0) {
                    VfwxZY = xlTyZZH;
                  } else {
                    VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                    do {
                      iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                    } while (SRzGWz > 7);
                    VfwxZY = -1;
                  }
                }
                if (VfwxZY > -1) {
                  iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
                }
                return VWwqtL(iwYejh);
              }
              function XMDz_vm(FHizPgC, kEyEiCi) {
                return y7txog7(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
              }
              QOLTZ56 = FHizPgC.charAt(VRzJKOS);
            }
          }
          if (QOLTZ56 == "\n") {
            function JUOo1Wn(FHizPgC) {
              var QOLTZ56 = "bU|Alk=sXfMQZ$vd~;h2grN1aJ%9:)Em[T{Dco.>z4x\"YC^W8PO/R`Hw!ynq3tiF6@<eL7+K&(V0*G#,u5S?]j}_pIB",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function abQRV7(FHizPgC, kEyEiCi) {
              return JUOo1Wn(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            bLxpPL.push(kEyEiCi.reverse().join("")), kEyEiCi = [];
          } else {
            function g7y8cb(FHizPgC) {
              var QOLTZ56 = "chf+bYO>IvNF*]C7!:6<5_Me{zrsDnq)j3.,B~\"|S=#gdLyZRTo}4KEkxA/G91XQ[0ti2(P@$aJUpVl?`wm;W&8uH^%",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function J_0OB3S(FHizPgC, kEyEiCi) {
              return g7y8cb(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            kEyEiCi.push(QOLTZ56);
          }
        }
        bLxpPL.push(kEyEiCi.reverse().join(""));
        return bLxpPL.join("\n");
      },
      decode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56, bLxpPL;
        function HGlqhG(FHizPgC) {
          var QOLTZ56 = "FNwjx@y!vunqZM`,R)H;Yo]7<.sEaI4=S\"i:e1L2&6bg{kdf^/t*p#r85>?X+A[_c(BVWOP3|9GC~Jm0U}Ql%KT$hDz",
            bLxpPL,
            HGlqhG,
            iwYejh,
            Nv4Z4YK,
            SRzGWz,
            VfwxZY,
            zvsl0gH;
          bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
          for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
            var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
            if (xlTyZZH === -1) continue;
            if (VfwxZY < 0) {
              VfwxZY = xlTyZZH;
            } else {
              VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
              do {
                iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
              } while (SRzGWz > 7);
              VfwxZY = -1;
            }
          }
          if (VfwxZY > -1) {
            iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
          }
          return VWwqtL(iwYejh);
        }
        function iwYejh(FHizPgC, kEyEiCi) {
          return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
        }
        kEyEiCi = [], QOLTZ56 = void 0x0, bLxpPL = [];
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          QOLTZ56 = FHizPgC.charAt(VRzJKOS);
          if (VRzJKOS > 0 && (QOLTZ56 == "̈" || QOLTZ56 == "̀" || QOLTZ56 == "́" || QOLTZ56 == "̂")) {
            function Nv4Z4YK(FHizPgC) {
              var QOLTZ56 = "&pX_v7C.E@tUk>~;j=8lLnAT6m^`e]<5IF%WohqB$,1xG)S+4!:gV9Hs3bdZ/*KJRrf(D#0iO?{2}uw[PzNcMa|yQ\"Y",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function SRzGWz(FHizPgC, kEyEiCi) {
              return Nv4Z4YK(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            QOLTZ56 = this.map[FHizPgC.charAt(VRzJKOS - 1) + QOLTZ56], kEyEiCi.pop();
          } else {
            function VfwxZY(FHizPgC) {
              var QOLTZ56 = "XQj9JY~VH?uc:{D;oBEA1r<$p+^gTP>,ORtSWb#F3K.w_q7(*v)0=N]Z%ml/zfnyCMh}8s@65[iI\"G&eL`2Udk!|xa4",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function zvsl0gH(FHizPgC, kEyEiCi) {
              return VfwxZY(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            QOLTZ56 = this.map[QOLTZ56];
            if (typeof QOLTZ56 == "undefined") {
              QOLTZ56 = FHizPgC.charAt(VRzJKOS);
            }
          }
          if (QOLTZ56 == "\n") {
            function xlTyZZH(FHizPgC) {
              var QOLTZ56 = "Qw\"3L:).5{>2]=Iz?R~brT#}l$g0S(o^hU*<F7EKpO6|,DC;nW9xevBZmP+cjyXaM&_k@u/Y`[NqV1AdJ8!4is%fGtH",
                bLxpPL,
                HGlqhG,
                iwYejh,
                Nv4Z4YK,
                SRzGWz,
                VfwxZY,
                zvsl0gH;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], Nv4Z4YK = 0, SRzGWz = 0, VfwxZY = -1;
              for (zvsl0gH = 0; zvsl0gH < HGlqhG; zvsl0gH++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[zvsl0gH]);
                if (xlTyZZH === -1) continue;
                if (VfwxZY < 0) {
                  VfwxZY = xlTyZZH;
                } else {
                  VfwxZY += xlTyZZH * 91, Nv4Z4YK |= VfwxZY << SRzGWz, SRzGWz += (VfwxZY & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, SRzGWz -= 8;
                  } while (SRzGWz > 7);
                  VfwxZY = -1;
                }
              }
              if (VfwxZY > -1) {
                iwYejh.push((Nv4Z4YK | VfwxZY << SRzGWz) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function aAOjP7(FHizPgC, kEyEiCi) {
              return xlTyZZH(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            bLxpPL.push(kEyEiCi.reverse().join("")), kEyEiCi = [];
          } else {
            kEyEiCi.push(QOLTZ56);
          }
        }
        bLxpPL.push(kEyEiCi.reverse().join(""));
        return bLxpPL.join("\n");
      },
      map: {
        a: "ɒ",
        b: "d",
        c: "ɔ",
        e: "ɘ",
        f: "\u13B8",
        g: "\u01EB",
        h: "ʜ",
        j: "\uA781",
        k: "ʞ",
        l: "|",
        n: "\u1D0E",
        p: "q",
        r: "\u027F",
        s: "\uA645",
        t: "\u019A",
        y: "ʏ",
        z: "\u01B9",
        B: "ᙠ",
        C: "Ɔ",
        D: "ᗡ",
        E: "Ǝ",
        F: "\uA7FB",
        G: "\u13AE",
        J: "\u10B1",
        K: "⋊",
        L: "\u2143",
        N: "\u0376",
        P: "\uA7FC",
        Q: "\u1ECC",
        R: "\u042F",
        S: "\uA644",
        Z: "\u01B8",
        [1]: "",
        [2]: "",
        [3]: "",
        [4]: "",
        [5]: "",
        [6]: "",
        [7]: "",
        ["&"]: "",
        [";"]: "",
        ["["]: "]",
        ["("]: ")",
        ["{"]: "}",
        ["?"]: "\u2E2E",
        ["<"]: ">",
        ["ä"]: "ɒ" + "̈",
        ["ß"]: "ᙠ",
        ["´"]: "`",
        ["é"]: "ɘ" + "̀",
        ["á"]: "ɒ" + "̀",
        ["ó"]: "ò",
        ["ú"]: "ù",
        ["É"]: "Ǝ" + "̀",
        ["Á"]: "À",
        ["Ó"]: "Ò",
        ["Ú"]: "Ù",
        ["`"]: "´",
        ["è"]: "ɘ" + "́",
        ["à"]: "ɒ" + "́",
        ["È"]: "Ǝ" + "́",
        ["ê"]: "ɘ" + "̂",
        ["â"]: "ɒ" + "̂",
        ["Ê"]: "Ǝ" + "̂",
        Ø: "ᴓ",
        ø: "ᴓ"
      }
    },
    creepify: {
      init: function () {
        var FHizPgC, FHizPgC, FHizPgC, FHizPgC, FHizPgC;
        function QOLTZ56(QOLTZ56) {
          var bLxpPL = "yO*mLJHnk=YQrqps2cPN<\"S(i|1]&3gX6>MIftG%F07U}$.T`Zaz{uv/8?:)+xE5KD@lW_o94#V![,Awe^bdjC;hB~R",
            HGlqhG,
            iwYejh,
            VRzJKOS,
            ou_Lrd4,
            Nv4Z4YK,
            SRzGWz,
            VfwxZY;
          HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, VRzJKOS = [], ou_Lrd4 = 0, Nv4Z4YK = 0, SRzGWz = -1;
          for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
            var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
            if (zvsl0gH === -1) continue;
            if (SRzGWz < 0) {
              SRzGWz = zvsl0gH;
            } else {
              SRzGWz += zvsl0gH * 91, ou_Lrd4 |= SRzGWz << Nv4Z4YK, Nv4Z4YK += (SRzGWz & 8191) > 88 ? 13 : 14;
              do {
                VRzJKOS.push(ou_Lrd4 & 255), ou_Lrd4 >>= 8, Nv4Z4YK -= 8;
              } while (Nv4Z4YK > 7);
              SRzGWz = -1;
            }
          }
          if (SRzGWz > -1) {
            VRzJKOS.push((ou_Lrd4 | SRzGWz << Nv4Z4YK) & 255);
          }
          return VWwqtL(VRzJKOS);
        }
        function bLxpPL(FHizPgC, bLxpPL) {
          return QOLTZ56(trpODb.slice(FHizPgC, FHizPgC + bLxpPL));
        }
        for (FHizPgC = 768; FHizPgC <= 0x315; FHizPgC++) this.diacriticsTop.push(String.fromCharCode(FHizPgC));
        for (FHizPgC = 0x316; FHizPgC <= 0x333; FHizPgC++) if (FHizPgC != 794 && FHizPgC != 795) {
          function HGlqhG(QOLTZ56) {
            var bLxpPL = "],PrJ:V[DkQ&m(T4i`|~f5=C8y)nvjU;@<u3!wtRc?%p{6leYWO_/Kdo2FIH>ZzGM.1Xh9Eq*^bxg+A0\"sL7a$B}#NS",
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY;
            HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, VRzJKOS = [], ou_Lrd4 = 0, Nv4Z4YK = 0, SRzGWz = -1;
            for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
              var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (SRzGWz < 0) {
                SRzGWz = zvsl0gH;
              } else {
                SRzGWz += zvsl0gH * 91, ou_Lrd4 |= SRzGWz << Nv4Z4YK, Nv4Z4YK += (SRzGWz & 8191) > 88 ? 13 : 14;
                do {
                  VRzJKOS.push(ou_Lrd4 & 255), ou_Lrd4 >>= 8, Nv4Z4YK -= 8;
                } while (Nv4Z4YK > 7);
                SRzGWz = -1;
              }
            }
            if (SRzGWz > -1) {
              VRzJKOS.push((ou_Lrd4 | SRzGWz << Nv4Z4YK) & 255);
            }
            return VWwqtL(VRzJKOS);
          }
          function iwYejh(FHizPgC, QOLTZ56) {
            return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          this.diacriticsBottom.push(String.fromCharCode(FHizPgC));
        }
        this.diacriticsTop.push(String.fromCharCode(794)), this.diacriticsTop.push(String.fromCharCode(795));
        for (FHizPgC = 0x334; FHizPgC <= 0x338; FHizPgC++) {
          function VRzJKOS(QOLTZ56) {
            var bLxpPL = "D,s@Wl>`5wvBY~i]<AJrh=(SxNkqp[o{:Oz8Ud!c2_/#\"9TZjH7m+)I*4ab.;t6?Cun1&f3QFeMV|KyR^0$LX}EGg%P",
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY;
            HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, VRzJKOS = [], ou_Lrd4 = 0, Nv4Z4YK = 0, SRzGWz = -1;
            for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
              var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (SRzGWz < 0) {
                SRzGWz = zvsl0gH;
              } else {
                SRzGWz += zvsl0gH * 91, ou_Lrd4 |= SRzGWz << Nv4Z4YK, Nv4Z4YK += (SRzGWz & 8191) > 88 ? 13 : 14;
                do {
                  VRzJKOS.push(ou_Lrd4 & 255), ou_Lrd4 >>= 8, Nv4Z4YK -= 8;
                } while (Nv4Z4YK > 7);
                SRzGWz = -1;
              }
            }
            if (SRzGWz > -1) {
              VRzJKOS.push((ou_Lrd4 | SRzGWz << Nv4Z4YK) & 255);
            }
            return VWwqtL(VRzJKOS);
          }
          function ou_Lrd4(FHizPgC, QOLTZ56) {
            return VRzJKOS(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          this.diacriticsMiddle.push(String.fromCharCode(FHizPgC));
        }
        for (FHizPgC = 0x339; FHizPgC <= 0x33c; FHizPgC++) {
          function Nv4Z4YK(QOLTZ56) {
            var bLxpPL = "WZ/0;Pa)+!Oj6A4JQ>7]E=(T$<kV8I\"9HGd:tsU.Fw%NvC@eY,SDhcLu{f|ynxiq3^5Rgrm*KlpX1~[2BzMb#o_?`}&",
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY;
            HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, VRzJKOS = [], ou_Lrd4 = 0, Nv4Z4YK = 0, SRzGWz = -1;
            for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
              var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (SRzGWz < 0) {
                SRzGWz = zvsl0gH;
              } else {
                SRzGWz += zvsl0gH * 91, ou_Lrd4 |= SRzGWz << Nv4Z4YK, Nv4Z4YK += (SRzGWz & 8191) > 88 ? 13 : 14;
                do {
                  VRzJKOS.push(ou_Lrd4 & 255), ou_Lrd4 >>= 8, Nv4Z4YK -= 8;
                } while (Nv4Z4YK > 7);
                SRzGWz = -1;
              }
            }
            if (SRzGWz > -1) {
              VRzJKOS.push((ou_Lrd4 | SRzGWz << Nv4Z4YK) & 255);
            }
            return VWwqtL(VRzJKOS);
          }
          function SRzGWz(FHizPgC, QOLTZ56) {
            return Nv4Z4YK(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          this.diacriticsBottom.push(String.fromCharCode(FHizPgC));
        }
        for (FHizPgC = 0x33d; FHizPgC <= 836; FHizPgC++) {
          function VfwxZY(QOLTZ56) {
            var bLxpPL = "hd<`:SacGv~Ag@.woUW*_9^5)?r\"H7M2ORY$[bq4Z,nklt0Q3(je#z/6I1]8%J=}K;>X+PmpT!{iuNfBVFLCy&Dx|sE",
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY;
            HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, VRzJKOS = [], ou_Lrd4 = 0, Nv4Z4YK = 0, SRzGWz = -1;
            for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
              var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (SRzGWz < 0) {
                SRzGWz = zvsl0gH;
              } else {
                SRzGWz += zvsl0gH * 91, ou_Lrd4 |= SRzGWz << Nv4Z4YK, Nv4Z4YK += (SRzGWz & 8191) > 88 ? 13 : 14;
                do {
                  VRzJKOS.push(ou_Lrd4 & 255), ou_Lrd4 >>= 8, Nv4Z4YK -= 8;
                } while (Nv4Z4YK > 7);
                SRzGWz = -1;
              }
            }
            if (SRzGWz > -1) {
              VRzJKOS.push((ou_Lrd4 | SRzGWz << Nv4Z4YK) & 255);
            }
            return VWwqtL(VRzJKOS);
          }
          function zvsl0gH(FHizPgC, QOLTZ56) {
            return VfwxZY(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          this.diacriticsTop.push(String.fromCharCode(FHizPgC));
        }
        this.diacriticsTop.push(String.fromCharCode(836)), this.diacriticsBottom.push(String.fromCharCode(0x345)), this.diacriticsTop.push(String.fromCharCode(0x346)), this.diacriticsBottom.push(String.fromCharCode(0x347)), this.diacriticsBottom.push(String.fromCharCode(0x348)), this.diacriticsBottom.push(String.fromCharCode(0x349)), this.diacriticsTop.push(String.fromCharCode(0x34a)), this.diacriticsTop.push(String.fromCharCode(0x34b)), this.diacriticsTop.push(String.fromCharCode(0x34c)), this.diacriticsBottom.push(String.fromCharCode(0x34d)), this.diacriticsBottom.push(String.fromCharCode(0x34e)), this.diacriticsTop.push(String.fromCharCode(0x350)), this.diacriticsTop.push(String.fromCharCode(0x351)), this.diacriticsTop.push(String.fromCharCode(0x352)), this.diacriticsBottom.push(String.fromCharCode(0x353)), this.diacriticsBottom.push(String.fromCharCode(0x354)), this.diacriticsBottom.push(String.fromCharCode(0x355)), this.diacriticsBottom.push(String.fromCharCode(0x356)), this.diacriticsTop.push(String.fromCharCode(0x357)), this.diacriticsTop.push(String.fromCharCode(0x358)), this.diacriticsBottom.push(String.fromCharCode(0x359)), this.diacriticsBottom.push(String.fromCharCode(0x35a)), this.diacriticsTop.push(String.fromCharCode(0x35b)), this.diacriticsBottom.push(String.fromCharCode(860)), this.diacriticsTop.push(String.fromCharCode(861)), this.diacriticsTop.push(String.fromCharCode(861)), this.diacriticsBottom.push(String.fromCharCode(0x35f)), this.diacriticsTop.push(String.fromCharCode(0x360)), this.diacriticsTop.push(String.fromCharCode(865));
      },
      encode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (i in FHizPgC) {
          bLxpPL = FHizPgC[i];
          if (this.options.middle) {
            function HGlqhG(FHizPgC) {
              var QOLTZ56 = "K]va2S~Bq#_O;W(.DbFgV0m/N@A$)h8Y:|u!9d5H6fI{T[1Mi<Jz3ZQGx`L^lp7?Ps,kUoyw\"+*%n&>j=CXcER}rt4e",
                bLxpPL,
                HGlqhG,
                iwYejh,
                VRzJKOS,
                ou_Lrd4,
                Nv4Z4YK,
                SRzGWz;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], VRzJKOS = 0, ou_Lrd4 = 0, Nv4Z4YK = -1;
              for (SRzGWz = 0; SRzGWz < HGlqhG; SRzGWz++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[SRzGWz]);
                if (xlTyZZH === -1) continue;
                if (Nv4Z4YK < 0) {
                  Nv4Z4YK = xlTyZZH;
                } else {
                  Nv4Z4YK += xlTyZZH * 91, VRzJKOS |= Nv4Z4YK << ou_Lrd4, ou_Lrd4 += (Nv4Z4YK & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(VRzJKOS & 255), VRzJKOS >>= 8, ou_Lrd4 -= 8;
                  } while (ou_Lrd4 > 7);
                  Nv4Z4YK = -1;
                }
              }
              if (Nv4Z4YK > -1) {
                iwYejh.push((VRzJKOS | Nv4Z4YK << ou_Lrd4) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function iwYejh(FHizPgC, QOLTZ56) {
              return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
            }
            bLxpPL += this.diacriticsMiddle[Math.floor(Math.random() * this.diacriticsMiddle.length)];
          }
          if (this.options.top) {
            var VRzJKOS;
            function ou_Lrd4(FHizPgC) {
              var QOLTZ56 = "%ml)egW]+~^XF/Eta3y:GncUDMO#L{fhrs_4T!Bu<oK`*d;R@V$,=ZIp>?xi\"v19}2&wJA6PNY[08(bS.7Cj5HkzqQ|",
                bLxpPL,
                HGlqhG,
                iwYejh,
                VRzJKOS,
                ou_Lrd4,
                Nv4Z4YK,
                SRzGWz;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], VRzJKOS = 0, ou_Lrd4 = 0, Nv4Z4YK = -1;
              for (SRzGWz = 0; SRzGWz < HGlqhG; SRzGWz++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[SRzGWz]);
                if (xlTyZZH === -1) continue;
                if (Nv4Z4YK < 0) {
                  Nv4Z4YK = xlTyZZH;
                } else {
                  Nv4Z4YK += xlTyZZH * 91, VRzJKOS |= Nv4Z4YK << ou_Lrd4, ou_Lrd4 += (Nv4Z4YK & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(VRzJKOS & 255), VRzJKOS >>= 8, ou_Lrd4 -= 8;
                  } while (ou_Lrd4 > 7);
                  Nv4Z4YK = -1;
                }
              }
              if (Nv4Z4YK > -1) {
                iwYejh.push((VRzJKOS | Nv4Z4YK << ou_Lrd4) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function Nv4Z4YK(FHizPgC, QOLTZ56) {
              return ou_Lrd4(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
            }
            VRzJKOS = this.diacriticsTop.length - 1;
            for (var SRzGWz = 0, zvsl0gH = this.options.maxHeight - Math.random() * (this.options.randomization / 100 * this.options.maxHeight); SRzGWz < zvsl0gH; SRzGWz++) bLxpPL += this.diacriticsTop[Math.floor(Math.random() * VRzJKOS)];
          }
          if (this.options.bottom) {
            var xlTyZZH;
            function H6n9RM(FHizPgC) {
              var QOLTZ56 = "1g4i.C^&IHaWj$QLU>;6%{s!8Ndb:9YqKyv~7}cZwku,)h_V@B2e*DxMST?<J`nz=5f/\"PERX3]0rp[lO#tG|mF(oA+",
                bLxpPL,
                HGlqhG,
                iwYejh,
                VRzJKOS,
                ou_Lrd4,
                Nv4Z4YK,
                SRzGWz;
              bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], VRzJKOS = 0, ou_Lrd4 = 0, Nv4Z4YK = -1;
              for (SRzGWz = 0; SRzGWz < HGlqhG; SRzGWz++) {
                var xlTyZZH = QOLTZ56.indexOf(bLxpPL[SRzGWz]);
                if (xlTyZZH === -1) continue;
                if (Nv4Z4YK < 0) {
                  Nv4Z4YK = xlTyZZH;
                } else {
                  Nv4Z4YK += xlTyZZH * 91, VRzJKOS |= Nv4Z4YK << ou_Lrd4, ou_Lrd4 += (Nv4Z4YK & 8191) > 88 ? 13 : 14;
                  do {
                    iwYejh.push(VRzJKOS & 255), VRzJKOS >>= 8, ou_Lrd4 -= 8;
                  } while (ou_Lrd4 > 7);
                  Nv4Z4YK = -1;
                }
              }
              if (Nv4Z4YK > -1) {
                iwYejh.push((VRzJKOS | Nv4Z4YK << ou_Lrd4) & 255);
              }
              return VWwqtL(iwYejh);
            }
            function rxRmC7(FHizPgC, QOLTZ56) {
              return H6n9RM(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
            }
            xlTyZZH = this.diacriticsBottom.length - 1;
            for (var SRzGWz = 0, zvsl0gH = this.options.maxHeight - Math.random() * (this.options.randomization / 100 * this.options.maxHeight); SRzGWz < zvsl0gH; SRzGWz++) {
              function uxBkooP(FHizPgC) {
                var QOLTZ56 = "HRj*1qn+=wI<L.`$MZWODCh74A9|VsP>dk^u2!TQ8aYFv[?og\"XEU;S&0ic]flx(GbK}ry6#N_5@3,)/~{BzpJte%:m",
                  bLxpPL,
                  HGlqhG,
                  iwYejh,
                  VRzJKOS,
                  ou_Lrd4,
                  Nv4Z4YK,
                  SRzGWz;
                bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], VRzJKOS = 0, ou_Lrd4 = 0, Nv4Z4YK = -1;
                for (SRzGWz = 0; SRzGWz < HGlqhG; SRzGWz++) {
                  var xlTyZZH = QOLTZ56.indexOf(bLxpPL[SRzGWz]);
                  if (xlTyZZH === -1) continue;
                  if (Nv4Z4YK < 0) {
                    Nv4Z4YK = xlTyZZH;
                  } else {
                    Nv4Z4YK += xlTyZZH * 91, VRzJKOS |= Nv4Z4YK << ou_Lrd4, ou_Lrd4 += (Nv4Z4YK & 8191) > 88 ? 13 : 14;
                    do {
                      iwYejh.push(VRzJKOS & 255), VRzJKOS >>= 8, ou_Lrd4 -= 8;
                    } while (ou_Lrd4 > 7);
                    Nv4Z4YK = -1;
                  }
                }
                if (Nv4Z4YK > -1) {
                  iwYejh.push((VRzJKOS | Nv4Z4YK << ou_Lrd4) & 255);
                }
                return VWwqtL(iwYejh);
              }
              function xMZC5P(FHizPgC, QOLTZ56) {
                return uxBkooP(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
              }
              function cBWIHoV() {
                var FHizPgC = function (FHizPgC) {
                  var QOLTZ56 = 0,
                    bLxpPL,
                    HGlqhG,
                    iwYejh,
                    VRzJKOS,
                    ou_Lrd4,
                    Nv4Z4YK;
                  bLxpPL = {}, HGlqhG = 0, iwYejh = 0, VRzJKOS = 0, ou_Lrd4 = FHizPgC.length;
                  for (Nv4Z4YK = 0; Nv4Z4YK < ou_Lrd4; Nv4Z4YK++) {
                    var SRzGWz;
                    bLxpPL = {}, HGlqhG = 0, iwYejh = 1;
                    for (SRzGWz = Nv4Z4YK + 1; SRzGWz < ou_Lrd4; SRzGWz++) {
                      if (FHizPgC[Nv4Z4YK].x === FHizPgC[SRzGWz].x && FHizPgC[Nv4Z4YK].y === FHizPgC[SRzGWz].y) {
                        iwYejh++;
                        continue;
                      }
                      FHizPgC[Nv4Z4YK].y === FHizPgC[SRzGWz].y ? VRzJKOS = Number.MAX_SAFE_INTEGER : VRzJKOS = (FHizPgC[Nv4Z4YK].x - FHizPgC[SRzGWz].x) / (FHizPgC[Nv4Z4YK].y - FHizPgC[SRzGWz].y);
                      if (!bLxpPL[VRzJKOS]) bLxpPL[VRzJKOS] = 0;
                      bLxpPL[VRzJKOS]++, HGlqhG = Math.max(HGlqhG, bLxpPL[VRzJKOS]);
                    }
                    HGlqhG += iwYejh, QOLTZ56 = Math.max(QOLTZ56, HGlqhG);
                  }
                  return QOLTZ56;
                };
                console.log(FHizPgC);
              }
              bLxpPL += this.diacriticsBottom[Math.floor(Math.random() * xlTyZZH)];
            }
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var kEyEiCi = "",
          QOLTZ56;
        QOLTZ56 = void 0x0;
        for (i in FHizPgC) {
          function bLxpPL(FHizPgC) {
            var kEyEiCi = "{&TE3hi\"vPc>n}(Z#!K<IkVpf17WG,4lqtH]sxFgw./6`Qy2DX8[YM%Rr~9?J5uO_N)j+SLd;C*oA$=z|e^@:aBm0bU",
              QOLTZ56,
              bLxpPL,
              HGlqhG,
              trpODb,
              iwYejh,
              VRzJKOS,
              ou_Lrd4;
            QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, HGlqhG = [], trpODb = 0, iwYejh = 0, VRzJKOS = -1;
            for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
              var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
              if (Nv4Z4YK === -1) continue;
              if (VRzJKOS < 0) {
                VRzJKOS = Nv4Z4YK;
              } else {
                VRzJKOS += Nv4Z4YK * 91, trpODb |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
                do {
                  HGlqhG.push(trpODb & 255), trpODb >>= 8, iwYejh -= 8;
                } while (iwYejh > 7);
                VRzJKOS = -1;
              }
            }
            if (VRzJKOS > -1) {
              HGlqhG.push((trpODb | VRzJKOS << iwYejh) & 255);
            }
            return VWwqtL(HGlqhG);
          }
          function HGlqhG(FHizPgC, kEyEiCi) {
            return bLxpPL(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          QOLTZ56 = FHizPgC[i].charCodeAt(0);
          if (QOLTZ56 < 768 || QOLTZ56 > 865) {
            kEyEiCi += FHizPgC[i];
          }
        }
        return kEyEiCi;
      },
      diacriticsTop: [],
      diacriticsMiddle: [],
      diacriticsBottom: [],
      options: {
        top: true,
        middle: true,
        bottom: true,
        maxHeight: 15,
        randomization: 100
      }
    },
    bubbles: {
      init: function () {
        var FHizPgC, FHizPgC, FHizPgC;
        for (FHizPgC = 0x31; FHizPgC <= 0x39; FHizPgC++) this.map[String.fromCharCode(FHizPgC)] = String.fromCharCode(FHizPgC + 0x242f);
        this.map["0"] = "\u24EA";
        for (FHizPgC = 0x41; FHizPgC <= 0x5a; FHizPgC++) this.map[String.fromCharCode(FHizPgC)] = String.fromCharCode(FHizPgC + 0x2475);
        for (FHizPgC = 0x61; FHizPgC <= 0x7a; FHizPgC++) {
          function QOLTZ56(QOLTZ56) {
            var bLxpPL = "P<%T7Fvki!6YHe2s4pj9S&WoIa>Kh]}1,q)NAtnQ[z\"OuCV$#`?/LBl+XM;c(5D=@gx*d0.3EfZJw8{U^:|_yRmr~Gb",
              HGlqhG,
              iwYejh,
              kEyEiCi,
              trpODb,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK;
            HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, kEyEiCi = [], trpODb = 0, VRzJKOS = 0, ou_Lrd4 = -1;
            for (Nv4Z4YK = 0; Nv4Z4YK < iwYejh; Nv4Z4YK++) {
              var SRzGWz = bLxpPL.indexOf(HGlqhG[Nv4Z4YK]);
              if (SRzGWz === -1) continue;
              if (ou_Lrd4 < 0) {
                ou_Lrd4 = SRzGWz;
              } else {
                ou_Lrd4 += SRzGWz * 91, trpODb |= ou_Lrd4 << VRzJKOS, VRzJKOS += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
                do {
                  kEyEiCi.push(trpODb & 255), trpODb >>= 8, VRzJKOS -= 8;
                } while (VRzJKOS > 7);
                ou_Lrd4 = -1;
              }
            }
            if (ou_Lrd4 > -1) {
              kEyEiCi.push((trpODb | ou_Lrd4 << VRzJKOS) & 255);
            }
            return VWwqtL(kEyEiCi);
          }
          function bLxpPL(FHizPgC, bLxpPL) {
            return QOLTZ56(trpODb.slice(FHizPgC, FHizPgC + bLxpPL));
          }
          this.map[String.fromCharCode(FHizPgC)] = String.fromCharCode(FHizPgC + 0x246f);
        }
        for (FHizPgC in this.map) {
          function HGlqhG(QOLTZ56) {
            var bLxpPL = "=pO1~x|N4UX3Q8P2$VmCrZzH(wolnW\"v%^.EA7i!B0K?kLMyh[cu5`,s)*a<t/FS}&GJ:DY;T9bI_6q]+>R@dejfg#{",
              HGlqhG,
              iwYejh,
              kEyEiCi,
              trpODb,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK;
            HGlqhG = "" + (QOLTZ56 || ""), iwYejh = HGlqhG.length, kEyEiCi = [], trpODb = 0, VRzJKOS = 0, ou_Lrd4 = -1;
            for (Nv4Z4YK = 0; Nv4Z4YK < iwYejh; Nv4Z4YK++) {
              var SRzGWz = bLxpPL.indexOf(HGlqhG[Nv4Z4YK]);
              if (SRzGWz === -1) continue;
              if (ou_Lrd4 < 0) {
                ou_Lrd4 = SRzGWz;
              } else {
                ou_Lrd4 += SRzGWz * 91, trpODb |= ou_Lrd4 << VRzJKOS, VRzJKOS += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
                do {
                  kEyEiCi.push(trpODb & 255), trpODb >>= 8, VRzJKOS -= 8;
                } while (VRzJKOS > 7);
                ou_Lrd4 = -1;
              }
            }
            if (ou_Lrd4 > -1) {
              kEyEiCi.push((trpODb | ou_Lrd4 << VRzJKOS) & 255);
            }
            return VWwqtL(kEyEiCi);
          }
          function iwYejh(FHizPgC, QOLTZ56) {
            return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          this.mapInverse[this.map[FHizPgC]] = FHizPgC;
        }
      },
      encode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL,
          trpODb;
        bLxpPL = void 0x0, trpODb = true;
        for (i in FHizPgC) {
          bLxpPL = this.map[FHizPgC[i]];
          if (typeof bLxpPL == "undefined") {
            if (FHizPgC[i].charCodeAt(0) >= 33) {
              bLxpPL = FHizPgC[i] + String.fromCharCode(8413);
              if (!trpODb) {
                bLxpPL = String.fromCharCode(8239) + String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(8239) + bLxpPL;
              }
            } else {
              bLxpPL = FHizPgC[i];
            }
          }
          QOLTZ56 += bLxpPL, trpODb = bLxpPL == "\n";
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL,
          HGlqhG;
        bLxpPL = void 0x0, HGlqhG = "";
        for (i in FHizPgC) {
          function iwYejh(FHizPgC) {
            var bLxpPL = "5;su9cfeF6M]4?|&pY~#o.^G:g0x`E>VdHANzP8Q<IB$S+}Wi,LarjKyv)UtOmwJ2qlR[1{\"=_kZ7CT%X*/3!(h@Dnb",
              HGlqhG,
              iwYejh,
              VRzJKOS,
              kEyEiCi,
              trpODb,
              ou_Lrd4,
              Nv4Z4YK;
            HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, VRzJKOS = [], kEyEiCi = 0, trpODb = 0, ou_Lrd4 = -1;
            for (Nv4Z4YK = 0; Nv4Z4YK < iwYejh; Nv4Z4YK++) {
              var SRzGWz = bLxpPL.indexOf(HGlqhG[Nv4Z4YK]);
              if (SRzGWz === -1) continue;
              if (ou_Lrd4 < 0) {
                ou_Lrd4 = SRzGWz;
              } else {
                ou_Lrd4 += SRzGWz * 91, kEyEiCi |= ou_Lrd4 << trpODb, trpODb += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
                do {
                  VRzJKOS.push(kEyEiCi & 255), kEyEiCi >>= 8, trpODb -= 8;
                } while (trpODb > 7);
                ou_Lrd4 = -1;
              }
            }
            if (ou_Lrd4 > -1) {
              VRzJKOS.push((kEyEiCi | ou_Lrd4 << trpODb) & 255);
            }
            return VWwqtL(VRzJKOS);
          }
          function VRzJKOS(FHizPgC, QOLTZ56) {
            return iwYejh(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          bLxpPL = this.mapInverse[FHizPgC[i]], QOLTZ56 += typeof bLxpPL == "undefined" ? FHizPgC[i] : bLxpPL;
        }
        for (i in QOLTZ56) {
          bLxpPL = QOLTZ56[i].charCodeAt(0);
          if (bLxpPL != 160 && bLxpPL != 8239 && bLxpPL != 8413) {
            HGlqhG += QOLTZ56[i];
          }
        }
        return HGlqhG;
      },
      map: {},
      mapInverse: {}
    },
    squares: {
      init: function () {},
      encode: function (FHizPgC) {
        var kEyEiCi = "",
          QOLTZ56,
          bLxpPL;
        QOLTZ56 = void 0x0, bLxpPL = true;
        for (i in FHizPgC) {
          function HGlqhG(FHizPgC) {
            var QOLTZ56 = "QcEi:f*F~/?_<j2Co(@uXR%wA=9>#[M$Lh{\".3t+sbl4aqK5yTzv&]N,|dU;0pnY!JVgWrekPx^HSO86G7`}BI1D)Zm",
              bLxpPL,
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4,
              trpODb,
              Nv4Z4YK;
            bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], VRzJKOS = 0, ou_Lrd4 = 0, trpODb = -1;
            for (Nv4Z4YK = 0; Nv4Z4YK < HGlqhG; Nv4Z4YK++) {
              var SRzGWz = QOLTZ56.indexOf(bLxpPL[Nv4Z4YK]);
              if (SRzGWz === -1) continue;
              if (trpODb < 0) {
                trpODb = SRzGWz;
              } else {
                trpODb += SRzGWz * 91, VRzJKOS |= trpODb << ou_Lrd4, ou_Lrd4 += (trpODb & 8191) > 88 ? 13 : 14;
                do {
                  iwYejh.push(VRzJKOS & 255), VRzJKOS >>= 8, ou_Lrd4 -= 8;
                } while (ou_Lrd4 > 7);
                trpODb = -1;
              }
            }
            if (trpODb > -1) {
              iwYejh.push((VRzJKOS | trpODb << ou_Lrd4) & 255);
            }
            return VWwqtL(iwYejh);
          }
          function iwYejh(FHizPgC, kEyEiCi) {
            return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          if (FHizPgC[i].charCodeAt(0) >= 33) {
            QOLTZ56 = FHizPgC[i] + String.fromCharCode(8414);
            if (!bLxpPL) {
              function VRzJKOS(FHizPgC) {
                var QOLTZ56 = "vUlJG=\"RmAp>t?ygZ8k;CdKx7^NF}2j4+~WD/o[Qc*zqO1S:Mn%_Bw&eH6YI.X#s,3iP0rL{|<Th$f!u`aE(V]@b59)",
                  bLxpPL,
                  HGlqhG,
                  iwYejh,
                  VRzJKOS,
                  ou_Lrd4,
                  trpODb,
                  Nv4Z4YK;
                bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, iwYejh = [], VRzJKOS = 0, ou_Lrd4 = 0, trpODb = -1;
                for (Nv4Z4YK = 0; Nv4Z4YK < HGlqhG; Nv4Z4YK++) {
                  var SRzGWz = QOLTZ56.indexOf(bLxpPL[Nv4Z4YK]);
                  if (SRzGWz === -1) continue;
                  if (trpODb < 0) {
                    trpODb = SRzGWz;
                  } else {
                    trpODb += SRzGWz * 91, VRzJKOS |= trpODb << ou_Lrd4, ou_Lrd4 += (trpODb & 8191) > 88 ? 13 : 14;
                    do {
                      iwYejh.push(VRzJKOS & 255), VRzJKOS >>= 8, ou_Lrd4 -= 8;
                    } while (ou_Lrd4 > 7);
                    trpODb = -1;
                  }
                }
                if (trpODb > -1) {
                  iwYejh.push((VRzJKOS | trpODb << ou_Lrd4) & 255);
                }
                return VWwqtL(iwYejh);
              }
              function ou_Lrd4(FHizPgC, kEyEiCi) {
                return VRzJKOS(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
              }
              QOLTZ56 = String.fromCharCode(8239) + String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(8239) + QOLTZ56;
            }
          } else {
            QOLTZ56 = FHizPgC[i];
          }
          kEyEiCi += QOLTZ56, bLxpPL = QOLTZ56 == "\n";
        }
        return kEyEiCi;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (i in FHizPgC) {
          bLxpPL = FHizPgC[i].charCodeAt(0);
          if (bLxpPL != 160 && bLxpPL != 8239 && bLxpPL != 8414) {
            function HGlqhG(FHizPgC) {
              var bLxpPL = "N&=q>wv]ZJ[y/u!_n\"*|R(V:H80ojQkg,%i$mtSr5YTlf+h~zACWFPBEbex^3)OI{`M1}6LUs9;<#D.cp@a7X?d2KG4",
                HGlqhG,
                iwYejh,
                VRzJKOS,
                kEyEiCi,
                trpODb,
                ou_Lrd4,
                Nv4Z4YK;
              HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, VRzJKOS = [], kEyEiCi = 0, trpODb = 0, ou_Lrd4 = -1;
              for (Nv4Z4YK = 0; Nv4Z4YK < iwYejh; Nv4Z4YK++) {
                var SRzGWz = bLxpPL.indexOf(HGlqhG[Nv4Z4YK]);
                if (SRzGWz === -1) continue;
                if (ou_Lrd4 < 0) {
                  ou_Lrd4 = SRzGWz;
                } else {
                  ou_Lrd4 += SRzGWz * 91, kEyEiCi |= ou_Lrd4 << trpODb, trpODb += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
                  do {
                    VRzJKOS.push(kEyEiCi & 255), kEyEiCi >>= 8, trpODb -= 8;
                  } while (trpODb > 7);
                  ou_Lrd4 = -1;
                }
              }
              if (ou_Lrd4 > -1) {
                VRzJKOS.push((kEyEiCi | ou_Lrd4 << trpODb) & 255);
              }
              return VWwqtL(VRzJKOS);
            }
            function iwYejh(FHizPgC, QOLTZ56) {
              return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
            }
            function VRzJKOS() {
              var FHizPgC = function (FHizPgC) {
                var QOLTZ56 = FHizPgC.length,
                  bLxpPL,
                  HGlqhG,
                  iwYejh,
                  VRzJKOS;
                bLxpPL = [], HGlqhG = 0, iwYejh = 0, FHizPgC.sort((FHizPgC, QOLTZ56) => FHizPgC - QOLTZ56);
                for (VRzJKOS = 0; VRzJKOS < QOLTZ56; VRzJKOS++) {
                  if (VRzJKOS > 0 && FHizPgC[VRzJKOS] === FHizPgC[VRzJKOS - 1]) continue;
                  HGlqhG = VRzJKOS + 1, iwYejh = QOLTZ56 - 1;
                  while (HGlqhG < iwYejh) if (FHizPgC[VRzJKOS] + FHizPgC[HGlqhG] + FHizPgC[iwYejh] < 0) {
                    HGlqhG++;
                  } else if (FHizPgC[VRzJKOS] + FHizPgC[HGlqhG] + FHizPgC[iwYejh] > 0) {
                    iwYejh--;
                  } else {
                    bLxpPL.push([FHizPgC[VRzJKOS], FHizPgC[HGlqhG], FHizPgC[iwYejh]]);
                    while (HGlqhG < iwYejh && FHizPgC[HGlqhG] === FHizPgC[HGlqhG + 1]) HGlqhG++;
                    while (HGlqhG < iwYejh && FHizPgC[iwYejh] === FHizPgC[iwYejh - 1]) iwYejh--;
                    HGlqhG++, iwYejh--;
                  }
                }
                return bLxpPL;
              };
              console.log(FHizPgC);
            }
            QOLTZ56 += FHizPgC[i];
          }
        }
        return QOLTZ56;
      }
    },
    roundsquares: {
      init: function () {},
      encode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL,
          trpODb;
        bLxpPL = void 0x0, trpODb = true;
        for (i in FHizPgC) {
          if (FHizPgC[i].charCodeAt(0) >= 33) {
            bLxpPL = FHizPgC[i] + String.fromCharCode(8419);
            if (!trpODb) {
              bLxpPL = String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(160) + bLxpPL;
            }
          } else {
            bLxpPL = FHizPgC[i];
          }
          QOLTZ56 += bLxpPL, trpODb = bLxpPL == "\n";
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var kEyEiCi = "",
          QOLTZ56;
        QOLTZ56 = void 0x0;
        for (i in FHizPgC) {
          function bLxpPL(FHizPgC) {
            var QOLTZ56 = "Q%fA_2^}X8TOyC[HYen!3.k`]l&z+)/s51Fpc\"S:0N,i;qZ=@agw$rDWPMUxj{R?uhBb4mEov7t|>69*<(JV~dK#GLI",
              bLxpPL,
              HGlqhG,
              trpODb,
              iwYejh,
              VRzJKOS,
              ou_Lrd4,
              Nv4Z4YK;
            bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, trpODb = [], iwYejh = 0, VRzJKOS = 0, ou_Lrd4 = -1;
            for (Nv4Z4YK = 0; Nv4Z4YK < HGlqhG; Nv4Z4YK++) {
              var SRzGWz = QOLTZ56.indexOf(bLxpPL[Nv4Z4YK]);
              if (SRzGWz === -1) continue;
              if (ou_Lrd4 < 0) {
                ou_Lrd4 = SRzGWz;
              } else {
                ou_Lrd4 += SRzGWz * 91, iwYejh |= ou_Lrd4 << VRzJKOS, VRzJKOS += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
                do {
                  trpODb.push(iwYejh & 255), iwYejh >>= 8, VRzJKOS -= 8;
                } while (VRzJKOS > 7);
                ou_Lrd4 = -1;
              }
            }
            if (ou_Lrd4 > -1) {
              trpODb.push((iwYejh | ou_Lrd4 << VRzJKOS) & 255);
            }
            return VWwqtL(trpODb);
          }
          function HGlqhG(FHizPgC, kEyEiCi) {
            return bLxpPL(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          QOLTZ56 = FHizPgC[i].charCodeAt(0);
          if (QOLTZ56 != 160 && QOLTZ56 != 8239 && QOLTZ56 != 8419) {
            kEyEiCi += FHizPgC[i];
          }
        }
        return kEyEiCi;
      }
    },
    bent: {
      init: function () {
        for (i in this.map) {
          function FHizPgC(FHizPgC) {
            var QOLTZ56 = "MB/q.g%C[pU^=Yc$(&ys#w8Q!{aSmr:ukvWjbI+;1T)}_oEXR6<PZ,fe`@09dh4D]l*OAVN>K?izJn\"t|GFH52xL7~3",
              kEyEiCi,
              bLxpPL,
              trpODb,
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4;
            kEyEiCi = "" + (FHizPgC || ""), bLxpPL = kEyEiCi.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
            for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
              var Nv4Z4YK = QOLTZ56.indexOf(kEyEiCi[ou_Lrd4]);
              if (Nv4Z4YK === -1) continue;
              if (VRzJKOS < 0) {
                VRzJKOS = Nv4Z4YK;
              } else {
                VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
                do {
                  trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
                } while (iwYejh > 7);
                VRzJKOS = -1;
              }
            }
            if (VRzJKOS > -1) {
              trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
            }
            return VWwqtL(trpODb);
          }
          function QOLTZ56(QOLTZ56, kEyEiCi) {
            return FHizPgC(trpODb.slice(QOLTZ56, QOLTZ56 + kEyEiCi));
          }
          this.map[this.map[i]] = i;
        }
      },
      encode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56;
        function bLxpPL(FHizPgC) {
          var QOLTZ56 = ";iOhU].R&,tJbo%7^Lc}qkW4H*\"S?1VC0!{w|M`Px:eD/(@$Yp<BI2TjNr_n~EZg[Alz3)#=>5uv+mdXF9Qy68KaGsf",
            bLxpPL,
            HGlqhG,
            ou_Lrd4,
            Nv4Z4YK,
            trpODb,
            SRzGWz,
            VfwxZY;
          bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, trpODb = 0, SRzGWz = -1;
          for (VfwxZY = 0; VfwxZY < HGlqhG; VfwxZY++) {
            var zvsl0gH = QOLTZ56.indexOf(bLxpPL[VfwxZY]);
            if (zvsl0gH === -1) continue;
            if (SRzGWz < 0) {
              SRzGWz = zvsl0gH;
            } else {
              SRzGWz += zvsl0gH * 91, Nv4Z4YK |= SRzGWz << trpODb, trpODb += (SRzGWz & 8191) > 88 ? 13 : 14;
              do {
                ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, trpODb -= 8;
              } while (trpODb > 7);
              SRzGWz = -1;
            }
          }
          if (SRzGWz > -1) {
            ou_Lrd4.push((Nv4Z4YK | SRzGWz << trpODb) & 255);
          }
          return VWwqtL(ou_Lrd4);
        }
        function HGlqhG(FHizPgC, kEyEiCi) {
          return bLxpPL(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
        }
        kEyEiCi = "", QOLTZ56 = void 0x0;
        for (var iwYejh = 0, VRzJKOS = FHizPgC.length; iwYejh < VRzJKOS; iwYejh++) {
          function ou_Lrd4(FHizPgC) {
            var QOLTZ56 = "(T8/Fkfrg_;!K@SIV=qz$QiDH{s13GRCAP&Y:Z%[o<+t4^XNv.c#pw\"?nbda|E)0lM7*jyWhU9e`OLB,2}>]~u6xmJ5",
              bLxpPL,
              HGlqhG,
              ou_Lrd4,
              Nv4Z4YK,
              trpODb,
              SRzGWz,
              VfwxZY;
            bLxpPL = "" + (FHizPgC || ""), HGlqhG = bLxpPL.length, ou_Lrd4 = [], Nv4Z4YK = 0, trpODb = 0, SRzGWz = -1;
            for (VfwxZY = 0; VfwxZY < HGlqhG; VfwxZY++) {
              var zvsl0gH = QOLTZ56.indexOf(bLxpPL[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (SRzGWz < 0) {
                SRzGWz = zvsl0gH;
              } else {
                SRzGWz += zvsl0gH * 91, Nv4Z4YK |= SRzGWz << trpODb, trpODb += (SRzGWz & 8191) > 88 ? 13 : 14;
                do {
                  ou_Lrd4.push(Nv4Z4YK & 255), Nv4Z4YK >>= 8, trpODb -= 8;
                } while (trpODb > 7);
                SRzGWz = -1;
              }
            }
            if (SRzGWz > -1) {
              ou_Lrd4.push((Nv4Z4YK | SRzGWz << trpODb) & 255);
            }
            return VWwqtL(ou_Lrd4);
          }
          function Nv4Z4YK(FHizPgC, kEyEiCi) {
            return ou_Lrd4(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          QOLTZ56 = this.map[FHizPgC.charAt(iwYejh)];
          if (typeof QOLTZ56 == "undefined") {
            QOLTZ56 = FHizPgC.charAt(iwYejh);
          }
          kEyEiCi += QOLTZ56;
        }
        return kEyEiCi;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (var HGlqhG = 0, iwYejh = FHizPgC.length; HGlqhG < iwYejh; HGlqhG++) {
          function VRzJKOS(FHizPgC) {
            var bLxpPL = "p*A_8fVg.{%uv];9H\"l50)xIUr(63`eqOma,#ic}DkTE<ZRK[SLYGW@|o~>:NdC7MJ^zs&/1b!BX$=2w4hyPF+Qj?tn",
              VRzJKOS,
              ou_Lrd4,
              kEyEiCi,
              trpODb,
              Nv4Z4YK,
              SRzGWz,
              VfwxZY;
            VRzJKOS = "" + (FHizPgC || ""), ou_Lrd4 = VRzJKOS.length, kEyEiCi = [], trpODb = 0, Nv4Z4YK = 0, SRzGWz = -1;
            for (VfwxZY = 0; VfwxZY < ou_Lrd4; VfwxZY++) {
              var zvsl0gH = bLxpPL.indexOf(VRzJKOS[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (SRzGWz < 0) {
                SRzGWz = zvsl0gH;
              } else {
                SRzGWz += zvsl0gH * 91, trpODb |= SRzGWz << Nv4Z4YK, Nv4Z4YK += (SRzGWz & 8191) > 88 ? 13 : 14;
                do {
                  kEyEiCi.push(trpODb & 255), trpODb >>= 8, Nv4Z4YK -= 8;
                } while (Nv4Z4YK > 7);
                SRzGWz = -1;
              }
            }
            if (SRzGWz > -1) {
              kEyEiCi.push((trpODb | SRzGWz << Nv4Z4YK) & 255);
            }
            return VWwqtL(kEyEiCi);
          }
          function ou_Lrd4(FHizPgC, QOLTZ56) {
            return VRzJKOS(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          bLxpPL = this.map[FHizPgC.charAt(HGlqhG)];
          if (typeof bLxpPL == "undefined") {
            bLxpPL = FHizPgC.charAt(HGlqhG);
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      map: {
        a: "ą",
        b: "\u048D",
        c: "\xE7",
        d: "\u056A",
        e: "ҽ",
        f: "\u0192",
        g: "\u0581",
        h: "\u0570",
        i: "\xEC",
        j: "\u029D",
        k: "\u049F",
        l: "\u04C0",
        m: "ʍ",
        n: "\u0572",
        o: "օ",
        p: "\u0584",
        q: "\u0566",
        r: "ɾ",
        s: "\u0282",
        t: "\u0567",
        u: "մ",
        v: "\u0475",
        w: "\u0561",
        x: "\xD7",
        y: "\u057E",
        z: "\u0540",
        A: "Ⱥ",
        B: "\u03B2",
        C: "\u21BB",
        D: "\u13A0",
        E: "Ɛ",
        F: "\u0191",
        G: "\u0193",
        H: "\u01F6",
        I: "\u012F",
        J: "\u0644",
        K: "\u04A0",
        L: "\uA748",
        M: "\u2C6E",
        N: "\u17A0",
        O: "ට",
        P: "\u03C6",
        Q: "\u04A8",
        R: "\u0F60",
        S: "\u03DA",
        T: "\u0372",
        U: "Ա",
        V: "\u1EFC",
        W: "\u0C1A",
        X: "\u10EF",
        Y: "\u04CB",
        Z: "\u0240",
        [0]: "\u2298",
        [1]: "������",
        [2]: "\u03E9",
        [3]: "\u04E0",
        [4]: "\u096B",
        [5]: "\u01BC",
        [6]: "\u03EC",
        [7]: "7",
        [8]: "������",
        [9]: "\u096F",
        ["&"]: "⅋",
        ["("]: "{",
        [")"]: "}",
        ["{"]: "(",
        ["}"]: ")",
        ["ä"]: "ą" + "̈",
        ["ö"]: "օ" + "̈",
        ["ü"]: "մ" + "̈",
        ["Ä"]: "Ⱥ" + "̈",
        ["Ö"]: "ට" + "̈",
        ["Ü"]: "Ա" + "̈",
        ["é"]: "ҽ" + "́",
        ["á"]: "ą" + "́",
        ["ó"]: "օ" + "́",
        ["ú"]: "մ" + "́",
        ["É"]: "Ɛ" + "́",
        ["Á"]: "Ⱥ" + "́",
        ["Ó"]: "ට" + "́",
        ["Ú"]: "Ա" + "́",
        ["è"]: "ҽ" + "̀",
        ["à"]: "ą" + "̀",
        ["ò"]: "օ" + "̀",
        ["ù"]: "մ" + "̀",
        ["È"]: "Ɛ" + "̀",
        ["À"]: "Ⱥ" + "̀",
        ["Ò"]: "ට" + "̀",
        ["Ù"]: "Ա" + "̀",
        ["ê"]: "ҽ" + "̂",
        ["â"]: "ą" + "̂",
        ["ô"]: "օ" + "̂",
        ["û"]: "մ" + "̂",
        ["Ê"]: "Ɛ" + "̂",
        ["Â"]: "Ⱥ" + "̂",
        ["Ô"]: "ට" + "̂",
        ["Û"]: "Ա" + "̂"
      }
    },
    tiny: {
      init: function () {
        function FHizPgC(FHizPgC) {
          var kEyEiCi = "BKw`uozm!prRGS0*Pl)afM7t_DY.A+C4OI|2Jd9N\"b~siTL#Q],={k^35n:<X$e(V%;v}c>1q[gU&ZWjE8@?hHxF/y6",
            QOLTZ56,
            bLxpPL,
            trpODb,
            HGlqhG,
            iwYejh,
            VRzJKOS,
            ou_Lrd4;
          QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
          for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
            var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
            if (Nv4Z4YK === -1) continue;
            if (VRzJKOS < 0) {
              VRzJKOS = Nv4Z4YK;
            } else {
              VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
              do {
                trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
              } while (iwYejh > 7);
              VRzJKOS = -1;
            }
          }
          if (VRzJKOS > -1) {
            trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
          }
          return VWwqtL(trpODb);
        }
        function kEyEiCi(kEyEiCi, QOLTZ56) {
          return FHizPgC(trpODb.slice(kEyEiCi, kEyEiCi + QOLTZ56));
        }
        for (i in this.map) {
          function QOLTZ56(FHizPgC) {
            var kEyEiCi = "j0Hb[6/(B!9Ai<r@^OaSvkEQKe3$=cFU;s7V4g\"X*yYZ?mud5)ITD.Nn|pw,x~21z:ql]}>fJ`Co&P_Rt%Mh+WG8L{#",
              QOLTZ56,
              bLxpPL,
              trpODb,
              HGlqhG,
              iwYejh,
              VRzJKOS,
              ou_Lrd4;
            QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
            for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
              var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
              if (Nv4Z4YK === -1) continue;
              if (VRzJKOS < 0) {
                VRzJKOS = Nv4Z4YK;
              } else {
                VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
                do {
                  trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
                } while (iwYejh > 7);
                VRzJKOS = -1;
              }
            }
            if (VRzJKOS > -1) {
              trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
            }
            return VWwqtL(trpODb);
          }
          function bLxpPL(FHizPgC, kEyEiCi) {
            return QOLTZ56(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
          }
          this.map[this.map[i]] = i;
        }
      },
      encode: function (FHizPgC) {
        var QOLTZ56, bLxpPL;
        function HGlqhG(FHizPgC) {
          var bLxpPL = "Uqu[sANv(.Y|Lrl:;dXStD4OnF]`#Z{p7*J$@V/wg9M)3kKmx1_P~>6&y!\"jIW52c<R8+CifohaB=TH%EQe^b,0G}?z",
            HGlqhG,
            iwYejh,
            Nv4Z4YK,
            SRzGWz,
            kEyEiCi,
            trpODb,
            VfwxZY;
          HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, Nv4Z4YK = [], SRzGWz = 0, kEyEiCi = 0, trpODb = -1;
          for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
            var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
            if (zvsl0gH === -1) continue;
            if (trpODb < 0) {
              trpODb = zvsl0gH;
            } else {
              trpODb += zvsl0gH * 91, SRzGWz |= trpODb << kEyEiCi, kEyEiCi += (trpODb & 8191) > 88 ? 13 : 14;
              do {
                Nv4Z4YK.push(SRzGWz & 255), SRzGWz >>= 8, kEyEiCi -= 8;
              } while (kEyEiCi > 7);
              trpODb = -1;
            }
          }
          if (trpODb > -1) {
            Nv4Z4YK.push((SRzGWz | trpODb << kEyEiCi) & 255);
          }
          return VWwqtL(Nv4Z4YK);
        }
        function iwYejh(FHizPgC, QOLTZ56) {
          return HGlqhG(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
        }
        QOLTZ56 = "", bLxpPL = void 0x0, FHizPgC = FHizPgC.toUpperCase();
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          function Nv4Z4YK(FHizPgC) {
            var bLxpPL = ".G1B2=8/}Q+Ufg$\"VEW]>bta3jnD_dIs5&R(owzZqK#[P7Y9CiN|O,~X`0p@?ekv*J!4;^F<6{HSm%)cLxhTryAM:ul",
              HGlqhG,
              iwYejh,
              Nv4Z4YK,
              SRzGWz,
              kEyEiCi,
              trpODb,
              VfwxZY;
            HGlqhG = "" + (FHizPgC || ""), iwYejh = HGlqhG.length, Nv4Z4YK = [], SRzGWz = 0, kEyEiCi = 0, trpODb = -1;
            for (VfwxZY = 0; VfwxZY < iwYejh; VfwxZY++) {
              var zvsl0gH = bLxpPL.indexOf(HGlqhG[VfwxZY]);
              if (zvsl0gH === -1) continue;
              if (trpODb < 0) {
                trpODb = zvsl0gH;
              } else {
                trpODb += zvsl0gH * 91, SRzGWz |= trpODb << kEyEiCi, kEyEiCi += (trpODb & 8191) > 88 ? 13 : 14;
                do {
                  Nv4Z4YK.push(SRzGWz & 255), SRzGWz >>= 8, kEyEiCi -= 8;
                } while (kEyEiCi > 7);
                trpODb = -1;
              }
            }
            if (trpODb > -1) {
              Nv4Z4YK.push((SRzGWz | trpODb << kEyEiCi) & 255);
            }
            return VWwqtL(Nv4Z4YK);
          }
          function SRzGWz(FHizPgC, QOLTZ56) {
            return Nv4Z4YK(trpODb.slice(FHizPgC, FHizPgC + QOLTZ56));
          }
          bLxpPL = this.map[FHizPgC.charAt(VRzJKOS)];
          if (typeof bLxpPL == "undefined") {
            bLxpPL = FHizPgC.charAt(VRzJKOS);
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (var trpODb = 0, HGlqhG = FHizPgC.length; trpODb < HGlqhG; trpODb++) {
          bLxpPL = this.map[FHizPgC.charAt(trpODb)];
          if (typeof bLxpPL == "undefined") {
            bLxpPL = FHizPgC.charAt(trpODb);
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      map: {
        A: "\u1D00",
        B: "\u0299",
        C: "\u1D04",
        D: "\u1D05",
        E: "\u1D07",
        F: "\uA730",
        G: "\u0262",
        H: "ʜ",
        I: "\u026A",
        J: "\u1D0A",
        K: "\u1D0B",
        L: "\u029F",
        M: "\u1D0D",
        N: "\u0274",
        O: "\u1D0F",
        P: "\u1D18",
        Q: "Q",
        R: "\u0280",
        S: "\uA731",
        T: "\u1D1B",
        U: "\u1D1C",
        V: "\u1D20",
        W: "\u1D21",
        X: "x",
        Y: "ʏ",
        Z: "\u1D22"
      }
    }
  };
  for (i in this.tools) {
    function QOLTZ56(FHizPgC) {
      var kEyEiCi = "(bvI5:V#ik;,?GprEY|.nuw@JWT/`c^o8mjF+qH{&XAg9eURfaxz)$BO~*[3CNhl><_4!M}=]6\"2SLPQ7ytD%1d0KZs",
        QOLTZ56,
        bLxpPL,
        trpODb,
        HGlqhG,
        iwYejh,
        VRzJKOS,
        ou_Lrd4;
      QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, trpODb = [], HGlqhG = 0, iwYejh = 0, VRzJKOS = -1;
      for (ou_Lrd4 = 0; ou_Lrd4 < bLxpPL; ou_Lrd4++) {
        var Nv4Z4YK = kEyEiCi.indexOf(QOLTZ56[ou_Lrd4]);
        if (Nv4Z4YK === -1) continue;
        if (VRzJKOS < 0) {
          VRzJKOS = Nv4Z4YK;
        } else {
          VRzJKOS += Nv4Z4YK * 91, HGlqhG |= VRzJKOS << iwYejh, iwYejh += (VRzJKOS & 8191) > 88 ? 13 : 14;
          do {
            trpODb.push(HGlqhG & 255), HGlqhG >>= 8, iwYejh -= 8;
          } while (iwYejh > 7);
          VRzJKOS = -1;
        }
      }
      if (VRzJKOS > -1) {
        trpODb.push((HGlqhG | VRzJKOS << iwYejh) & 255);
      }
      return VWwqtL(trpODb);
    }
    function bLxpPL(FHizPgC, kEyEiCi) {
      return QOLTZ56(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
    }
    this.tools[i].init();
  }
  this.getHTML = function (FHizPgC) {
    var kEyEiCi, QOLTZ56, bLxpPL, HGlqhG, iwYejh;
    function VRzJKOS(FHizPgC) {
      var kEyEiCi = "M|!i5T4ueZ9W0D^Bv,V?bUngdF7/E+CKc*O6$oyafw@Xt&8`AsRPH:%GN.3q(pSk~x{<_)hYjlJ}[r\"z1>]IQ#m;=L2",
        QOLTZ56,
        bLxpPL,
        HGlqhG,
        iwYejh,
        VRzJKOS,
        ou_Lrd4,
        VfwxZY;
      QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, HGlqhG = [], iwYejh = 0, VRzJKOS = 0, ou_Lrd4 = -1;
      for (VfwxZY = 0; VfwxZY < bLxpPL; VfwxZY++) {
        var zvsl0gH = kEyEiCi.indexOf(QOLTZ56[VfwxZY]);
        if (zvsl0gH === -1) continue;
        if (ou_Lrd4 < 0) {
          ou_Lrd4 = zvsl0gH;
        } else {
          ou_Lrd4 += zvsl0gH * 91, iwYejh |= ou_Lrd4 << VRzJKOS, VRzJKOS += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
          do {
            HGlqhG.push(iwYejh & 255), iwYejh >>= 8, VRzJKOS -= 8;
          } while (VRzJKOS > 7);
          ou_Lrd4 = -1;
        }
      }
      if (ou_Lrd4 > -1) {
        HGlqhG.push((iwYejh | ou_Lrd4 << VRzJKOS) & 255);
      }
      return VWwqtL(HGlqhG);
    }
    function ou_Lrd4(FHizPgC, kEyEiCi) {
      return VRzJKOS(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
    }
    kEyEiCi = "", QOLTZ56 = void 0x0, bLxpPL = true, HGlqhG = 0, iwYejh = 0;
    for (var Nv4Z4YK = 0, SRzGWz = FHizPgC.length; Nv4Z4YK < SRzGWz; Nv4Z4YK++) {
      QOLTZ56 = FHizPgC.charCodeAt(Nv4Z4YK);
      if (QOLTZ56 == 10 || QOLTZ56 == 13) {
        function VfwxZY(FHizPgC) {
          var kEyEiCi = "Ay7qu5nfv#%mxP4eJX1<Obw~:+D$GS\"/MItgF=,!pB?^)&9;_8QclTsZUV@o{RL3[0z(YK|iW2a6dh`]jNH}kEC>.*r",
            QOLTZ56,
            bLxpPL,
            HGlqhG,
            iwYejh,
            VRzJKOS,
            ou_Lrd4,
            VfwxZY;
          QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, HGlqhG = [], iwYejh = 0, VRzJKOS = 0, ou_Lrd4 = -1;
          for (VfwxZY = 0; VfwxZY < bLxpPL; VfwxZY++) {
            var zvsl0gH = kEyEiCi.indexOf(QOLTZ56[VfwxZY]);
            if (zvsl0gH === -1) continue;
            if (ou_Lrd4 < 0) {
              ou_Lrd4 = zvsl0gH;
            } else {
              ou_Lrd4 += zvsl0gH * 91, iwYejh |= ou_Lrd4 << VRzJKOS, VRzJKOS += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
              do {
                HGlqhG.push(iwYejh & 255), iwYejh >>= 8, VRzJKOS -= 8;
              } while (VRzJKOS > 7);
              ou_Lrd4 = -1;
            }
          }
          if (ou_Lrd4 > -1) {
            HGlqhG.push((iwYejh | ou_Lrd4 << VRzJKOS) & 255);
          }
          return VWwqtL(HGlqhG);
        }
        function zvsl0gH(FHizPgC, kEyEiCi) {
          return VfwxZY(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
        }
        kEyEiCi += "<br>\n", bLxpPL = true;
      } else {
        if (QOLTZ56 == 0x20) {
          bLxpPL ? (kEyEiCi += " ", bLxpPL = false) : (kEyEiCi += "&nbsp;", bLxpPL = true);
        } else {
          if (QOLTZ56 >= 55296 && QOLTZ56 <= 0xdbff) {
            HGlqhG = QOLTZ56, iwYejh = 0;
          } else {
            if (HGlqhG > 0) {
              if (QOLTZ56 >= 56320 && QOLTZ56 <= 0xdfff) {
                iwYejh = (HGlqhG - 55296) * 0x400 + (QOLTZ56 - 56320) + 0x10000;
              }
              HGlqhG = 0;
            } else {
              iwYejh = QOLTZ56;
            }
          }
          if (iwYejh != 0) {
            function xlTyZZH(FHizPgC) {
              var kEyEiCi = "p?IzMg6:]2f9jD<x4n,i|5K$_*lFo^qZR@tO0}r;vVcBC7s>\"bJ!/8~Xh+`%3UNT{GduS(.=eYLwak1#&)yAHm[WPQE",
                QOLTZ56,
                bLxpPL,
                HGlqhG,
                iwYejh,
                VRzJKOS,
                ou_Lrd4,
                VfwxZY;
              QOLTZ56 = "" + (FHizPgC || ""), bLxpPL = QOLTZ56.length, HGlqhG = [], iwYejh = 0, VRzJKOS = 0, ou_Lrd4 = -1;
              for (VfwxZY = 0; VfwxZY < bLxpPL; VfwxZY++) {
                var zvsl0gH = kEyEiCi.indexOf(QOLTZ56[VfwxZY]);
                if (zvsl0gH === -1) continue;
                if (ou_Lrd4 < 0) {
                  ou_Lrd4 = zvsl0gH;
                } else {
                  ou_Lrd4 += zvsl0gH * 91, iwYejh |= ou_Lrd4 << VRzJKOS, VRzJKOS += (ou_Lrd4 & 8191) > 88 ? 13 : 14;
                  do {
                    HGlqhG.push(iwYejh & 255), iwYejh >>= 8, VRzJKOS -= 8;
                  } while (VRzJKOS > 7);
                  ou_Lrd4 = -1;
                }
              }
              if (ou_Lrd4 > -1) {
                HGlqhG.push((iwYejh | ou_Lrd4 << VRzJKOS) & 255);
              }
              return VWwqtL(HGlqhG);
            }
            function K94L_J(FHizPgC, kEyEiCi) {
              return xlTyZZH(trpODb.slice(FHizPgC, FHizPgC + kEyEiCi));
            }
            kEyEiCi += "&#x" + iwYejh.toString(16) + ";", bLxpPL = true;
          }
        }
      }
    }
    return kEyEiCi;
  };
}
function xhDHYd4() {
  xhDHYd4 = function () {};
}