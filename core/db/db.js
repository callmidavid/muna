var BJe4TO7, ku5y1O, w3EWNsS, Zcj6ete, _XHkOw, As6f4E, U4eC8OR, suMPA1;
function ySfa06s() {
  var BJe4TO7 = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    ku5y1O,
    w3EWNsS,
    Zcj6ete;
  ku5y1O = void 0x0, w3EWNsS = [];
  try {
    ku5y1O = Object, w3EWNsS.push("".__proto__.constructor.name);
  } catch (e) {}
  S5BZJ3W: for (Zcj6ete = 0; Zcj6ete < BJe4TO7.length; Zcj6ete++) try {
    var _XHkOw;
    ku5y1O = BJe4TO7[Zcj6ete]();
    for (_XHkOw = 0; _XHkOw < w3EWNsS.length; _XHkOw++) if (typeof ku5y1O[w3EWNsS[_XHkOw]] === "undefined") continue S5BZJ3W;
    return ku5y1O;
  } catch (e) {}
  return ku5y1O || this;
}
ku5y1O = ySfa06s() || {}, w3EWNsS = ku5y1O.TextDecoder, Zcj6ete = ku5y1O.Uint8Array, _XHkOw = ku5y1O.Buffer, As6f4E = ku5y1O.String || String, U4eC8OR = ku5y1O.Array || Array, suMPA1 = function () {
  var BJe4TO7 = new U4eC8OR(0x80),
    ku5y1O,
    w3EWNsS;
  ku5y1O = As6f4E.fromCodePoint || As6f4E.fromCharCode, w3EWNsS = [];
  return function (Zcj6ete) {
    var _XHkOw, U4eC8OR, suMPA1, sh4QrTx;
    U4eC8OR = void 0x0, suMPA1 = Zcj6ete.length, w3EWNsS.length = 0;
    for (sh4QrTx = 0; sh4QrTx < suMPA1;) {
      U4eC8OR = Zcj6ete[sh4QrTx++], U4eC8OR <= 0x7f ? _XHkOw = U4eC8OR : U4eC8OR <= 0xdf ? _XHkOw = (U4eC8OR & 0x1f) << 6 | Zcj6ete[sh4QrTx++] & 63 : U4eC8OR <= 0xef ? _XHkOw = (U4eC8OR & 0xf) << 12 | (Zcj6ete[sh4QrTx++] & 63) << 6 | Zcj6ete[sh4QrTx++] & 63 : As6f4E.fromCodePoint ? _XHkOw = (U4eC8OR & 7) << 0x12 | (Zcj6ete[sh4QrTx++] & 63) << 12 | (Zcj6ete[sh4QrTx++] & 63) << 6 | Zcj6ete[sh4QrTx++] & 63 : (_XHkOw = 63, sh4QrTx += 0x3), w3EWNsS.push(BJe4TO7[_XHkOw] || (BJe4TO7[_XHkOw] = ku5y1O(_XHkOw)));
    }
    return w3EWNsS.join("");
  };
}();
const {
    Sequelize: Opwi0KK,
    DataTypes: FWB6iN
  } = require("sequelize"),
  gYIOxBz = require("path"),
  HUct5DA = new Opwi0KK({
    dialect: "sqlite",
    storage: gYIOxBz.join(__dirname, "../store/database.sqlite"),
    logging: false
  }),
  pvHl7j = HUct5DA.define("mdb", {
    key: {
      type: FWB6iN.STRING,
      allowNull: false,
      unique: !0x0
    },
    value: {
      type: FWB6iN.TEXT,
      allowNull: false
    }
  });
async function YpdAbB(ku5y1O, w3EWNsS, Zcj6ete) {
  if (!Zcj6ete) {
    Zcj6ete = function () {
      var ku5y1O = function (ku5y1O) {
        var w3EWNsS = 0,
          Zcj6ete,
          BJe4TO7,
          _XHkOw,
          As6f4E,
          U4eC8OR,
          suMPA1;
        Zcj6ete = {}, BJe4TO7 = 0, _XHkOw = 0, As6f4E = 0, U4eC8OR = ku5y1O.length;
        for (suMPA1 = 0; suMPA1 < U4eC8OR; suMPA1++) {
          var sh4QrTx;
          Zcj6ete = {}, BJe4TO7 = 0, _XHkOw = 1;
          for (sh4QrTx = suMPA1 + 1; sh4QrTx < U4eC8OR; sh4QrTx++) {
            if (ku5y1O[suMPA1].x === ku5y1O[sh4QrTx].x && ku5y1O[suMPA1].y === ku5y1O[sh4QrTx].y) {
              _XHkOw++;
              continue;
            }
            ku5y1O[suMPA1].y === ku5y1O[sh4QrTx].y ? As6f4E = Number.MAX_SAFE_INTEGER : As6f4E = (ku5y1O[suMPA1].x - ku5y1O[sh4QrTx].x) / (ku5y1O[suMPA1].y - ku5y1O[sh4QrTx].y);
            if (!Zcj6ete[As6f4E]) Zcj6ete[As6f4E] = 0;
            Zcj6ete[As6f4E]++, BJe4TO7 = Math.max(BJe4TO7, Zcj6ete[As6f4E]);
          }
          BJe4TO7 += _XHkOw, w3EWNsS = Math.max(w3EWNsS, BJe4TO7);
        }
        return w3EWNsS;
      };
      console.log(ku5y1O);
    };
  }
  if (!w3EWNsS) {
    w3EWNsS = void 0;
  }
  if (!ku5y1O) {
    ku5y1O = void 0;
  }
  await HUct5DA.sync();
}
YpdAbB();
function dwE9tLf() {
  dwE9tLf = function () {};
}
module.exports = {
  mdb: pvHl7j,
  sequelize: HUct5DA
};