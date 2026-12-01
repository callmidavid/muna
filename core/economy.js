var WpH7vP, q3WMle, ZRPjrR, WfkgqO, rBJHQX, gHDWuZl, PkPmp1, lrejecv;
function _goQuwC() {
  var WpH7vP = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    q3WMle,
    ZRPjrR,
    WfkgqO;
  q3WMle = void 0x0, ZRPjrR = [];
  try {
    q3WMle = Object, ZRPjrR.push("".__proto__.constructor.name);
  } catch (e) {}
  vYvtWF: for (WfkgqO = 0; WfkgqO < WpH7vP.length; WfkgqO++) try {
    var rBJHQX;
    q3WMle = WpH7vP[WfkgqO]();
    for (rBJHQX = 0; rBJHQX < ZRPjrR.length; rBJHQX++) if (typeof q3WMle[ZRPjrR[rBJHQX]] === "undefined") continue vYvtWF;
    return q3WMle;
  } catch (e) {}
  return q3WMle || this;
}
q3WMle = _goQuwC() || {}, ZRPjrR = q3WMle.TextDecoder, WfkgqO = q3WMle.Uint8Array, rBJHQX = q3WMle.Buffer, gHDWuZl = q3WMle.String || String, PkPmp1 = q3WMle.Array || Array, lrejecv = function () {
  var WpH7vP = new PkPmp1(0x80),
    q3WMle,
    ZRPjrR;
  q3WMle = gHDWuZl.fromCodePoint || gHDWuZl.fromCharCode, ZRPjrR = [];
  return function (WfkgqO) {
    var rBJHQX, PkPmp1, lrejecv, YH4vLhi;
    PkPmp1 = void 0x0, lrejecv = WfkgqO.length, ZRPjrR.length = 0;
    for (YH4vLhi = 0; YH4vLhi < lrejecv;) {
      PkPmp1 = WfkgqO[YH4vLhi++], PkPmp1 <= 0x7f ? rBJHQX = PkPmp1 : PkPmp1 <= 0xdf ? rBJHQX = (PkPmp1 & 0x1f) << 6 | WfkgqO[YH4vLhi++] & 63 : PkPmp1 <= 0xef ? rBJHQX = (PkPmp1 & 15) << 12 | (WfkgqO[YH4vLhi++] & 63) << 6 | WfkgqO[YH4vLhi++] & 63 : gHDWuZl.fromCodePoint ? rBJHQX = (PkPmp1 & 7) << 0x12 | (WfkgqO[YH4vLhi++] & 63) << 12 | (WfkgqO[YH4vLhi++] & 63) << 6 | WfkgqO[YH4vLhi++] & 63 : (rBJHQX = 63, YH4vLhi += 0x3), ZRPjrR.push(WpH7vP[rBJHQX] || (WpH7vP[rBJHQX] = q3WMle(rBJHQX)));
    }
    return ZRPjrR.join("");
  };
}();
const QA56H4e = require("mongoose"),
  qqVx6T = new QA56H4e.Schema({
    userID: {
      type: String,
      required: true
    },
    guildID: {
      type: String,
      required: true
    },
    wallet: {
      type: Number,
      default: 0
    },
    bank: {
      type: Number,
      default: 0
    },
    bankCapacity: {
      type: Number,
      default: 0x9c4
    },
    inventory: {
      type: Array,
      default: []
    },
    daily: {
      type: Number,
      default: 0
    },
    work: {
      type: Number,
      default: 0
    },
    rob: {
      type: Number,
      default: 0
    },
    crime: {
      type: Number,
      default: 0
    },
    slots: {
      type: Number,
      default: 0
    },
    beg: {
      type: Number,
      default: 0
    },
    hunt: {
      type: Number,
      default: 0
    },
    mine: {
      type: Number,
      default: 0
    },
    fish: {
      type: Number,
      default: 0
    },
    dailyStreak: {
      type: Number,
      default: 0
    },
    loan: {
      type: Object,
      default: {
        amount: 0,
        lastTaken: 0
      }
    }
  });
function pcd1Jx() {
  pcd1Jx = function () {};
}
module.exports = QA56H4e.models.EconomyUser || QA56H4e.model("EconomyUser", qqVx6T);