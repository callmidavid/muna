var owWzSX, mC0IErf, OtLxarh, x5I7gm, P5ue5B, lSxPBE, ztxCP9, kW9ud3;
const hWmnVd = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x9, 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0xa, 0xb, 0xd5, null, 0x98, 0x12f, 0x5, !0x1];
function V3UBd7(owWzSX) {
  var mC0IErf = "P:.O<pBF[fL+j}Y],RG0?K5uI9Xvdlzy&*1D3$=nJM2wSNA6ioHET(qU{@)4;_`mkr!b^>|~t/ZhQCV#s7gWx\"ae8%c",
    OtLxarh,
    x5I7gm,
    P5ue5B,
    lSxPBE,
    ztxCP9,
    kW9ud3,
    V3UBd7;
  OtLxarh = "" + (owWzSX || ""), x5I7gm = OtLxarh.length, P5ue5B = [], lSxPBE = 0, ztxCP9 = 0, kW9ud3 = -1;
  for (V3UBd7 = 0; V3UBd7 < x5I7gm; V3UBd7++) {
    var T94PVP = mC0IErf.indexOf(OtLxarh[V3UBd7]);
    if (T94PVP === -1) continue;
    if (kW9ud3 < 0) {
      kW9ud3 = T94PVP;
    } else {
      kW9ud3 += T94PVP * 91, lSxPBE |= kW9ud3 << ztxCP9, ztxCP9 += (kW9ud3 & 8191) > 88 ? 13 : 14;
      do {
        P5ue5B.push(lSxPBE & 255), lSxPBE >>= 8, ztxCP9 -= 8;
      } while (ztxCP9 > 7);
      kW9ud3 = -1;
    }
  }
  if (kW9ud3 > -1) {
    P5ue5B.push((lSxPBE | kW9ud3 << ztxCP9) & 255);
  }
  return uzwwvK(P5ue5B);
}
function T94PVP(mC0IErf, OtLxarh) {
  return V3UBd7(owWzSX.slice(mC0IErf, mC0IErf + OtLxarh));
}
owWzSX = "3KXuq)+BZZqkA.@jX/R2C%R&QLKZ%Q1ue5cRKjhfk*}NBovLUzBq=y%v^9CQQUC{o#x2|>n5<lO>XE{M4\"O4_nqrjsN>9330(]Z~i1F7(dpQ&9HQ6_kzW;z`3uKanhG]KL$^,[Bt{Ki@/qy~+Fwri[u4G]^CM^97BZo3A%f9*JLZav/&tljyQM^97B/pwV6y~:0q0{NnvRn{XzyU|P;mmBIaD=gv40_95gHQN7Wx@HnK^]59D$yssR4=QYo#v\"H$0Bsb~}EY\"jDy[){!S#0.f}h(E8,L=#0UExG]^CV>Tz=0)$Eu]?CV7X.zN=qwE{l]4&V7oFL?U7xROp7TFmB+<BU}Z/MX?xm/[Ri`L]{S\"zqRlO`{Tz$A>HwY4vk$bTlW}ZSG]b&jQ>MLRzr:]e=U%6K[vVX\"9TTM}@^3Cwsn0F!3Tj2PeLnx28suwXKoIijCiubc4cItPyVQOSZwRmkyNys4QNAgKAuj7LZ5NVgjTbQ6jD9q4sLq1GoQb61v9kwx21PJNXCGHOvQSI7i509BqCkJeXGAJqd2Cz3LI7YCE303nCOV09W";
function B6hy3Y() {
  var owWzSX = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    mC0IErf,
    OtLxarh,
    x5I7gm;
  mC0IErf = void 0x0, OtLxarh = [];
  try {
    mC0IErf = Object, OtLxarh.push("".__proto__.constructor.name);
  } catch (e) {}
  ualDbEP: for (x5I7gm = 0; x5I7gm < owWzSX.length; x5I7gm++) try {
    var P5ue5B;
    mC0IErf = owWzSX[x5I7gm]();
    for (P5ue5B = 0; P5ue5B < OtLxarh.length; P5ue5B++) if (typeof mC0IErf[OtLxarh[P5ue5B]] === "undefined") continue ualDbEP;
    return mC0IErf;
  } catch (e) {}
  return mC0IErf || this;
}
mC0IErf = B6hy3Y() || {}, OtLxarh = mC0IErf.TextDecoder, x5I7gm = mC0IErf.Uint8Array, P5ue5B = mC0IErf.Buffer, lSxPBE = mC0IErf.String || String, ztxCP9 = mC0IErf.Array || Array, kW9ud3 = function () {
  var owWzSX = new ztxCP9(0x80),
    mC0IErf,
    OtLxarh;
  mC0IErf = lSxPBE.fromCodePoint || lSxPBE.fromCharCode, OtLxarh = [];
  return function (x5I7gm) {
    var P5ue5B, ztxCP9, kW9ud3, V3UBd7;
    ztxCP9 = void 0x0, kW9ud3 = x5I7gm.length, OtLxarh.length = 0;
    for (V3UBd7 = 0; V3UBd7 < kW9ud3;) {
      ztxCP9 = x5I7gm[V3UBd7++], ztxCP9 <= 0x7f ? P5ue5B = ztxCP9 : ztxCP9 <= 0xdf ? P5ue5B = (ztxCP9 & 0x1f) << 6 | x5I7gm[V3UBd7++] & 63 : ztxCP9 <= 0xef ? P5ue5B = (ztxCP9 & 0xf) << 12 | (x5I7gm[V3UBd7++] & 63) << 6 | x5I7gm[V3UBd7++] & 63 : lSxPBE.fromCodePoint ? P5ue5B = (ztxCP9 & 7) << 0x12 | (x5I7gm[V3UBd7++] & 63) << 12 | (x5I7gm[V3UBd7++] & 63) << 6 | x5I7gm[V3UBd7++] & 63 : (P5ue5B = 63, V3UBd7 += 0x3), OtLxarh.push(owWzSX[P5ue5B] || (owWzSX[P5ue5B] = mC0IErf(P5ue5B)));
    }
    return OtLxarh.join("");
  };
}();
function uzwwvK(owWzSX) {
  return typeof OtLxarh !== "undefined" && OtLxarh ? new OtLxarh().decode(new x5I7gm(owWzSX)) : typeof P5ue5B !== "undefined" && P5ue5B ? P5ue5B.from(owWzSX).toString("utf-8") : kW9ud3(owWzSX);
}
function Nx9jJR6() {}
function bI0wYln() {}
const {
    getData: RK4Grbm,
    storeData: JtQWND
  } = require("./syncdb"),
  W8fd5qf = {
    getWarn: async function (mC0IErf, OtLxarh) {
      try {
        function x5I7gm(mC0IErf) {
          var OtLxarh = "({$4A^%obS)3j9:;1[`Ba=CksQZ@m\"VEpdiUM5Ix&L6!vlRK?_YOe#rf7t>WNGF<PDw,q/}z~J*c]2n.yXT0+Hu8g|h",
            x5I7gm,
            P5ue5B,
            lSxPBE,
            owWzSX,
            ztxCP9,
            kW9ud3,
            V3UBd7;
          x5I7gm = "" + (mC0IErf || ""), P5ue5B = x5I7gm.length, lSxPBE = [], owWzSX = 0, ztxCP9 = 0, kW9ud3 = -1;
          for (V3UBd7 = 0; V3UBd7 < P5ue5B; V3UBd7++) {
            var T94PVP = OtLxarh.indexOf(x5I7gm[V3UBd7]);
            if (T94PVP === -1) continue;
            if (kW9ud3 < 0) {
              kW9ud3 = T94PVP;
            } else {
              kW9ud3 += T94PVP * 91, owWzSX |= kW9ud3 << ztxCP9, ztxCP9 += (kW9ud3 & 8191) > 88 ? 13 : 14;
              do {
                lSxPBE.push(owWzSX & 255), owWzSX >>= 8, ztxCP9 -= 8;
              } while (ztxCP9 > 7);
              kW9ud3 = -1;
            }
          }
          if (kW9ud3 > -1) {
            lSxPBE.push((owWzSX | kW9ud3 << ztxCP9) & 255);
          }
          return uzwwvK(lSxPBE);
        }
        function P5ue5B(mC0IErf, OtLxarh) {
          return x5I7gm(owWzSX.slice(mC0IErf, mC0IErf + OtLxarh));
        }
        const lSxPBE = (await RK4Grbm("warnings")) || {};
        return lSxPBE[mC0IErf]?.[OtLxarh] || [];
      } catch (error) {
        return [];
      }
    },
    addWarn: async function (mC0IErf, OtLxarh, x5I7gm = "No reason provided", P5ue5B = null) {
      try {
        function lSxPBE(mC0IErf) {
          var OtLxarh = "83n:Iwa7Er#BT=bN}l>\"_Y&]tz0`,Q?Pspx;c{H*/4u!KSi+^(OkA|$DjMdyL<JZmh6o)CXR%vg2WV@9G~Fef.q51[U",
            x5I7gm,
            P5ue5B,
            lSxPBE,
            ztxCP9,
            kW9ud3,
            V3UBd7,
            owWzSX;
          x5I7gm = "" + (mC0IErf || ""), P5ue5B = x5I7gm.length, lSxPBE = [], ztxCP9 = 0, kW9ud3 = 0, V3UBd7 = -1;
          for (owWzSX = 0; owWzSX < P5ue5B; owWzSX++) {
            var T94PVP = OtLxarh.indexOf(x5I7gm[owWzSX]);
            if (T94PVP === -1) continue;
            if (V3UBd7 < 0) {
              V3UBd7 = T94PVP;
            } else {
              V3UBd7 += T94PVP * 91, ztxCP9 |= V3UBd7 << kW9ud3, kW9ud3 += (V3UBd7 & 8191) > 88 ? 13 : 14;
              do {
                lSxPBE.push(ztxCP9 & 255), ztxCP9 >>= 8, kW9ud3 -= 8;
              } while (kW9ud3 > 7);
              V3UBd7 = -1;
            }
          }
          if (V3UBd7 > -1) {
            lSxPBE.push((ztxCP9 | V3UBd7 << kW9ud3) & 255);
          }
          return uzwwvK(lSxPBE);
        }
        function ztxCP9(mC0IErf, OtLxarh) {
          return lSxPBE(owWzSX.slice(mC0IErf, mC0IErf + OtLxarh));
        }
        const kW9ud3 = (await RK4Grbm("warnings")) || {};
        if (!kW9ud3[mC0IErf]) {
          kW9ud3[mC0IErf] = {};
        }
        if (!kW9ud3[mC0IErf][OtLxarh]) {
          kW9ud3[mC0IErf][OtLxarh] = [];
        }
        const V3UBd7 = {
          reason: x5I7gm,
          issuedBy: P5ue5B,
          timestamp: Date.now()
        };
        kW9ud3[mC0IErf][OtLxarh].push(V3UBd7), await JtQWND("warnings", kW9ud3);
        return V3UBd7;
      } catch (error) {
        return null;
      }
    },
    getWcount: async function (owWzSX, mC0IErf) {
      try {
        const OtLxarh = await this.getWarn(owWzSX, mC0IErf);
        return OtLxarh.length;
      } catch (error) {
        return 0;
      }
    },
    resetWarn: async function (mC0IErf, OtLxarh) {
      function x5I7gm() {
        var mC0IErf = function (mC0IErf) {
          var OtLxarh = mC0IErf.length,
            x5I7gm,
            P5ue5B,
            lSxPBE,
            ztxCP9,
            kW9ud3,
            owWzSX,
            V3UBd7,
            T94PVP,
            B6hy3Y,
            uzwwvK;
          if (OtLxarh < 0x2) return 0;
          x5I7gm = Math.max(...mC0IErf), P5ue5B = Math.min(...mC0IErf);
          if (x5I7gm === P5ue5B) return 0;
          lSxPBE = Array(OtLxarh - 1).fill(Number.MAX_SAFE_INTEGER), ztxCP9 = Array(OtLxarh - 1).fill(Number.MIN_SAFE_INTEGER), kW9ud3 = Math.ceil((x5I7gm - P5ue5B) / (OtLxarh - 1)), owWzSX = 0;
          for (V3UBd7 = 0; V3UBd7 < OtLxarh; V3UBd7++) {
            if (mC0IErf[V3UBd7] === P5ue5B || mC0IErf[V3UBd7] === x5I7gm) continue;
            owWzSX = Math.floor((mC0IErf[V3UBd7] - P5ue5B) / kW9ud3), lSxPBE[owWzSX] = Math.min(lSxPBE[owWzSX], mC0IErf[V3UBd7]), ztxCP9[owWzSX] = Math.max(ztxCP9[owWzSX], mC0IErf[V3UBd7]);
          }
          T94PVP = Number.MIN_SAFE_INTEGER, B6hy3Y = P5ue5B;
          for (uzwwvK = 0; uzwwvK < OtLxarh - 1; uzwwvK++) {
            if (lSxPBE[uzwwvK] === Number.MAX_SAFE_INTEGER && ztxCP9[uzwwvK] === Number.MIN_SAFE_INTEGER) continue;
            T94PVP = Math.max(T94PVP, lSxPBE[uzwwvK] - B6hy3Y), B6hy3Y = ztxCP9[uzwwvK];
          }
          T94PVP = Math.max(T94PVP, x5I7gm - B6hy3Y);
          return T94PVP;
        };
        console.log(mC0IErf);
      }
      try {
        const P5ue5B = (await RK4Grbm("warnings")) || {};
        if (P5ue5B[mC0IErf]?.[OtLxarh]) {
          function lSxPBE(mC0IErf) {
            var OtLxarh = "c.z3wpY#!\"=HjvURQinGlN[qZeT]LW/1oC20;KhdxbAB@:Iy&*5m<+^4?>8(F}a,tuVf6D%_7$kS)O`Xr{g~EMJ9s|P",
              x5I7gm,
              P5ue5B,
              lSxPBE,
              ztxCP9,
              kW9ud3,
              owWzSX,
              V3UBd7;
            x5I7gm = "" + (mC0IErf || ""), P5ue5B = x5I7gm.length, lSxPBE = [], ztxCP9 = 0, kW9ud3 = 0, owWzSX = -1;
            for (V3UBd7 = 0; V3UBd7 < P5ue5B; V3UBd7++) {
              var T94PVP = OtLxarh.indexOf(x5I7gm[V3UBd7]);
              if (T94PVP === -1) continue;
              if (owWzSX < 0) {
                owWzSX = T94PVP;
              } else {
                owWzSX += T94PVP * 91, ztxCP9 |= owWzSX << kW9ud3, kW9ud3 += (owWzSX & 8191) > 88 ? 13 : 14;
                do {
                  lSxPBE.push(ztxCP9 & 255), ztxCP9 >>= 8, kW9ud3 -= 8;
                } while (kW9ud3 > 7);
                owWzSX = -1;
              }
            }
            if (owWzSX > -1) {
              lSxPBE.push((ztxCP9 | owWzSX << kW9ud3) & 255);
            }
            return uzwwvK(lSxPBE);
          }
          function ztxCP9(mC0IErf, OtLxarh) {
            return lSxPBE(owWzSX.slice(mC0IErf, mC0IErf + OtLxarh));
          }
          const kW9ud3 = P5ue5B[mC0IErf][OtLxarh].length;
          delete P5ue5B[mC0IErf][OtLxarh];
          if (Object.keys(P5ue5B[mC0IErf]).length === 0) {
            delete P5ue5B[mC0IErf];
          }
          await JtQWND("warnings", P5ue5B);
          return kW9ud3 > 0;
        }
        return false;
      } catch (error) {
        return false;
      }
    },
    getAllWarn: async function () {
      try {
        function mC0IErf(mC0IErf) {
          var OtLxarh = "lP!B6?Kr(Ii%fvFg]5.qTC|R{*9pQ3m$tSs~k8c`Y\"<L:#u0UOwaA)G[+W4E,^e=_}bJzn@D>XV7/hM2H&Ndx1Zoyj;",
            owWzSX,
            x5I7gm,
            P5ue5B,
            lSxPBE,
            ztxCP9,
            kW9ud3,
            V3UBd7;
          owWzSX = "" + (mC0IErf || ""), x5I7gm = owWzSX.length, P5ue5B = [], lSxPBE = 0, ztxCP9 = 0, kW9ud3 = -1;
          for (V3UBd7 = 0; V3UBd7 < x5I7gm; V3UBd7++) {
            var T94PVP = OtLxarh.indexOf(owWzSX[V3UBd7]);
            if (T94PVP === -1) continue;
            if (kW9ud3 < 0) {
              kW9ud3 = T94PVP;
            } else {
              kW9ud3 += T94PVP * 91, lSxPBE |= kW9ud3 << ztxCP9, ztxCP9 += (kW9ud3 & 8191) > 88 ? 13 : 14;
              do {
                P5ue5B.push(lSxPBE & 255), lSxPBE >>= 8, ztxCP9 -= 8;
              } while (ztxCP9 > 7);
              kW9ud3 = -1;
            }
          }
          if (kW9ud3 > -1) {
            P5ue5B.push((lSxPBE | kW9ud3 << ztxCP9) & 255);
          }
          return uzwwvK(P5ue5B);
        }
        function OtLxarh(OtLxarh, x5I7gm) {
          return mC0IErf(owWzSX.slice(OtLxarh, OtLxarh + x5I7gm));
        }
        return (await RK4Grbm("warnings")) || {};
      } catch (error) {
        return {};
      }
    }
  };
function QBHpu3() {
  QBHpu3 = function () {};
}
module.exports = W8fd5qf;