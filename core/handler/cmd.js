var IUNLvJ, X0dzqbD, rk2d0X, nTJ7j3d, ZVzRJhw, y76Eir6, diVHLk1, OJFRhZ;
function WElMYxU() {
  var IUNLvJ = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    X0dzqbD,
    rk2d0X,
    nTJ7j3d;
  X0dzqbD = void 0x0, rk2d0X = [];
  try {
    X0dzqbD = Object, rk2d0X.push("".__proto__.constructor.name);
  } catch (e) {}
  tnoYQ5D: for (nTJ7j3d = 0; nTJ7j3d < IUNLvJ.length; nTJ7j3d++) try {
    var ZVzRJhw;
    X0dzqbD = IUNLvJ[nTJ7j3d]();
    for (ZVzRJhw = 0; ZVzRJhw < rk2d0X.length; ZVzRJhw++) if (typeof X0dzqbD[rk2d0X[ZVzRJhw]] === "undefined") continue tnoYQ5D;
    return X0dzqbD;
  } catch (e) {}
  return X0dzqbD || this;
}
X0dzqbD = WElMYxU() || {}, rk2d0X = X0dzqbD.TextDecoder, nTJ7j3d = X0dzqbD.Uint8Array, ZVzRJhw = X0dzqbD.Buffer, y76Eir6 = X0dzqbD.String || String, diVHLk1 = X0dzqbD.Array || Array, OJFRhZ = function () {
  var IUNLvJ = new diVHLk1(0x80),
    X0dzqbD,
    rk2d0X;
  X0dzqbD = y76Eir6.fromCodePoint || y76Eir6.fromCharCode, rk2d0X = [];
  return function (nTJ7j3d) {
    var ZVzRJhw, diVHLk1, OJFRhZ, ExaRLW;
    diVHLk1 = void 0x0, OJFRhZ = nTJ7j3d.length, rk2d0X.length = 0;
    for (ExaRLW = 0; ExaRLW < OJFRhZ;) {
      diVHLk1 = nTJ7j3d[ExaRLW++], diVHLk1 <= 0x7f ? ZVzRJhw = diVHLk1 : diVHLk1 <= 0xdf ? ZVzRJhw = (diVHLk1 & 0x1f) << 6 | nTJ7j3d[ExaRLW++] & 63 : diVHLk1 <= 0xef ? ZVzRJhw = (diVHLk1 & 15) << 12 | (nTJ7j3d[ExaRLW++] & 63) << 6 | nTJ7j3d[ExaRLW++] & 63 : y76Eir6.fromCodePoint ? ZVzRJhw = (diVHLk1 & 7) << 18 | (nTJ7j3d[ExaRLW++] & 63) << 12 | (nTJ7j3d[ExaRLW++] & 63) << 6 | nTJ7j3d[ExaRLW++] & 63 : (ZVzRJhw = 63, ExaRLW += 3), rk2d0X.push(IUNLvJ[ZVzRJhw] || (IUNLvJ[ZVzRJhw] = X0dzqbD(ZVzRJhw)));
    }
    return rk2d0X.join("");
  };
}();
const gYq00V = () => {
    return require("../../config");
  },
  {
    getData: yMsHAd
  } = require("../db"),
  Mqz3f3 = gYq00V().OWNER_NUMBER,
  MaPBAs = "" + Mqz3f3 + "@s.whatsapp.net",
  B0Y4Dy = (gYq00V().WORKTYPE && gYq00V().WORKTYPE.toLowerCase().trim()) == "public" ? "public" : "private",
  wN55SCk = new Map();
let X8g8rEr = 0;
const AcSex6b = X0dzqbD => {
    const ZVzRJhw = Date.now();
    if (wN55SCk.size > 0 && ZVzRJhw - X8g8rEr < 0x7530) {
      return;
    }
    wN55SCk.clear();
    for (const diVHLk1 of X0dzqbD) {
      if (!diVHLk1.cmd) {
        continue;
      }
      const fFhdy8 = diVHLk1.cmd.split("|").map(X0dzqbD => {
        return X0dzqbD.trim().toLowerCase();
      });
      for (const WElMYxU of fFhdy8) {
        wN55SCk.set(WElMYxU, diVHLk1);
      }
    }
    X8g8rEr = ZVzRJhw;
  },
  SFQALDv = async (X0dzqbD, rk2d0X, nTJ7j3d, ZVzRJhw, y76Eir6, diVHLk1) => {
    const fFhdy8 = X0dzqbD.body.toLowerCase().split(" ")[0];
    AcSex6b(diVHLk1);
    const WElMYxU = wN55SCk.get(fFhdy8) || (ZVzRJhw ? null : diVHLk1.find(X0dzqbD => {
      if (!X0dzqbD.cmd) {
        return false;
      }
      return X0dzqbD.DismissPrefix && fFhdy8 === X0dzqbD.cmd.split("|")[0].trim().toLowerCase();
    }));
    if (!WElMYxU || ZVzRJhw && !WElMYxU.DismissPrefix) {
      return false;
    }
    if (B0Y4Dy === "public" && !X0dzqbD.isCreator && !X0dzqbD.isSudo) {
      const oE_Vq1 = await yMsHAd("ignored");
      if (Array.isArray(oE_Vq1) && oE_Vq1.includes(X0dzqbD.chat)) {
        return false;
      }
    }
    if (Cruykfa() === "yes" && !X0dzqbD.isCreator && !X0dzqbD.isSudo) {
      const X8g8rEr = (await yMsHAd("permit_cmd")) || [];
      let SFQALDv = false;
      if (Array.isArray(X8g8rEr)) {
        SFQALDv = X8g8rEr.some(rk2d0X => {
          return rk2d0X.chatJid === X0dzqbD.chat && (rk2d0X.cmdType && rk2d0X.cmdType === WElMYxU?.type || rk2d0X.cmd && rk2d0X.cmd === fFhdy8);
        });
      }
      if (!SFQALDv) {
        return false;
      }
    }
    if (WElMYxU.adminOnly && X0dzqbD.isGroup && !X0dzqbD.isAdmin) {
      return await X0dzqbD.send("_Admin only command_");
    }
    if (WElMYxU.pm && X0dzqbD.isGroup) {
      return await X0dzqbD.send("_Pm only command_");
    }
    if (WElMYxU.gc && !X0dzqbD.isGroup) {
      return await X0dzqbD.send("_Group Only Command.._");
    }
    if (!WElMYxU.cmd && !WElMYxU.on) {
      return false;
    }
    if (WElMYxU.fromMe === true && !X0dzqbD.isCreator) {
      return await X0dzqbD.send("_Owner only command_");
    }
    const hfe6Qx = fFhdy8;
    X0dzqbD.command = y76Eir6 + hfe6Qx, X0dzqbD.text = X0dzqbD.body.slice(hfe6Qx.length).trim();
    if (lfrLu1(gYq00V().READ_MESSAGE)) {
      rk2d0X.readMessages([X0dzqbD.key]).catch(() => {});
    }
    const YPE2SXU = lfrLu1(gYq00V().CMD_REACT);
    if (YPE2SXU) {
      X0dzqbD.send({
        text: WElMYxU.react || "\uD83E\uDE84",
        key: X0dzqbD.key
      }, {}, "react").catch(() => {});
    }
    try {
      await WElMYxU.function(X0dzqbD, X0dzqbD.text, X0dzqbD.command, nTJ7j3d, rk2d0X);
      if (YPE2SXU) {
        X0dzqbD.send({
          text: "",
          key: X0dzqbD.key
        }, {}, "react").catch(() => {});
      }
      if (X0dzqbD.command) {
        const GGE_Bne = fFhdy8;
        global.stats.cmdl.push({
          jid: X0dzqbD.key.remoteJid,
          sender: X0dzqbD.sender,
          command: GGE_Bne,
          timestamp: Date.now()
        });
        if (global.stats.cmdl.length > 0x14) {
          global.stats.cmdl.shift();
        }
        global.stats.cmdc.set(GGE_Bne, (global.stats.cmdc.get(GGE_Bne) || 0) + 1);
      }
    } catch (e) {
      console.error("Error in command function:", e.message);
      if (gYq00V().ERROR_MSG) {
        const aGt8z3F = "*" + gYq00V().BOT_NAME.toUpperCase() + " ERROR!*\n\nCommand: " + X0dzqbD.command + " || " + fFhdy8 + "\n*User:* @" + X0dzqbD.sender.split("@")[0] + " (" + (X0dzqbD.pushName || "No Name") + ")\nChat: " + X0dzqbD.chat + " (" + (X0dzqbD.isGroup ? "Group" : "PM") + ")\nTime: " + new Date().toLocaleString() + "\n\nError:\n```" + (e.stack || e) + "```";
        rk2d0X.sendMessage(MaPBAs, {
          text: aGt8z3F,
          mentions: [X0dzqbD.sender]
        }, {
          quoted: X0dzqbD.data
        }).catch(() => {});
      }
    }
    return true;
  };
function qQXNbXX() {
  qQXNbXX = function () {};
}
module.exports = {
  handle: SFQALDv
};