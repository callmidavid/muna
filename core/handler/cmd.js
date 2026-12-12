var IUNLvJ, X0dzqbD, rk2d0X, nTJ7j3d, ZVzRJhw, y76Eir6, diVHLk1, OJFRhZ;
const xTdFBI = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", void 0x0, !0x1, !0x0, 0x9, 0xb, 0xf, 0xa, 0xf4, 0x11f, 0x5, 0x2000000, 0x4000000, 0x2, 0x3, 0x4, null, 0x26e, "|", 0x10, 0x2d3, 0x2e1, 0x361, 0x36c, 0x383, 0x19, 0x231, 0x4e5, 0x4d8, 0x534, 0x512, 0x598, 0x55a, 0x565, 0x5e9, " (", 0x12, 0x6b3];
function ExaRLW(IUNLvJ) {
  var X0dzqbD = "\"`kcp{aO9|n;RDb&_8$G%>/dLStl?*x0}5IPyrze1ZfUFCm^])u<#VQ3E6+v2K!o=([Bg~iwq7WMJ4T,AYjH:N@hX.s",
    rk2d0X,
    nTJ7j3d,
    ZVzRJhw,
    y76Eir6,
    diVHLk1,
    OJFRhZ,
    ExaRLW;
  rk2d0X = "" + (IUNLvJ || ""), nTJ7j3d = rk2d0X.length, ZVzRJhw = [], y76Eir6 = 0, diVHLk1 = 0, OJFRhZ = -1;
  for (ExaRLW = 0; ExaRLW < nTJ7j3d; ExaRLW++) {
    var fFhdy8 = X0dzqbD.indexOf(rk2d0X[ExaRLW]);
    if (fFhdy8 === -1) continue;
    if (OJFRhZ < 0) {
      OJFRhZ = fFhdy8;
    } else {
      OJFRhZ += fFhdy8 * 91, y76Eir6 |= OJFRhZ << diVHLk1, diVHLk1 += (OJFRhZ & 8191) > 88 ? 13 : 14;
      do {
        ZVzRJhw.push(y76Eir6 & 255), y76Eir6 >>= 8, diVHLk1 -= 8;
      } while (diVHLk1 > 7);
      OJFRhZ = -1;
    }
  }
  if (OJFRhZ > -1) {
    ZVzRJhw.push((y76Eir6 | OJFRhZ << diVHLk1) & 255);
  }
  return Vxk4GeX(ZVzRJhw);
}
function fFhdy8(X0dzqbD, rk2d0X) {
  return ExaRLW(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
}
IUNLvJ = "hMjlDE#mcn`A*\"h6jGwgE@`B6C1.IImzB6a={aX=zD,|4MmK+((x/.I<Ee{hbI)i``TgGIk|Jhn;CDGIV}Lsjp}xJ?*R(p3rmtc3]tAE,e@)DtupJ/V6rCs&U:a,&;\".z$&>nrg_9az$&g4WY2kJ8,C30&&dJ6iF+m$uP^F0D$&B}/w_9aL6_>bUU}75Tmx;83H%Fg#(P*T6TA\"2>cuSnp3`Wxga|bQQwf7+L?(pgZqBzI6cC*}/bUgWSvh`8R\"}/UU>WsHUD,ELqZp]Ph.H<i0lW}pzNER?2v9DW_ku=wGK,<SQ)g!xa598`Q:q7Gk>y2pVn\"CH#D%8hqh+yIAx#3IRx)(Ur0h:Bx[8lE5R\"&ljP~E]!_y}31L:U5gG^Ed#A2QSfe[Otne_[H)@@r/8e@c6WExisZVG)eGz.F{nY0c;@2/I(f}}EZI>>(1t4Th%=.k/EBb&Sk<5F&6Wh(k8Dq};]?F*\"Qu(fU7x}a5>^44SIuI9?ng6xy9qJhX=\"#F0,QB%aF&/SIuWfFXS~c8f!!kK&g^(!It5^&6W>C6kycpbtSi<H\"bR]R7z\"<zbb02(Sbc)Y8>KGjTi<2\"h|C)*He7_n5%0nV.<z?|[73p!\".r{eZ]{,*mjs2E)>fx{HfqmcdOn:fU.`EB4S@sL>IlCUhnre(!nK\"d$oiizxreifI<Xp3yP78qm3,Cc2xBc=&kT%]NnXEyiW#,9c2d;CDj_AVO]Ii8ABDS5f_A+j,q7;IQv,woowb/v8mQxXVeoM6b]=qXd(&9B1>NJPAzQQYW21qNb|4PhA5OF%cn&z?[j3tX))W6xjg?D&_;LuTc#:}iPVw1Y$I6BaHquz1=;n!AXT{quz1>?Qy60[\"ma18bq8A8_\"ma1@)m@jfyC,wh/mp#3T]Y_A3[Uak;r?:|d:C_AT<V+r*mVrxki}oPg:i+XpDuMoLky[3#x2Yq%.P5LcV=JU~^b)5??7R%p!\"B|DnIU%N/gnv<MaS/POF[R<|(l1}7^XUjG\"3gKY_8HD.nNfm[1z{U~h@#58Oc@H|hPd%LE#x19G?}[^CKAo;/<[Aw/ZruNro_:<gH)7@_?<yp9^cV0q+Ssyv3byC6TQ8myIiS]%$njw;eI+^IHUHH*0~%owa*3;5)x47S[q]^~@PmL=Z<HZ1j,,azF,9:*BFW^sn`=9m@Lg9i#],(X6W{7Jp3O)B,1c4m;&;&Wx6`QDcr1yNa#.V{KcMZFJ=)7B*M1{@g9>@}f@Meq+)\"WFP@3&~M|{v&5Un$+C<\"N7hZ5#oww*pXxBY6`IY0m)U3er)>o_]w]7C(`g0\"cN,)I3a6_,/f}N~}1pyQ(1!q2*plQpqx.]e.H(p.40:8J]wM/2BZ0x78$jth3,as]}ql5VO}%={g+q:K0tK{?f9<f2ul<9+qp&)R|f6qIBsbyRIzT5<r0l\"yfkK}<kR&%K10,+j%EW9Y!8DcP;449/F9!8x5`qG2Q_NgYmf_sbRZz@59,4I@svpI1:Pd|pHttX~OLwT1:|aTq!{g*J;m%wSf>kIkRGfz@plRGf^)bI/$RM#(nQK8C[/$RM#2/VpVF\"4MnHtWgW62JMCZiV|F+TOl31R8I[{93kM`P[/I0#;*WeeTDE/C=u=0h~$0BDk+2B*w1MMSEEyMby>l|HU!80n\"K$6~rEVEO\"NJMnkUa@9Ha(kqQ;za4_pE]I\"TR_Z1p8/mq,Xy{:K}f0BC5>SOKixEM)@$:0b^0.V#Gb~E82K=:gdmd3G}}J*x!<+_V]oI9MRYZP(:2+bI&Cg+0Y;2b0_p|nNqW~HH^3|4NrVy^>AZd)pju5NvEq8KBHt(:2WLu.Cg+O98D__H&\"U?Uul|6GQ}5w1R/i8R2{:>N.z[dGmRtH<wpn9B9;>u]}K)W/W2+1_q!GM)@$o|$D:,73i<4+Nuf)(mWw&+T)@$)&D24xouWgZ$E0S^vAe~XETra~IA!6K=%tz6gy4UAeGOGbOhc=|>J%k6&EXoqcma9czhlQcT92jq4FCrE0XsXdaqLupJXnkbG3onSoyAFZImPhK3WDCx3iblC6UQPZcoLiX9ECkyi55Jous8mZ5AvpAg526oxnPh4ya7cJjFbJqOChifwuX9vyVV9IRKnb4fBtdpMRYaG10qinBgN7ozMWttGGqvxB4L59kbEcLi2YvSGGLC4bsoM5mFuFVvV9oSXDAcDcqWKzX1iKL77vUt7dXidYDpv9X2JnimErZocEhsB";
function WElMYxU() {
  var IUNLvJ = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    X0dzqbD,
    rk2d0X,
    nTJ7j3d;
  X0dzqbD = void 0x0, rk2d0X = [];
  try {
    X0dzqbD = Object, rk2d0X.push("".__proto__.constructor.name);
  } catch (e) {}
  tnoYQ5D: for (nTJ7j3d = 0; nTJ7j3d < IUNLvJ.length; nTJ7j3d++) try {
    var ZVzRJhw;
    X0dzqbD = IUNLvJ[nTJ7j3d]();
    for (ZVzRJhw = 0; ZVzRJhw < rk2d0X.length; ZVzRJhw++) if (typeof X0dzqbD[rk2d0X[ZVzRJhw]] === "undefined") continue tnoYQ5D;
    return X0dzqbD;
  } catch (e) {}
  return X0dzqbD || this;
}
X0dzqbD = WElMYxU() || {}, rk2d0X = X0dzqbD.TextDecoder, nTJ7j3d = X0dzqbD.Uint8Array, ZVzRJhw = X0dzqbD.Buffer, y76Eir6 = X0dzqbD.String || String, diVHLk1 = X0dzqbD.Array || Array, OJFRhZ = function () {
  var IUNLvJ = new diVHLk1(0x80),
    X0dzqbD,
    rk2d0X;
  X0dzqbD = y76Eir6.fromCodePoint || y76Eir6.fromCharCode, rk2d0X = [];
  return function (nTJ7j3d) {
    var ZVzRJhw, diVHLk1, OJFRhZ, ExaRLW;
    diVHLk1 = void 0x0, OJFRhZ = nTJ7j3d.length, rk2d0X.length = 0;
    for (ExaRLW = 0; ExaRLW < OJFRhZ;) {
      diVHLk1 = nTJ7j3d[ExaRLW++], diVHLk1 <= 0x7f ? ZVzRJhw = diVHLk1 : diVHLk1 <= 0xdf ? ZVzRJhw = (diVHLk1 & 0x1f) << 6 | nTJ7j3d[ExaRLW++] & 63 : diVHLk1 <= 0xef ? ZVzRJhw = (diVHLk1 & 15) << 12 | (nTJ7j3d[ExaRLW++] & 63) << 6 | nTJ7j3d[ExaRLW++] & 63 : y76Eir6.fromCodePoint ? ZVzRJhw = (diVHLk1 & 7) << 18 | (nTJ7j3d[ExaRLW++] & 63) << 12 | (nTJ7j3d[ExaRLW++] & 63) << 6 | nTJ7j3d[ExaRLW++] & 63 : (ZVzRJhw = 63, ExaRLW += 3), rk2d0X.push(IUNLvJ[ZVzRJhw] || (IUNLvJ[ZVzRJhw] = X0dzqbD(ZVzRJhw)));
    }
    return rk2d0X.join("");
  };
}();
function Vxk4GeX(IUNLvJ) {
  return typeof rk2d0X !== "undefined" && rk2d0X ? new rk2d0X().decode(new nTJ7j3d(IUNLvJ)) : typeof ZVzRJhw !== "undefined" && ZVzRJhw ? ZVzRJhw.from(IUNLvJ).toString("utf-8") : OJFRhZ(IUNLvJ);
}
function MZmdY16() {}
function b1VNP5N() {}
const gYq00V = () => {
    function X0dzqbD(X0dzqbD) {
      var rk2d0X = "~oai0y#u4q&>BN^\"gb/J6TFGR*w|ZCDs@m$H52.Ek!x+;[c3nl(zO7SP<=e?U):rKQ%]j{h_Wp1LMf8X}dVY`vA9tI,",
        nTJ7j3d,
        IUNLvJ,
        ZVzRJhw,
        y76Eir6,
        diVHLk1,
        OJFRhZ,
        ExaRLW;
      nTJ7j3d = "" + (X0dzqbD || ""), IUNLvJ = nTJ7j3d.length, ZVzRJhw = [], y76Eir6 = 0, diVHLk1 = 0, OJFRhZ = -1;
      for (ExaRLW = 0; ExaRLW < IUNLvJ; ExaRLW++) {
        var fFhdy8 = rk2d0X.indexOf(nTJ7j3d[ExaRLW]);
        if (fFhdy8 === -1) continue;
        if (OJFRhZ < 0) {
          OJFRhZ = fFhdy8;
        } else {
          OJFRhZ += fFhdy8 * 91, y76Eir6 |= OJFRhZ << diVHLk1, diVHLk1 += (OJFRhZ & 8191) > 88 ? 13 : 14;
          do {
            ZVzRJhw.push(y76Eir6 & 255), y76Eir6 >>= 8, diVHLk1 -= 8;
          } while (diVHLk1 > 7);
          OJFRhZ = -1;
        }
      }
      if (OJFRhZ > -1) {
        ZVzRJhw.push((y76Eir6 | OJFRhZ << diVHLk1) & 255);
      }
      return Vxk4GeX(ZVzRJhw);
    }
    function rk2d0X(rk2d0X, nTJ7j3d) {
      return X0dzqbD(IUNLvJ.slice(rk2d0X, rk2d0X + nTJ7j3d));
    }
    function nTJ7j3d() {
      var X0dzqbD = function (X0dzqbD, nTJ7j3d) {
          return rk2d0X({}, X0dzqbD, nTJ7j3d);
        },
        rk2d0X;
      rk2d0X = function (X0dzqbD, nTJ7j3d, IUNLvJ) {
        var ZVzRJhw = {},
          y76Eir6,
          diVHLk1,
          OJFRhZ;
        if (X0dzqbD[nTJ7j3d + IUNLvJ] !== undefined) return X0dzqbD[nTJ7j3d + IUNLvJ];
        if (nTJ7j3d === IUNLvJ) return true;
        for (y76Eir6 = 0; y76Eir6 < nTJ7j3d.length; y76Eir6++) {
          if (ZVzRJhw[nTJ7j3d[y76Eir6]] === undefined) ZVzRJhw[nTJ7j3d[y76Eir6]] = 0;
          if (ZVzRJhw[IUNLvJ[y76Eir6]] === undefined) ZVzRJhw[IUNLvJ[y76Eir6]] = 0;
          ZVzRJhw[nTJ7j3d[y76Eir6]]++, ZVzRJhw[IUNLvJ[y76Eir6]]--;
        }
        for (diVHLk1 in ZVzRJhw) if (ZVzRJhw[diVHLk1] !== 0) {
          X0dzqbD[nTJ7j3d + IUNLvJ] = false;
          return false;
        }
        for (OJFRhZ = 1; OJFRhZ < nTJ7j3d.length; OJFRhZ++) if (rk2d0X(X0dzqbD, nTJ7j3d.substr(0, OJFRhZ), IUNLvJ.substr(0, OJFRhZ)) && rk2d0X(X0dzqbD, nTJ7j3d.substr(OJFRhZ), IUNLvJ.substr(OJFRhZ)) || rk2d0X(X0dzqbD, nTJ7j3d.substr(0, OJFRhZ), IUNLvJ.substr(IUNLvJ.length - OJFRhZ)) && rk2d0X(X0dzqbD, nTJ7j3d.substr(OJFRhZ), IUNLvJ.substr(0, IUNLvJ.length - OJFRhZ))) {
          X0dzqbD[nTJ7j3d + IUNLvJ] = true;
          return true;
        }
        X0dzqbD[nTJ7j3d + IUNLvJ] = false;
        return false;
      }, console.log(X0dzqbD);
    }
    return require("../../config");
  },
  {
    getData: yMsHAd
  } = require("../db"),
  {
    getWtype: Cruykfa,
    decodeJid: oE_Vq1,
    getMeta: KgUVxa,
    toBoolean: lfrLu1
  } = require("../func"),
  Mqz3f3 = gYq00V().OWNER_NUMBER,
  MaPBAs = "" + Mqz3f3 + "@s.whatsapp.net",
  B0Y4Dy = (gYq00V().WORKTYPE && gYq00V().WORKTYPE.toLowerCase().trim()) == "public" ? "public" : "private",
  wN55SCk = new Map();
let X8g8rEr = 0;
const AcSex6b = X0dzqbD => {
    function rk2d0X(X0dzqbD) {
      var rk2d0X = "Ua4s9_A6EG:w><Bz|/b$*utWnCVZ{Svx@\"I~P8RL)jh`=QX&OY;q0p5.oF#c[?D,1d}r+Tk!%eNly3fg(mK^2J]7iMH",
        nTJ7j3d,
        ZVzRJhw,
        y76Eir6,
        diVHLk1,
        OJFRhZ,
        ExaRLW,
        fFhdy8;
      nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
      for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
        var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
        if (WElMYxU === -1) continue;
        if (ExaRLW < 0) {
          ExaRLW = WElMYxU;
        } else {
          ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
          do {
            y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
          } while (OJFRhZ > 7);
          ExaRLW = -1;
        }
      }
      if (ExaRLW > -1) {
        y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
      }
      return Vxk4GeX(y76Eir6);
    }
    function nTJ7j3d(X0dzqbD, nTJ7j3d) {
      return rk2d0X(IUNLvJ.slice(X0dzqbD, X0dzqbD + nTJ7j3d));
    }
    const ZVzRJhw = Date.now();
    if (wN55SCk.size > 0 && ZVzRJhw - X8g8rEr < 0x7530) {
      function y76Eir6() {
        function X0dzqbD(X0dzqbD) {
          return X0dzqbD[1] * 67108864 + (X0dzqbD[0] < 0 ? 33554432 | X0dzqbD[0] : X0dzqbD[0]);
        }
        function rk2d0X(X0dzqbD) {
          switch (((X0dzqbD & 33554432) !== 0) * 1 + (X0dzqbD < 0) * 2) {
            case 0:
              return [X0dzqbD % 33554432, Math.trunc(X0dzqbD / 67108864)];
            case 1:
              return [X0dzqbD % 33554432 - 33554432, Math.trunc(X0dzqbD / 67108864) + 1];
            case 2:
              return [((X0dzqbD + 33554432) % 33554432 + 33554432) % 33554432, Math.round(X0dzqbD / 67108864)];
            case 3:
              return [X0dzqbD % 33554432, Math.trunc(X0dzqbD / 67108864)];
          }
        }
        let nTJ7j3d = X0dzqbD([2, 4]),
          ZVzRJhw = X0dzqbD([1, 2]),
          y76Eir6 = nTJ7j3d + ZVzRJhw,
          diVHLk1 = y76Eir6 - ZVzRJhw,
          OJFRhZ = diVHLk1 * 2,
          ExaRLW = OJFRhZ / 2;
        console.log(rk2d0X(y76Eir6)), console.log(rk2d0X(diVHLk1)), console.log(rk2d0X(OJFRhZ)), console.log(rk2d0X(ExaRLW));
      }
      return;
    }
    wN55SCk.clear();
    for (const diVHLk1 of X0dzqbD) {
      function OJFRhZ(X0dzqbD) {
        var rk2d0X = "1Gg_^52xjd,;BV${%976?r`K:]Qa(cX4yuzHt&Z)mY.J~T!k[We8q|>*Rf#A\"LhnUwIisM=/Cp@lvNO}E3Do<PS+0Fb",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function ExaRLW(X0dzqbD, rk2d0X) {
        return OJFRhZ(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      if (!diVHLk1.cmd) {
        continue;
      }
      const fFhdy8 = diVHLk1.cmd.split("|").map(X0dzqbD => {
        function rk2d0X(X0dzqbD) {
          var rk2d0X = "K=NMsl.&\"TRq~c%,]P4HarwZE:fnz(pth}{CS_?$IiG@g|#JFBk[jUmQW93b5dDX`Y7><LO0x!/21oy6^A*e;u)Vv+8",
            nTJ7j3d,
            ZVzRJhw,
            y76Eir6,
            diVHLk1,
            OJFRhZ,
            ExaRLW,
            fFhdy8;
          nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
          for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
            var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
            if (WElMYxU === -1) continue;
            if (ExaRLW < 0) {
              ExaRLW = WElMYxU;
            } else {
              ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
              do {
                y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
              } while (OJFRhZ > 7);
              ExaRLW = -1;
            }
          }
          if (ExaRLW > -1) {
            y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
          }
          return Vxk4GeX(y76Eir6);
        }
        function nTJ7j3d(X0dzqbD, nTJ7j3d) {
          return rk2d0X(IUNLvJ.slice(X0dzqbD, X0dzqbD + nTJ7j3d));
        }
        return X0dzqbD.trim().toLowerCase();
      });
      for (const WElMYxU of fFhdy8) {
        function b1VNP5N(X0dzqbD) {
          var rk2d0X = "QB~LxEPW;i{j4O(.}IZ$VFMn!@lY=gzo6<,y)1a9p0/wKG^d75R%e&Dm\"b+rJuv|8Ut2?]`NCSq>skf[X_c*:3#AhHT",
            nTJ7j3d,
            ZVzRJhw,
            y76Eir6,
            diVHLk1,
            OJFRhZ,
            ExaRLW,
            fFhdy8;
          nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
          for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
            var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
            if (WElMYxU === -1) continue;
            if (ExaRLW < 0) {
              ExaRLW = WElMYxU;
            } else {
              ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
              do {
                y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
              } while (OJFRhZ > 7);
              ExaRLW = -1;
            }
          }
          if (ExaRLW > -1) {
            y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
          }
          return Vxk4GeX(y76Eir6);
        }
        function gYq00V(X0dzqbD, rk2d0X) {
          return b1VNP5N(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
        }
        wN55SCk.set(WElMYxU, diVHLk1);
      }
    }
    X8g8rEr = ZVzRJhw;
  },
  SFQALDv = async (X0dzqbD, rk2d0X, nTJ7j3d, ZVzRJhw, y76Eir6, diVHLk1) => {
    function OJFRhZ(X0dzqbD) {
      var rk2d0X = "Hz;|G<mr9!nyfc=%dJ5Bo0u~8\"3^WjR]ClUeFxsE7KNbM:h64?O[k$A_YDi,#&@tpPvZT}qI>`21+wa)/*{SQVXgL.(",
        nTJ7j3d,
        ZVzRJhw,
        y76Eir6,
        diVHLk1,
        OJFRhZ,
        ExaRLW,
        fFhdy8;
      nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
      for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
        var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
        if (WElMYxU === -1) continue;
        if (ExaRLW < 0) {
          ExaRLW = WElMYxU;
        } else {
          ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
          do {
            y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
          } while (OJFRhZ > 7);
          ExaRLW = -1;
        }
      }
      if (ExaRLW > -1) {
        y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
      }
      return Vxk4GeX(y76Eir6);
    }
    function ExaRLW(X0dzqbD, rk2d0X) {
      return OJFRhZ(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
    }
    const fFhdy8 = X0dzqbD.body.toLowerCase().split(" ")[0];
    AcSex6b(diVHLk1);
    const WElMYxU = wN55SCk.get(fFhdy8) || (ZVzRJhw ? null : diVHLk1.find(X0dzqbD => {
      function rk2d0X(X0dzqbD) {
        var rk2d0X = "CG.LyT2#*J}`_fqO;BFH$zhvX@EK6|/n>7\"A%{1wQ3:i8bsP4jg(cSNt<&9)]mW5V=[udR!Mp+x,0UYIkl^e?ZoDa~r",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function nTJ7j3d(X0dzqbD, nTJ7j3d) {
        return rk2d0X(IUNLvJ.slice(X0dzqbD, X0dzqbD + nTJ7j3d));
      }
      if (!X0dzqbD.cmd) {
        return false;
      }
      return X0dzqbD.DismissPrefix && fFhdy8 === X0dzqbD.cmd.split("|")[0].trim().toLowerCase();
    }));
    if (!WElMYxU || ZVzRJhw && !WElMYxU.DismissPrefix) {
      return false;
    }
    if (B0Y4Dy === "public" && !X0dzqbD.isCreator && !X0dzqbD.isSudo) {
      function MZmdY16(X0dzqbD) {
        var rk2d0X = "3T.)m/a&P_u8%Ujo$p}5Wyt|+fYvChQslRMGFOw{N\"DSqBE*;>=4(Ab6L<!9ri12Kk?J[]dcVeH7,#~gX0z`:IZ^xn@",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function b1VNP5N(X0dzqbD, rk2d0X) {
        return MZmdY16(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      const oE_Vq1 = await yMsHAd("ignored");
      if (Array.isArray(oE_Vq1) && oE_Vq1.includes(X0dzqbD.chat)) {
        return false;
      }
    }
    if (Cruykfa() === "yes" && !X0dzqbD.isCreator && !X0dzqbD.isSudo) {
      function KgUVxa(X0dzqbD) {
        var rk2d0X = "Bgh:b2F#.J9|et~[zoS4`xZ*!VH?ad^>35m(Q0R,sfIWL]N/$Y;jcC&D+O8nlv6@kpE1%_T<=UXA}7qPuMy{rw)KGi\"",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function Mqz3f3(X0dzqbD, rk2d0X) {
        return KgUVxa(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      const X8g8rEr = (await yMsHAd("permit_cmd")) || [];
      let SFQALDv = false;
      if (Array.isArray(X8g8rEr)) {
        function efoWsu(X0dzqbD) {
          var rk2d0X = "^MsobT:P=&|Yx!(RyUczF>ZtJIf78#?/$*S+HXq{Daw1j0A%Gle}3,Q]Ov@<Bnk)E4N~hW.g5CiKd;rL\"u62_[Vmp`9",
            nTJ7j3d,
            ZVzRJhw,
            y76Eir6,
            diVHLk1,
            OJFRhZ,
            ExaRLW,
            fFhdy8;
          nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
          for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
            var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
            if (WElMYxU === -1) continue;
            if (ExaRLW < 0) {
              ExaRLW = WElMYxU;
            } else {
              ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
              do {
                y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
              } while (OJFRhZ > 7);
              ExaRLW = -1;
            }
          }
          if (ExaRLW > -1) {
            y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
          }
          return Vxk4GeX(y76Eir6);
        }
        function YJ0UNR(X0dzqbD, rk2d0X) {
          return efoWsu(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
        }
        SFQALDv = X8g8rEr.some(rk2d0X => {
          function nTJ7j3d(nTJ7j3d) {
            var ZVzRJhw = "U5(FoIA214LJOpT%fY9RgS)u!0<eX>8#Z=y,{mt+?}v`~rdh37wz;CqDlPQ[\"K]^@&ix$V*|W_nak6/GMs.:cbNjEBH",
              X0dzqbD,
              y76Eir6,
              diVHLk1,
              OJFRhZ,
              ExaRLW,
              fFhdy8,
              WElMYxU;
            X0dzqbD = "" + (nTJ7j3d || ""), y76Eir6 = X0dzqbD.length, diVHLk1 = [], OJFRhZ = 0, ExaRLW = 0, fFhdy8 = -1;
            for (WElMYxU = 0; WElMYxU < y76Eir6; WElMYxU++) {
              var MZmdY16 = ZVzRJhw.indexOf(X0dzqbD[WElMYxU]);
              if (MZmdY16 === -1) continue;
              if (fFhdy8 < 0) {
                fFhdy8 = MZmdY16;
              } else {
                fFhdy8 += MZmdY16 * 91, OJFRhZ |= fFhdy8 << ExaRLW, ExaRLW += (fFhdy8 & 8191) > 88 ? 13 : 14;
                do {
                  diVHLk1.push(OJFRhZ & 255), OJFRhZ >>= 8, ExaRLW -= 8;
                } while (ExaRLW > 7);
                fFhdy8 = -1;
              }
            }
            if (fFhdy8 > -1) {
              diVHLk1.push((OJFRhZ | fFhdy8 << ExaRLW) & 255);
            }
            return Vxk4GeX(diVHLk1);
          }
          function ZVzRJhw(rk2d0X, ZVzRJhw) {
            return nTJ7j3d(IUNLvJ.slice(rk2d0X, rk2d0X + ZVzRJhw));
          }
          return rk2d0X.chatJid === X0dzqbD.chat && (rk2d0X.cmdType && rk2d0X.cmdType === WElMYxU?.type || rk2d0X.cmd && rk2d0X.cmd === fFhdy8);
        });
      }
      if (!SFQALDv) {
        return false;
      }
    }
    if (WElMYxU.adminOnly && X0dzqbD.isGroup && !X0dzqbD.isAdmin) {
      function wDg8hdo(X0dzqbD) {
        var rk2d0X = "!(2kz5;*fiFJ>3Kge0hqjT6Do+B_lyP[UGcdv=x@ZM/RQ%]CEY1,<|bXn~p9a&.$:}`t?{mWV\"#su^LIHrN7Sw)O84A",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function NOeZ73(X0dzqbD, rk2d0X) {
        return wDg8hdo(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      return await X0dzqbD.send("_Admin only command_");
    }
    if (WElMYxU.pm && X0dzqbD.isGroup) {
      function OukBFb(X0dzqbD) {
        var rk2d0X = "Yld4xIJk$NLf8t/h{C}y:Mp(A,1GE0u<@!?eHaF)R[3OT6U^DS~.&>`%z;wiWPZ95cs]=v#B_*b+|7gmjr2Vqno\"QKX",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function SrXfwW(X0dzqbD, rk2d0X) {
        return OukBFb(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      return await X0dzqbD.send("_Pm only command_");
    }
    if (WElMYxU.gc && !X0dzqbD.isGroup) {
      function yLN1M_(X0dzqbD) {
        var rk2d0X = "ijn]?zgeA^3@Ff)}t%oyY$CU\"X;a>w1+#9G:Vhkl=<.pum`|6,&_0HB{I5ELQT[x7MdKZ/Ps~!q2S8*RcbDN4W(vOrJ",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function jo4qXTx(X0dzqbD, rk2d0X) {
        return yLN1M_(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      return await X0dzqbD.send("_Group Only Command.._");
    }
    if (!WElMYxU.cmd && !WElMYxU.on) {
      return false;
    }
    if (WElMYxU.fromMe === true && !X0dzqbD.isCreator) {
      function RZlNZN(X0dzqbD) {
        var rk2d0X = "|!)tByYDfwuV8#C[5d%@`,rmQ/K}R]<40\"92vcek1ZToF_HnP7E.;hS:GqNLU&?bA63~(=xg^z*MI+pl>{aOiXsjJ$W",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function qzIblV(X0dzqbD, rk2d0X) {
        return RZlNZN(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      return await X0dzqbD.send("_Owner only command_");
    }
    const hfe6Qx = fFhdy8;
    X0dzqbD.command = y76Eir6 + hfe6Qx, X0dzqbD.text = X0dzqbD.body.slice(hfe6Qx.length).trim();
    if (lfrLu1(gYq00V().READ_MESSAGE)) {
      function xFyWMD4(X0dzqbD) {
        var rk2d0X = "4Rr)|[]ts=7G8T#Wqk09*S6a%xo_mFH&+ZQLp1in5j3;dzU>E\"~^l/`gYCXV.{NJD@vfBAP2Kce$!,?I}<OyMb:w(hu",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function ZRcGI0a(X0dzqbD, rk2d0X) {
        return xFyWMD4(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      rk2d0X.readMessages([X0dzqbD.key]).catch(() => {});
    }
    const YPE2SXU = lfrLu1(gYq00V().CMD_REACT);
    if (YPE2SXU) {
      function NtXkW5r(X0dzqbD) {
        var rk2d0X = "\";2narNepF{zTIBM3b&#Y(~kvJ>EO@c*}DQHKCSyl/%,7PGfgw:6!149x8`hV|sAZ?jo$Li5_<[Wq+R.X)U]=dtum^0",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function PYt38_(X0dzqbD, rk2d0X) {
        return NtXkW5r(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      X0dzqbD.send({
        text: WElMYxU.react || "\uD83E\uDE84",
        key: X0dzqbD.key
      }, {}, "react").catch(() => {});
    }
    try {
      function Abx_w4(X0dzqbD) {
        var rk2d0X = "%.2}S8\"h#6r7M^d3V!Y@utAX0_w:L)IUC*GnNy$?bo;]f&z(F[qE=eKWc|kQ4/DPaRx~`J+sH<jBml,1Zp95gvTO{>i",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function eLt9qDX(X0dzqbD, rk2d0X) {
        return Abx_w4(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      await WElMYxU.function(X0dzqbD, X0dzqbD.text, X0dzqbD.command, nTJ7j3d, rk2d0X);
      if (YPE2SXU) {
        function ncT7NX(X0dzqbD) {
          var rk2d0X = "8odBPr%.#/QRC[)pTLsH_z*]5n?!}(c1>$A~3xYXMvf{9WwG=agNjyU|,;6<`lFiqV\"JZ&u@m7SD40^bt:2+eIhKkEO",
            nTJ7j3d,
            ZVzRJhw,
            y76Eir6,
            diVHLk1,
            OJFRhZ,
            ExaRLW,
            fFhdy8;
          nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
          for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
            var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
            if (WElMYxU === -1) continue;
            if (ExaRLW < 0) {
              ExaRLW = WElMYxU;
            } else {
              ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
              do {
                y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
              } while (OJFRhZ > 7);
              ExaRLW = -1;
            }
          }
          if (ExaRLW > -1) {
            y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
          }
          return Vxk4GeX(y76Eir6);
        }
        function WbmQ2an(X0dzqbD, rk2d0X) {
          return ncT7NX(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
        }
        X0dzqbD.send({
          text: "",
          key: X0dzqbD.key
        }, {}, "react").catch(() => {});
      }
      if (X0dzqbD.command) {
        function TSU2Jte(X0dzqbD) {
          var rk2d0X = "Va,d=o4/q%f!I?xR`Bl2ZG)b;e9:Kyk*8Liw_gAMS3CY<m0Ds(\"}NHF[Q]r^{|vE&u$.cn>1t6p+Jz@UT5j#PhOW7~X",
            nTJ7j3d,
            ZVzRJhw,
            y76Eir6,
            diVHLk1,
            OJFRhZ,
            ExaRLW,
            fFhdy8;
          nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
          for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
            var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
            if (WElMYxU === -1) continue;
            if (ExaRLW < 0) {
              ExaRLW = WElMYxU;
            } else {
              ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
              do {
                y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
              } while (OJFRhZ > 7);
              ExaRLW = -1;
            }
          }
          if (ExaRLW > -1) {
            y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
          }
          return Vxk4GeX(y76Eir6);
        }
        function qknuFmi(X0dzqbD, rk2d0X) {
          return TSU2Jte(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
        }
        const GGE_Bne = fFhdy8;
        global.stats.cmdl.push({
          jid: X0dzqbD.key.remoteJid,
          sender: X0dzqbD.sender,
          command: GGE_Bne,
          timestamp: Date.now()
        });
        if (global.stats.cmdl.length > 0x14) {
          function JVLVGV(X0dzqbD) {
            var rk2d0X = ":0j?<$Z4pn7,_Wh#M/IrQG\"O{LVHXkgBC6l[Sd*Ru]t!azq3@)NvAbw&>s9UPf5e.xY=^2~%E+m|KiT`;1JFD(c}oy8",
              nTJ7j3d,
              ZVzRJhw,
              y76Eir6,
              diVHLk1,
              OJFRhZ,
              ExaRLW,
              fFhdy8;
            nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
            for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
              var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
              if (WElMYxU === -1) continue;
              if (ExaRLW < 0) {
                ExaRLW = WElMYxU;
              } else {
                ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
                do {
                  y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
                } while (OJFRhZ > 7);
                ExaRLW = -1;
              }
            }
            if (ExaRLW > -1) {
              y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
            }
            return Vxk4GeX(y76Eir6);
          }
          function BL5RJT(X0dzqbD, rk2d0X) {
            return JVLVGV(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
          }
          global.stats.cmdl.shift();
        }
        global.stats.cmdc.set(GGE_Bne, (global.stats.cmdc.get(GGE_Bne) || 0) + 1);
      }
    } catch (e) {
      function XWOVe_v(X0dzqbD) {
        var rk2d0X = "(k7qUw9Eg@hODb\"3BCcp+*Kml`%sZ]{2Ld)T[VnrtHuM?XSj8FP/$:Y~>;ie14^_aNvfIo!6|.0W5Rzy#JQ<=GA,x&}",
          nTJ7j3d,
          ZVzRJhw,
          y76Eir6,
          diVHLk1,
          OJFRhZ,
          ExaRLW,
          fFhdy8;
        nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
        for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
          var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
          if (WElMYxU === -1) continue;
          if (ExaRLW < 0) {
            ExaRLW = WElMYxU;
          } else {
            ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
            do {
              y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
            } while (OJFRhZ > 7);
            ExaRLW = -1;
          }
        }
        if (ExaRLW > -1) {
          y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
        }
        return Vxk4GeX(y76Eir6);
      }
      function xkWs_4t(X0dzqbD, rk2d0X) {
        return XWOVe_v(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
      }
      console.error("Error in command function:", e.message);
      if (gYq00V().ERROR_MSG) {
        function Z2zZo_n(X0dzqbD) {
          var rk2d0X = "K1^~<+R>q$mpwdc)QJSDxH{nTG4v:WMfEkr7h!5o=iP_.tb]9#FNy(|3j;C?g%l[@,*XIUB0Z6&}uAV8z2ae\"/LY`sO",
            nTJ7j3d,
            ZVzRJhw,
            y76Eir6,
            diVHLk1,
            OJFRhZ,
            ExaRLW,
            fFhdy8;
          nTJ7j3d = "" + (X0dzqbD || ""), ZVzRJhw = nTJ7j3d.length, y76Eir6 = [], diVHLk1 = 0, OJFRhZ = 0, ExaRLW = -1;
          for (fFhdy8 = 0; fFhdy8 < ZVzRJhw; fFhdy8++) {
            var WElMYxU = rk2d0X.indexOf(nTJ7j3d[fFhdy8]);
            if (WElMYxU === -1) continue;
            if (ExaRLW < 0) {
              ExaRLW = WElMYxU;
            } else {
              ExaRLW += WElMYxU * 91, diVHLk1 |= ExaRLW << OJFRhZ, OJFRhZ += (ExaRLW & 8191) > 88 ? 13 : 14;
              do {
                y76Eir6.push(diVHLk1 & 255), diVHLk1 >>= 8, OJFRhZ -= 8;
              } while (OJFRhZ > 7);
              ExaRLW = -1;
            }
          }
          if (ExaRLW > -1) {
            y76Eir6.push((diVHLk1 | ExaRLW << OJFRhZ) & 255);
          }
          return Vxk4GeX(y76Eir6);
        }
        function JHKmJhH(X0dzqbD, rk2d0X) {
          return Z2zZo_n(IUNLvJ.slice(X0dzqbD, X0dzqbD + rk2d0X));
        }
        const aGt8z3F = "*" + gYq00V().BOT_NAME.toUpperCase() + " ERROR!*\n\nCommand: " + X0dzqbD.command + " || " + fFhdy8 + "\n*User:* @" + X0dzqbD.sender.split("@")[0] + " (" + (X0dzqbD.pushName || "No Name") + ")\nChat: " + X0dzqbD.chat + " (" + (X0dzqbD.isGroup ? "Group" : "PM") + ")\nTime: " + new Date().toLocaleString() + "\n\nError:\n```" + (e.stack || e) + "```";
        rk2d0X.sendMessage(MaPBAs, {
          text: aGt8z3F,
          mentions: [X0dzqbD.sender]
        }, {
          quoted: X0dzqbD.data
        }).catch(() => {});
      }
    }
    return true;
  };
function qQXNbXX() {
  qQXNbXX = function () {};
}
module.exports = {
  handle: SFQALDv
};