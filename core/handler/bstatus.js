var WvWkkL, olI1dB, _3H5pJ5, XipO3um, JnGB99q, cRbzDqU, aSTxwH, EKfFfO;
const DEAqDxk = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x9, 0xf, 0x4, 0xa, 0x174, 0x5, 0x188, 0x1c4, 0x12, 0xb, 0x2ab, 0x10, 0x1388];
function bGVMeF1(WvWkkL) {
  var olI1dB = "fX3>K+tMD7OHR@m~_P`6#N:AIun1=GaYzEj95C0y{g$oZbL8JiV!%kvsBhwx*p4TUFr},\"S(.cd&2)l|Q]/<W^?;eq[",
    _3H5pJ5,
    XipO3um,
    JnGB99q,
    cRbzDqU,
    aSTxwH,
    EKfFfO,
    bGVMeF1;
  _3H5pJ5 = "" + (WvWkkL || ""), XipO3um = _3H5pJ5.length, JnGB99q = [], cRbzDqU = 0, aSTxwH = 0, EKfFfO = -1;
  for (bGVMeF1 = 0; bGVMeF1 < XipO3um; bGVMeF1++) {
    var thcTldB = olI1dB.indexOf(_3H5pJ5[bGVMeF1]);
    if (thcTldB === -1) continue;
    if (EKfFfO < 0) {
      EKfFfO = thcTldB;
    } else {
      EKfFfO += thcTldB * 91, cRbzDqU |= EKfFfO << aSTxwH, aSTxwH += (EKfFfO & 8191) > 88 ? 13 : 14;
      do {
        JnGB99q.push(cRbzDqU & 255), cRbzDqU >>= 8, aSTxwH -= 8;
      } while (aSTxwH > 7);
      EKfFfO = -1;
    }
  }
  if (EKfFfO > -1) {
    JnGB99q.push((cRbzDqU | EKfFfO << aSTxwH) & 255);
  }
  return hsW7X8(JnGB99q);
}
function thcTldB(olI1dB, _3H5pJ5) {
  return bGVMeF1(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
}
WvWkkL = "V5t//tc7?l@9^2=p)zs:OdS^$\".Q}]E?4HHBeYT\"xQTFJ;5~7,V.yDt*^7:Rw2N!*<6ED%@*z*K8>jMf;2h0^lrlC%SduYFG[6(cNt:dRM|PS(LuIrfB#c@t(@j\"GIq>}3Bk6{LT@^Hw{.KG8TP(+,:<BaP(rovS8{<T`z_AvnHz[b*?tjZmHa~A2*)M6lxlH!0m\"y*4t${/>Ii_iL6hx|@B+0ePel~M{l,5o^0VrY~xpD|]<Fu|KfQ|UtK60RNRytY_u~:1a2}8;GyoA)+r/q[#R<R~6M`A\"IDLk3W(C?v1pg)pdOF,y=VHD+!p:MMPIi_7USinlCCv{[j/\"iL+z0RKOtTnHT7B`N*wT|^9nG2T7y`WGlCPS2(RJkx9*Pyc{X,,bk;ZBjw3r9N]_k]SPyc{GlY;U{Xe$j7Y;U{Ga{T:+5i77|B=`ZPY54!2IU$0t=kq}~T7${t=liN5D+i~]Gar,(sav;He+JOfx2w3:|_xK]=E9;a3Jkd]{]YBCM}O8HL+<eK9R,hdsG#Ob%7|\"G<KWdrZlelDk>LFK~d%DkgKHA]h1[I;OHb%9fCy4&7U>KnKvE[iT7GBerleC!iBjw3cMB=yfEOUYo{}|;xK@lIQbO%&FKpj^>oQr7B_<J[yL8mbPr@ojThhdP7`/vGOel}ABuEVD`Vp{L^t]gc18+`:=&|l@WNL`<&U6T+)K;wb+_MU/SFm>_21u.*}tum&F:G5FX@yh,YI6kuDGjSwq{i@YX7i`n;~i8bbP]356&/V*+r7Z(vc!]K5j_W(noo%Vy|!<~%.oFS@,qw]jY54h1T^FQ1ab3I12j&FLUUWHn3ozwK9rlK8N&j=kM3t<{YK{qVhxiUb2bV!lyENk2w2&_8~!lyENH)W)Z!};t~=ZdYpNL}WT[L!1XD~Wao]ysV~b,XX(*j]}rhHo>]z#rpnh,5)oQy6ML\"Gw6a~U7xw_DoFj.XvJh%k]]aIRPP&t+vw)sJJh.74w_DoFj.XxjBGp5pecJBAKcJcVf9Hu82d6lICIWqhaKSNMHuDL8nTD9RRp1XG62eZITx0G1rESiC6v3OwbxQNd9on4kVT0lx0CFNrJVOOZldoSfeEs223zY9K7q";
function S4jnrf() {
  var WvWkkL = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    olI1dB,
    _3H5pJ5,
    XipO3um;
  olI1dB = void 0x0, _3H5pJ5 = [];
  try {
    olI1dB = Object, _3H5pJ5.push("".__proto__.constructor.name);
  } catch (e) {}
  RuJNQQ: for (XipO3um = 0; XipO3um < WvWkkL.length; XipO3um++) try {
    var JnGB99q;
    olI1dB = WvWkkL[XipO3um]();
    for (JnGB99q = 0; JnGB99q < _3H5pJ5.length; JnGB99q++) if (typeof olI1dB[_3H5pJ5[JnGB99q]] === "undefined") continue RuJNQQ;
    return olI1dB;
  } catch (e) {}
  return olI1dB || this;
}
olI1dB = S4jnrf() || {}, _3H5pJ5 = olI1dB.TextDecoder, XipO3um = olI1dB.Uint8Array, JnGB99q = olI1dB.Buffer, cRbzDqU = olI1dB.String || String, aSTxwH = olI1dB.Array || Array, EKfFfO = function () {
  var WvWkkL = new aSTxwH(0x80),
    olI1dB,
    _3H5pJ5;
  olI1dB = cRbzDqU.fromCodePoint || cRbzDqU.fromCharCode, _3H5pJ5 = [];
  return function (XipO3um) {
    var JnGB99q, aSTxwH, EKfFfO, bGVMeF1;
    aSTxwH = void 0x0, EKfFfO = XipO3um.length, _3H5pJ5.length = 0;
    for (bGVMeF1 = 0; bGVMeF1 < EKfFfO;) {
      aSTxwH = XipO3um[bGVMeF1++], aSTxwH <= 0x7f ? JnGB99q = aSTxwH : aSTxwH <= 0xdf ? JnGB99q = (aSTxwH & 0x1f) << 6 | XipO3um[bGVMeF1++] & 63 : aSTxwH <= 0xef ? JnGB99q = (aSTxwH & 15) << 12 | (XipO3um[bGVMeF1++] & 63) << 6 | XipO3um[bGVMeF1++] & 63 : cRbzDqU.fromCodePoint ? JnGB99q = (aSTxwH & 7) << 18 | (XipO3um[bGVMeF1++] & 63) << 12 | (XipO3um[bGVMeF1++] & 63) << 6 | XipO3um[bGVMeF1++] & 63 : (JnGB99q = 63, bGVMeF1 += 0x3), _3H5pJ5.push(WvWkkL[JnGB99q] || (WvWkkL[JnGB99q] = olI1dB(JnGB99q)));
    }
    return _3H5pJ5.join("");
  };
}();
function hsW7X8(WvWkkL) {
  return typeof _3H5pJ5 !== "undefined" && _3H5pJ5 ? new _3H5pJ5().decode(new XipO3um(WvWkkL)) : typeof JnGB99q !== "undefined" && JnGB99q ? JnGB99q.from(WvWkkL).toString("utf-8") : EKfFfO(WvWkkL);
}
function J8_yEM(olI1dB, _3H5pJ5, XipO3um) {
  function JnGB99q(olI1dB) {
    var _3H5pJ5 = "El[g{j\"xrU^.B9z|q1Cf>/J&@56}!;W~d`(iF*Kh]=0#R+<t2:7Neas$)v_?STn%GQYXPMykHcw,L3mb8o4ZuAIDOpV",
      JnGB99q,
      cRbzDqU,
      WvWkkL,
      aSTxwH,
      EKfFfO,
      bGVMeF1,
      thcTldB;
    JnGB99q = "" + (olI1dB || ""), cRbzDqU = JnGB99q.length, WvWkkL = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
    for (thcTldB = 0; thcTldB < cRbzDqU; thcTldB++) {
      var S4jnrf = _3H5pJ5.indexOf(JnGB99q[thcTldB]);
      if (S4jnrf === -1) continue;
      if (bGVMeF1 < 0) {
        bGVMeF1 = S4jnrf;
      } else {
        bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
        do {
          WvWkkL.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
        } while (EKfFfO > 7);
        bGVMeF1 = -1;
      }
    }
    if (bGVMeF1 > -1) {
      WvWkkL.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
    }
    return hsW7X8(WvWkkL);
  }
  function cRbzDqU(olI1dB, _3H5pJ5) {
    return JnGB99q(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
  }
  switch (olI1dB) {
    case "aX_PRVN":
      return _3H5pJ5 * XipO3um;
  }
}
function Xl7v9A() {}
const iAQAD3x = require("axios"),
  FBlk6f = () => {
    return require("../../config");
  },
  {
    timeAgo: L99cJ0
  } = require("../func"),
  {
    secondsToHms: TJWXmK
  } = require("../tools");
let H7G5Etq;
async function hRapE7() {
  try {
    function olI1dB(olI1dB) {
      var _3H5pJ5 = "K@<yX7?|4k~Q5.tD,:cOHuA0*JR}(ICwqj)>\"YTvrxPF6V$3!+o`{8]Mh_UEBaz;g/GfW#&sS^lbNdimL1[%e2np9=Z",
        XipO3um,
        JnGB99q,
        cRbzDqU,
        aSTxwH,
        EKfFfO,
        bGVMeF1,
        thcTldB;
      XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
      for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
        var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
        if (S4jnrf === -1) continue;
        if (bGVMeF1 < 0) {
          bGVMeF1 = S4jnrf;
        } else {
          bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
          do {
            cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
          } while (EKfFfO > 7);
          bGVMeF1 = -1;
        }
      }
      if (bGVMeF1 > -1) {
        cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
      }
      return hsW7X8(cRbzDqU);
    }
    function _3H5pJ5(_3H5pJ5, XipO3um) {
      return olI1dB(WvWkkL.slice(_3H5pJ5, _3H5pJ5 + XipO3um));
    }
    const XipO3um = "" + FBlk6f().OWNER_NAME + "(" + FBlk6f().BOT_NAME + ")",
      JnGB99q = [(process.env.KORD_DASH_URL || "https://muna-pair.onrender.com").replace(new RegExp("\\/$", ""), "")];
    let cRbzDqU = !0x1;
    for (const aSTxwH of JnGB99q) try {
      function EKfFfO(olI1dB) {
        var _3H5pJ5 = "Ns=i5L*K3%+&lDJ2XCrxtfzoGn4}:!IU7S8_/;EVp^OH6e~uBaQw(Fyc1jWPYZ],bAhT)0`|.gkv{R>?d9M[\"#$qm@<",
          XipO3um,
          JnGB99q,
          cRbzDqU,
          aSTxwH,
          EKfFfO,
          bGVMeF1,
          thcTldB;
        XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
        for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
          var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
          if (S4jnrf === -1) continue;
          if (bGVMeF1 < 0) {
            bGVMeF1 = S4jnrf;
          } else {
            bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
            do {
              cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
            } while (EKfFfO > 7);
            bGVMeF1 = -1;
          }
        }
        if (bGVMeF1 > -1) {
          cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
        }
        return hsW7X8(cRbzDqU);
      }
      function bGVMeF1(olI1dB, _3H5pJ5) {
        return EKfFfO(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
      }
      const thcTldB = await iAQAD3x.post("" + aSTxwH + "/api/status/heartbeat", {
        botId: XipO3um,
        metadata: {
          version: require("../../package.json").version,
          msgC: "" + global.stats.msgc,
          cmdC: [...global.stats.cmdc.values()].reduce((olI1dB, _3H5pJ5) => {
            return olI1dB + _3H5pJ5;
          }, 0),
          uptime: await TJWXmK(process.uptime()),
          lastActive: L99cJ0(Date.now())
        }
      }, {
        headers: {
          ["x-api-key"]: "kordAi.key",
          ["Content-Type"]: "application/json"
        },
        timeout: 5000
      });
      if (thcTldB.data.status === "success") {
        cRbzDqU = !0x0;
        break;
      }
    } catch (error) {
      function S4jnrf(olI1dB) {
        var _3H5pJ5 = "Pe*5s2xlMnjc;p]K<7=QTNqG+0!o4Fai{X^DfSz.1\"_md~Ow3gYyL/B`:I?Z@E},#WC%[V(9HUt$r8>hbJ6&kuR|v)A",
          XipO3um,
          JnGB99q,
          cRbzDqU,
          aSTxwH,
          EKfFfO,
          bGVMeF1,
          thcTldB;
        XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
        for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
          var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
          if (S4jnrf === -1) continue;
          if (bGVMeF1 < 0) {
            bGVMeF1 = S4jnrf;
          } else {
            bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
            do {
              cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
            } while (EKfFfO > 7);
            bGVMeF1 = -1;
          }
        }
        if (bGVMeF1 > -1) {
          cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
        }
        return hsW7X8(cRbzDqU);
      }
      function J8_yEM(olI1dB, _3H5pJ5) {
        return S4jnrf(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
      }
      if (error.response) {
        function Xl7v9A(olI1dB) {
          var _3H5pJ5 = "Aa_.4gVE;%|72&o=O`qNcD{etsdW<:Pp}Xlyn10\"G5r9xv#M+!YKjTFwQ)f/[U?],H^*~C6Rkm(>LS@BIhbuJ8i3$zZ",
            XipO3um,
            JnGB99q,
            cRbzDqU,
            aSTxwH,
            EKfFfO,
            bGVMeF1,
            thcTldB;
          XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
          for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
            var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
            if (S4jnrf === -1) continue;
            if (bGVMeF1 < 0) {
              bGVMeF1 = S4jnrf;
            } else {
              bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
              do {
                cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
              } while (EKfFfO > 7);
              bGVMeF1 = -1;
            }
          }
          if (bGVMeF1 > -1) {
            cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
          }
          return hsW7X8(cRbzDqU);
        }
        function H7G5Etq(olI1dB, _3H5pJ5) {
          return Xl7v9A(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
        }
        console.error("Heartbeat via " + aSTxwH + " failed (" + error.response.status + "): " + (error.response.data?.message || "Unknown error"));
      } else {
        function hRapE7(olI1dB) {
          var _3H5pJ5 = "7T`ARtjk[Z%32H~FV5aL!KW*oMPzv4]_r>+QwmI#/gDYp&\"O,yu{i8dGN:?6S1<^$}n.qeC=lfUx(@;9Xb)Bc0hJs|E",
            XipO3um,
            JnGB99q,
            cRbzDqU,
            aSTxwH,
            EKfFfO,
            bGVMeF1,
            thcTldB;
          XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
          for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
            var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
            if (S4jnrf === -1) continue;
            if (bGVMeF1 < 0) {
              bGVMeF1 = S4jnrf;
            } else {
              bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
              do {
                cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
              } while (EKfFfO > 7);
              bGVMeF1 = -1;
            }
          }
          if (bGVMeF1 > -1) {
            cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
          }
          return hsW7X8(cRbzDqU);
        }
        function VK4t5h(olI1dB, _3H5pJ5) {
          return hRapE7(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
        }
        console.error("Heartbeat via " + aSTxwH + " failed: " + error.message);
      }
    }
    if (!cRbzDqU) {
      function TRuV58(olI1dB) {
        var _3H5pJ5 = "bqk+V9_MNy6npd&Ki3G]/}0l2hW[O$H*)|74sr={Ec(1tzYZ;,P^FLx%!.`o:D<S\"fmwT~J?#g@8XQjAaUv>BuCI5Re",
          XipO3um,
          JnGB99q,
          cRbzDqU,
          aSTxwH,
          EKfFfO,
          bGVMeF1,
          thcTldB;
        XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
        for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
          var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
          if (S4jnrf === -1) continue;
          if (bGVMeF1 < 0) {
            bGVMeF1 = S4jnrf;
          } else {
            bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
            do {
              cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
            } while (EKfFfO > 7);
            bGVMeF1 = -1;
          }
        }
        if (bGVMeF1 > -1) {
          cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
        }
        return hsW7X8(cRbzDqU);
      }
      function u3fLo7p(olI1dB, _3H5pJ5) {
        return TRuV58(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
      }
      console.error("Heartbeat failed on all domains");
    }
  } catch (error) {
    function MhweOi(olI1dB) {
      var _3H5pJ5 = "kB1c&:,IGx(3S}Uou)fq%0Z.a25P`FbY\"t{v~<d8phmE>D^+s@*!lHK4zXin][TM9Q6wV$Or;Le/Wy=ANR?7#|JjgC_",
        XipO3um,
        JnGB99q,
        cRbzDqU,
        aSTxwH,
        EKfFfO,
        bGVMeF1,
        thcTldB;
      XipO3um = "" + (olI1dB || ""), JnGB99q = XipO3um.length, cRbzDqU = [], aSTxwH = 0, EKfFfO = 0, bGVMeF1 = -1;
      for (thcTldB = 0; thcTldB < JnGB99q; thcTldB++) {
        var S4jnrf = _3H5pJ5.indexOf(XipO3um[thcTldB]);
        if (S4jnrf === -1) continue;
        if (bGVMeF1 < 0) {
          bGVMeF1 = S4jnrf;
        } else {
          bGVMeF1 += S4jnrf * 91, aSTxwH |= bGVMeF1 << EKfFfO, EKfFfO += (bGVMeF1 & 8191) > 88 ? 13 : 14;
          do {
            cRbzDqU.push(aSTxwH & 255), aSTxwH >>= 8, EKfFfO -= 8;
          } while (EKfFfO > 7);
          bGVMeF1 = -1;
        }
      }
      if (bGVMeF1 > -1) {
        cRbzDqU.push((aSTxwH | bGVMeF1 << EKfFfO) & 255);
      }
      return hsW7X8(cRbzDqU);
    }
    function ImPjNfW(olI1dB, _3H5pJ5) {
      return MhweOi(WvWkkL.slice(olI1dB, olI1dB + _3H5pJ5));
    }
    console.error("Error sending heartbeat:", error.message);
  }
}
async function VK4t5h() {
  function olI1dB(olI1dB) {
    var _3H5pJ5 = "Ny&d#i?nHD8m4/YBRG%13faKQV|*_vlUSOhEgMeb+T@07$CkqwWt[}J={>P2]F\"uLj5(r.ZI<p:^)~6!zoX,`;s9Acx",
      XipO3um,
      WvWkkL,
      JnGB99q,
      cRbzDqU,
      aSTxwH,
      EKfFfO,
      bGVMeF1;
    XipO3um = "" + (olI1dB || ""), WvWkkL = XipO3um.length, JnGB99q = [], cRbzDqU = 0, aSTxwH = 0, EKfFfO = -1;
    for (bGVMeF1 = 0; bGVMeF1 < WvWkkL; bGVMeF1++) {
      var thcTldB = _3H5pJ5.indexOf(XipO3um[bGVMeF1]);
      if (thcTldB === -1) continue;
      if (EKfFfO < 0) {
        EKfFfO = thcTldB;
      } else {
        EKfFfO += thcTldB * 91, cRbzDqU |= EKfFfO << aSTxwH, aSTxwH += (EKfFfO & 8191) > 88 ? 13 : 14;
        do {
          JnGB99q.push(cRbzDqU & 255), cRbzDqU >>= 8, aSTxwH -= 8;
        } while (aSTxwH > 7);
        EKfFfO = -1;
      }
    }
    if (EKfFfO > -1) {
      JnGB99q.push((cRbzDqU | EKfFfO << aSTxwH) & 255);
    }
    return hsW7X8(JnGB99q);
  }
  function _3H5pJ5(_3H5pJ5, XipO3um) {
    return olI1dB(WvWkkL.slice(_3H5pJ5, _3H5pJ5 + XipO3um));
  }
  if (H7G5Etq) {
    clearInterval(H7G5Etq);
  }
  const XipO3um = async () => {
    try {
      await hRapE7();
    } catch (error) {
      setTimeout(XipO3um, 5000);
    }
  };
  await XipO3um(), H7G5Etq = setInterval(hRapE7, J8_yEM("aX_PRVN", 5, 0x3c) * 0x3e8);
}
async function TRuV58() {
  if (H7G5Etq) {
    clearInterval(H7G5Etq), H7G5Etq = null;
  }
}
function XGV02D() {
  XGV02D = function () {};
}
module.exports = {
  sendStatus: hRapE7,
  startStatus: VK4t5h,
  stopStatus: TRuV58
};