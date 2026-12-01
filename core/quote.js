var Gm8CZf, SyVGvPX, e13NK4, ed7b5OJ, J5wvH48, fbDbFr, NG62z9j, u6D9bw, yC1JJk, ZTJNn5N;
function ZPpAbL() {
  var Gm8CZf = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    SyVGvPX,
    e13NK4,
    ed7b5OJ;
  SyVGvPX = void 0x0, e13NK4 = [];
  try {
    SyVGvPX = Object, e13NK4.push("".__proto__.constructor.name);
  } catch (e) {}
  vN5k4mI: for (ed7b5OJ = 0; ed7b5OJ < Gm8CZf.length; ed7b5OJ++) try {
    var J5wvH48;
    SyVGvPX = Gm8CZf[ed7b5OJ]();
    for (J5wvH48 = 0; J5wvH48 < e13NK4.length; J5wvH48++) if (typeof SyVGvPX[e13NK4[J5wvH48]] === "undefined") continue vN5k4mI;
    return SyVGvPX;
  } catch (e) {}
  return SyVGvPX || this;
}
SyVGvPX = ZPpAbL() || {}, e13NK4 = SyVGvPX.TextDecoder, ed7b5OJ = SyVGvPX.Uint8Array, J5wvH48 = SyVGvPX.Buffer, fbDbFr = SyVGvPX.String || String, NG62z9j = SyVGvPX.Array || Array, u6D9bw = function () {
  var Gm8CZf = new NG62z9j(128),
    SyVGvPX,
    e13NK4;
  SyVGvPX = fbDbFr.fromCodePoint || fbDbFr.fromCharCode, e13NK4 = [];
  return function (ed7b5OJ) {
    var J5wvH48, NG62z9j, u6D9bw, yC1JJk;
    NG62z9j = void 0x0, u6D9bw = ed7b5OJ.length, e13NK4.length = 0;
    for (yC1JJk = 0; yC1JJk < u6D9bw;) {
      NG62z9j = ed7b5OJ[yC1JJk++], NG62z9j <= 0x7f ? J5wvH48 = NG62z9j : NG62z9j <= 0xdf ? J5wvH48 = (NG62z9j & 0x1f) << 6 | ed7b5OJ[yC1JJk++] & 63 : NG62z9j <= 0xef ? J5wvH48 = (NG62z9j & 15) << 12 | (ed7b5OJ[yC1JJk++] & 63) << 6 | ed7b5OJ[yC1JJk++] & 63 : fbDbFr.fromCodePoint ? J5wvH48 = (NG62z9j & 7) << 18 | (ed7b5OJ[yC1JJk++] & 63) << 12 | (ed7b5OJ[yC1JJk++] & 63) << 6 | ed7b5OJ[yC1JJk++] & 63 : (J5wvH48 = 63, yC1JJk += 3), e13NK4.push(Gm8CZf[J5wvH48] || (Gm8CZf[J5wvH48] = SyVGvPX(J5wvH48)));
    }
    return e13NK4.join("");
  };
}();
function FFXdOo(Gm8CZf, SyVGvPX, e13NK4) {
  switch (Gm8CZf) {
    case "cfrtZQP":
      return SyVGvPX * e13NK4;
  }
}
yC1JJk = Object.create(null), ZTJNn5N = void 0x0;
function ttbjQ_(SyVGvPX, e13NK4, ed7b5OJ, J5wvH48 = {}, fbDbFr, NG62z9j, u6D9bw, rWItjB) {
  if (!NG62z9j) {
    NG62z9j = void 0;
  }
  if (!fbDbFr) {
    fbDbFr = void 0;
  }
  u6D9bw = void 0x0, rWItjB = {
    NBjOkH: function () {
      var [SyVGvPX] = ZTJNn5N;
      const e13NK4 = lLBP64W(SyVGvPX);
      return Object.values(e13NK4).find(SyVGvPX => {
        return SyVGvPX?.contextInfo?.quotedMessage;
      })?.contextInfo;
    }
  };
  if (e13NK4 === "XV2cMuStTc") {
    ZTJNn5N = [];
  }
  if (e13NK4 === "tHeje108Yo") {
    function ttbjQ_() {
      var e13NK4 = function (...e13NK4) {
          ZTJNn5N = e13NK4;
          return rWItjB[SyVGvPX].apply(this);
        },
        ed7b5OJ;
      ed7b5OJ = J5wvH48[SyVGvPX];
      if (ed7b5OJ) {
        N5m6NhH(e13NK4, ed7b5OJ);
      }
      return e13NK4;
    }
    u6D9bw = yC1JJk[SyVGvPX] || (yC1JJk[SyVGvPX] = ttbjQ_());
  } else {
    u6D9bw = rWItjB[SyVGvPX]();
  }
  if (ed7b5OJ === "EjZUlckut6") {
    return {
      eNuxI4psvF: u6D9bw
    };
  } else {
    return u6D9bw;
  }
}
function N5m6NhH() {}
const s8ARPdS = require("axios"),
  OtHJue = require("sharp"),
  {
    needsLocalSticker: JaO9nmE,
    quoteImage: IQYYYuZ,
    quoteReplySticker: inQpo3z
  } = require("./tools"),
  ssEqA5 = ["#FFFFFF", "#000000", "#1f272a"],
  NHtW_6 = Buffer.from("89504e470d0a1a0a", "hex");
async function PmNRCF9({
  text: SyVGvPX,
  name: e13NK4,
  avatar: ed7b5OJ,
  backgroundColor: J5wvH48,
  replyMessage: fbDbFr
}) {
  const ZTJNn5N = (process.env.KORD_API_URL || process.env.KORD_API || "https://api.kordai.tech/api").replace(new RegExp("\\/$", ""), "");
  try {
    const ttbjQ_ = await s8ARPdS.post("" + ZTJNn5N + "/quote/generate", {
        type: "quote",
        format: "png",
        backgroundColor: J5wvH48 || ssEqA5[Math.floor(Math.random() * ssEqA5.length)],
        width: 512,
        height: 512,
        scale: 3,
        messages: [{
          avatar: true,
          from: {
            name: e13NK4,
            first_name: e13NK4,
            language_code: "en",
            ...(ed7b5OJ ? {
              photo: {
                url: ed7b5OJ
              }
            } : {})
          },
          text: SyVGvPX,
          replyMessage: fbDbFr || {}
        }]
      }, {
        timeout: 0x4e20,
        maxContentLength: FFXdOo("cfrtZQP", 5, 1024) * 1024,
        maxBodyLength: FFXdOo("cfrtZQP", 64, 1024),
        headers: {
          ["Content-Type"]: "application/json",
          ["User-Agent"]: "KordBot/1.0"
        }
      }),
      N5m6NhH = ttbjQ_.data,
      JaO9nmE = N5m6NhH?.result?.image;
    if (!N5m6NhH?.success || typeof JaO9nmE !== "string" || JaO9nmE.length > FFXdOo("cfrtZQP", 4, 1024) * 1024 || !new RegExp("^[A-Za-z0-9+/]+={0,2}$", "").test(JaO9nmE)) {
      throw new Error("Invalid quote image.");
    }
    const lLBP64W = Buffer.from(JaO9nmE, "base64");
    if (!lLBP64W.subarray(0, NHtW_6.length).equals(NHtW_6)) {
      throw new Error("Invalid quote image.");
    }
    return await OtHJue(lLBP64W, {
      limitInputPixels: FFXdOo("cfrtZQP", 2048, 2048)
    }).trim().resize(512, 512, {
      fit: "contain",
      background: {
        r: 0,
        g: 0,
        b: 0,
        alpha: 0
      }
    }).webp({
      quality: 0x5c,
      alphaQuality: 0x64,
      effort: 4
    }).toBuffer();
  } catch (error) {
    const c34J7B = error.response?.data?.message;
    throw new Error(typeof c34J7B === "string" && c34J7B.length <= 0xfa ? c34J7B : "Quote stickers are temporarily unavailable. Please try again shortly.");
  }
}
function lLBP64W(SyVGvPX, e13NK4, ed7b5OJ) {
  if (!ed7b5OJ) {
    ed7b5OJ = void 0;
  }
  if (!e13NK4) {
    e13NK4 = void 0;
  }
  let J5wvH48 = SyVGvPX?.message || SyVGvPX;
  const fbDbFr = ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension", "documentWithCaptionMessage"];
  for (let NG62z9j = 0; NG62z9j < 6; NG62z9j++) {
    const ZTJNn5N = fbDbFr.map(SyVGvPX => {
      return J5wvH48?.[SyVGvPX]?.message;
    }).find(Boolean);
    if (!ZTJNn5N) {
      break;
    }
    J5wvH48 = ZTJNn5N;
  }
  return J5wvH48 || {};
}
function czCWZ8O(SyVGvPX, e13NK4, ed7b5OJ) {
  if (!ed7b5OJ) {
    ed7b5OJ = void 0;
  }
  if (!e13NK4) {
    e13NK4 = void 0;
  }
  const J5wvH48 = lLBP64W(SyVGvPX);
  if (typeof J5wvH48.conversation === "string") {
    return J5wvH48.conversation;
  }
  for (const fbDbFr of Object.values(J5wvH48)) {
    if (fbDbFr && typeof fbDbFr === "object") {
      const rWItjB = fbDbFr.text || fbDbFr.caption || fbDbFr.contentText || fbDbFr.selectedDisplayText || fbDbFr.title;
      if (typeof rWItjB === "string") {
        return rWItjB;
      }
    }
  }
  return "";
}
async function qw5gvV(SyVGvPX, e13NK4) {
  let fbDbFr = SyVGvPX.quoted.contextInfo;
  if (!fbDbFr?.quotedMessage && e13NK4?.loadMessage && SyVGvPX.quoted.id) {
    const yC1JJk = [...new Set([SyVGvPX.chat, SyVGvPX.key?.remoteJid].filter(Boolean))];
    for (const rWItjB of yC1JJk) {
      const SbzgMWY = await e13NK4.loadMessage(rWItjB, SyVGvPX.quoted.id);
      fbDbFr = (ZTJNn5N = [SbzgMWY], ttbjQ_("NBjOkH", "q06NCaeM2X", "EjZUlckut6").eNuxI4psvF);
      if (fbDbFr?.quotedMessage) {
        break;
      }
    }
  }
  let N5m6NhH, s8ARPdS, OtHJue, JaO9nmE;
  if (fbDbFr?.quotedMessage) {
    N5m6NhH = czCWZ8O(fbDbFr.quotedMessage), s8ARPdS = fbDbFr.participant, OtHJue = fbDbFr.participantAlt;
  } else {
    if (typeof SyVGvPX.getQuotedObj === "function") {
      const SbzgMWY = await SyVGvPX.getQuotedObj().catch(() => {
        return undefined;
      });
      if (SbzgMWY?.quoted?.i) {
        N5m6NhH = SbzgMWY.quoted.text, s8ARPdS = SbzgMWY.quoted.sender, OtHJue = SbzgMWY.quoted.lid, JaO9nmE = SbzgMWY.quoted.pushName;
      }
    }
  }
  if (N5m6NhH === undefined) {
    throw new Error("The original reply is unavailable. The bot needs the replied message in its stored history.");
  }
  if (typeof N5m6NhH !== "string" || !N5m6NhH.trim()) {
    throw new Error("The original replied message has no text or caption to display.");
  }
  if (N5m6NhH.length > 4096) {
    throw new Error("The original replied text must be 4096 characters or fewer.");
  }
  const NOEEmM = s8ARPdS && e13NK4?.getname ? await e13NK4.getname(s8ARPdS, {
    aliases: [OtHJue],
    fallback: JaO9nmE || "User"
  }).catch(() => {
    return JaO9nmE || "User";
  }) : JaO9nmE || "User";
  return {
    name: String(NOEEmM || "User").slice(0, 128),
    text: N5m6NhH
  };
}
async function oAIYHYW(SyVGvPX, e13NK4, ed7b5OJ = "") {
  const NG62z9j = String(ed7b5OJ).trim().toLowerCase().split(new RegExp("\\s+", "")).filter(Boolean);
  if (!SyVGvPX.quoted?.i || !SyVGvPX.quoted.sender || NG62z9j.some(SyVGvPX => {
    return !["r", "--reply", "image", "img", "--image"].includes(SyVGvPX);
  })) {
    const ZTJNn5N = SyVGvPX.command || "q";
    return SyVGvPX.send("*Quote options*\n\nReply to a message, then use:\n\n• " + ZTJNn5N + " — sticker\n• " + ZTJNn5N + " r — sticker with the original reply\n• " + ZTJNn5N + " image — image\n• " + ZTJNn5N + " r image — image with the original reply");
  }
  const rWItjB = SyVGvPX.quoted.text;
  if (typeof rWItjB !== "string" || !rWItjB.trim()) {
    return SyVGvPX.send("_Reply to a message containing text or a caption._");
  }
  if (rWItjB.length > 4096) {
    return SyVGvPX.send("_Quoted text must be 4096 characters or fewer._");
  }
  try {
    const OtHJue = NG62z9j.some(SyVGvPX => {
        return ["r", "--reply"].includes(SyVGvPX);
      }) ? await qw5gvV(SyVGvPX, e13NK4) : undefined,
      NHtW_6 = await SyVGvPX.client.profilePictureUrl(SyVGvPX.quoted.sender, "image").catch(() => {
        return undefined;
      }),
      lLBP64W = await e13NK4?.getname?.(SyVGvPX.quoted.sender, {
        aliases: [SyVGvPX.quoted.lid],
        fallback: SyVGvPX.quoted.pushName || "User"
      }).catch(() => {
        return undefined;
      }),
      czCWZ8O = String(lLBP64W || SyVGvPX.quoted.pushName || "User").slice(0, 128),
      oAIYHYW = NG62z9j.some(SyVGvPX => {
        return ["image", "img", "--image"].includes(SyVGvPX);
      });
    if (oAIYHYW) {
      const XJ7blB = ssEqA5[Math.floor(Math.random() * ssEqA5.length)],
        IkGim0S = await IQYYYuZ({
          text: rWItjB,
          name: czCWZ8O,
          avatar: NHtW_6,
          replyMessage: OtHJue,
          backgroundColor: XJ7blB
        });
      return await SyVGvPX.send(IkGim0S, {
        mimetype: "image/jpeg"
      }, "image");
    }
    const IkGim0S = OtHJue || JaO9nmE(rWItjB) ? await inQpo3z({
      text: rWItjB,
      name: czCWZ8O,
      avatar: NHtW_6,
      replyMessage: OtHJue,
      backgroundColor: ssEqA5[Math.floor(Math.random() * ssEqA5.length)]
    }) : await PmNRCF9({
      text: rWItjB,
      name: czCWZ8O,
      avatar: NHtW_6
    });
    return await SyVGvPX.sendstk(IkGim0S);
  } catch (error) {
    return SyVGvPX.send("_" + (error.message || "Could not create the quote sticker. Please try again.") + "_");
  }
}
function KygUCpP() {
  KygUCpP = function () {};
}
module.exports = {
  quoteSticker: PmNRCF9,
  sendQuote: oAIYHYW,
  originalReply: qw5gvV
};