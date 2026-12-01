var hQTXZtX, tSXqyg, FQqnspK, cq0T8_x, wYDHE7, _vMskgC, dhQdLhN, ng4E8y;
function nzvdY8Z() {
  var hQTXZtX = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    tSXqyg,
    FQqnspK,
    cq0T8_x;
  tSXqyg = void 0x0, FQqnspK = [];
  try {
    tSXqyg = Object, FQqnspK.push("".__proto__.constructor.name);
  } catch (e) {}
  Wj6gwCN: for (cq0T8_x = 0; cq0T8_x < hQTXZtX.length; cq0T8_x++) try {
    var wYDHE7;
    tSXqyg = hQTXZtX[cq0T8_x]();
    for (wYDHE7 = 0; wYDHE7 < FQqnspK.length; wYDHE7++) if (typeof tSXqyg[FQqnspK[wYDHE7]] === "undefined") continue Wj6gwCN;
    return tSXqyg;
  } catch (e) {}
  return tSXqyg || this;
}
tSXqyg = nzvdY8Z() || {}, FQqnspK = tSXqyg.TextDecoder, cq0T8_x = tSXqyg.Uint8Array, wYDHE7 = tSXqyg.Buffer, _vMskgC = tSXqyg.String || String, dhQdLhN = tSXqyg.Array || Array, ng4E8y = function () {
  var hQTXZtX = new dhQdLhN(0x80),
    tSXqyg,
    FQqnspK;
  tSXqyg = _vMskgC.fromCodePoint || _vMskgC.fromCharCode, FQqnspK = [];
  return function (cq0T8_x) {
    var wYDHE7, dhQdLhN, ng4E8y, eDXNJr;
    dhQdLhN = void 0x0, ng4E8y = cq0T8_x.length, FQqnspK.length = 0;
    for (eDXNJr = 0; eDXNJr < ng4E8y;) {
      dhQdLhN = cq0T8_x[eDXNJr++], dhQdLhN <= 0x7f ? wYDHE7 = dhQdLhN : dhQdLhN <= 0xdf ? wYDHE7 = (dhQdLhN & 0x1f) << 6 | cq0T8_x[eDXNJr++] & 63 : dhQdLhN <= 0xef ? wYDHE7 = (dhQdLhN & 0xf) << 12 | (cq0T8_x[eDXNJr++] & 63) << 6 | cq0T8_x[eDXNJr++] & 63 : _vMskgC.fromCodePoint ? wYDHE7 = (dhQdLhN & 7) << 0x12 | (cq0T8_x[eDXNJr++] & 63) << 12 | (cq0T8_x[eDXNJr++] & 63) << 6 | cq0T8_x[eDXNJr++] & 63 : (wYDHE7 = 63, eDXNJr += 0x3), FQqnspK.push(hQTXZtX[wYDHE7] || (hQTXZtX[wYDHE7] = tSXqyg(wYDHE7)));
    }
    return FQqnspK.join("");
  };
}();
const {
  mdb: k9y7gP
} = require("./db");
async function GGTj1yf(tSXqyg, FQqnspK) {
  try {
    await k9y7gP.upsert({
      key: tSXqyg,
      value: JSON.stringify(FQqnspK)
    });
    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}
async function MTWQkx(tSXqyg) {
  try {
    const wYDHE7 = await k9y7gP.findOne({
      where: {
        key: tSXqyg
      }
    });
    if (!wYDHE7) {
      return null;
    }
    let _vMskgC = wYDHE7.value;
    while (typeof _vMskgC === "string") try {
      _vMskgC = JSON.parse(_vMskgC);
    } catch {
      break;
    }
    return _vMskgC;
  } catch (e) {
    console.log(e);
    return false;
  }
}
async function v_WLyfQ() {
  try {
    const cq0T8_x = await k9y7gP.findAll();
    return cq0T8_x.map(tSXqyg => {
      let wYDHE7 = tSXqyg.value;
      while (typeof wYDHE7 === "string") try {
        wYDHE7 = JSON.parse(wYDHE7);
      } catch {
        break;
      }
      return {
        key: tSXqyg.key,
        value: wYDHE7
      };
    });
  } catch (e) {
    console.log(e);
    return false;
  }
}
async function IRsQb8(tSXqyg) {
  try {
    await k9y7gP.destroy({
      where: {
        key: tSXqyg
      }
    });
    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}
function rLLanOj() {
  rLLanOj = function () {};
}
module.exports = {
  storeData: GGTj1yf,
  getData: MTWQkx,
  getAllData: v_WLyfQ,
  deleteData: IRsQb8
};