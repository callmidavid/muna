var igGhEA, TY9FGMC, bohLpT, EhG_tOv, Vr1URE, zDViEZz, lVZ48E, Mq6hEc, kYalks, VEEDTfi;
function oeoXgAx() {
  var igGhEA = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    TY9FGMC,
    bohLpT,
    EhG_tOv;
  TY9FGMC = void 0x0, bohLpT = [];
  try {
    TY9FGMC = Object, bohLpT.push("".__proto__.constructor.name);
  } catch (e) {}
  MhZDdKh: for (EhG_tOv = 0; EhG_tOv < igGhEA.length; EhG_tOv++) try {
    var Vr1URE;
    TY9FGMC = igGhEA[EhG_tOv]();
    for (Vr1URE = 0; Vr1URE < bohLpT.length; Vr1URE++) if (typeof TY9FGMC[bohLpT[Vr1URE]] === "undefined") continue MhZDdKh;
    return TY9FGMC;
  } catch (e) {}
  return TY9FGMC || this;
}
TY9FGMC = oeoXgAx() || {}, bohLpT = TY9FGMC.TextDecoder, EhG_tOv = TY9FGMC.Uint8Array, Vr1URE = TY9FGMC.Buffer, zDViEZz = TY9FGMC.String || String, lVZ48E = TY9FGMC.Array || Array, Mq6hEc = function () {
  var igGhEA = new lVZ48E(0x80),
    TY9FGMC,
    bohLpT;
  TY9FGMC = zDViEZz.fromCodePoint || zDViEZz.fromCharCode, bohLpT = [];
  return function (EhG_tOv) {
    var Vr1URE, lVZ48E, Mq6hEc, kYalks;
    lVZ48E = void 0x0, Mq6hEc = EhG_tOv.length, bohLpT.length = 0;
    for (kYalks = 0; kYalks < Mq6hEc;) {
      lVZ48E = EhG_tOv[kYalks++], lVZ48E <= 0x7f ? Vr1URE = lVZ48E : lVZ48E <= 0xdf ? Vr1URE = (lVZ48E & 0x1f) << 6 | EhG_tOv[kYalks++] & 63 : lVZ48E <= 0xef ? Vr1URE = (lVZ48E & 15) << 12 | (EhG_tOv[kYalks++] & 63) << 6 | EhG_tOv[kYalks++] & 63 : zDViEZz.fromCodePoint ? Vr1URE = (lVZ48E & 7) << 18 | (EhG_tOv[kYalks++] & 63) << 12 | (EhG_tOv[kYalks++] & 63) << 6 | EhG_tOv[kYalks++] & 63 : (Vr1URE = 63, kYalks += 0x3), bohLpT.push(igGhEA[Vr1URE] || (igGhEA[Vr1URE] = TY9FGMC(Vr1URE)));
    }
    return bohLpT.join("");
  };
}();
kYalks = Object.create(null), VEEDTfi = void 0x0;
function mqMtzYG(TY9FGMC, bohLpT, EhG_tOv, Vr1URE = {}, zDViEZz, lVZ48E, Mq6hEc, AsialE8) {
  if (!lVZ48E) {
    lVZ48E = void 0;
  }
  if (!zDViEZz) {
    zDViEZz = void 0;
  }
  Mq6hEc = void 0x0, AsialE8 = {
    kwCDqn: function (TY9FGMC, bohLpT) {
      if (!bohLpT) {
        bohLpT = void 0;
      }
      if (!TY9FGMC) {
        TY9FGMC = void 0;
      }
      var [EhG_tOv] = VEEDTfi;
      const Vr1URE = lTphXz7.get(EhG_tOv),
        zDViEZz = Date.now();
      if (!Vr1URE || zDViEZz - Vr1URE > 0x1388) {
        lTphXz7.set(EhG_tOv, zDViEZz);
        return !0x0;
      }
      return !0x1;
    }
  };
  if (bohLpT === "t2hlWBCpva") {
    VEEDTfi = [];
  }
  if (bohLpT === "WLC1hF5P0s") {
    function yfmUtQ() {
      var bohLpT = function (...bohLpT) {
          VEEDTfi = bohLpT;
          return AsialE8[TY9FGMC].apply(this);
        },
        EhG_tOv;
      EhG_tOv = Vr1URE[TY9FGMC];
      if (EhG_tOv) {
        e11lP_(bohLpT, EhG_tOv);
      }
      return bohLpT;
    }
    Mq6hEc = kYalks[TY9FGMC] || (kYalks[TY9FGMC] = yfmUtQ());
  } else {
    Mq6hEc = AsialE8[TY9FGMC]();
  }
  if (EhG_tOv === "IyQrLWAhYN") {
    return {
      q3TYpYAV1T: Mq6hEc
    };
  } else {
    return Mq6hEc;
  }
}
function e11lP_() {}
const lTphXz7 = new Map(),
  {
    toBoolean: yfmUtQ
  } = require("../func");
function chqVkZ(TY9FGMC, bohLpT, EhG_tOv) {
  if (!EhG_tOv) {
    EhG_tOv = void 0;
  }
  if (!bohLpT) {
    bohLpT = void 0;
  }
  const Vr1URE = ["ᆫ *CONNECTED* ᄀ", " ᆫ *CONNECTED* ᄀ "],
    zDViEZz = TY9FGMC.message?.conversation || TY9FGMC.message?.extendedTextMessage?.text || TY9FGMC.message?.protocolMessage?.editedMessage?.conversation || TY9FGMC.message?.protocolMessage?.editedMessage?.extendedTextMessage?.text || "";
  return Vr1URE.some(TY9FGMC => {
    return zDViEZz.includes(TY9FGMC);
  });
}
const hLzlrT = async (TY9FGMC, bohLpT, EhG_tOv, Vr1URE, zDViEZz) => {
  try {
    const kYalks = TY9FGMC.message.protocolMessage.editedMessage,
      AsialE8 = TY9FGMC.message.protocolMessage.key;
    if (chqVkZ(TY9FGMC)) {
      return;
    }
    let AHe49t = null;
    try {
      AHe49t = await EhG_tOv.findMsg(AsialE8.id);
    } catch {}
    if (!AHe49t) {
      const e11lP_ = await EhG_tOv.chatHistory(AsialE8.remoteJid, 10),
        lTphXz7 = e11lP_.find(TY9FGMC => {
          return JSON.parse(TY9FGMC.message).key.id === AsialE8.id;
        });
      if (lTphXz7) {
        AHe49t = JSON.parse(lTphXz7.message);
      }
    }
    if (!AHe49t) {
      return;
    }
    const {
        sender: ATmFKTe,
        senderName: X43fVb8
      } = await SnK5v5(TY9FGMC, AHe49t, EhG_tOv),
      Mx7Shrc = AHe49t.message?.conversation || AHe49t.message?.extendedTextMessage?.text || AHe49t.message?.caption || "N/A",
      kHYbdl = kYalks?.conversation || kYalks?.extendedTextMessage?.text || kYalks?.caption || "N/A",
      Ne56a7g = String.fromCharCode(0x200e).repeat(0xfa1),
      KrhP0Oe = "╭─❏ *Anti-Edit*\n│ *Editor:* @" + X43fVb8 + "\n│ *Time:* " + new Date().toLocaleString("en-US", {
        timeZone: Vr1URE().TIMEZONE
      }) + "\n╰───────────────" + Ne56a7g + "\n\n─── *ORIGINAL* ───\n" + Mx7Shrc + "\n\n─── *EDITED* ───\n" + kHYbdl,
      rPcFMi = "" + ATmFKTe.split("@")[0] + "@s.whatsapp.net",
      i3bBMW = {
        text: KrhP0Oe,
        mentions: [rPcFMi]
      },
      olzcJI = AsialE8.remoteJid;
    if (yfmUtQ(Vr1URE().ANTI_EDIT) && (VEEDTfi = [olzcJI], mqMtzYG("kwCDqn"))) {
      if (yfmUtQ(Vr1URE().ANTI_EDIT_IN_CHAT)) {
        await bohLpT.sendMessage(olzcJI, i3bBMW, {
          quoted: TY9FGMC
        });
      }
      await bohLpT.sendMessage(zDViEZz, i3bBMW, {
        quoted: TY9FGMC
      });
    }
  } catch (er) {
    console.error("antiedit", er);
  }
};
async function SnK5v5(TY9FGMC, bohLpT, EhG_tOv, Vr1URE, zDViEZz) {
  if (!zDViEZz) {
    zDViEZz = void 0;
  }
  if (!Vr1URE) {
    Vr1URE = void 0;
  }
  const lVZ48E = TY9FGMC.key.remoteJid.includes("@g.us"),
    Mq6hEc = bohLpT.key.participant || TY9FGMC.key.participant || (TY9FGMC.key.fromMe ? TY9FGMC.key.participant : TY9FGMC.key.remoteJid),
    kYalks = (await EhG_tOv.getname(Mq6hEc)) || (Mq6hEc ? Mq6hEc.split("@")[0] : "Unknown");
  return {
    sender: Mq6hEc,
    senderName: kYalks,
    isGroupChat: lVZ48E
  };
}
function MRmgoRZ() {
  MRmgoRZ = function () {};
}
module.exports = hLzlrT;