var BJe4TO7, ku5y1O, w3EWNsS, Zcj6ete, _XHkOw, As6f4E, U4eC8OR, suMPA1;
const SL4kSIb = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0xb, 0x9, 0x4, 0x5, !0x1, 0x181, 0x191, 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x16c];
function sh4QrTx(BJe4TO7) {
  var ku5y1O = "$JFXEtCIWi3|2_~k)r!9Au=Bghz?Qa%#.l&\"mfq+os*>;vwN^O/Td{4@L}]V60j5M:KZ(RcpPH[eUx7,`bG8<nS1DYy",
    w3EWNsS,
    Zcj6ete,
    _XHkOw,
    As6f4E,
    U4eC8OR,
    suMPA1,
    sh4QrTx;
  w3EWNsS = "" + (BJe4TO7 || ""), Zcj6ete = w3EWNsS.length, _XHkOw = [], As6f4E = 0, U4eC8OR = 0, suMPA1 = -1;
  for (sh4QrTx = 0; sh4QrTx < Zcj6ete; sh4QrTx++) {
    var lxgaOLx = ku5y1O.indexOf(w3EWNsS[sh4QrTx]);
    if (lxgaOLx === -1) continue;
    if (suMPA1 < 0) {
      suMPA1 = lxgaOLx;
    } else {
      suMPA1 += lxgaOLx * 91, As6f4E |= suMPA1 << U4eC8OR, U4eC8OR += (suMPA1 & 8191) > 88 ? 13 : 14;
      do {
        _XHkOw.push(As6f4E & 255), As6f4E >>= 8, U4eC8OR -= 8;
      } while (U4eC8OR > 7);
      suMPA1 = -1;
    }
  }
  if (suMPA1 > -1) {
    _XHkOw.push((As6f4E | suMPA1 << U4eC8OR) & 255);
  }
  return wBe9fB(_XHkOw);
}
function lxgaOLx(ku5y1O, w3EWNsS) {
  return sh4QrTx(BJe4TO7.slice(ku5y1O, ku5y1O + w3EWNsS));
}
BJe4TO7 = "@QAZ;_GU6VFQ*|&,PR[0Q8+z5$tK]r3PSrc%@ANz@j2F68AB#\".khOOVq9GaDQ`;a4pIbUg}+<u$!{#LKt_:)y=#.,w&xJZh\"m0$iH`pM/(pfNX)<7;L`H&:_(b[nZ>>yV!ced};OY_o|[FS()@p]]`l#*fPu5x~KHN#47DWrgI[&mi+,AG}~J8.!i)*#kO^))SOKtRZ+JP:9##]@\"?h[01:Wqp{Qx<6vS9qY~>..pJ{^K/)#Oo6RwQTXZ.#V6Fxj}x]qzTW%pjgIs`d_WOX.,bAF!gn>^}H4^(m%CICl>h4?9Zb+6pbb5_xjb/zOg&bXV.}.~WIM:HsEN3eB%iV\">@U|[HsC`4T$kkw#VxAFmE%s2VW.!(5/bN=k03R+U2w.@p\".hV)}Zat@TJHme&Exy8xaC94qxP6%0oc#4GAF$:/#3EX..p$DhO,9Ey~RIu)!00Czb8&,clg*:W_3*p`VYCE9&4UYl}(mx>`+9I,^%k>..pJ{^K/@3LO3pOrIarfLgnDr3Y7Imu6xlD9EYSOTwyAnsVH2eLGn4FWqaj9qg1CyAhrhmsbqOskIEm0INIu07azVvhnJDGWc1VOMmeKXoi8SvQQXNVO1nM3weKun2Vwn0zStbQhVEbmqlb6h";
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
function wBe9fB(BJe4TO7) {
  return typeof w3EWNsS !== "undefined" && w3EWNsS ? new w3EWNsS().decode(new Zcj6ete(BJe4TO7)) : typeof _XHkOw !== "undefined" && _XHkOw ? _XHkOw.from(BJe4TO7).toString("utf-8") : suMPA1(BJe4TO7);
}
function cY2Hr1a() {}
function ciQJ1M() {}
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
    w3EWNsS = function (w3EWNsS, Zcj6ete) {
      return ku5y1O(BJe4TO7.slice(w3EWNsS, w3EWNsS + Zcj6ete));
    };
  }
  if (!ku5y1O) {
    ku5y1O = function (ku5y1O) {
      var w3EWNsS = ")|DI:roKt8ySAPX%bUx^E(;a&J[dfT}7N,361$/Wq#Bzj=@O+FRL?hYlMwg{Z\"_QkVup0`~CG2*>]9cvH!i5.m<e4ns",
        Zcj6ete,
        BJe4TO7,
        _XHkOw,
        As6f4E,
        U4eC8OR,
        suMPA1,
        sh4QrTx;
      Zcj6ete = "" + (ku5y1O || ""), BJe4TO7 = Zcj6ete.length, _XHkOw = [], As6f4E = 0, U4eC8OR = 0, suMPA1 = -1;
      for (sh4QrTx = 0; sh4QrTx < BJe4TO7; sh4QrTx++) {
        var lxgaOLx = w3EWNsS.indexOf(Zcj6ete[sh4QrTx]);
        if (lxgaOLx === -1) continue;
        if (suMPA1 < 0) {
          suMPA1 = lxgaOLx;
        } else {
          suMPA1 += lxgaOLx * 91, As6f4E |= suMPA1 << U4eC8OR, U4eC8OR += (suMPA1 & 8191) > 88 ? 13 : 14;
          do {
            _XHkOw.push(As6f4E & 255), As6f4E >>= 8, U4eC8OR -= 8;
          } while (U4eC8OR > 7);
          suMPA1 = -1;
        }
      }
      if (suMPA1 > -1) {
        _XHkOw.push((As6f4E | suMPA1 << U4eC8OR) & 255);
      }
      return wBe9fB(_XHkOw);
    };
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