var vWOfmv, Znmfkn, Inz7CCK, f3lESgw, urfY3P, ym2U5z, oQ7Aza, Y2C7E9;
function ecUtF2() {
  var vWOfmv = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Znmfkn,
    Inz7CCK,
    f3lESgw;
  Znmfkn = void 0x0, Inz7CCK = [];
  try {
    Znmfkn = Object, Inz7CCK.push("".__proto__.constructor.name);
  } catch (e) {}
  gyxTsi: for (f3lESgw = 0; f3lESgw < vWOfmv.length; f3lESgw++) try {
    var urfY3P;
    Znmfkn = vWOfmv[f3lESgw]();
    for (urfY3P = 0; urfY3P < Inz7CCK.length; urfY3P++) if (typeof Znmfkn[Inz7CCK[urfY3P]] === "undefined") continue gyxTsi;
    return Znmfkn;
  } catch (e) {}
  return Znmfkn || this;
}
Znmfkn = ecUtF2() || {}, Inz7CCK = Znmfkn.TextDecoder, f3lESgw = Znmfkn.Uint8Array, urfY3P = Znmfkn.Buffer, ym2U5z = Znmfkn.String || String, oQ7Aza = Znmfkn.Array || Array, Y2C7E9 = function () {
  var vWOfmv = new oQ7Aza(128),
    Znmfkn,
    Inz7CCK;
  Znmfkn = ym2U5z.fromCodePoint || ym2U5z.fromCharCode, Inz7CCK = [];
  return function (f3lESgw) {
    var urfY3P, oQ7Aza, Y2C7E9, Eu0ENB;
    oQ7Aza = void 0x0, Y2C7E9 = f3lESgw.length, Inz7CCK.length = 0;
    for (Eu0ENB = 0; Eu0ENB < Y2C7E9;) {
      oQ7Aza = f3lESgw[Eu0ENB++], oQ7Aza <= 0x7f ? urfY3P = oQ7Aza : oQ7Aza <= 0xdf ? urfY3P = (oQ7Aza & 31) << 6 | f3lESgw[Eu0ENB++] & 63 : oQ7Aza <= 0xef ? urfY3P = (oQ7Aza & 15) << 12 | (f3lESgw[Eu0ENB++] & 63) << 6 | f3lESgw[Eu0ENB++] & 63 : ym2U5z.fromCodePoint ? urfY3P = (oQ7Aza & 7) << 18 | (f3lESgw[Eu0ENB++] & 63) << 12 | (f3lESgw[Eu0ENB++] & 63) << 6 | f3lESgw[Eu0ENB++] & 63 : (urfY3P = 63, Eu0ENB += 0x3), Inz7CCK.push(vWOfmv[urfY3P] || (vWOfmv[urfY3P] = Znmfkn(urfY3P)));
    }
    return Inz7CCK.join("");
  };
}();
function osrQTJk(vWOfmv, Znmfkn, Inz7CCK) {
  switch (vWOfmv) {
    case "nvMJnTE":
      return Znmfkn * Inz7CCK;
  }
}
const cWES8y2 = require("chalk"),
  FWHmSC = () => {
    return require("../../config");
  },
  {
    commands: unZC759
  } = require("../plugin"),
  {
    getData: MDvLA9U,
    storeData: ognh0XZ
  } = require("../db"),
  {
    smsg: BSJ_eZA
  } = require("../message"),
  {
    Baileys: getBaileysApi
  } = require("../func"),
  Kia96E = require("./poll"),
  KbAfnce = require("./cmd");
global.stats = {
  msgc: 0,
  cmdc: new Map(),
  cmdl: []
};
const jU9n5UK = new Map(),
  Xl48GfE = new Map();
let LGeS7sX = null,
  io1jBbm = 0,
  AJR6xJ = null,
  DuAkK4 = 0;
const CLUV4nC = () => {
  setInterval(() => {
    const f3lESgw = Date.now();
    for (const [urfY3P, ym2U5z] of jU9n5UK) if (f3lESgw - ym2U5z > 0x1b7740) {
      jU9n5UK.delete(urfY3P);
    }
  }, osrQTJk("nvMJnTE", 5, 60) * 1000);
};
CLUV4nC();
const FoGLQxV = Znmfkn => {
    return Znmfkn && Znmfkn.message && Znmfkn.key?.id;
  },
  OAz7kZ0 = async () => {
    const vWOfmv = Date.now();
    if (LGeS7sX && vWOfmv - io1jBbm < 60000) {
      return LGeS7sX;
    }
    LGeS7sX = (await MDvLA9U("banned")) || [], io1jBbm = vWOfmv;
    return LGeS7sX;
  },
  Y_KPFPR = async () => {
    const f3lESgw = Date.now();
    if (AJR6xJ && f3lESgw - DuAkK4 < 60000) {
      return AJR6xJ;
    }
    AJR6xJ = (await MDvLA9U("permit_cmd")) || {}, DuAkK4 = f3lESgw;
    return AJR6xJ;
  },
  jIcLR2_ = async (Znmfkn, Inz7CCK, f3lESgw) => {
    try {
      if (Znmfkn.type !== "notify") {
        return;
      }
      const oQ7Aza = Znmfkn.messages?.[0];
      if (!FoGLQxV(oQ7Aza)) {
        return;
      }
      if (oQ7Aza.messageStubType) {
        return;
      }
      const Y2C7E9 = oQ7Aza.key.id;
      if (jU9n5UK.has(Y2C7E9)) {
        return;
      }
      jU9n5UK.set(Y2C7E9, Date.now());
      if (oQ7Aza.key.remoteJid?.endsWith("@g.us")) {
        const osrQTJk = oQ7Aza.key.remoteJid;
        if (!Xl48GfE.has(osrQTJk)) {
          try {
            const aLohtL = await _P5aYw(Inz7CCK, osrQTJk);
            let fU1CGyi = (await MDvLA9U("lidJids")) || {},
              lE9ONU = false;
            for (let c1Comz of aLohtL.participants) {
              if (c1Comz.id && c1Comz.jid || c1Comz.phoneNumber && !fU1CGyi[c1Comz.id]) {
                fU1CGyi[c1Comz.id] = c1Comz.jid || c1Comz.phoneNumber, lE9ONU = true;
              }
            }
            if (lE9ONU) {
              await ognh0XZ("lidJids", fU1CGyi);
            }
            Xl48GfE.set(osrQTJk, true);
          } catch (e) {
            console.log("Error saving lidJids for group:", e.message);
          }
        }
      }
      let LbpPqb;
      const {
          normalizeMessageContent: gYV2ELD
        } = await getBaileysApi(),
        kUW3qU = gYV2ELD(oQ7Aza.message),
        ZEr7lWO = Boolean(kUW3qU?.pollUpdateMessage);
      if (ZEr7lWO) {
        LbpPqb = await Kia96E.handle(Znmfkn, Inz7CCK, f3lESgw, ahP4nIu);
        if (!LbpPqb) {
          return;
        }
      } else {
        LbpPqb = await BSJ_eZA(Inz7CCK, oQ7Aza, f3lESgw);
      }
      global.stats.msgc++;
      const FIPeUe = FWHmSC().ALWAYS_ONLINE,
        XuGaZ_ = HGZ_zY(FIPeUe) ? "available" : FWHmSC().BOT_PRESENCE || "unavailable";
      if (LbpPqb.chat !== "120363420506313518@g.us") {
        Inz7CCK.sendPresenceUpdate(XuGaZ_, LbpPqb.chat).catch(() => {});
      }
      if (oQ7Aza.key.remoteJid === "status@broadcast") {
        if (HGZ_zY(FWHmSC().STATUS_VIEW)) {
          if (HGZ_zY(FWHmSC().STATUS_VIEW) === true) {
            Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
          } else {
            if (FWHmSC().STATUS_VIEW.match(new RegExp("only-view", "gi"))) {
              const NiExdsU = pfmNYF(FWHmSC().STATUS_VIEW);
              if (NiExdsU.includes(LbpPqb.sender)) {
                Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
              }
            } else {
              if (FWHmSC().STATUS_VIEW.match(new RegExp("not-view", "gi"))) {
                const NiExdsU = pfmNYF(FWHmSC().STATUS_VIEW);
                if (!NiExdsU.includes(LbpPqb.sender)) {
                  Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
                }
              }
            }
          }
        }
        if (HGZ_zY(FWHmSC().LIKE_STATUS)) {
          const Ac5mrry = (FWHmSC().STATUS_EMOJI || "\uD83E\uDD0D").split(","),
            wqRTnI = Ac5mrry.length > 1 ? Ac5mrry[Math.floor(Math.random() * Ac5mrry.length)] : Ac5mrry[0];
          if (oQ7Aza.key.remoteJid && oQ7Aza.key.participant) {
            Inz7CCK.sendMessage(oQ7Aza.key.remoteJid, {
              react: {
                key: oQ7Aza.key,
                text: wqRTnI
              }
            }, {
              statusJidList: [oQ7Aza.key.participant]
            }).catch(() => {});
          }
        }
        if (HGZ_zY(FWHmSC().SAVE_STATUS) && !LbpPqb.message.protocolMessage) {
          const iUy5oAL = LbpPqb.mtype,
            NO_UCa = iUy5oAL !== "extendedTextMessage" ? await LbpPqb.client.downloadMediaMessage(LbpPqb).catch(() => {
              return null;
            }) : null,
            _Q4172 = LbpPqb.body || LbpPqb.caption || "";
          let Cfs8agw = {};
          if (iUy5oAL === "imageMessage") {
            Cfs8agw.image = NO_UCa;
            if (_Q4172) {
              Cfs8agw.caption = _Q4172;
            }
          } else {
            if (iUy5oAL === "videoMessage") {
              Cfs8agw.video = NO_UCa;
              if (_Q4172) {
                Cfs8agw.caption = _Q4172;
              }
            } else {
              if (iUy5oAL === "audioMessage") {
                Cfs8agw.audio = NO_UCa;
              } else {
                Cfs8agw.text = _Q4172;
              }
            }
          }
          Inz7CCK.sendMessage(LbpPqb.ownerJid, Cfs8agw, {
            quoted: LbpPqb
          }).catch(() => {});
        }
        return;
      }
      if (HGZ_zY(FWHmSC().READ_MESSAGE)) {
        Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
      }
      let OJdjg1 = !FWHmSC().PREFIX || FWHmSC().PREFIX === "false" || FWHmSC().PREFIX === "null" ? false : FWHmSC().PREFIX.trim(),
        ExvXQo2 = OJdjg1 === false ? false : true;
      if (OJdjg1 !== false && OJdjg1.startsWith("[") && OJdjg1.endsWith("]")) {
        let JRqytYS = OJdjg1.replace("[", "").replace("]", "");
        for (let KmNAFG of JRqytYS) {
          if (LbpPqb.body.startsWith(KmNAFG)) {
            function x4gHbe() {
              (function (Znmfkn) {
                var Inz7CCK = String.fromCharCode,
                  f3lESgw,
                  urfY3P,
                  ym2U5z;
                function oQ7Aza(Znmfkn) {
                  var Inz7CCK = [],
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza;
                  f3lESgw = 0, urfY3P = Znmfkn.length, ym2U5z = void 0x0, oQ7Aza = void 0x0;
                  while (f3lESgw < urfY3P) {
                    ym2U5z = Znmfkn.charCodeAt(f3lESgw++), ym2U5z >= 55296 && ym2U5z <= 0xdbff && f3lESgw < urfY3P ? (oQ7Aza = Znmfkn.charCodeAt(f3lESgw++), (oQ7Aza & 0xfc00) == 56320 ? Inz7CCK.push(((ym2U5z & 1023) << 10) + (oQ7Aza & 1023) + 65536) : (Inz7CCK.push(ym2U5z), f3lESgw--)) : Inz7CCK.push(ym2U5z);
                  }
                  return Inz7CCK;
                }
                function Y2C7E9(Znmfkn) {
                  var f3lESgw = Znmfkn.length,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza;
                  urfY3P = -1, ym2U5z = void 0x0, oQ7Aza = "";
                  while (++urfY3P < f3lESgw) {
                    ym2U5z = Znmfkn[urfY3P];
                    if (ym2U5z > 0xffff) {
                      ym2U5z -= 65536, oQ7Aza += Inz7CCK(ym2U5z >>> 10 & 1023 | 55296), ym2U5z = 56320 | ym2U5z & 1023;
                    }
                    oQ7Aza += Inz7CCK(ym2U5z);
                  }
                  return oQ7Aza;
                }
                function Eu0ENB(Znmfkn) {
                  if (Znmfkn >= 55296 && Znmfkn <= 0xdfff) {
                    throw Error("Lone surrogate U+" + Znmfkn.toString(16).toUpperCase() + " is not a scalar value");
                  }
                }
                function ecUtF2(Znmfkn, f3lESgw) {
                  return Inz7CCK(Znmfkn >> f3lESgw & 63 | 128);
                }
                function osrQTJk(Znmfkn) {
                  var f3lESgw;
                  if ((Znmfkn & 0xffffff80) == 0) {
                    return Inz7CCK(Znmfkn);
                  }
                  f3lESgw = "";
                  if ((Znmfkn & 0xfffff800) == 0) {
                    f3lESgw = Inz7CCK(Znmfkn >> 6 & 31 | 192);
                  } else if ((Znmfkn & 0xffff0000) == 0) {
                    Eu0ENB(Znmfkn), f3lESgw = Inz7CCK(Znmfkn >> 12 & 15 | 224), f3lESgw += ecUtF2(Znmfkn, 6);
                  } else if ((Znmfkn & 0xffe00000) == 0) {
                    f3lESgw = Inz7CCK(Znmfkn >> 18 & 7 | 240), f3lESgw += ecUtF2(Znmfkn, 12), f3lESgw += ecUtF2(Znmfkn, 6);
                  }
                  f3lESgw += Inz7CCK(Znmfkn & 63 | 128);
                  return f3lESgw;
                }
                function a0ippN(Znmfkn) {
                  var Inz7CCK = oQ7Aza(Znmfkn),
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    Y2C7E9;
                  f3lESgw = Inz7CCK.length, urfY3P = -1, ym2U5z = void 0x0, Y2C7E9 = "";
                  while (++urfY3P < f3lESgw) {
                    ym2U5z = Inz7CCK[urfY3P], Y2C7E9 += osrQTJk(ym2U5z);
                  }
                  return Y2C7E9;
                }
                function mqT2QAk() {
                  var Znmfkn;
                  if (ym2U5z >= urfY3P) {
                    throw Error("Invalid byte index");
                  }
                  Znmfkn = f3lESgw[ym2U5z] & 255, ym2U5z++;
                  if ((Znmfkn & 192) == 128) {
                    return Znmfkn & 63;
                  }
                  throw Error("Invalid continuation byte");
                }
                function aLohtL() {
                  var Znmfkn, Inz7CCK, oQ7Aza, Y2C7E9, ecUtF2;
                  Znmfkn = void 0x0, Inz7CCK = void 0x0, oQ7Aza = void 0x0, Y2C7E9 = void 0x0, ecUtF2 = void 0x0;
                  if (ym2U5z > urfY3P) {
                    throw Error("Invalid byte index");
                  }
                  if (ym2U5z == urfY3P) {
                    return false;
                  }
                  Znmfkn = f3lESgw[ym2U5z] & 255, ym2U5z++;
                  if ((Znmfkn & 128) == 0) {
                    return Znmfkn;
                  }
                  if ((Znmfkn & 224) == 192) {
                    Inz7CCK = mqT2QAk(), ecUtF2 = (Znmfkn & 31) << 6 | Inz7CCK;
                    if (ecUtF2 >= 128) {
                      return ecUtF2;
                    } else {
                      throw Error("Invalid continuation byte");
                    }
                  }
                  if ((Znmfkn & 240) == 224) {
                    Inz7CCK = mqT2QAk(), oQ7Aza = mqT2QAk(), ecUtF2 = (Znmfkn & 15) << 12 | Inz7CCK << 6 | oQ7Aza;
                    if (ecUtF2 >= 0x800) {
                      Eu0ENB(ecUtF2);
                      return ecUtF2;
                    } else {
                      throw Error("Invalid continuation byte");
                    }
                  }
                  if ((Znmfkn & 0xf8) == 240) {
                    Inz7CCK = mqT2QAk(), oQ7Aza = mqT2QAk(), Y2C7E9 = mqT2QAk(), ecUtF2 = (Znmfkn & 7) << 18 | Inz7CCK << 12 | oQ7Aza << 6 | Y2C7E9;
                    if (ecUtF2 >= 65536 && ecUtF2 <= 0x10ffff) {
                      return ecUtF2;
                    }
                  }
                  throw Error("Invalid UTF-8 detected");
                }
                f3lESgw = void 0x0, urfY3P = void 0x0, ym2U5z = void 0x0;
                function fU1CGyi(Znmfkn) {
                  var Inz7CCK, Eu0ENB;
                  f3lESgw = oQ7Aza(Znmfkn), urfY3P = f3lESgw.length, ym2U5z = 0, Inz7CCK = [], Eu0ENB = void 0x0;
                  while ((Eu0ENB = aLohtL()) !== false) Inz7CCK.push(Eu0ENB);
                  return Y2C7E9(Inz7CCK);
                }
                Znmfkn.version = "3.0.0", Znmfkn.encode = a0ippN, Znmfkn.decode = fU1CGyi;
              })(typeof exports === "undefined" ? this.utf8 = {} : exports);
            }
            LbpPqb.body = LbpPqb.body.replace(KmNAFG, "").trim(), ExvXQo2 = false, OJdjg1 = KmNAFG;
            break;
          } else {
            if (KmNAFG === " ") {
              LbpPqb.body = LbpPqb.body.trim(), ExvXQo2 = false, OJdjg1 = KmNAFG;
              break;
            }
          }
        }
      } else {
        if (OJdjg1 !== false && LbpPqb.body.toLowerCase().startsWith(OJdjg1.toLowerCase())) {
          LbpPqb.body = LbpPqb.body.slice(OJdjg1.length).trim(), ExvXQo2 = false;
        }
      }
      let ECTpsa = (await MDvLA9U("stk_cmd")) || {};
      if (LbpPqb.mtype === "stickerMessage" && LbpPqb.msg?.fileSha256) {
        const VV2GWK = Buffer.from(LbpPqb.msg.fileSha256).toString("hex");
        if (ECTpsa[VV2GWK]) {
          LbpPqb.body = ECTpsa[VV2GWK], ExvXQo2 = false;
        }
      }
      let hnxvhh = await OAz7kZ0();
      if (hnxvhh.includes(LbpPqb.sender)) {
        return;
      }
      if (HGZ_zY(FWHmSC().DISABLE_PM) && !LbpPqb.isGroup) {
        return;
      }
      if (HGZ_zY(FWHmSC().DISABLE_GRP) && LbpPqb.isGroup) {
        return;
      }
      await KbAfnce.handle(LbpPqb, Inz7CCK, f3lESgw, ExvXQo2, OJdjg1, unZC759);
      if (ZEr7lWO || LbpPqb.isPollVote) {
        return;
      }
      const IQHgcr = unZC759.filter(Znmfkn => {
        return Znmfkn.on;
      });
      for (const BwbL0BK of IQHgcr) try {
        if (!LbpPqb) {
          continue;
        }
        const asBQxw = BwbL0BK.fromMe === true;
        if (asBQxw && !LbpPqb.isCreator) {
          continue;
        }
        if (Z6bC6fc() === "yes" && !LbpPqb.isCreator && LbpPqb.isSudo) {
          const jyBTnQO = await Y_KPFPR();
          let wi24IFY = false;
          if (jyBTnQO && typeof jyBTnQO === "object") {
            if (Array.isArray(jyBTnQO)) {
              wi24IFY = jyBTnQO.some(Znmfkn => {
                return Znmfkn.chat === LbpPqb.chat && (Znmfkn.cmdGroup === BwbL0BK.type || Znmfkn.cmdName && Znmfkn.cmdName.includes(BwbL0BK.on));
              });
            }
          }
          if (!wi24IFY) {
            continue;
          }
        }
        if (BwbL0BK.on === "all" && LbpPqb) {
          function PaXVXcR() {
            var Znmfkn = function (Znmfkn, f3lESgw) {
                return Inz7CCK({}, Znmfkn, f3lESgw);
              },
              Inz7CCK;
            Inz7CCK = function (Znmfkn, f3lESgw, urfY3P) {
              var ym2U5z = {},
                oQ7Aza,
                Y2C7E9,
                Eu0ENB;
              if (Znmfkn[f3lESgw + urfY3P] !== undefined) return Znmfkn[f3lESgw + urfY3P];
              if (f3lESgw === urfY3P) return true;
              for (oQ7Aza = 0; oQ7Aza < f3lESgw.length; oQ7Aza++) {
                if (ym2U5z[f3lESgw[oQ7Aza]] === undefined) ym2U5z[f3lESgw[oQ7Aza]] = 0;
                if (ym2U5z[urfY3P[oQ7Aza]] === undefined) ym2U5z[urfY3P[oQ7Aza]] = 0;
                ym2U5z[f3lESgw[oQ7Aza]]++, ym2U5z[urfY3P[oQ7Aza]]--;
              }
              for (Y2C7E9 in ym2U5z) if (ym2U5z[Y2C7E9] !== 0) {
                Znmfkn[f3lESgw + urfY3P] = false;
                return false;
              }
              for (Eu0ENB = 1; Eu0ENB < f3lESgw.length; Eu0ENB++) if (Inz7CCK(Znmfkn, f3lESgw.substr(0, Eu0ENB), urfY3P.substr(0, Eu0ENB)) && Inz7CCK(Znmfkn, f3lESgw.substr(Eu0ENB), urfY3P.substr(Eu0ENB)) || Inz7CCK(Znmfkn, f3lESgw.substr(0, Eu0ENB), urfY3P.substr(urfY3P.length - Eu0ENB)) && Inz7CCK(Znmfkn, f3lESgw.substr(Eu0ENB), urfY3P.substr(0, urfY3P.length - Eu0ENB))) {
                Znmfkn[f3lESgw + urfY3P] = true;
                return true;
              }
              Znmfkn[f3lESgw + urfY3P] = false;
              return false;
            }, console.log(Znmfkn);
          }
          BwbL0BK.function(LbpPqb, LbpPqb.body, LbpPqb.command, Znmfkn, global.store);
        } else {
          if (BwbL0BK.on === "text" && LbpPqb.text) {
            BwbL0BK.function(LbpPqb, LbpPqb.text, LbpPqb.command, global.store);
          } else {
            if (BwbL0BK.on === "sticker" && LbpPqb.type === "stickerMessage") {
              BwbL0BK.function(LbpPqb, LbpPqb.text, LbpPqb.command, global.store);
            } else {
              function UZIYu0Z() {}
              if (BwbL0BK.on === "image" && LbpPqb.type === "imageMessage") {
                BwbL0BK.function(LbpPqb, LbpPqb.message.imageMessage.caption, LbpPqb.command, global.store);
              } else {
                if (BwbL0BK.on === "video" && LbpPqb.type === "videoMessage") {
                  BwbL0BK.function(LbpPqb, LbpPqb.message.videoMessage.caption, LbpPqb.command, global.store);
                } else {
                  if (BwbL0BK.on === "audio" && LbpPqb.type === "audioMessage") {
                    BwbL0BK.function(LbpPqb, LbpPqb.text, LbpPqb.command, global.store);
                  }
                }
              }
            }
          }
        }
      } catch (er) {
        console.error("error in listeners: ", er.message);
      }
      if (HGZ_zY(FWHmSC().LOG_MESSAGES)) {
        console.log(cWES8y2.cyan("〔 NEW MESSAGE 〕")), console.log(cWES8y2.gray(new Date().toLocaleString())), console.log(cWES8y2.blue("〔 Content 〕: ") + cWES8y2.white(LbpPqb.body)), console.log(cWES8y2.green("〔 From 〕: ") + cWES8y2.white("" + (LbpPqb.pushName || "Unknown") + " (" + LbpPqb.sender.split("@")[0] + ")"));
        const RdhOQ9 = LbpPqb.isGroup ? "Group (" + (LbpPqb.groupName || LbpPqb.chat) + ")" : "Private Chat";
        console.log(cWES8y2.yellow("〔 In 〕: ") + cWES8y2.white(RdhOQ9)), console.log(cWES8y2.gray("✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘"));
      }
    } catch (e) {
      console.error("Error in message handler:", e.stack);
    }
  };
function rComhC() {
  rComhC = function () {};
}
module.exports = {
  handle: jIcLR2_
};