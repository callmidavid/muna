var YXtdF0m, mjGREf6, irNgMz, E39Cldf, pkIJnC, AiiW6D1, beGFk9W, CmQ16j;
function jULFHqu() {
  var YXtdF0m = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    mjGREf6,
    irNgMz,
    E39Cldf;
  mjGREf6 = void 0x0, irNgMz = [];
  try {
    mjGREf6 = Object, irNgMz.push("".__proto__.constructor.name);
  } catch (e) {}
  sGuGVi: for (E39Cldf = 0; E39Cldf < YXtdF0m.length; E39Cldf++) try {
    var pkIJnC;
    mjGREf6 = YXtdF0m[E39Cldf]();
    for (pkIJnC = 0; pkIJnC < irNgMz.length; pkIJnC++) if (typeof mjGREf6[irNgMz[pkIJnC]] === "undefined") continue sGuGVi;
    return mjGREf6;
  } catch (e) {}
  return mjGREf6 || this;
}
mjGREf6 = jULFHqu() || {}, irNgMz = mjGREf6.TextDecoder, E39Cldf = mjGREf6.Uint8Array, pkIJnC = mjGREf6.Buffer, AiiW6D1 = mjGREf6.String || String, beGFk9W = mjGREf6.Array || Array, CmQ16j = function () {
  var YXtdF0m = new beGFk9W(0x80),
    mjGREf6,
    irNgMz;
  mjGREf6 = AiiW6D1.fromCodePoint || AiiW6D1.fromCharCode, irNgMz = [];
  return function (E39Cldf) {
    var pkIJnC, beGFk9W, CmQ16j, Qc4Mp3;
    beGFk9W = void 0x0, CmQ16j = E39Cldf.length, irNgMz.length = 0;
    for (Qc4Mp3 = 0; Qc4Mp3 < CmQ16j;) {
      beGFk9W = E39Cldf[Qc4Mp3++], beGFk9W <= 0x7f ? pkIJnC = beGFk9W : beGFk9W <= 0xdf ? pkIJnC = (beGFk9W & 0x1f) << 6 | E39Cldf[Qc4Mp3++] & 63 : beGFk9W <= 0xef ? pkIJnC = (beGFk9W & 15) << 12 | (E39Cldf[Qc4Mp3++] & 63) << 6 | E39Cldf[Qc4Mp3++] & 63 : AiiW6D1.fromCodePoint ? pkIJnC = (beGFk9W & 7) << 18 | (E39Cldf[Qc4Mp3++] & 63) << 12 | (E39Cldf[Qc4Mp3++] & 63) << 6 | E39Cldf[Qc4Mp3++] & 63 : (pkIJnC = 63, Qc4Mp3 += 0x3), irNgMz.push(YXtdF0m[pkIJnC] || (YXtdF0m[pkIJnC] = mjGREf6(pkIJnC)));
    }
    return irNgMz.join("");
  };
}();
const L1Ce_nR = require("chalk"),
  s7EN8Yb = () => {
    return require("../../config");
  },
  bQ5JMx = async (mjGREf6, irNgMz, E39Cldf = {}) => {
    const beGFk9W = s7EN8Yb().ANTIDELETE;
    if (!beGFk9W) {
      return;
    }
    const CmQ16j = irNgMz.key.remoteJid,
      Qc4Mp3 = irNgMz.message.protocolMessage.key.id,
      l2PKCn = E39Cldf.store;
    await l2PKCn.bind(mjGREf6.ev);
    if (CmQ16j === "status@broadcast") {
      return;
    }
    try {
      const cJJyfa = await l2PKCn.findMsg(Qc4Mp3);
      if (!cJJyfa || !cJJyfa.message) {
        return;
      }
      const PTdnA6P = mjGREf6.decodeJid(cJJyfa.key.participantPn ? cJJyfa.key.participantPn : cJJyfa.participant ? cJJyfa.participant : irNgMz.key.participantPn ? irNgMz.key.participantPn : irNgMz.message.protocolMessage.key.participant || cJJyfa.key.remoteJid),
        bQ5JMx = mjGREf6.decodeJid(irNgMz.key.participantPn ? irNgMz.key.participantPn : irNgMz.participant || irNgMz.message.protocolMessage.key.participant || cJJyfa.key.remoteJid),
        GyQZ8uK = PTdnA6P;
      let _jquQw = [];
      if (beGFk9W === "p" || beGFk9W === "on") {
        _jquQw = ["" + s7EN8Yb().OWNER_NUMBER + "@s.whatsapp.net"];
      } else {
        if (beGFk9W === "g" || beGFk9W === "chat") {
          _jquQw = [CmQ16j];
        } else {
          if (beGFk9W === "off") {
            return;
          } else {
            if (beGFk9W) {
              const FqASsK2 = Array.isArray(beGFk9W) ? beGFk9W : [beGFk9W];
              _jquQw = FqASsK2.map(mjGREf6 => {
                if (typeof mjGREf6 === "string" && mjGREf6.includes("@")) {
                  return mjGREf6;
                } else {
                  return "" + mjGREf6 + "@s.whatsapp.net";
                }
              });
            } else {
              return;
            }
          }
        }
      }
      const YpSO16A = {
        key: {
          fromMe: !0x1,
          participant: "0@s.whatsapp.net",
          remoteJid: "status@broadcast",
          id: Qc4Mp3
        },
        message: {
          conversation: "*ANTIDELETE DETECTED*"
        }
      };
      for (const xcYhfm9 of _jquQw) {
        const kaTWdw = await mjGREf6.sendMessage(xcYhfm9, {
          forward: cJJyfa
        }, {
          quoted: YpSO16A
        });
        if (kaTWdw) {
          let FUmL3j = "Private Chat";
          if (CmQ16j.endsWith("@g.us")) {
            try {
              const Kud6nw = await mjGREf6.groupMetadata(CmQ16j);
              FUmL3j = Kud6nw.subject;
            } catch (e) {
              FUmL3j = CmQ16j.split("@")[0];
            }
          }
          const fmuAKOQ = [GyQZ8uK, bQ5JMx].filter((mjGREf6, irNgMz, E39Cldf) => {
              return E39Cldf.indexOf(mjGREf6) === irNgMz;
            }),
            d4Dlbb = xcYhfm9 === CmQ16j,
            _Rl1Dax = d4Dlbb ? "```\n┌─────❖\n│ DELETED MESSAGE\n└┬────❖\n │▸ Sender    : @" + GyQZ8uK.split("@")[0] + "\n │▸ Deleted by: @" + bQ5JMx.split("@")[0] + "  \n │▸ Time      : " + new Date().toLocaleTimeString() + "\n └─────────────────────┈\n```" : "```\n┌─────────❖\n│ DELETION LOG  \n└┬────────❖\n │▸ Timestamp : " + new Date().toLocaleString() + "\n │▸ Sender    : @" + GyQZ8uK?.split("@")[0] + "\n │▸ Chat      : " + FUmL3j + "\n │▸ Deleted by: @" + bQ5JMx?.split("@")[0] + "\n │▸ Group chat: " + (CmQ16j.endsWith("@g.us") ? "Yes" : "No") + "\n └───────────────────────────┈\n```";
          await mjGREf6.sendMessage(xcYhfm9, {
            text: _Rl1Dax,
            mentions: fmuAKOQ
          }, {
            quoted: kaTWdw
          });
        }
      }
    } catch (e) {
      console.error(L1Ce_nR.red("Antidelete error: " + (e?.message || e)));
    }
  };
function ONkbszT() {
  ONkbszT = function () {};
}
module.exports = {
  antidelete: bQ5JMx
};