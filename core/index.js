var eB6tKA, OaqKBKe, V8lTZYC, BQg_TU9, uDIREHn, BmCmOU, q4vQmcC, Jx9kUIT, xuwa8C;
function hf8kO7D() {
  var eB6tKA = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    OaqKBKe,
    V8lTZYC,
    BQg_TU9;
  OaqKBKe = void 0x0, V8lTZYC = [];
  try {
    OaqKBKe = Object, V8lTZYC.push("".__proto__.constructor.name);
  } catch (e) {}
  uyWZSV_: for (BQg_TU9 = 0; BQg_TU9 < eB6tKA.length; BQg_TU9++) try {
    var uDIREHn;
    OaqKBKe = eB6tKA[BQg_TU9]();
    for (uDIREHn = 0; uDIREHn < V8lTZYC.length; uDIREHn++) if (typeof OaqKBKe[V8lTZYC[uDIREHn]] === "undefined") continue uyWZSV_;
    return OaqKBKe;
  } catch (e) {}
  return OaqKBKe || this;
}
OaqKBKe = hf8kO7D() || {}, V8lTZYC = OaqKBKe.TextDecoder, BQg_TU9 = OaqKBKe.Uint8Array, uDIREHn = OaqKBKe.Buffer, BmCmOU = OaqKBKe.String || String, q4vQmcC = OaqKBKe.Array || Array, Jx9kUIT = function () {
  var eB6tKA = new q4vQmcC(0x80),
    OaqKBKe,
    V8lTZYC;
  OaqKBKe = BmCmOU.fromCodePoint || BmCmOU.fromCharCode, V8lTZYC = [];
  return function (BQg_TU9) {
    var uDIREHn, q4vQmcC, Jx9kUIT, xuwa8C;
    q4vQmcC = void 0x0, Jx9kUIT = BQg_TU9.length, V8lTZYC.length = 0;
    for (xuwa8C = 0; xuwa8C < Jx9kUIT;) {
      q4vQmcC = BQg_TU9[xuwa8C++], q4vQmcC <= 0x7f ? uDIREHn = q4vQmcC : q4vQmcC <= 0xdf ? uDIREHn = (q4vQmcC & 0x1f) << 6 | BQg_TU9[xuwa8C++] & 63 : q4vQmcC <= 0xef ? uDIREHn = (q4vQmcC & 0xf) << 12 | (BQg_TU9[xuwa8C++] & 63) << 6 | BQg_TU9[xuwa8C++] & 63 : BmCmOU.fromCodePoint ? uDIREHn = (q4vQmcC & 7) << 0x12 | (BQg_TU9[xuwa8C++] & 63) << 12 | (BQg_TU9[xuwa8C++] & 63) << 6 | BQg_TU9[xuwa8C++] & 63 : (uDIREHn = 63, xuwa8C += 0x3), V8lTZYC.push(eB6tKA[uDIREHn] || (eB6tKA[uDIREHn] = OaqKBKe(uDIREHn)));
    }
    return V8lTZYC.join("");
  };
}();
const wuPwLl = require("fs"),
  Q0dHn2 = require("path"),
  kQHcjk = Q0dHn2.join(__dirname),
  a1PGRZb = {};
xuwa8C = Q0dHn2.join(__dirname, "bin");
if (!wuPwLl.existsSync(xuwa8C)) {
  wuPwLl.mkdirSync(xuwa8C, {
    recursive: !0x0
  });
}
global.bin = Q0dHn2.join(__dirname, "bin"), global.strd = Q0dHn2.join(__dirname, "store");
const ojrXZ_S = Q0dHn2.join(__dirname, "..", "config.js");
a1PGRZb.config = () => {
  return require(ojrXZ_S);
};
function z5kNgS7(OaqKBKe, V8lTZYC, BQg_TU9) {
  if (!BQg_TU9) {
    BQg_TU9 = void 0;
  }
  if (!V8lTZYC) {
    V8lTZYC = void 0;
  }
  const uDIREHn = wuPwLl.readdirSync(OaqKBKe);
  uDIREHn.forEach(V8lTZYC => {
    const BmCmOU = Q0dHn2.join(OaqKBKe, V8lTZYC),
      q4vQmcC = wuPwLl.statSync(BmCmOU);
    if (q4vQmcC.isDirectory()) {
      z5kNgS7(BmCmOU);
    } else {
      if (q4vQmcC.isFile() && Q0dHn2.extname(V8lTZYC) === ".js" && V8lTZYC !== "index.js") {
        const lMW26uR = require(BmCmOU);
        if (typeof lMW26uR === "object") {
          for (const kQHcjk in lMW26uR) a1PGRZb[kQHcjk] = lMW26uR[kQHcjk];
        } else {
          const ojrXZ_S = Q0dHn2.basename(V8lTZYC, ".js");
          a1PGRZb[ojrXZ_S] = lMW26uR;
        }
      }
    }
  });
}
z5kNgS7(kQHcjk);
function Vugr5v_() {
  Vugr5v_ = function () {};
}
module.exports = a1PGRZb;