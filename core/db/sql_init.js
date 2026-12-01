var OOdx0No, ZxAv9l, img9y53, lwVPGP, KUTHvm, xxuCSDu, IDwRa7, l7XrvS;
function PfLOi8_() {
  var OOdx0No = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    ZxAv9l,
    img9y53,
    lwVPGP;
  ZxAv9l = void 0x0, img9y53 = [];
  try {
    ZxAv9l = Object, img9y53.push("".__proto__.constructor.name);
  } catch (e) {}
  vxrwdX: for (lwVPGP = 0; lwVPGP < OOdx0No.length; lwVPGP++) try {
    var KUTHvm;
    ZxAv9l = OOdx0No[lwVPGP]();
    for (KUTHvm = 0; KUTHvm < img9y53.length; KUTHvm++) if (typeof ZxAv9l[img9y53[KUTHvm]] === "undefined") continue vxrwdX;
    return ZxAv9l;
  } catch (e) {}
  return ZxAv9l || this;
}
ZxAv9l = PfLOi8_() || {}, img9y53 = ZxAv9l.TextDecoder, lwVPGP = ZxAv9l.Uint8Array, KUTHvm = ZxAv9l.Buffer, xxuCSDu = ZxAv9l.String || String, IDwRa7 = ZxAv9l.Array || Array, l7XrvS = function () {
  var OOdx0No = new IDwRa7(0x80),
    ZxAv9l,
    img9y53;
  ZxAv9l = xxuCSDu.fromCodePoint || xxuCSDu.fromCharCode, img9y53 = [];
  return function (lwVPGP) {
    var KUTHvm, IDwRa7, l7XrvS, jAPPqq;
    IDwRa7 = void 0x0, l7XrvS = lwVPGP.length, img9y53.length = 0;
    for (jAPPqq = 0; jAPPqq < l7XrvS;) {
      IDwRa7 = lwVPGP[jAPPqq++], IDwRa7 <= 0x7f ? KUTHvm = IDwRa7 : IDwRa7 <= 0xdf ? KUTHvm = (IDwRa7 & 0x1f) << 6 | lwVPGP[jAPPqq++] & 63 : IDwRa7 <= 239 ? KUTHvm = (IDwRa7 & 15) << 12 | (lwVPGP[jAPPqq++] & 63) << 6 | lwVPGP[jAPPqq++] & 63 : xxuCSDu.fromCodePoint ? KUTHvm = (IDwRa7 & 7) << 0x12 | (lwVPGP[jAPPqq++] & 63) << 12 | (lwVPGP[jAPPqq++] & 63) << 6 | lwVPGP[jAPPqq++] & 63 : (KUTHvm = 63, jAPPqq += 0x3), img9y53.push(OOdx0No[KUTHvm] || (OOdx0No[KUTHvm] = ZxAv9l(KUTHvm)));
    }
    return img9y53.join("");
  };
}();
const aSjlT8 = require("./sql");
let zZNMcF = null,
  FIkvTKx = false;
const FGm6kI = async () => {
    if (zZNMcF) {
      return zZNMcF;
    }
    if (FIkvTKx) {
      return new Promise(ZxAv9l => {
        const img9y53 = setInterval(() => {
          if (zZNMcF) {
            clearInterval(img9y53), ZxAv9l(zZNMcF);
          }
        }, 0x64);
      });
    }
    FIkvTKx = !0x0;
    try {
      zZNMcF = new aSjlT8(), await zZNMcF.initialize(), global.store = {
        chatHistory: zZNMcF.chatHistory.bind(zZNMcF),
        findMsg: zZNMcF.findMsg.bind(zZNMcF),
        loadMessage: zZNMcF.loadMessage.bind(zZNMcF),
        writeMessage: zZNMcF.writeMessage.bind(zZNMcF),
        getname: zZNMcF.getname.bind(zZNMcF),
        checkStr: zZNMcF.checkStr.bind(zZNMcF),
        dbhealth: zZNMcF.dbhealth.bind(zZNMcF),
        clearOld: zZNMcF.clearOld.bind(zZNMcF),
        bind: zZNMcF.bind.bind(zZNMcF),
        close: zZNMcF.close.bind(zZNMcF)
      }, global.store.getMessage = async ZxAv9l => {
        try {
          if (global.store?.loadMessage) {
            const l7XrvS = await global.store.loadMessage(ZxAv9l.remoteJid, ZxAv9l.id);
            return l7XrvS?.message;
          }
        } catch (e) {
          console.error("getMessage error:", e);
        }
      };
      return zZNMcF;
    } finally {
      FIkvTKx = false;
    }
  },
  Kp7NO7 = () => {
    if (!zZNMcF) {
      throw new Error("Store not initialized. Call initializeStore() first");
    }
    return zZNMcF;
  };
function RtN2Ju() {
  RtN2Ju = function () {};
}
module.exports = {
  initializeStore: FGm6kI,
  getStore: Kp7NO7
};