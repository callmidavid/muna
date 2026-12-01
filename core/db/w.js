var owWzSX, mC0IErf, OtLxarh, x5I7gm, P5ue5B, lSxPBE, ztxCP9, kW9ud3;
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
const {
    getData: RK4Grbm,
    storeData: JtQWND
  } = require("./syncdb"),
  W8fd5qf = {
    getWarn: async function (mC0IErf, OtLxarh) {
      try {
        const lSxPBE = (await RK4Grbm("warnings")) || {};
        return lSxPBE[mC0IErf]?.[OtLxarh] || [];
      } catch (error) {
        return [];
      }
    },
    addWarn: async function (mC0IErf, OtLxarh, x5I7gm = "No reason provided", P5ue5B = null) {
      try {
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
      try {
        const P5ue5B = (await RK4Grbm("warnings")) || {};
        if (P5ue5B[mC0IErf]?.[OtLxarh]) {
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