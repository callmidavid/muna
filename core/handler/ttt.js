var BXSvMi, jeuJAiF, R3351Z, _RTcEn, o4V3Um, lI7nsK, EqIx4vW, HzbYz6;
const oD4ltzy = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x9, 0xf, "_x", "_o", 0x111, 0x2, 0x1f, 0xb, !0x1, 0xa, 0x3, 0xd6, 0x165, 0x204, 0x230, 0x4, 0x222, 0x15b];
function kS1ZVa(BXSvMi) {
  var jeuJAiF = ")_z*usgqo8e=~c10v&m(DrUO+KJPlyIj]Gw^<3$Q/Y6Aiad%C@Zx{9F\"V.4Mp?Hh7NR>t:Lf5!;SE2W,|[#XBk}Tnb`",
    R3351Z,
    _RTcEn,
    o4V3Um,
    lI7nsK,
    EqIx4vW,
    HzbYz6,
    kS1ZVa;
  R3351Z = "" + (BXSvMi || ""), _RTcEn = R3351Z.length, o4V3Um = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
  for (kS1ZVa = 0; kS1ZVa < _RTcEn; kS1ZVa++) {
    var hbrTDOz = jeuJAiF.indexOf(R3351Z[kS1ZVa]);
    if (hbrTDOz === -1) continue;
    if (HzbYz6 < 0) {
      HzbYz6 = hbrTDOz;
    } else {
      HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
      do {
        o4V3Um.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
      } while (EqIx4vW > 7);
      HzbYz6 = -1;
    }
  }
  if (HzbYz6 > -1) {
    o4V3Um.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
  }
  return AMdchdP(o4V3Um);
}
function hbrTDOz(jeuJAiF, R3351Z) {
  return kS1ZVa(BXSvMi.slice(jeuJAiF, jeuJAiF + R3351Z));
}
BXSvMi = "{0|,[SiV]g2I)DKp%,(@T$7JHEUnQS/!&p<|)l3E/|$^l,tw?GIru6f]?R!`)/M~)l50#T!x1*uh_zI2wAd8+R{BU`$0qy$@PjRsQdUOR5E0l.H:d!gGzp_byFRAf0c,vhN5\"1>tqjn?qvn&7,Q$UHDJ|``wgjGf%%sNWRgEw,7DNkglc;XDnX:])x\"A)W,W<_z%?sd])>.2DAoSZWHI/oKA{94L)PXcSXy0pg\"jfB+WMnL2u)h~x+S2Z+~%~;s43lM!Em%Pf<0=v5c2V%Pf<0=&&>Q~a/$j<kby=D\"6)vAFE.8FGtG3J$u2!ntPj]qQ77T`0i%HyS`tPj]qQf%5mNN]P&lFOQE%S)V(ZAAjlM2^c]roA!x*2P{_^q9$69VsAW%jfSqA&H{3uQQI.v8WW#}SN(x6@~O(eFmQ\"iwAAz3T4<EU3E%}?qdPLj?oSaq6<O9\"OXK%GOE7n7#VkQ!B@/X]DE;+hsRRyvk/]A78)e]pg\"P!Alwgi8I\"i|`|6D_S@5csZ?H0Z_k_$T@l]=D7BhF8)\"0NQE9dS$y078lfdz{ghFsAAAIqa|q[vmhM9yyj)4[)=^t}%e422g::u~Z=dqyN~k~ek(c!B[1jPp%4=UB}:[LF[cMbWc08Kv\"GOD#.JNFIfdz8(AT,di>_e(qj1^|<UX@;JddM04,`hwb<UX@;J4H\"klWo[kZ.t<2A|Q(qI(B~`9d9UJ>oYtH+97Z~fn5kohA3tkwfJVPydInhRYnjDEMRtdmgkbdwA4l82qyq9gcBmJlPxtACfQPN6S2fY8oXp1C87omp0Hufm36N2fZ9nJDwk2jboWOETMeJq";
function Wz95DT() {
  var BXSvMi = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    jeuJAiF,
    R3351Z,
    _RTcEn;
  jeuJAiF = void 0x0, R3351Z = [];
  try {
    jeuJAiF = Object, R3351Z.push("".__proto__.constructor.name);
  } catch (e) {}
  Bb9U2jw: for (_RTcEn = 0; _RTcEn < BXSvMi.length; _RTcEn++) try {
    var o4V3Um;
    jeuJAiF = BXSvMi[_RTcEn]();
    for (o4V3Um = 0; o4V3Um < R3351Z.length; o4V3Um++) if (typeof jeuJAiF[R3351Z[o4V3Um]] === "undefined") continue Bb9U2jw;
    return jeuJAiF;
  } catch (e) {}
  return jeuJAiF || this;
}
jeuJAiF = Wz95DT() || {}, R3351Z = jeuJAiF.TextDecoder, _RTcEn = jeuJAiF.Uint8Array, o4V3Um = jeuJAiF.Buffer, lI7nsK = jeuJAiF.String || String, EqIx4vW = jeuJAiF.Array || Array, HzbYz6 = function () {
  var BXSvMi = new EqIx4vW(0x80),
    jeuJAiF,
    R3351Z;
  jeuJAiF = lI7nsK.fromCodePoint || lI7nsK.fromCharCode, R3351Z = [];
  return function (_RTcEn) {
    var o4V3Um, EqIx4vW, HzbYz6, kS1ZVa;
    EqIx4vW = void 0x0, HzbYz6 = _RTcEn.length, R3351Z.length = 0;
    for (kS1ZVa = 0; kS1ZVa < HzbYz6;) {
      EqIx4vW = _RTcEn[kS1ZVa++], EqIx4vW <= 0x7f ? o4V3Um = EqIx4vW : EqIx4vW <= 0xdf ? o4V3Um = (EqIx4vW & 31) << 6 | _RTcEn[kS1ZVa++] & 63 : EqIx4vW <= 0xef ? o4V3Um = (EqIx4vW & 15) << 12 | (_RTcEn[kS1ZVa++] & 63) << 6 | _RTcEn[kS1ZVa++] & 63 : lI7nsK.fromCodePoint ? o4V3Um = (EqIx4vW & 7) << 0x12 | (_RTcEn[kS1ZVa++] & 63) << 12 | (_RTcEn[kS1ZVa++] & 63) << 6 | _RTcEn[kS1ZVa++] & 63 : (o4V3Um = 63, kS1ZVa += 3), R3351Z.push(BXSvMi[o4V3Um] || (BXSvMi[o4V3Um] = jeuJAiF(o4V3Um)));
    }
    return R3351Z.join("");
  };
}();
function AMdchdP(BXSvMi) {
  return typeof R3351Z !== "undefined" && R3351Z ? new R3351Z().decode(new _RTcEn(BXSvMi)) : typeof o4V3Um !== "undefined" && o4V3Um ? o4V3Um.from(BXSvMi).toString("utf-8") : HzbYz6(BXSvMi);
}
function BXKt3P() {}
function zz1FeHD() {}
class R6dFqXT {
  constructor(jeuJAiF = "x", R3351Z = "o") {
    function _RTcEn(jeuJAiF) {
      var R3351Z = "ZzO8;pDtaxK[idT+oB:@_ELIJY*uP=\"N.k7f&Xr59h<y)^H4/?R!V$jA~UM02Q(|Cw`GF#qgsnm%bv>}WSl]{ec613,",
        _RTcEn,
        o4V3Um,
        BXSvMi,
        lI7nsK,
        EqIx4vW,
        HzbYz6,
        kS1ZVa;
      _RTcEn = "" + (jeuJAiF || ""), o4V3Um = _RTcEn.length, BXSvMi = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < o4V3Um; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(_RTcEn[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            BXSvMi.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
          } while (EqIx4vW > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        BXSvMi.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
      }
      return AMdchdP(BXSvMi);
    }
    function o4V3Um(jeuJAiF, R3351Z) {
      return _RTcEn(BXSvMi.slice(jeuJAiF, jeuJAiF + R3351Z));
    }
    this.playerX = jeuJAiF, this.playerO = R3351Z, this._currentTurn = false, this._x = 0, this._o = 0, this.turns = 0;
  }
  get ["board"]() {
    return this._x | this._o;
  }
  get ["currentTurn"]() {
    function jeuJAiF(jeuJAiF) {
      var R3351Z = "{4X6c>f^WSx`O!$i7L_Es8Nu@YkVnQ2<t0PAC*e(,1;T+Hg&zlrDymdZ]/K9R?FI#wa:[.o=M\"}3|)Bb~GvjqJ5hpU%",
        BXSvMi,
        _RTcEn,
        o4V3Um,
        lI7nsK,
        EqIx4vW,
        HzbYz6,
        kS1ZVa;
      BXSvMi = "" + (jeuJAiF || ""), _RTcEn = BXSvMi.length, o4V3Um = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < _RTcEn; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(BXSvMi[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            o4V3Um.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
          } while (EqIx4vW > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        o4V3Um.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
      }
      return AMdchdP(o4V3Um);
    }
    function R3351Z(R3351Z, _RTcEn) {
      return jeuJAiF(BXSvMi.slice(R3351Z, R3351Z + _RTcEn));
    }
    return this._currentTurn ? this.playerO : this.playerX;
  }
  get ["enemyTurn"]() {
    function jeuJAiF(jeuJAiF) {
      var R3351Z = "<$g95TjwDEa)IneC@0b{JW4_cXRMy6.]BqP*&KA,N|3=F(U7o2[r1l+8#:}SpY\"^s`i~?HxQ!k>uLOVzGhfmvd%/Z;t",
        BXSvMi,
        _RTcEn,
        o4V3Um,
        lI7nsK,
        EqIx4vW,
        HzbYz6,
        kS1ZVa;
      BXSvMi = "" + (jeuJAiF || ""), _RTcEn = BXSvMi.length, o4V3Um = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < _RTcEn; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(BXSvMi[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            o4V3Um.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
          } while (EqIx4vW > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        o4V3Um.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
      }
      return AMdchdP(o4V3Um);
    }
    function R3351Z(R3351Z, _RTcEn) {
      return jeuJAiF(BXSvMi.slice(R3351Z, R3351Z + _RTcEn));
    }
    return this._currentTurn ? this.playerX : this.playerO;
  }
  static ["check"](BXSvMi) {
    for (let jeuJAiF of [7, 0x38, 0x49, 0x54, 0x92, 273, 0x124, 0x1c0]) if ((BXSvMi & jeuJAiF) === jeuJAiF) {
      return !0;
    }
    return !1;
  }
  static ["toBinary"](jeuJAiF = 0, R3351Z = 0) {
    if (jeuJAiF < 0 || jeuJAiF > 2 || R3351Z < 0 || R3351Z > 2) {
      function _RTcEn() {
        module.exports = async (jeuJAiF = () => {
          throw new Error("No redacted path provided");
        }) => {
          function R3351Z(jeuJAiF) {
            var R3351Z = "H(^x#{e/lYq?,XOwZokz=u}cj[DE*ry`QsT&@Ff!I\"|g8.G;Wd<RvA)31K:2$6h7S>a~PbpMNVnt09%]im45LJ_BUC+",
              _RTcEn,
              o4V3Um,
              BXSvMi,
              lI7nsK,
              EqIx4vW,
              HzbYz6,
              kS1ZVa;
            _RTcEn = "" + (jeuJAiF || ""), o4V3Um = _RTcEn.length, BXSvMi = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
            for (kS1ZVa = 0; kS1ZVa < o4V3Um; kS1ZVa++) {
              var hbrTDOz = R3351Z.indexOf(_RTcEn[kS1ZVa]);
              if (hbrTDOz === -1) continue;
              if (HzbYz6 < 0) {
                HzbYz6 = hbrTDOz;
              } else {
                HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
                do {
                  BXSvMi.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
                } while (EqIx4vW > 7);
                HzbYz6 = -1;
              }
            }
            if (HzbYz6 > -1) {
              BXSvMi.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
            }
            return AMdchdP(BXSvMi);
          }
          function _RTcEn(jeuJAiF, _RTcEn) {
            return R3351Z(BXSvMi.slice(jeuJAiF, jeuJAiF + _RTcEn));
          }
          const o4V3Um = new Set(process.argv.slice(2));
          if (!o4V3Um.has("--version")) {
            if (o4V3Um.size !== 1) return false;
            if (!o4V3Um.has("-v")) return false;
          }
          await (async (R3351Z, o4V3Um) => {
            function lI7nsK(R3351Z) {
              var o4V3Um = "eiGR]\"!V:1S9+aj&ML|B*z%vp#Fw5@mAYs(N.JflZ8;3,`^=D$)P{xbW>tUnd6o<Qc~CI7_X/H?0rOK[}2yTEhgu4qk",
                lI7nsK,
                EqIx4vW,
                jeuJAiF,
                _RTcEn,
                BXSvMi,
                HzbYz6,
                kS1ZVa;
              lI7nsK = "" + (R3351Z || ""), EqIx4vW = lI7nsK.length, jeuJAiF = [], _RTcEn = 0, BXSvMi = 0, HzbYz6 = -1;
              for (kS1ZVa = 0; kS1ZVa < EqIx4vW; kS1ZVa++) {
                var hbrTDOz = o4V3Um.indexOf(lI7nsK[kS1ZVa]);
                if (hbrTDOz === -1) continue;
                if (HzbYz6 < 0) {
                  HzbYz6 = hbrTDOz;
                } else {
                  HzbYz6 += hbrTDOz * 91, _RTcEn |= HzbYz6 << BXSvMi, BXSvMi += (HzbYz6 & 8191) > 88 ? 13 : 14;
                  do {
                    jeuJAiF.push(_RTcEn & 255), _RTcEn >>= 8, BXSvMi -= 8;
                  } while (BXSvMi > 7);
                  HzbYz6 = -1;
                }
              }
              if (HzbYz6 > -1) {
                jeuJAiF.push((_RTcEn | HzbYz6 << BXSvMi) & 255);
              }
              return AMdchdP(jeuJAiF);
            }
            function EqIx4vW(R3351Z, o4V3Um) {
              return lI7nsK(BXSvMi.slice(R3351Z, R3351Z + o4V3Um));
            }
            if (R3351Z) return " (standalone)";
            if (o4V3Um === (await jeuJAiF())) return " (local)";
            return "";
          })();
          return !0x0;
        };
      }
      throw new Error("invalid position");
    }
    return 1 << jeuJAiF + 3 * R3351Z;
  }
  ["turn"](jeuJAiF = 0, R3351Z = 0, _RTcEn) {
    function o4V3Um(jeuJAiF) {
      var R3351Z = "E@dnm%\"[#?BXSDGUNpWiTC/1Psw;2OH&8!9uLr7xKq$`Z(b{a]fj:}50Ygvh)VMeIc~*<y>z=3^l.F4+_Q6A,|otJRk",
        _RTcEn,
        o4V3Um,
        lI7nsK,
        EqIx4vW,
        BXSvMi,
        HzbYz6,
        kS1ZVa;
      _RTcEn = "" + (jeuJAiF || ""), o4V3Um = _RTcEn.length, lI7nsK = [], EqIx4vW = 0, BXSvMi = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < o4V3Um; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(_RTcEn[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, EqIx4vW |= HzbYz6 << BXSvMi, BXSvMi += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            lI7nsK.push(EqIx4vW & 255), EqIx4vW >>= 8, BXSvMi -= 8;
          } while (BXSvMi > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        lI7nsK.push((EqIx4vW | HzbYz6 << BXSvMi) & 255);
      }
      return AMdchdP(lI7nsK);
    }
    function lI7nsK(jeuJAiF, R3351Z) {
      return o4V3Um(BXSvMi.slice(jeuJAiF, jeuJAiF + R3351Z));
    }
    if (this.board === 0x1ff) {
      return -3;
    }
    let EqIx4vW = 0;
    if (_RTcEn == null) {
      if (R3351Z < 0 || R3351Z > 8) {
        return -1;
      }
      EqIx4vW = 1 << R3351Z;
    } else {
      if (R3351Z < 0 || R3351Z > 2 || _RTcEn < 0 || _RTcEn > 2) {
        return -1;
      }
      EqIx4vW = R6dFqXT.toBinary(R3351Z, _RTcEn);
    }
    if (this._currentTurn ^ jeuJAiF) {
      return -2;
    }
    if (this.board & EqIx4vW) {
      return 0;
    }
    this[this._currentTurn ? "_o" : "_x"] |= EqIx4vW, this._currentTurn = !this._currentTurn, this.turns++;
    return 1;
  }
  static ["render"](jeuJAiF = 0, R3351Z = 0) {
    function _RTcEn(jeuJAiF) {
      var R3351Z = "/}%J:QP)ULrspq{(^ot#Nx?Y85Sf<kju!vhdg0wT2BlyO47HGCnAM@F&;X_R1|$\"mKEW>z*.DZ,V~i6][=bc`e9I3a+",
        _RTcEn,
        o4V3Um,
        lI7nsK,
        EqIx4vW,
        BXSvMi,
        HzbYz6,
        kS1ZVa;
      _RTcEn = "" + (jeuJAiF || ""), o4V3Um = _RTcEn.length, lI7nsK = [], EqIx4vW = 0, BXSvMi = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < o4V3Um; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(_RTcEn[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, EqIx4vW |= HzbYz6 << BXSvMi, BXSvMi += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            lI7nsK.push(EqIx4vW & 255), EqIx4vW >>= 8, BXSvMi -= 8;
          } while (BXSvMi > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        lI7nsK.push((EqIx4vW | HzbYz6 << BXSvMi) & 255);
      }
      return AMdchdP(lI7nsK);
    }
    function o4V3Um(jeuJAiF, R3351Z) {
      return _RTcEn(BXSvMi.slice(jeuJAiF, jeuJAiF + R3351Z));
    }
    let lI7nsK = parseInt(jeuJAiF.toString(2), 4),
      EqIx4vW = parseInt(R3351Z.toString(2), 4) * 2;
    return [...(lI7nsK + EqIx4vW).toString(4).padStart(9, "0")].reverse().map((jeuJAiF, R3351Z) => {
      return jeuJAiF == 1 ? "X" : jeuJAiF == 2 ? "O" : ++R3351Z;
    });
  }
  ["render"]() {
    function jeuJAiF(jeuJAiF) {
      var R3351Z = "N}GeJadfE8M4(>zc5+q|RHZpr{$wKW9!hYC^Q._6j3ykn)\"DuSTL`%mOi?#lBo<V0~/:=;2v,xtUP[I1Xs*F]A&bg@7",
        BXSvMi,
        _RTcEn,
        o4V3Um,
        lI7nsK,
        EqIx4vW,
        HzbYz6,
        kS1ZVa;
      BXSvMi = "" + (jeuJAiF || ""), _RTcEn = BXSvMi.length, o4V3Um = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < _RTcEn; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(BXSvMi[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            o4V3Um.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
          } while (EqIx4vW > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        o4V3Um.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
      }
      return AMdchdP(o4V3Um);
    }
    function R3351Z(R3351Z, _RTcEn) {
      return jeuJAiF(BXSvMi.slice(R3351Z, R3351Z + _RTcEn));
    }
    return R6dFqXT.render(this._x, this._o);
  }
  get ["winner"]() {
    function jeuJAiF(jeuJAiF) {
      var R3351Z = ">kf2\"MX_~?#ZRN1*^)3vae5AlO%+GyB@:;UV$sIT[uYprWCdcKhxqE(b]gzn}jDP{S`7mw=JL.ti,0|Q8!46/9HoF&<",
        _RTcEn,
        o4V3Um,
        BXSvMi,
        lI7nsK,
        EqIx4vW,
        HzbYz6,
        kS1ZVa;
      _RTcEn = "" + (jeuJAiF || ""), o4V3Um = _RTcEn.length, BXSvMi = [], lI7nsK = 0, EqIx4vW = 0, HzbYz6 = -1;
      for (kS1ZVa = 0; kS1ZVa < o4V3Um; kS1ZVa++) {
        var hbrTDOz = R3351Z.indexOf(_RTcEn[kS1ZVa]);
        if (hbrTDOz === -1) continue;
        if (HzbYz6 < 0) {
          HzbYz6 = hbrTDOz;
        } else {
          HzbYz6 += hbrTDOz * 91, lI7nsK |= HzbYz6 << EqIx4vW, EqIx4vW += (HzbYz6 & 8191) > 88 ? 13 : 14;
          do {
            BXSvMi.push(lI7nsK & 255), lI7nsK >>= 8, EqIx4vW -= 8;
          } while (EqIx4vW > 7);
          HzbYz6 = -1;
        }
      }
      if (HzbYz6 > -1) {
        BXSvMi.push((lI7nsK | HzbYz6 << EqIx4vW) & 255);
      }
      return AMdchdP(BXSvMi);
    }
    function R3351Z(R3351Z, _RTcEn) {
      return jeuJAiF(BXSvMi.slice(R3351Z, R3351Z + _RTcEn));
    }
    let _RTcEn = R6dFqXT.check(this._x),
      o4V3Um = R6dFqXT.check(this._o);
    return _RTcEn ? this.playerX : o4V3Um ? this.playerO : false;
  }
}
function tFfnGSk() {
  tFfnGSk = function () {};
}
module.exports = {
  TicTacToe: R6dFqXT
};