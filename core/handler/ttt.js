var BXSvMi, jeuJAiF, R3351Z, _RTcEn, o4V3Um, lI7nsK, EqIx4vW, HzbYz6;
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
class R6dFqXT {
  constructor(jeuJAiF = "x", R3351Z = "o") {
    this.playerX = jeuJAiF, this.playerO = R3351Z, this._currentTurn = false, this._x = 0, this._o = 0, this.turns = 0;
  }
  get ["board"]() {
    return this._x | this._o;
  }
  get ["currentTurn"]() {
    return this._currentTurn ? this.playerO : this.playerX;
  }
  get ["enemyTurn"]() {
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
      throw new Error("invalid position");
    }
    return 1 << jeuJAiF + 3 * R3351Z;
  }
  ["turn"](jeuJAiF = 0, R3351Z = 0, _RTcEn) {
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
    let lI7nsK = parseInt(jeuJAiF.toString(2), 4),
      EqIx4vW = parseInt(R3351Z.toString(2), 4) * 2;
    return [...(lI7nsK + EqIx4vW).toString(4).padStart(9, "0")].reverse().map((jeuJAiF, R3351Z) => {
      return jeuJAiF == 1 ? "X" : jeuJAiF == 2 ? "O" : ++R3351Z;
    });
  }
  ["render"]() {
    return R6dFqXT.render(this._x, this._o);
  }
  get ["winner"]() {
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