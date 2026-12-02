var t0selR, b7fQVS1, A6nLIJ, UOR3Lki, BWKgbI0, bi7Fsi, He6fS6, OPMxwQF;
function UbY4xJq() {
  var t0selR = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    b7fQVS1,
    A6nLIJ,
    UOR3Lki;
  b7fQVS1 = void 0x0, A6nLIJ = [];
  try {
    b7fQVS1 = Object, A6nLIJ.push("".__proto__.constructor.name);
  } catch (e) {}
  nw3S_lv: for (UOR3Lki = 0; UOR3Lki < t0selR.length; UOR3Lki++) try {
    var BWKgbI0;
    b7fQVS1 = t0selR[UOR3Lki]();
    for (BWKgbI0 = 0; BWKgbI0 < A6nLIJ.length; BWKgbI0++) if (typeof b7fQVS1[A6nLIJ[BWKgbI0]] === "undefined") continue nw3S_lv;
    return b7fQVS1;
  } catch (e) {}
  return b7fQVS1 || this;
}
b7fQVS1 = UbY4xJq() || {}, A6nLIJ = b7fQVS1.TextDecoder, UOR3Lki = b7fQVS1.Uint8Array, BWKgbI0 = b7fQVS1.Buffer, bi7Fsi = b7fQVS1.String || String, He6fS6 = b7fQVS1.Array || Array, OPMxwQF = function () {
  var t0selR = new He6fS6(0x80),
    b7fQVS1,
    A6nLIJ;
  b7fQVS1 = bi7Fsi.fromCodePoint || bi7Fsi.fromCharCode, A6nLIJ = [];
  return function (UOR3Lki) {
    var BWKgbI0, He6fS6, OPMxwQF, QLK7F_;
    He6fS6 = void 0x0, OPMxwQF = UOR3Lki.length, A6nLIJ.length = 0;
    for (QLK7F_ = 0; QLK7F_ < OPMxwQF;) {
      He6fS6 = UOR3Lki[QLK7F_++], He6fS6 <= 0x7f ? BWKgbI0 = He6fS6 : He6fS6 <= 0xdf ? BWKgbI0 = (He6fS6 & 31) << 6 | UOR3Lki[QLK7F_++] & 63 : He6fS6 <= 0xef ? BWKgbI0 = (He6fS6 & 15) << 12 | (UOR3Lki[QLK7F_++] & 63) << 6 | UOR3Lki[QLK7F_++] & 63 : bi7Fsi.fromCodePoint ? BWKgbI0 = (He6fS6 & 7) << 18 | (UOR3Lki[QLK7F_++] & 63) << 12 | (UOR3Lki[QLK7F_++] & 63) << 6 | UOR3Lki[QLK7F_++] & 63 : (BWKgbI0 = 63, QLK7F_ += 3), A6nLIJ.push(t0selR[BWKgbI0] || (t0selR[BWKgbI0] = b7fQVS1(BWKgbI0)));
    }
    return A6nLIJ.join("");
  };
}();
function Gml_6S(b7fQVS1, A6nLIJ, UOR3Lki) {
  switch (b7fQVS1) {
    case "wa6UDv":
      return A6nLIJ * UOR3Lki;
  }
}
const KV4BSp = require("fs"),
  {
    isUrl: _L6TMR,
    getBuffer: O6b_QFd
  } = require("./tools"),
  Kc_h1EN = require("axios"),
  W5jyCI6 = require("form-data"),
  {
    getData: L35hka,
    storeData: jJ_M2pi
  } = require("./db"),
  qIZnvG = require("node-fetch"),
  uAC1e_ = () => {
    return require("../config");
  },
  oiTduK = String(uAC1e_().OWNER_NUMBER || "").trim().replace(new RegExp(":\\d+(?=@)", ""), ""),
  dL7cIT = oiTduK.includes("@") ? oiTduK : "" + oiTduK + "@s.whatsapp.net",
  {
    fromBuffer: T13gQn8
  } = require("file-type"),
  {
    mySudo: ir7XwPb,
    myMods: tZt0Yb,
    isAdmin: pokxdl,
    Baileys: Lk45S_c,
    lidToJid: sy0MCun
  } = require("./func"),
  {
    senderUsername: iT54SQg,
    permissions: jp7FyQ
  } = require("./func"),
  qg7yFp = new Map();
async function uCbkGT(b7fQVS1, A6nLIJ, UOR3Lki, BWKgbI0, bi7Fsi) {
  if (!bi7Fsi) {
    bi7Fsi = void 0;
  }
  if (!BWKgbI0) {
    BWKgbI0 = void 0;
  }
  const He6fS6 = "" + A6nLIJ + ":" + UOR3Lki;
  if (qg7yFp.has(He6fS6)) {
    return qg7yFp.get(He6fS6);
  }
  const nAkZIn = await sy0MCun(b7fQVS1, A6nLIJ, UOR3Lki);
  if (nAkZIn) {
    qg7yFp.set(He6fS6, nAkZIn);
  }
  return nAkZIn || UOR3Lki;
}
async function Irr90y(b7fQVS1, A6nLIJ, UOR3Lki, BWKgbI0, bi7Fsi, He6fS6, OPMxwQF = "unknown subject", QLK7F_ = "Invitation to join my WhatsApp group", UbY4xJq, Wzu2HPi = {}, E1Zjnc, KV4BSp) {
  if (!KV4BSp) {
    KV4BSp = void 0;
  }
  if (!E1Zjnc) {
    E1Zjnc = void 0;
  }
  const qEwLWOI = {
      inviteCode: BWKgbI0,
      inviteExpiration: parseInt(bi7Fsi) || +new Date(new Date() + Gml_6S("wa6UDv", 3, 0x5265c00)),
      groupJid: b7fQVS1,
      groupName: OPMxwQF,
      jpegThumbnail: null,
      caption: QLK7F_
    },
    vMOAqO = {
      groupInviteMessage: qEwLWOI
    },
    J2Nf_nH = He6fS6.Message.encode(vMOAqO).finish(),
    ZjcXb3 = He6fS6.Message.decode(J2Nf_nH),
    JyOERC = XDL2IP(UOR3Lki, ZjcXb3, Wzu2HPi);
  await A6nLIJ.relayMessage(UOR3Lki, JyOERC.message, {
    messageId: JyOERC.key.id
  });
  return JyOERC;
}
async function oiIma4(b7fQVS1, A6nLIJ, UOR3Lki) {
  const He6fS6 = await Lk45S_c(),
    {
      proto: OPMxwQF
    } = He6fS6;
  if (!A6nLIJ) {
    return A6nLIJ;
  }
  if (A6nLIJ.key) {
    A6nLIJ.id = A6nLIJ.key.id, A6nLIJ.isBot = A6nLIJ.id.startsWith("3EB0") && A6nLIJ.id.length === 22, A6nLIJ.isBaileys = A6nLIJ.id.startsWith("3EB0") && A6nLIJ.id.length === 22, A6nLIJ.chat = A6nLIJ.key.remoteJidAlt || A6nLIJ.key.remoteJid, A6nLIJ.fromMe = A6nLIJ.key.fromMe, A6nLIJ.isGroup = A6nLIJ.chat.endsWith("@g.us");
    const JF6PQX = A6nLIJ.fromMe ? [b7fQVS1.user.id, b7fQVS1.user.lid] : A6nLIJ.isGroup ? [A6nLIJ.key.participant, A6nLIJ.key.participantAlt] : [A6nLIJ.key.remoteJid, A6nLIJ.key.remoteJidAlt],
      UpRpwo = JF6PQX.find(b7fQVS1 => {
        return typeof b7fQVS1 === "string" && b7fQVS1.endsWith("@lid");
      }) || null,
      IMt0J3 = JF6PQX.find(b7fQVS1 => {
        return typeof b7fQVS1 === "string" && b7fQVS1.endsWith("@s.whatsapp.net");
      }),
      s2TfMN = IMt0J3 || (UpRpwo ? await uCbkGT(b7fQVS1, A6nLIJ.chat, UpRpwo) : JF6PQX.find(Boolean));
    A6nLIJ.sender = b7fQVS1.decodeJid(s2TfMN || UpRpwo || ""), A6nLIJ.lid = UpRpwo ? b7fQVS1.decodeJid(UpRpwo) : null;
    const zAdUR6 = await tZt0Yb(),
      fvPJYj = await ir7XwPb(),
      xD09xKK = jp7FyQ({
        sender: A6nLIJ.sender,
        aliases: JF6PQX,
        config: uAC1e_(),
        mods: zAdUR6,
        sudo: fvPJYj
      });
    A6nLIJ.username = uAC1e_().OWNER_USERNAME && !(xD09xKK.isCreator && xD09xKK.isSudo) ? await iT54SQg(b7fQVS1, {
      sender: A6nLIJ.sender,
      aliases: JF6PQX,
      isGroup: A6nLIJ.isGroup,
      chat: A6nLIJ.chat,
      fromMe: A6nLIJ.fromMe,
      protocolUsername: A6nLIJ.key.participantUsername
    }, Lk45S_c) : "";
    if (A6nLIJ.isGroup) {
      A6nLIJ.client = b7fQVS1, A6nLIJ.isAdmin = await pokxdl(A6nLIJ);
    }
    Object.assign(A6nLIJ, jp7FyQ({
      sender: A6nLIJ.sender,
      aliases: JF6PQX,
      username: A6nLIJ.username,
      config: uAC1e_(),
      mods: zAdUR6,
      sudo: fvPJYj
    })), A6nLIJ.timestamp = A6nLIJ.messageTimestamp == null ? 0 : typeof A6nLIJ.messageTimestamp === "object" ? typeof A6nLIJ.messageTimestamp.toNumber === "function" ? A6nLIJ.messageTimestamp.toNumber() : A6nLIJ.messageTimestamp.low : Number(A6nLIJ.messageTimestamp), A6nLIJ.ownerJid = dL7cIT, A6nLIJ.user = {}, A6nLIJ.user.jid = E1Zjnc(b7fQVS1.user.id), A6nLIJ.user.number = A6nLIJ.user.jid.replace(new RegExp("[^0-9]", "g"), "");
    if (A6nLIJ.isGroup) {
      A6nLIJ.participant = b7fQVS1.decodeJid(A6nLIJ.key.participant) || "";
    }
  }
  if (A6nLIJ.message) {
    A6nLIJ.mtype = Gml_6S(A6nLIJ.message), A6nLIJ.image = A6nLIJ.mtype === "imageMessage" ? true : false, A6nLIJ.video = A6nLIJ.mtype === "videoMessage" ? true : false, A6nLIJ.audio = A6nLIJ.mtype === "audioMessage" ? true : false, A6nLIJ.sticker = A6nLIJ.mtype === "stickerMessage" ? true : false, A6nLIJ.msg = A6nLIJ.mtype == "viewOnceMessage" || A6nLIJ.mtype == "viewOnceMessageV2" ? A6nLIJ.message[A6nLIJ.mtype].message[Gml_6S(A6nLIJ.message[A6nLIJ.mtype].message)] : A6nLIJ.message[A6nLIJ.mtype];
    try {
      A6nLIJ.body = A6nLIJ.mtype === "conversation" ? A6nLIJ.message.conversation : A6nLIJ.mtype == "imageMessage" && A6nLIJ.message.imageMessage.caption != undefined ? A6nLIJ.message.imageMessage.caption : A6nLIJ.mtype == "videoMessage" && A6nLIJ.message.videoMessage.caption != undefined ? A6nLIJ.message.videoMessage.caption : A6nLIJ.mtype == "extendedTextMessage" && A6nLIJ.message.extendedTextMessage.text != undefined ? A6nLIJ.message.extendedTextMessage.text : A6nLIJ.mtype == "buttonsResponseMessage" ? A6nLIJ.message.buttonsResponseMessage.selectedButtonId : A6nLIJ.mtype == "listResponseMessage" ? A6nLIJ.message.listResponseMessage.singleSelectReply.selectedRowId : A6nLIJ.mtype == "templateButtonReplyMessage" ? A6nLIJ.message.templateButtonReplyMessage.selectedId : A6nLIJ.mtype === "messageContextInfo" ? A6nLIJ.message.buttonsResponseMessage?.selectedButtonId || A6nLIJ.message.listResponseMessage?.singleSelectReply.selectedRowId || A6nLIJ.text : "", A6nLIJ.data = {
        key: A6nLIJ.key,
        message: A6nLIJ.message,
        messageTimestamp: A6nLIJ.messageTimestamp
      };
    } catch {
      A6nLIJ.body = false;
    }
    A6nLIJ.mentionedJid = [];
    if (A6nLIJ.msg?.contextInfo?.mentionedJid?.length) {
      for (let BG0MAie of A6nLIJ.msg.contextInfo.mentionedJid) {
        if (BG0MAie.endsWith("@lid")) {
          BG0MAie = await uCbkGT(b7fQVS1, A6nLIJ.chat, BG0MAie);
        }
        A6nLIJ.mentionedJid.push(b7fQVS1.decodeJid(BG0MAie));
      }
    }
    let Cbgj7z = A6nLIJ.quoted = A6nLIJ.msg?.contextInfo?.quotedMessage || null;
    if (Cbgj7z) {
      let OpKhNt = Gml_6S(Cbgj7z);
      if (!OpKhNt) {
        A6nLIJ.quoted = {}, A6nLIJ.quoted.text = typeof Cbgj7z === "string" ? Cbgj7z : "", A6nLIJ.quoted.mtype = "conversation";
      } else {
        if (OpKhNt === "conversation") {
          A6nLIJ.quoted = {}, A6nLIJ.quoted.text = Cbgj7z[OpKhNt], A6nLIJ.quoted.mtype = OpKhNt;
        } else {
          A6nLIJ.quoted = Cbgj7z[OpKhNt], A6nLIJ.quoted.mtype = OpKhNt;
        }
      }
      A6nLIJ.quoted.i = true, A6nLIJ.quoted.id = A6nLIJ.msg.contextInfo.stanzaId;
      let uCMZhs = A6nLIJ.msg.contextInfo.participant;
      if (uCMZhs && uCMZhs.endsWith("@lid")) {
        uCMZhs = await uCbkGT(b7fQVS1, A6nLIJ.chat, uCMZhs);
      }
      A6nLIJ.quoted.sender = b7fQVS1.decodeJid(uCMZhs), A6nLIJ.quoted.lid = A6nLIJ.msg.contextInfo.participant, A6nLIJ.quoted.fromMe = A6nLIJ.quoted.sender === b7fQVS1.decodeJid(b7fQVS1.user.id), A6nLIJ.quoted.media = new RegExp("image|video|sticker|audio", "").test(A6nLIJ.quoted.mtype);
      if (UOR3Lki && UOR3Lki.getname) {
        A6nLIJ.quoted.pushName = await UOR3Lki.getname(A6nLIJ.quoted.sender, {
          aliases: [A6nLIJ.quoted.lid],
          fallback: "User"
        });
      }
      A6nLIJ.quoted.chat = A6nLIJ.msg.contextInfo.remoteJid || A6nLIJ.chat, A6nLIJ.quoted.fromMe = A6nLIJ.quoted.sender === A6nLIJ.user.jid, A6nLIJ.quoted.isBot = A6nLIJ.quoted.id ? A6nLIJ.quoted.id.startsWith("3EB0") && A6nLIJ.quoted.id.length === 22 : false, A6nLIJ.quoted.isBaileys = A6nLIJ.quoted.id ? A6nLIJ.quoted.id.startsWith("3EB0") && A6nLIJ.quoted.id.length === 22 : false, A6nLIJ.quoted.image = A6nLIJ.quoted.mtype === "imageMessage" ? true : false, A6nLIJ.quoted.video = A6nLIJ.quoted.mtype === "videoMessage" ? true : false, A6nLIJ.quoted.audio = A6nLIJ.quoted.mtype === "audioMessage" ? true : false, A6nLIJ.quoted.sticker = A6nLIJ.quoted.mtype === "stickerMessage" ? true : false, A6nLIJ.quoted.text = A6nLIJ.quoted.text || A6nLIJ.quoted.caption || A6nLIJ.quoted.conversation || A6nLIJ.quoted.contentText || A6nLIJ.quoted.selectedDisplayText || A6nLIJ.quoted.title || "", A6nLIJ.quoted.data = {
        key: A6nLIJ.quoted?.key,
        message: A6nLIJ.quoted?.message
      }, A6nLIJ.quoted.mentionedJid = [];
      if (A6nLIJ.quoted?.contextInfo?.mentionedJid?.length) {
        for (let BG0MAie of A6nLIJ.quoted?.contextInfo?.mentionedJid) {
          if (BG0MAie.endsWith("@lid")) {
            BG0MAie = await uCbkGT(b7fQVS1, A6nLIJ.chat, BG0MAie);
          }
          A6nLIJ.quoted.mentionedJid.push(b7fQVS1.decodeJid(BG0MAie));
        }
      }
      let eh3VkQU = null;
      try {
        if (A6nLIJ.quoted.id && typeof UOR3Lki?.loadMessage === "function") {
          eh3VkQU = await UOR3Lki.loadMessage(A6nLIJ.quoted.chat, A6nLIJ.quoted.id);
        }
      } catch {}
      const iMB1P8s = eh3VkQU?.key,
        _BflB9V = iMB1P8s?.remoteJidAlt || iMB1P8s?.remoteJid,
        ENXVmyJ = iMB1P8s?.fromMe ? [b7fQVS1.user.id, b7fQVS1.user.lid] : _BflB9V?.endsWith("@g.us") ? [iMB1P8s.participant, iMB1P8s.participantAlt] : [iMB1P8s?.remoteJid, iMB1P8s?.remoteJidAlt],
        nl7qDk = b7fQVS1 => {
          return typeof b7fQVS1 === "string" ? b7fQVS1.replace(new RegExp(":\\d+(?=@)", ""), "") : "";
        },
        st461y = [A6nLIJ.quoted.sender, A6nLIJ.quoted.lid].map(nl7qDk).filter(Boolean);
      A6nLIJ.quoted.authorVerified = Boolean(iMB1P8s?.id === A6nLIJ.quoted.id && _BflB9V === A6nLIJ.quoted.chat && ENXVmyJ.some(b7fQVS1 => {
        return st461y.includes(nl7qDk(b7fQVS1));
      })), A6nLIJ.quoted.username = A6nLIJ.quoted.authorVerified && uAC1e_().OWNER_USERNAME ? await iT54SQg(b7fQVS1, {
        sender: A6nLIJ.quoted.sender,
        aliases: ENXVmyJ,
        isGroup: A6nLIJ.quoted.chat.endsWith("@g.us"),
        chat: A6nLIJ.quoted.chat,
        fromMe: iMB1P8s.fromMe,
        protocolUsername: iMB1P8s.participantUsername
      }, Lk45S_c) : "";
      const W2m7j5 = A6nLIJ.quoted.authorVerified ? jp7FyQ({
        sender: A6nLIJ.quoted.sender,
        aliases: ENXVmyJ,
        username: A6nLIJ.quoted.username,
        config: uAC1e_(),
        mods: await tZt0Yb(),
        sudo: await ir7XwPb()
      }) : {
        isCreator: false,
        isSudo: false
      };
      Object.assign(A6nLIJ.quoted, W2m7j5), A6nLIJ.getQuotedObj = A6nLIJ.getQuotedMessage = async () => {
        if (!A6nLIJ.quoted.id) {
          return false;
        }
        let BWKgbI0 = await UOR3Lki.loadMessage(A6nLIJ.chat, A6nLIJ.quoted.id);
        return await oiIma4(b7fQVS1, BWKgbI0, UOR3Lki);
      };
      const TmhGxb5 = {
        remoteJid: A6nLIJ.chat,
        fromMe: false,
        id: A6nLIJ.quoted.id,
        participant: A6nLIJ.quoted.sender
      };
      A6nLIJ.quoted.delete = async () => {
        return await b7fQVS1.sendMessage(A6nLIJ.chat, {
          delete: TmhGxb5
        });
      }, A6nLIJ.quoted.download = () => {
        return b7fQVS1.downloadMediaMessage(A6nLIJ.quoted);
      };
    } else {
      A6nLIJ.quoted = {};
    }
  }
  if (A6nLIJ.msg?.url) {
    A6nLIJ.download = () => {
      return b7fQVS1.downloadMediaMessage(A6nLIJ.msg);
    };
  }
  A6nLIJ.text = A6nLIJ.mtype === "conversation" ? A6nLIJ.message.conversation : A6nLIJ.mtype === "extendedTextMessage" && A6nLIJ.message.extendedTextMessage.text !== undefined ? A6nLIJ.message.extendedTextMessage.text : "", A6nLIJ.isMediaURL = b7fQVS1 => {
    const He6fS6 = ["jpg", "jpeg", "png", "gif", "mp4", "webm", "webp"];
    if (!b7fQVS1.includes(".")) {
      return false;
    }
    const OPMxwQF = b7fQVS1.split(".").pop().toLowerCase();
    return He6fS6.includes(OPMxwQF) && b7fQVS1.startsWith("http");
  }, A6nLIJ.copyNForward = (BWKgbI0 = A6nLIJ.chat, He6fS6 = false, OPMxwQF = {}) => {
    return b7fQVS1.copyNForward(BWKgbI0, A6nLIJ, He6fS6, OPMxwQF);
  }, A6nLIJ.forwardMessage = async (A6nLIJ, BWKgbI0, bi7Fsi = {}) => {
    try {
      const QLK7F_ = {
        forward: {
          key: BWKgbI0.key,
          message: BWKgbI0.message
        },
        ...bi7Fsi
      };
      return await b7fQVS1.sendMessage(A6nLIJ, QLK7F_);
    } catch (error) {
      console.error("Error in forwardMessage:", error);
      throw error;
    }
  }, A6nLIJ.sendsticker = (BWKgbI0, He6fS6 = A6nLIJ.chat, OPMxwQF = {
    mentions: [A6nLIJ.sender]
  }) => {
    return b7fQVS1.sendMessage(He6fS6, {
      sticker: BWKgbI0,
      contextInfo: {
        mentionedJid: OPMxwQF.mentions
      }
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.sendErr = (BWKgbI0, He6fS6 = A6nLIJ.chat) => {
    const nAkZIn = "*" + uAC1e_().BOT_NAME.toUpperCase() + " ERROR!*\n\nCommand: " + A6nLIJ.body + "\n*User:* @" + A6nLIJ.sender.split("@")[0] + " (" + (A6nLIJ.pushName || "No Name") + ")\nChat: " + A6nLIJ.chat + " (" + (A6nLIJ.isGroup ? "Group" : "PM") + ")\nTime: " + new Date().toLocaleString() + "\n\nError:\n```" + (BWKgbI0.stack || BWKgbI0) + "```";
    return b7fQVS1.sendMessage(A6nLIJ.ownerJid, {
      text: nAkZIn,
      mentions: [A6nLIJ.sender]
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.replyimg = (BWKgbI0, He6fS6, OPMxwQF = A6nLIJ.chat, QLK7F_ = {
    mentions: [A6nLIJ.sender]
  }) => {
    return b7fQVS1.sendMessage(OPMxwQF, {
      image: BWKgbI0,
      caption: He6fS6,
      contextInfo: {
        mentionedJid: QLK7F_.mentions
      }
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.imgurl = (BWKgbI0, He6fS6, OPMxwQF = A6nLIJ.chat, QLK7F_ = {
    mentions: [A6nLIJ.sender]
  }) => {
    return b7fQVS1.sendMessage(OPMxwQF, {
      image: {
        url: BWKgbI0
      },
      caption: He6fS6,
      contextInfo: {
        mentionedJid: QLK7F_.mentions
      }
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.axios = (b7fQVS1, A6nLIJ = {}) => {
    return new Promise((BWKgbI0, He6fS6) => {
      Kc_h1EN({
        method: "GET",
        url: b7fQVS1,
        headers: {
          ["User-Agent"]: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/95.0.4638.69 Safari/537.36"
        },
        ...A6nLIJ
      }).then(He6fS6 => {
        return BWKgbI0(He6fS6.data);
      }).catch(BWKgbI0 => {
        return He6fS6(BWKgbI0);
      });
    });
  }, A6nLIJ.btnText = async (BWKgbI0, He6fS6 = {}, OPMxwQF = "𝙺𝚘𝚛𝚍-𝚅𝟸") => {
    const UbY4xJq = Object.entries(He6fS6).map(([BWKgbI0, He6fS6]) => {
      return {
        buttonId: BWKgbI0,
        buttonText: {
          displayText: He6fS6
        },
        type: 1
      };
    });
    return await b7fQVS1.sendMessage(A6nLIJ.chat, {
      text: BWKgbI0,
      footer: OPMxwQF,
      buttons: UbY4xJq,
      headerType: 1
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.sendGroupInviteMessage = async BWKgbI0 => {
    const nAkZIn = BWKgbI0.replace(new RegExp("[^0-9]", "g"), ""),
      UbY4xJq = await b7fQVS1.groupMetadata(A6nLIJ.chat).catch(BWKgbI0 => {}),
      Gml_6S = await UbY4xJq.participants;
    let E1Zjnc = [nAkZIn.toString()],
      _EpRuU = Gml_6S.map(BWKgbI0 => {
        return BWKgbI0.jid || BWKgbI0.phoneNumber;
      }),
      ZxF8J6 = (await Promise.all(E1Zjnc.map(BWKgbI0 => {
        return BWKgbI0.replace(new RegExp("[^0-9]", "g"), "");
      }).filter(BWKgbI0 => {
        return BWKgbI0.length > 4 && BWKgbI0.length < 20 && !_EpRuU.includes(BWKgbI0 + "@s.whatsapp.net");
      }).map(async BWKgbI0 => {
        return [BWKgbI0, await b7fQVS1.onWhatsApp(BWKgbI0 + "@s.whatsapp.net")];
      }))).filter(BWKgbI0 => {
        return BWKgbI0[1][0]?.exists;
      }).map(BWKgbI0 => {
        return BWKgbI0[0] + "@c.us";
      });
    const oiTduK = await b7fQVS1.query({
        tag: "iq",
        attrs: {
          type: "set",
          xmlns: "w:g2",
          to: A6nLIJ.chat
        },
        content: ZxF8J6.map(BWKgbI0 => {
          return {
            tag: "add",
            attrs: {},
            content: [{
              tag: "participant",
              attrs: {
                jid: BWKgbI0
              }
            }]
          };
        })
      }),
      sy0MCun = null,
      UJTL8R = y8kKDOU(oiTduK, "add");
    let JF6PQX = UJTL8R[0].content.filter(BWKgbI0 => {
      return BWKgbI0;
    });
    if (JF6PQX[0].attrs.error == 0x198) {
      return await this.send("Unable to add @" + JF6PQX[0].attrs.jid.split("@")[0] + "!\nThe news is that @" + JF6PQX[0].attrs.jid.split("@")[0] + " just left this group");
    }
    for (const s2TfMN of UJTL8R[0].content.filter(BWKgbI0 => {
      return BWKgbI0.attrs.error == 0x193;
    })) {
      const xD09xKK = s2TfMN.attrs.jid,
        rZhn3S = JyOERC(s2TfMN, "add_request"),
        wfYcQJF = rZhn3S.attrs.code,
        ECNqtup = rZhn3S.attrs.expiration,
        {
          subject: aYwdvh,
          desc: a0SFuv
        } = await b7fQVS1.groupMetadata(A6nLIJ.chat),
        _GiiZ1N = a0SFuv || "Invitation to join my WhatsApp group";
      return await Irr90y(A6nLIJ.chat, b7fQVS1, xD09xKK, wfYcQJF, ECNqtup, OPMxwQF, aYwdvh, _GiiZ1N, sy0MCun);
    }
  }, A6nLIJ.getResponse = async function (b7fQVS1, BWKgbI0 = 0xea60, He6fS6 = false) {
    return new Promise((OPMxwQF, QLK7F_) => {
      const Gml_6S = "resp_" + Math.random().toString(0x24).substring(2, 15),
        E1Zjnc = setTimeout(() => {
          const b7fQVS1 = dgpA5q.findIndex(OPMxwQF => {
            return OPMxwQF.listenerId === Gml_6S;
          });
          if (b7fQVS1 !== -1) {
            dgpA5q.splice(b7fQVS1, 1);
          }
          QLK7F_(new Error("Response timeout"));
        }, BWKgbI0);
      dgpA5q.push({
        on: "text",
        listenerId: Gml_6S,
        fromMe: He6fS6,
        function: async QLK7F_ => {
          if (QLK7F_.chat === A6nLIJ.chat && QLK7F_.key.id !== b7fQVS1.key.id && (!He6fS6 || QLK7F_.fromMe === A6nLIJ.fromMe) && (!QLK7F_.quoted || QLK7F_.quoted && QLK7F_.quoted.id === b7fQVS1.key.id)) {
            clearTimeout(E1Zjnc);
            const bi7Fsi = dgpA5q.findIndex(QLK7F_ => {
              return QLK7F_.listenerId === Gml_6S;
            });
            if (bi7Fsi !== -1) {
              dgpA5q.splice(bi7Fsi, 1);
            }
            OPMxwQF(QLK7F_);
          }
        }
      });
    });
  }, A6nLIJ.upload = (b7fQVS1, A6nLIJ = "normal") => {
    return new Promise(async (BWKgbI0, He6fS6) => {
      try {
        const nAkZIn = new W5jyCI6();
        if (Buffer.isBuffer(b7fQVS1)) {
          const E1Zjnc = await T13gQn8(b7fQVS1);
          let _EpRuU = E1Zjnc ? "file." + E1Zjnc.ext : "file";
          nAkZIn.append("file", b7fQVS1, _EpRuU);
        } else {
          if (typeof b7fQVS1 === "string" && KV4BSp.existsSync(b7fQVS1)) {
            const _EpRuU = b7fQVS1.split("/").pop();
            nAkZIn.append("file", KV4BSp.createReadStream(b7fQVS1), _EpRuU);
          } else {
            return He6fS6(new Error("Invalid file input. Provide a buffer or a valid file path."));
          }
        }
        const qg7yFp = A6nLIJ === "normal" ? "/upload" : "/temp-upload",
          UJTL8R = [(process.env.KORD_CDN_URL || "https://cdn.kordai.tech").replace(new RegExp("\\/$", ""), "")];
        let JF6PQX = null,
          UpRpwo = null;
        for (const IMt0J3 of [...new Set(UJTL8R)]) try {
          const s2TfMN = await Kc_h1EN.post("" + IMt0J3 + qg7yFp, nAkZIn, {
            headers: {
              ["X-API-Key"]: "kordAi.key",
              ...nAkZIn.getHeaders()
            },
            timeout: 0x7530
          });
          if (s2TfMN.data?.data?.filename) {
            JF6PQX = "" + IMt0J3 + "/serve/" + s2TfMN.data.data.filename;
            break;
          }
          UpRpwo = new Error("Upload failed: No filename returned from server.");
        } catch (error) {
          UpRpwo = error;
        }
        if (JF6PQX) {
          BWKgbI0(JF6PQX);
        } else {
          He6fS6(new Error("Upload error: " + (UpRpwo?.response?.data || UpRpwo?.message)));
        }
      } catch (error) {
        He6fS6(new Error("Upload error: " + (error.response?.data || error.message)));
      }
    });
  }, A6nLIJ.sendstk = async (BWKgbI0, He6fS6 = {
    packname: uAC1e_().STICKER_PACKNAME,
    author: uAC1e_().STICKER_AUTHOR
  }) => {
    let OPMxwQF, QLK7F_;
    try {
      QLK7F_ = Buffer.isBuffer(BWKgbI0) ? BWKgbI0 : new RegExp("^data:[^;]+;base64,", "i").test(BWKgbI0) ? Buffer.from(BWKgbI0.split(",")[1], "base64") : new RegExp("^https?:\\/\\/", "").test(BWKgbI0) ? await O6b_QFd(BWKgbI0) : KV4BSp.existsSync(BWKgbI0) ? (OPMxwQF = BWKgbI0, await KV4BSp.promises.readFile(BWKgbI0)) : null;
      if (!QLK7F_ || QLK7F_.length === 0) {
        throw new Error("Invalid content: must be a Buffer, Base64 data URI, URL, or file path");
      }
    } catch (error) {
      throw new Error("Failed to process content: " + error.message);
    }
    let _EpRuU;
    try {
      ({
        mime: _EpRuU
      } = await T13gQn8(QLK7F_));
    } catch (error) {
      throw new Error("Failed to detect mime type: " + error.message);
    }
    try {
      const qg7yFp = A6nLIJ.chat,
        UJTL8R = He6fS6.packname || He6fS6.author,
        JF6PQX = {
          ...He6fS6,
          ephemeralExpiration: ZxF8J6
        },
        UpRpwo = {
          quoted: He6fS6.quoted
        };
      if (_EpRuU.includes("webp")) {
        const zAdUR6 = await vMOAqO(QLK7F_, {
          packname: He6fS6.packname,
          author: He6fS6.author || (He6fS6.packname ? "" : " ")
        });
        return await b7fQVS1.sendMessage(qg7yFp, {
          sticker: {
            url: zAdUR6
          },
          ...JF6PQX
        }, UpRpwo);
      }
      const fvPJYj = _EpRuU.includes("image"),
        xD09xKK = fvPJYj ? XDL2IP : qEwLWOI,
        rZhn3S = fvPJYj ? J2Nf_nH : ZjcXb3;
      return await b7fQVS1.sendMessage(qg7yFp, {
        sticker: UJTL8R ? {
          url: await rZhn3S(QLK7F_, {
            packname: He6fS6.packname,
            author: He6fS6.author
          })
        } : await xD09xKK(QLK7F_),
        ...JF6PQX
      }, UpRpwo);
    } catch (error) {
      throw new Error("Failed to send sticker: " + error.message);
    }
  }, A6nLIJ.reply = async (BWKgbI0, He6fS6 = {
    packname: uAC1e_().STICKER_PACKNAME,
    author: uAC1e_().STICKER_AUTHOR,
    thumbnail: "https://cdn.kordai.tech/serve/tuNyPANPYD2v.png"
  }, OPMxwQF = "text") => {
    switch (OPMxwQF.toLowerCase()) {
      case "text":
        {
          let _EpRuU = await b7fQVS1.sendMessage(A6nLIJ.chat, {
            text: BWKgbI0,
            ...He6fS6
          }, {
            quoted: A6nLIJ
          });
          _EpRuU.edit = async BWKgbI0 => {
            return await b7fQVS1.relayMessage(A6nLIJ.chat, {
              protocolMessage: {
                key: _EpRuU.key,
                type: 14,
                editedMessage: {
                  conversation: BWKgbI0
                }
              }
            }, {});
          }, _EpRuU.react = async BWKgbI0 => {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              react: {
                text: BWKgbI0,
                key: _EpRuU.key
              }
            });
          }, _EpRuU.delete = async () => {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              delete: _EpRuU.key
            });
          };
          return _EpRuU;
        }
        break;
      case "image":
        {
          if (Buffer.isBuffer(BWKgbI0)) {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              image: BWKgbI0,
              ...He6fS6
            }, {
              quoted: A6nLIJ
            });
          } else {
            if (_L6TMR(BWKgbI0)) {
              return await b7fQVS1.sendMessage(A6nLIJ.chat, {
                image: {
                  url: BWKgbI0
                },
                ...He6fS6
              }, {
                quoted: A6nLIJ
              });
            } else {
              throw new Error("Invalid image content");
            }
          }
        }
        break;
      case "video":
        {
          if (Buffer.isBuffer(BWKgbI0)) {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              video: BWKgbI0,
              ...He6fS6
            }, {
              ...He6fS6,
              quoted: A6nLIJ
            });
          } else {
            if (_L6TMR(BWKgbI0)) {
              return await b7fQVS1.sendMessage(A6nLIJ.chat, {
                video: {
                  url: BWKgbI0
                },
                ...He6fS6
              }, {
                ...He6fS6,
                quoted: A6nLIJ
              });
            }
          }
        }
        break;
      case "audio":
        {
          if (Buffer.isBuffer(BWKgbI0)) {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              audio: BWKgbI0,
              ...He6fS6
            }, {
              ...He6fS6
            });
          } else {
            if (_L6TMR(BWKgbI0)) {
              return await b7fQVS1.sendMessage(A6nLIJ.chat, {
                audio: {
                  url: BWKgbI0
                },
                ...He6fS6
              }, {
                ...He6fS6,
                quoted: A6nLIJ
              });
            }
          }
        }
        break;
      case "ad":
        {
          let sy0MCun = null;
          if (He6fS6?.thumbnail) {
            if (typeof He6fS6.thumbnail === "string" && He6fS6.thumbnail.startsWith("http")) {
              sy0MCun = await qIZnvG(He6fS6.thumbnail).then(BWKgbI0 => {
                return BWKgbI0.buffer();
              });
            } else {
              if (Buffer.isBuffer(He6fS6.thumbnail)) {
                sy0MCun = He6fS6.thumbnail;
              }
            }
          }
          const JF6PQX = {
            externalAdReply: {
              title: He6fS6.title || uAC1e_().BOT_NAME,
              body: He6fS6.body || "Muna, Multi functional WhatsApp bot",
              mediaType: He6fS6.mediaType || 1,
              thumbnailUrl: typeof He6fS6.thumbnail === "string" ? He6fS6.thumbnail : undefined,
              mediaUrl: He6fS6.mediaUrl || "https://github.com/callmidavid/muna",
              sourceUrl: He6fS6.sourceUrl || "https://github.com/callmidavid/muna",
              showAdAttribution: He6fS6.showAdAttribution || false,
              renderLargerThumbnail: He6fS6.renderLargerThumbnail || false
            }
          };
          let UpRpwo = {
            contextInfo: JF6PQX
          };
          if (He6fS6.adType === "image") {
            if (Buffer.isBuffer(BWKgbI0)) {
              UpRpwo.image = BWKgbI0;
            } else {
              if (_L6TMR(BWKgbI0)) {
                UpRpwo.image = {
                  url: BWKgbI0
                };
              } else {
                throw new Error("Invalid image content for ad");
              }
            }
          } else {
            if (He6fS6.adType === "video") {
              if (Buffer.isBuffer(BWKgbI0)) {
                UpRpwo.video = BWKgbI0;
              } else {
                if (_L6TMR(BWKgbI0)) {
                  UpRpwo.video = {
                    url: BWKgbI0
                  };
                } else {
                  throw new Error("Invalid video content for ad");
                }
              }
            } else {
              if (He6fS6.adType === "audio") {
                if (Buffer.isBuffer(BWKgbI0)) {
                  UpRpwo.audio = BWKgbI0;
                } else {
                  if (_L6TMR(BWKgbI0)) {
                    UpRpwo.audio = {
                      url: BWKgbI0
                    };
                  } else {
                    throw new Error("Invalid audio content for ad");
                  }
                }
              } else {
                if (He6fS6.adType === "document") {
                  if (!He6fS6.mimetype) {
                    throw new Error("Mimetype is required for document ad");
                  }
                  if (Buffer.isBuffer(BWKgbI0)) {
                    UpRpwo.document = BWKgbI0;
                  } else {
                    if (_L6TMR(BWKgbI0)) {
                      UpRpwo.document = {
                        url: BWKgbI0
                      };
                    } else {
                      throw new Error("Invalid document content for ad");
                    }
                  }
                } else {
                  UpRpwo.text = BWKgbI0;
                }
              }
            }
          }
          return await b7fQVS1.sendMessage(A6nLIJ.chat, {
            ...UpRpwo,
            ...He6fS6
          }, {
            quoted: A6nLIJ
          });
        }
        break;
      case "sticker":
        return await A6nLIJ.sendstk(BWKgbI0, {
          packname: He6fS6.packname,
          author: He6fS6.author,
          ...He6fS6
        });
      case "document":
        if (!He6fS6.mimetype) {
          throw new Error("Mimetype is required for document");
        }
        if (Buffer.isBuffer(BWKgbI0)) {
          return b7fQVS1.sendMessage(A6nLIJ.chat, {
            document: BWKgbI0,
            ...He6fS6
          }, {
            quoted: A6nLIJ
          });
        } else {
          if (_L6TMR(BWKgbI0)) {
            return b7fQVS1.sendMessage(A6nLIJ.chat, {
              document: {
                url: BWKgbI0
              },
              ...He6fS6
            }, {
              quoted: A6nLIJ
            });
          }
        }
        break;
    }
  }, A6nLIJ.send = async (BWKgbI0, He6fS6 = {
    packname: uAC1e_().STICKER_PACKNAME,
    author: uAC1e_().STICKER_AUTHOR,
    thumbnail: "https://cdn.kordai.tech/serve/tuNyPANPYD2v.png"
  }, OPMxwQF = "text") => {
    var QLK7F_;
    switch (OPMxwQF.toLowerCase()) {
      case "text":
        {
          let Gml_6S = await b7fQVS1.sendMessage(A6nLIJ.chat, {
            text: BWKgbI0,
            ...He6fS6
          }, {
            quoted: A6nLIJ
          });
          Gml_6S.edit = async BWKgbI0 => {
            return await b7fQVS1.relayMessage(A6nLIJ.chat, {
              protocolMessage: {
                key: Gml_6S.key,
                type: 14,
                editedMessage: {
                  conversation: BWKgbI0
                }
              }
            }, {});
          }, Gml_6S.react = async BWKgbI0 => {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              react: {
                text: BWKgbI0,
                key: Gml_6S.key
              }
            });
          }, Gml_6S.delete = async () => {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              delete: Gml_6S.key
            });
          };
          return Gml_6S;
        }
        break;
      case "image":
        {
          let Gml_6S;
          if (Buffer.isBuffer(BWKgbI0)) {
            Gml_6S = await b7fQVS1.sendMessage(A6nLIJ.chat, {
              image: BWKgbI0,
              ...He6fS6
            }, {
              quoted: A6nLIJ
            });
          } else {
            if (_L6TMR(BWKgbI0)) {
              Gml_6S = await b7fQVS1.sendMessage(A6nLIJ.chat, {
                image: {
                  url: BWKgbI0
                },
                ...He6fS6
              }, {
                quoted: A6nLIJ
              });
            } else {
              throw new Error("Invalid image content");
            }
          }
          Gml_6S.edit = async BWKgbI0 => {
            return await b7fQVS1.relayMessage(A6nLIJ.chat, {
              protocolMessage: {
                key: Gml_6S.key,
                type: 14,
                editedMessage: {
                  conversation: BWKgbI0
                }
              }
            }, {});
          }, Gml_6S.react = async BWKgbI0 => {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              react: {
                text: BWKgbI0,
                key: Gml_6S.key
              }
            });
          }, Gml_6S.delete = async () => {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              delete: Gml_6S.key
            });
          };
          return Gml_6S;
        }
        break;
      case "video":
        {
          if (Buffer.isBuffer(BWKgbI0)) {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              video: BWKgbI0,
              ...He6fS6
            }, {
              ...He6fS6,
              quoted: A6nLIJ
            });
          } else {
            if (_L6TMR(BWKgbI0)) {
              return await b7fQVS1.sendMessage(A6nLIJ.chat, {
                video: {
                  url: BWKgbI0
                },
                ...He6fS6
              }, {
                ...He6fS6,
                quoted: A6nLIJ
              });
            }
          }
        }
        break;
      case "audio":
        {
          if (Buffer.isBuffer(BWKgbI0)) {
            return await b7fQVS1.sendMessage(A6nLIJ.chat, {
              audio: BWKgbI0,
              ...He6fS6
            }, {
              ...He6fS6
            });
          } else {
            if (_L6TMR(BWKgbI0)) {
              return await b7fQVS1.sendMessage(A6nLIJ.chat, {
                audio: {
                  url: BWKgbI0
                },
                ...He6fS6
              }, {
                ...He6fS6,
                quoted: A6nLIJ
              });
            }
          }
        }
        break;
      case "ad":
        {
          let E1Zjnc = null;
          if (He6fS6?.thumbnail) {
            if (typeof He6fS6.thumbnail === "string" && He6fS6.thumbnail.startsWith("http")) {
              E1Zjnc = await qIZnvG(He6fS6.thumbnail).then(BWKgbI0 => {
                return BWKgbI0.buffer();
              });
            } else {
              if (Buffer.isBuffer(He6fS6.thumbnail)) {
                E1Zjnc = He6fS6.thumbnail;
              }
            }
          }
          const y8kKDOU = {
            externalAdReply: {
              title: He6fS6.title || uAC1e_().BOT_NAME,
              body: He6fS6.body || "Muna, Multi functional WhatsApp bot",
              mediaType: He6fS6.mediaType || 1,
              thumbnailUrl: typeof He6fS6.thumbnail === "string" ? He6fS6.thumbnail : undefined,
              mediaUrl: He6fS6.mediaUrl || "https://github.com/callmidavid/muna",
              sourceUrl: He6fS6.sourceUrl || "https://github.com/callmidavid/muna",
              showAdAttribution: He6fS6.showAdAttribution || false,
              renderLargerThumbnail: He6fS6.renderLargerThumbnail || false
            }
          };
          let oiTduK = {
            contextInfo: y8kKDOU
          };
          if (He6fS6.adType === "image") {
            if (Buffer.isBuffer(BWKgbI0)) {
              oiTduK.image = BWKgbI0;
            } else {
              if (_L6TMR(BWKgbI0)) {
                oiTduK.image = {
                  url: BWKgbI0
                };
              } else {
                throw new Error("Invalid image content for ad");
              }
            }
          } else {
            if (He6fS6.adType === "video") {
              if (Buffer.isBuffer(BWKgbI0)) {
                oiTduK.video = BWKgbI0;
              } else {
                if (_L6TMR(BWKgbI0)) {
                  oiTduK.video = {
                    url: BWKgbI0
                  };
                } else {
                  throw new Error("Invalid video content for ad");
                }
              }
            } else {
              if (He6fS6.adType === "audio") {
                if (Buffer.isBuffer(BWKgbI0)) {
                  oiTduK.audio = BWKgbI0;
                } else {
                  if (_L6TMR(BWKgbI0)) {
                    oiTduK.audio = {
                      url: BWKgbI0
                    };
                  } else {
                    throw new Error("Invalid audio content for ad");
                  }
                }
              } else {
                if (He6fS6.adType === "document") {
                  if (!He6fS6.mimetype) {
                    throw new Error("Mimetype is required for document ad");
                  }
                  if (Buffer.isBuffer(BWKgbI0)) {
                    oiTduK.document = BWKgbI0;
                  } else {
                    if (_L6TMR(BWKgbI0)) {
                      oiTduK.document = {
                        url: BWKgbI0
                      };
                    } else {
                      throw new Error("Invalid document content for ad");
                    }
                  }
                } else {
                  oiTduK.text = BWKgbI0;
                }
              }
            }
          }
          return await b7fQVS1.sendMessage(A6nLIJ.chat, {
            ...oiTduK,
            ...He6fS6
          }, {
            quoted: A6nLIJ
          });
        }
        break;
      case "template":
        let sy0MCun = await generateWAMessage(A6nLIJ.chat, BWKgbI0, He6fS6),
          qg7yFp = {
            viewOnceMessage: {
              message: {
                ...sy0MCun.message
              }
            }
          };
        await b7fQVS1.relayMessage(A6nLIJ.chat, qg7yFp, {
          messageId: sy0MCun.key.id
        });
        break;
      case "sticker":
        return await A6nLIJ.sendstk(BWKgbI0, {
          packname: He6fS6.packname,
          author: He6fS6.author,
          ...He6fS6
        });
      case "document":
        if (!He6fS6.mimetype) {
          throw new Error("Mimetype is required for document");
        }
        if (Buffer.isBuffer(BWKgbI0)) {
          return b7fQVS1.sendMessage(A6nLIJ.chat, {
            document: BWKgbI0,
            ...He6fS6
          });
        } else {
          if (_L6TMR(BWKgbI0)) {
            return b7fQVS1.sendMessage(A6nLIJ.chat, {
              document: {
                url: BWKgbI0
              },
              ...He6fS6
            }, {
              quoted: A6nLIJ
            });
          }
        }
        break;
      case "react":
        return await b7fQVS1.sendMessage(A6nLIJ.chat, {
          react: {
            text: BWKgbI0.text,
            key: BWKgbI0.key
          }
        });
      case "delete":
        return b7fQVS1.sendMessage(A6nLIJ.chat, {
          delete: {
            remoteJid: BWKgbI0.chat,
            fromMe: BWKgbI0.fromMe,
            id: BWKgbI0.id,
            participant: BWKgbI0.sender
          }
        });
      case "poll":
        QLK7F_ = (await L35hka("poll_message")) || {};
        if (!Array.isArray(QLK7F_.message)) {
          QLK7F_.message = [];
        }
        const JF6PQX = await b7fQVS1.sendMessage(A6nLIJ.chat, {
          poll: {
            name: BWKgbI0.name,
            values: BWKgbI0.values.map(BWKgbI0 => {
              return BWKgbI0.name;
            }),
            selectableCount: BWKgbI0.selectableCount
          },
          ephemeralExpiration: ZxF8J6
        }, {
          quoted: He6fS6.quoted
        });
        QLK7F_.message.push({
          [JF6PQX.key.id]: {
            withPrefix: BWKgbI0.withPrefix || false,
            values: BWKgbI0.values,
            onlyOnce: BWKgbI0.onlyOnce || false,
            participates: BWKgbI0.participates || [],
            votes: []
          }
        }), await jJ_M2pi("poll_message", QLK7F_);
        return JF6PQX;
    }
  }, A6nLIJ.senddoc = (UOR3Lki, BWKgbI0, He6fS6 = A6nLIJ.chat, OPMxwQF = {
    mentions: [A6nLIJ.sender],
    filename: uAC1e_().OWNER_NAME,
    mimetype: BWKgbI0,
    externalAdRepl: {
      title: uAC1e_().OWNER_NAME,
      body: " ",
      thumbnailUrl: "",
      thumbnail: "https://cdn.kordai.tech/serve/nqCgNgzzeflU.jpg",
      mediaType: 1,
      mediaUrl: "",
      sourceUrl: "https://cdn.kordai.tech/serve/nqCgNgzzeflU.jpg"
    }
  }) => {
    return b7fQVS1.sendMessage(He6fS6, {
      document: UOR3Lki,
      mimetype: OPMxwQF.mimetype,
      fileName: OPMxwQF.filename,
      contextInfo: {
        externalAdReply: OPMxwQF.externalAdRepl,
        mentionedJid: OPMxwQF.mentions
      }
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.sendcontact = (UOR3Lki, BWKgbI0, He6fS6) => {
    var OPMxwQF = "BEGIN:VCARD\n" + "VERSION:3.0\n" + "FN:" + UOR3Lki + "\n" + "ORG:" + BWKgbI0 + ";\n" + "TEL;type=CELL;type=VOICE;waid=" + He6fS6 + ":+" + He6fS6 + "\n" + "END:VCARD";
    b7fQVS1.sendMessage(A6nLIJ.chat, {
      contacts: {
        displayName: UOR3Lki,
        contacts: [{
          vcard: OPMxwQF
        }]
      }
    }, {
      quoted: A6nLIJ
    });
  }, A6nLIJ.react = BWKgbI0 => {
    return b7fQVS1.sendMessage(A6nLIJ.chat, {
      react: {
        text: BWKgbI0,
        key: A6nLIJ.key
      }
    });
  }, A6nLIJ.client = b7fQVS1;
  return A6nLIJ;
}
function yIbse9z() {
  yIbse9z = function () {};
}
module.exports = {
  smsg: oiIma4
};