var f_9zrx, MC6mGiE, utqpxnl, pwx6Sc, YZreGcP, NPdlthJ, zUTjVu, NkV3J6g;
function tUm_KN() {
  var f_9zrx = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    MC6mGiE,
    utqpxnl,
    pwx6Sc;
  MC6mGiE = void 0x0, utqpxnl = [];
  try {
    MC6mGiE = Object, utqpxnl.push("".__proto__.constructor.name);
  } catch (e) {}
  MISN8c: for (pwx6Sc = 0; pwx6Sc < f_9zrx.length; pwx6Sc++) try {
    var YZreGcP;
    MC6mGiE = f_9zrx[pwx6Sc]();
    for (YZreGcP = 0; YZreGcP < utqpxnl.length; YZreGcP++) if (typeof MC6mGiE[utqpxnl[YZreGcP]] === "undefined") continue MISN8c;
    return MC6mGiE;
  } catch (e) {}
  return MC6mGiE || this;
}
MC6mGiE = tUm_KN() || {}, utqpxnl = MC6mGiE.TextDecoder, pwx6Sc = MC6mGiE.Uint8Array, YZreGcP = MC6mGiE.Buffer, NPdlthJ = MC6mGiE.String || String, zUTjVu = MC6mGiE.Array || Array, NkV3J6g = function () {
  var f_9zrx = new zUTjVu(0x80),
    MC6mGiE,
    utqpxnl;
  MC6mGiE = NPdlthJ.fromCodePoint || NPdlthJ.fromCharCode, utqpxnl = [];
  return function (pwx6Sc) {
    var YZreGcP, zUTjVu, NkV3J6g, GsAFIa;
    zUTjVu = void 0x0, NkV3J6g = pwx6Sc.length, utqpxnl.length = 0;
    for (GsAFIa = 0; GsAFIa < NkV3J6g;) {
      zUTjVu = pwx6Sc[GsAFIa++], zUTjVu <= 0x7f ? YZreGcP = zUTjVu : zUTjVu <= 0xdf ? YZreGcP = (zUTjVu & 0x1f) << 6 | pwx6Sc[GsAFIa++] & 63 : zUTjVu <= 0xef ? YZreGcP = (zUTjVu & 15) << 12 | (pwx6Sc[GsAFIa++] & 63) << 6 | pwx6Sc[GsAFIa++] & 63 : NPdlthJ.fromCodePoint ? YZreGcP = (zUTjVu & 7) << 18 | (pwx6Sc[GsAFIa++] & 63) << 12 | (pwx6Sc[GsAFIa++] & 63) << 6 | pwx6Sc[GsAFIa++] & 63 : (YZreGcP = 63, GsAFIa += 3), utqpxnl.push(f_9zrx[YZreGcP] || (f_9zrx[YZreGcP] = MC6mGiE(YZreGcP)));
    }
    return utqpxnl.join("");
  };
}();
const ZHD3bFJ = require("fs"),
  mk2VGvR = require("path"),
  kyamM16 = require("axios"),
  USBMH6 = require("file-type"),
  {
    getBuffer: Mx8NPke
  } = require("../tools"),
  {
    rand: gHlk_d4,
    Baileys: CQGWxFJ
  } = require("../func"),
  {
    getPlatformInfo: emxgUN
  } = require("../dclient"),
  {
    imageToWebp: rLBEvZ,
    videoToWebp: YHiK0g,
    writeExifImg: HT55Ern,
    writeExifVid: lzSFxTT
  } = require("../stk");
class Uwtii6I {
  constructor(MC6mGiE) {
    for (let YZreGcP in MC6mGiE) this[YZreGcP] = MC6mGiE[YZreGcP];
    this._baileys = null, this._initBaileys();
  }
  async ["_initBaileys"]() {
    if (!this._baileys) {
      this._baileys = await CQGWxFJ();
    }
  }
  ["decodeJid"](MC6mGiE) {
    if (!MC6mGiE) {
      return MC6mGiE;
    }
    if (new RegExp(":\\d+@", "gi").test(MC6mGiE)) {
      if (!this._baileys) {
        return MC6mGiE;
      }
      let zUTjVu = this._baileys.jidDecode(MC6mGiE) || {};
      return zUTjVu.user && zUTjVu.server && zUTjVu.user + "@" + zUTjVu.server || MC6mGiE;
    } else {
      return MC6mGiE;
    }
  }
  ["platform"]() {
    return emxgUN().platform;
  }
  ["platformInfo"]() {
    return emxgUN();
  }
  async ["sendMedia"](MC6mGiE, utqpxnl, pwx6Sc = "", YZreGcP = "", NPdlthJ = "", zUTjVu = {}) {
    if (USBMH6 && USBMH6.status !== 0xc8 || file.length <= 0x10000) {
      try {
        throw {
          json: JSON.parse(file.toString())
        };
      } catch (e) {
        if (e.json) {
          throw e.json;
        }
      }
    }
    let Uwtii6I = "",
      baGbjXw = Y3MvLD,
      Ut4rUHh = gHlk_d4;
    if (zUTjVu.asDocument) {
      Uwtii6I = "document";
    }
    if (zUTjVu.asSticker || new RegExp("webp", "").test(Y3MvLD)) {
      let o_q1so = {
        mimetype: Y3MvLD,
        data: Mx8NPke
      };
      Ut4rUHh = await writeExif(o_q1so, {
        packname: zUTjVu.packname ? zUTjVu.packname : config.packname,
        author: zUTjVu.author ? zUTjVu.author : config.author,
        categories: zUTjVu.categories ? zUTjVu.categories : []
      }), ZHD3bFJ.unlinkSync(gHlk_d4), Uwtii6I = "sticker", baGbjXw = "image/webp";
    } else {
      if (new RegExp("image", "").test(Y3MvLD)) {
        Uwtii6I = "image";
      } else {
        if (new RegExp("video", "").test(Y3MvLD)) {
          Uwtii6I = "video";
        } else {
          new RegExp("audio", "").test(Y3MvLD) ? Uwtii6I = "audio" : Uwtii6I = "document";
        }
      }
    }
    await this.sendMessage(MC6mGiE, {
      [Uwtii6I]: {
        url: Ut4rUHh
      },
      caption: YZreGcP,
      mimetype: baGbjXw,
      fileName: pwx6Sc,
      ...zUTjVu
    }, {
      quoted: NPdlthJ,
      ...zUTjVu
    });
    return ZHD3bFJ.unlinkSync(Ut4rUHh);
  }
  async ["dlandsave"](MC6mGiE, utqpxnl, pwx6Sc = true) {
    const zUTjVu = await CQGWxFJ();
    let NkV3J6g = utqpxnl || (await gHlk_d4()),
      GsAFIa = MC6mGiE.msg ? MC6mGiE.msg : MC6mGiE,
      tUm_KN = (MC6mGiE.msg || MC6mGiE).mimetype || "",
      f9_U9AO = MC6mGiE.mtype ? MC6mGiE.mtype.replace(new RegExp("Message", "gi"), "") : tUm_KN.split("/")[0];
    const Y3MvLD = await zUTjVu.downloadContentFromMessage(GsAFIa, f9_U9AO);
    let kyamM16 = Buffer.from([]);
    for await (const Mx8NPke of Y3MvLD) kyamM16 = Buffer.concat([kyamM16, Mx8NPke]);
    const emxgUN = await USBMH6.fromBuffer(kyamM16),
      rLBEvZ = pwx6Sc && emxgUN ? "" + NkV3J6g + "." + emxgUN.ext : NkV3J6g,
      YHiK0g = mk2VGvR.join(global.bin, rLBEvZ);
    ZHD3bFJ.writeFileSync(YHiK0g, kyamM16);
    return YHiK0g;
  }
  async ["downloadMediaMessage"](MC6mGiE) {
    const YZreGcP = await CQGWxFJ();
    let NPdlthJ = MC6mGiE.msg || MC6mGiE,
      zUTjVu = NPdlthJ.mimetype || "",
      NkV3J6g = MC6mGiE.mtype ? MC6mGiE.mtype.replace(new RegExp("Message", "gi"), "") : zUTjVu.split("/")[0];
    if (!NkV3J6g || !NPdlthJ) {
      throw new Error("Invalid media message");
    }
    const f9_U9AO = await YZreGcP.downloadContentFromMessage(NPdlthJ, NkV3J6g);
    let Y3MvLD = Buffer.from([]);
    for await (const ZHD3bFJ of f9_U9AO) {
      Y3MvLD = Buffer.concat([Y3MvLD, ZHD3bFJ]);
    }
    return Y3MvLD;
  }
  async ["copyNForward"](MC6mGiE, utqpxnl, pwx6Sc = false, YZreGcP = {}) {
    const NkV3J6g = await CQGWxFJ();
    let GsAFIa;
    if (YZreGcP.readViewOnce) {
      utqpxnl.message = utqpxnl.message && utqpxnl.message.ephemeralMessage && utqpxnl.message.ephemeralMessage.message ? utqpxnl.message.ephemeralMessage.message : utqpxnl.message || undefined, GsAFIa = Object.keys(utqpxnl.message.viewOnceMessage.message)[0], delete (utqpxnl.message && utqpxnl.message.ignore ? utqpxnl.message.ignore : utqpxnl.message || undefined), delete utqpxnl.message.viewOnceMessage.message[GsAFIa].viewOnce, utqpxnl.message = {
        ...utqpxnl.message.viewOnceMessage.message
      };
    }
    let Y3MvLD = Object.keys(utqpxnl.message)[0],
      ZHD3bFJ = await NkV3J6g.generateForwardMessageContent(utqpxnl, pwx6Sc),
      mk2VGvR = Object.keys(ZHD3bFJ)[0],
      kyamM16 = {};
    if (Y3MvLD != "conversation") {
      kyamM16 = utqpxnl.message[Y3MvLD].contextInfo;
    }
    ZHD3bFJ[mk2VGvR].contextInfo = {
      ...kyamM16,
      ...ZHD3bFJ[mk2VGvR].contextInfo
    };
    const gHlk_d4 = await NkV3J6g.generateWAMessageFromContent(MC6mGiE, ZHD3bFJ, YZreGcP ? {
      ...ZHD3bFJ[mk2VGvR],
      ...YZreGcP,
      ...(YZreGcP.contextInfo ? {
        contextInfo: {
          ...ZHD3bFJ[mk2VGvR].contextInfo,
          ...YZreGcP.contextInfo
        }
      } : {})
    } : {});
    await this.relayMessage(MC6mGiE, gHlk_d4.message, {
      messageId: gHlk_d4.key.id
    });
    return gHlk_d4;
  }
  async ["save"](MC6mGiE) {
    const YZreGcP = await CQGWxFJ(),
      NPdlthJ = YZreGcP.getContentType(MC6mGiE.message),
      zUTjVu = MC6mGiE.message[NPdlthJ].mimetype,
      NkV3J6g = await YZreGcP.downloadMediaMessage(MC6mGiE, "buffer", {}, {
        reuploadRequest: this.updateMediaMessage
      });
    return {
      buff: NkV3J6g,
      type: NPdlthJ.replace("Message", ""),
      mime: zUTjVu
    };
  }
  async ["sendFileUrl"](MC6mGiE, utqpxnl, pwx6Sc, YZreGcP, NPdlthJ = {}) {
    let GsAFIa = "",
      tUm_KN = "";
    try {
      const ZHD3bFJ = await kyamM16.head(utqpxnl);
      GsAFIa = ZHD3bFJ.headers["content-type"]?.split(";")[0]?.trim() || "";
      const mk2VGvR = ZHD3bFJ.headers["content-disposition"] || "",
        USBMH6 = mk2VGvR.match(new RegExp("filename=\"?([^\"]+)\"?", ""));
      tUm_KN = USBMH6 ? USBMH6[1] : utqpxnl.split("/").pop().split("?")[0] || "file";
    } catch (e) {
      throw new Error("Failed to fetch URL headers: " + e.message);
    }
    const [emxgUN, rLBEvZ] = GsAFIa.split("/"),
      YHiK0g = {
        quoted: YZreGcP,
        ...NPdlthJ
      };
    if (rLBEvZ === "gif") {
      return this.sendMessage(MC6mGiE, {
        video: await Mx8NPke(utqpxnl),
        caption: pwx6Sc,
        gifPlayback: true
      }, YHiK0g);
    }
    if (emxgUN === "image") {
      return this.sendMessage(MC6mGiE, {
        image: await Mx8NPke(utqpxnl),
        caption: pwx6Sc,
        mimetype: GsAFIa
      }, YHiK0g);
    }
    if (emxgUN === "video") {
      return this.sendMessage(MC6mGiE, {
        video: await Mx8NPke(utqpxnl),
        caption: pwx6Sc,
        mimetype: "video/mp4"
      }, YHiK0g);
    }
    if (emxgUN === "audio") {
      return this.sendMessage(MC6mGiE, {
        audio: await Mx8NPke(utqpxnl),
        mimetype: "audio/mpeg",
        ptt: false
      }, YHiK0g);
    }
    return this.sendMessage(MC6mGiE, {
      document: await Mx8NPke(utqpxnl),
      mimetype: GsAFIa,
      caption: pwx6Sc,
      fileName: tUm_KN
    }, YHiK0g);
  }
  async ["cMod"](MC6mGiE, utqpxnl, pwx6Sc = "", YZreGcP = this.user.id, NPdlthJ = {}) {
    const GsAFIa = await CQGWxFJ();
    let tUm_KN = Object.keys(utqpxnl.message)[0],
      Y3MvLD = tUm_KN === "ephemeralMessage";
    if (Y3MvLD) {
      tUm_KN = Object.keys(utqpxnl.message.ephemeralMessage.message)[0];
    }
    let kyamM16 = Y3MvLD ? utqpxnl.message.ephemeralMessage.message : utqpxnl.message,
      USBMH6 = kyamM16[tUm_KN];
    if (typeof USBMH6 === "string") {
      kyamM16[tUm_KN] = pwx6Sc || USBMH6;
    } else {
      if (USBMH6.caption) {
        USBMH6.caption = pwx6Sc || USBMH6.caption;
      } else {
        if (USBMH6.text) {
          USBMH6.text = pwx6Sc || USBMH6.text;
        }
      }
    }
    if (typeof USBMH6 !== "string") {
      kyamM16[tUm_KN] = {
        ...USBMH6,
        ...NPdlthJ
      };
    }
    if (utqpxnl.key.participant) {
      YZreGcP = utqpxnl.key.participant = YZreGcP || utqpxnl.key.participant;
    } else {
      if (utqpxnl.key.participant) {
        YZreGcP = utqpxnl.key.participant = YZreGcP || utqpxnl.key.participant;
      }
    }
    if (utqpxnl.key.remoteJid.includes("@s.whatsapp.net")) {
      YZreGcP = YZreGcP || utqpxnl.key.remoteJid;
    } else {
      if (utqpxnl.key.remoteJid.includes("@broadcast")) {
        YZreGcP = YZreGcP || utqpxnl.key.remoteJid;
      }
    }
    utqpxnl.key.remoteJid = MC6mGiE, utqpxnl.key.fromMe = YZreGcP === this.user.id;
    const MzmioP = GsAFIa.proto.WebMessageInfo.encode(utqpxnl).finish(),
      Yhv5eA = GsAFIa.proto.WebMessageInfo.decode(MzmioP);
    return Yhv5eA;
  }
  async ["sendImageAsSticker"](MC6mGiE, utqpxnl, pwx6Sc = {}) {
    let NkV3J6g;
    pwx6Sc && (pwx6Sc.packname || pwx6Sc.author) ? NkV3J6g = await HT55Ern(utqpxnl, pwx6Sc) : NkV3J6g = await rLBEvZ(utqpxnl), await this.sendMessage(MC6mGiE, {
      sticker: {
        url: NkV3J6g
      },
      ...pwx6Sc
    }, pwx6Sc);
  }
  async ["sendVideoAsSticker"](MC6mGiE, utqpxnl, pwx6Sc = {}) {
    let zUTjVu;
    if (pwx6Sc && (pwx6Sc.packname || pwx6Sc.author)) {
      zUTjVu = await lzSFxTT(utqpxnl, pwx6Sc);
    } else {
      zUTjVu = await YHiK0g(utqpxnl);
    }
    await this.sendMessage(MC6mGiE, {
      sticker: {
        url: zUTjVu
      },
      ...pwx6Sc
    }, pwx6Sc);
  }
  async ["getFile"](MC6mGiE, utqpxnl) {
    let NPdlthJ,
      zUTjVu = Buffer.isBuffer(MC6mGiE) ? MC6mGiE : new RegExp("^data:.*?\\/.*?base64,", "i").test(MC6mGiE) ? Buffer.from(MC6mGiE.split`,`[1], "base64") : new RegExp("^https?:\\/\\/", "").test(MC6mGiE) ? await Mx8NPke(MC6mGiE) : ZHD3bFJ.existsSync(MC6mGiE) ? (NPdlthJ = MC6mGiE, ZHD3bFJ.readFileSync(MC6mGiE)) : typeof MC6mGiE === "string" ? MC6mGiE : Buffer.alloc(0),
      NkV3J6g = (await USBMH6.fromBuffer(zUTjVu)) || {
        mime: "application/octet-stream",
        ext: ".bin"
      };
    NPdlthJ = mk2VGvR.join(__dirname, "../store/" + new Date() * 1 + "." + NkV3J6g.ext);
    if (zUTjVu && utqpxnl) {
      ZHD3bFJ.writeFileSync(NPdlthJ, zUTjVu);
    }
    return {
      filename: NPdlthJ,
      size: await Buffer.byteLength(zUTjVu),
      ...NkV3J6g,
      data: zUTjVu
    };
  }
  async ["appenTextMessage"](MC6mGiE, utqpxnl, pwx6Sc, YZreGcP, NPdlthJ) {
    const GsAFIa = await CQGWxFJ();
    let tUm_KN = await GsAFIa.generateWAMessage(MC6mGiE, {
      text: utqpxnl
    }, {
      userJid: this.user.id
    });
    tUm_KN.key.fromMe = GsAFIa.areJidsSameUser(NPdlthJ, this.user.id), tUm_KN.key.id = YZreGcP.key.id, tUm_KN.pushName = YZreGcP.pushName, tUm_KN.key.participant = NPdlthJ;
    const f9_U9AO = GsAFIa.proto.WebMessageInfo.encode(tUm_KN).finish(),
      Y3MvLD = GsAFIa.proto.WebMessageInfo.decode(f9_U9AO),
      ZHD3bFJ = {
        ...pwx6Sc,
        messages: [Y3MvLD],
        type: "append"
      };
    return ZHD3bFJ;
  }
  async ["sendPayment"](MC6mGiE, utqpxnl = "", pwx6Sc, YZreGcP, NPdlthJ, zUTjVu) {
    let tUm_KN = ["AED", "AFN", "ALL", "AMD", "ANG", "AOA", "ARS", "AUD", "AWG", "AZN", "BAM", "BBD", "BDT", "BGN", "BHD", "BIF", "BMD", "BND", "BOB", "BOV", "BRL", "BSD", "BTN", "BWP", "BYR", "BZD", "CAD", "CDF", "CHE", "CHF", "CHW", "CLF", "CLP", "CNY", "COP", "COU", "CRC", "CUC", "CUP", "CVE", "CZK", "DJF", "DKK", "DOP", "DZD", "EGP", "ERN", "ETB", "EUR", "FJD", "FKP", "GBP", "GEL", "GHS", "GIP", "GMD", "GNF", "GTQ", "GYD", "HKD", "HNL", "HRK", "HTG", "HUF", "IDR", "ILS", "INR", "IQD", "IRR", "ISK", "JMD", "JOD", "JPY", "KES", "KGS", "KHR", "KMF", "KPW", "KRW", "KWD", "KYD", "KZT", "LAK", "LBP", "LKR", "LRD", "LSL", "LTL", "LVL", "LYD", "MAD", "MDL", "MGA", "MKD", "MMK", "MNT", "MOP", "MRO", "MUR", "MVR", "MWK", "MXN", "MXV", "MYR", "MZN", "NAD", "NGN", "NIO", "NOK", "NPR", "NZD", "OMR", "PAB", "PEN", "PGK", "PHP", "PKR", "PLN", "PYG", "QAR", "RON", "RSD", "RUB", "RWF", "SAR", "SBD", "SCR", "SDG", "SEK", "SGD", "SHP", "SLL", "SOS", "SRD", "SSP", "STD", "SYP", "SZL", "THB", "TJS", "TMT", "TND", "TOP", "TRY", "TTD", "TWD", "TZS", "UAH", "UGX", "USD", "USN", "USS", "UYI", "UYU", "UZS", "VEF", "VND", "VUV", "WST", "XAF", "XAG", "XAU", "XBA", "XBB", "XBC", "XBD", "XCD", "XDR", "XFU", "XOF", "XPD", "XPF", "XPT", "XTS", "XXX", "YER", "ZAR", "ZMW"],
      f9_U9AO = tUm_KN[Math.floor(Math.random() * tUm_KN.length)];
    const Y3MvLD = {
      amount: {
        currencyCode: NPdlthJ || f9_U9AO,
        offset: 0,
        value: YZreGcP || 9.99
      },
      expiryTimestamp: 0,
      amount1000: (YZreGcP || 9.99) * 1000,
      currencyCodeIso4217: NPdlthJ || f9_U9AO,
      requestFrom: pwx6Sc || "0@s.whatsapp.net",
      noteMessage: {
        extendedTextMessage: {
          text: utqpxnl || "Example Payment Message"
        }
      },
      background: undefined
    };
    return await this.relayMessage(MC6mGiE, {
      requestPaymentMessage: Y3MvLD
    }, {
      ...zUTjVu
    });
  }
  async ["sendFile"](MC6mGiE, utqpxnl, pwx6Sc, YZreGcP = {}, NPdlthJ = {}) {
    let USBMH6 = "",
      Mx8NPke = mk2VGvR,
      gHlk_d4 = tUm_KN;
    if (NPdlthJ.asDocument) {
      USBMH6 = "document";
    }
    if (NPdlthJ.asSticker || new RegExp("webp", "").test(mk2VGvR)) {
      let rLBEvZ = {
        mimetype: mk2VGvR,
        data: kyamM16
      };
      gHlk_d4 = await writeExif(rLBEvZ, {
        packname: "kord",
        author: "m3264",
        categories: NPdlthJ.categories ? NPdlthJ.categories : []
      }), ZHD3bFJ.unlinkSync(tUm_KN), USBMH6 = "sticker", Mx8NPke = "image/webp";
    } else {
      new RegExp("image", "").test(mk2VGvR) ? USBMH6 = "image" : new RegExp("video", "").test(mk2VGvR) ? USBMH6 = "video" : new RegExp("audio", "").test(mk2VGvR) ? USBMH6 = "audio" : USBMH6 = "document";
    }
    await this.sendMessage(MC6mGiE, {
      [USBMH6]: {
        url: gHlk_d4
      },
      mimetype: Mx8NPke,
      fileName: pwx6Sc,
      ...NPdlthJ
    }, {
      quoted: YZreGcP,
      ...NPdlthJ
    });
    return ZHD3bFJ.unlinkSync(gHlk_d4);
  }
}
function kSZ9QA() {
  kSZ9QA = function () {};
}
module.exports = Uwtii6I;