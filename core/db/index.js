var uWUK2q, cCRv6r, cPHQFb, EGCNg3u, NgrVZR, ohdbOtb, eNZ3Bm, sPM_7pb;
function glJ72vA() {
  var uWUK2q = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    cCRv6r,
    cPHQFb,
    EGCNg3u;
  cCRv6r = void 0x0, cPHQFb = [];
  try {
    cCRv6r = Object, cPHQFb.push("".__proto__.constructor.name);
  } catch (e) {}
  ejFZg9: for (EGCNg3u = 0; EGCNg3u < uWUK2q.length; EGCNg3u++) try {
    var NgrVZR;
    cCRv6r = uWUK2q[EGCNg3u]();
    for (NgrVZR = 0; NgrVZR < cPHQFb.length; NgrVZR++) if (typeof cCRv6r[cPHQFb[NgrVZR]] === "undefined") continue ejFZg9;
    return cCRv6r;
  } catch (e) {}
  return cCRv6r || this;
}
cCRv6r = glJ72vA() || {}, cPHQFb = cCRv6r.TextDecoder, EGCNg3u = cCRv6r.Uint8Array, NgrVZR = cCRv6r.Buffer, ohdbOtb = cCRv6r.String || String, eNZ3Bm = cCRv6r.Array || Array, sPM_7pb = function () {
  var uWUK2q = new eNZ3Bm(0x80),
    cCRv6r,
    cPHQFb;
  cCRv6r = ohdbOtb.fromCodePoint || ohdbOtb.fromCharCode, cPHQFb = [];
  return function (EGCNg3u) {
    var NgrVZR, eNZ3Bm, sPM_7pb, aMLNEEJ;
    eNZ3Bm = void 0x0, sPM_7pb = EGCNg3u.length, cPHQFb.length = 0;
    for (aMLNEEJ = 0; aMLNEEJ < sPM_7pb;) {
      eNZ3Bm = EGCNg3u[aMLNEEJ++], eNZ3Bm <= 0x7f ? NgrVZR = eNZ3Bm : eNZ3Bm <= 0xdf ? NgrVZR = (eNZ3Bm & 0x1f) << 6 | EGCNg3u[aMLNEEJ++] & 63 : eNZ3Bm <= 0xef ? NgrVZR = (eNZ3Bm & 0xf) << 12 | (EGCNg3u[aMLNEEJ++] & 63) << 6 | EGCNg3u[aMLNEEJ++] & 63 : ohdbOtb.fromCodePoint ? NgrVZR = (eNZ3Bm & 7) << 0x12 | (EGCNg3u[aMLNEEJ++] & 63) << 12 | (EGCNg3u[aMLNEEJ++] & 63) << 6 | EGCNg3u[aMLNEEJ++] & 63 : (NgrVZR = 63, aMLNEEJ += 0x3), cPHQFb.push(uWUK2q[NgrVZR] || (uWUK2q[NgrVZR] = cCRv6r(NgrVZR)));
    }
    return cPHQFb.join("");
  };
}();
const {
    initializeStore: PyiWyfa,
    getStore: BuuuPV
  } = require("./sql_init"),
  fEZsHC = require("./sql"),
  {
    mdb: w6x3Hg,
    sequelize: TYKwrbC
  } = require("./db"),
  {
    storeData: ZrwVxx,
    getData: rY_2jCS,
    getAllData: EM8FK39,
    deleteData: VlIaV5h
  } = require("./syncdb"),
  id7ltj = require("./w");
function klKGCV() {
  klKGCV = function () {};
}
module.exports = {
  initializeStore: PyiWyfa,
  getStore: BuuuPV,
  sql_store: fEZsHC,
  mdb: w6x3Hg,
  sequelize: TYKwrbC,
  storeData: ZrwVxx,
  getData: rY_2jCS,
  getAllData: EM8FK39,
  deleteData: VlIaV5h,
  warn: id7ltj
};