var wNry6ty, sbzi0WS, qMDpo0, sVlagno, E5KfACE, dxvWvjX, Aaad76, aTii1Y, pys2VSU;
function suWA8P() {
  var wNry6ty = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    sbzi0WS,
    qMDpo0,
    sVlagno;
  sbzi0WS = void 0x0, qMDpo0 = [];
  try {
    sbzi0WS = Object, qMDpo0.push("".__proto__.constructor.name);
  } catch (e) {}
  Qb5OEb: for (sVlagno = 0; sVlagno < wNry6ty.length; sVlagno++) try {
    var E5KfACE;
    sbzi0WS = wNry6ty[sVlagno]();
    for (E5KfACE = 0; E5KfACE < qMDpo0.length; E5KfACE++) if (typeof sbzi0WS[qMDpo0[E5KfACE]] === "undefined") continue Qb5OEb;
    return sbzi0WS;
  } catch (e) {}
  return sbzi0WS || this;
}
sbzi0WS = suWA8P() || {}, qMDpo0 = sbzi0WS.TextDecoder, sVlagno = sbzi0WS.Uint8Array, E5KfACE = sbzi0WS.Buffer, dxvWvjX = sbzi0WS.String || String, Aaad76 = sbzi0WS.Array || Array, aTii1Y = function () {
  var wNry6ty = new Aaad76(0x80),
    sbzi0WS,
    qMDpo0;
  sbzi0WS = dxvWvjX.fromCodePoint || dxvWvjX.fromCharCode, qMDpo0 = [];
  return function (sVlagno) {
    var E5KfACE, Aaad76, aTii1Y, pys2VSU;
    Aaad76 = void 0x0, aTii1Y = sVlagno.length, qMDpo0.length = 0;
    for (pys2VSU = 0; pys2VSU < aTii1Y;) {
      Aaad76 = sVlagno[pys2VSU++], Aaad76 <= 127 ? E5KfACE = Aaad76 : Aaad76 <= 0xdf ? E5KfACE = (Aaad76 & 31) << 6 | sVlagno[pys2VSU++] & 63 : Aaad76 <= 0xef ? E5KfACE = (Aaad76 & 15) << 12 | (sVlagno[pys2VSU++] & 63) << 6 | sVlagno[pys2VSU++] & 63 : dxvWvjX.fromCodePoint ? E5KfACE = (Aaad76 & 7) << 18 | (sVlagno[pys2VSU++] & 63) << 12 | (sVlagno[pys2VSU++] & 63) << 6 | sVlagno[pys2VSU++] & 63 : (E5KfACE = 63, pys2VSU += 3), qMDpo0.push(wNry6ty[E5KfACE] || (wNry6ty[E5KfACE] = sbzi0WS(E5KfACE)));
    }
    return qMDpo0.join("");
  };
}();
function osyJJim(wNry6ty, sbzi0WS, qMDpo0) {
  switch (wNry6ty) {
    case "l6IaZX":
      return sbzi0WS * qMDpo0;
  }
}
let baileysApiPromise;
async function getBaileysApi() {
  if (!baileysApiPromise) {
    baileysApiPromise = (async () => {
      const mod = await import("baileys");
      const api = mod.default && typeof mod.default === "object" ? mod.default : mod;
      const baileys = {
        makeWASocket: mod.makeWASocket ||
          (typeof mod.default === "function" ? mod.default : null) ||
          api.makeWASocket,
        useMultiFileAuthState: mod.useMultiFileAuthState || api.useMultiFileAuthState,
        makeCacheableSignalKeyStore: mod.makeCacheableSignalKeyStore || api.makeCacheableSignalKeyStore,
        fetchLatestBaileysVersion: mod.fetchLatestBaileysVersion || api.fetchLatestBaileysVersion,
        DisconnectReason: mod.DisconnectReason || api.DisconnectReason,
      };

      for (const name of Object.keys(baileys).filter((key) => key !== "DisconnectReason")) {
        if (typeof baileys[name] !== "function") {
          throw new Error("The installed Baileys package does not expose " + name);
        }
      }
      if (!baileys.DisconnectReason) {
        throw new Error("The installed Baileys package does not expose DisconnectReason");
      }

      return baileys;
    })();
  }
  return baileysApiPromise;
}

async function getBaileysVersion() {
  const { fetchLatestBaileysVersion } = await getBaileysApi();
  const result = await fetchLatestBaileysVersion();
  if (!result || !Array.isArray(result.version) || result.version.length !== 3 ||
      !result.version.every(Number.isInteger)) {
    throw new Error("Baileys did not return a valid WhatsApp Web version");
  }
  return result;
}
const gXRGZD = require("node-cache"),
  fnRbOv = require("pino"),
  i5Jkp4U = require("axios"),
  fVA1bQM = require("path"),
  VsgBCqS = require("fs"),
  ddYCzWF = require("chalk"),
  xqqBFcb = require("pm2"),
  {
    exec: pjzgMo
  } = require("child_process"),
  YdKzQd = () => {
    return require("../config");
  },
  {
    commands: l0CfgT,
    init: j9dfqo
  } = require("./plugin"),
  {
    initializeStore: YS4DNt8
  } = require("./db"),
  ou0UN1 = require("./handler/msg"),
  fl48rH = require("./handler/group"),
  cmdmF9 = require("./handler/edit"),
  {
    handleAntilinkEdit: ytzAu_,
    toBoolean: UDGjDpH
  } = require("./func"),
  cPm2Dv = require("./handler/sock"),
  {
    antidelete: VGZpEL
  } = require("./handler/del"),
  {
    checkNdUpdate: EW2c2A
  } = require("./upd"),
  {
    getData: aFVST1I,
    storeData: XrhBlAy
  } = require("./db");
require("./db/db");
const iZ3xfM8 = require("./kws"),
  b3MB_e = new gXRGZD(),
  T1pVR4V = YdKzQd().OWNER_NUMBER,
  BnOTG6R = "" + T1pVR4V + "@s.whatsapp.net",
  uhDFLmR = (YdKzQd().WORKTYPE && YdKzQd().WORKTYPE.toLowerCase().trim()) == "public" ? "public" : "private";
pys2VSU = fVA1bQM.join(__dirname, "session"), 0, null;
let iBqqyH = null,
  lP5pMni = null,
  iu4JTpy = null,
  z0MG3T = false,
  zM8oQK = false,
  N78uQu = null,
  OKF16d = false;
const YsCKwt_ = new WeakSet();
let buEfyi = true,
  uWU_Tw = 0,
  UR5dgP = 0,
  rBQjbm = 0;
async function WZsY87(sbzi0WS, qMDpo0) {
  if (!qMDpo0) {
    qMDpo0 = void 0;
  }
  if (!sbzi0WS) {
    sbzi0WS = void 0;
  }
  return (await aFVST1I("lastConnMsgTime")) || 0;
}
async function qfLphA9(wNry6ty) {
  await XrhBlAy("lastConnMsgTime", wNry6ty);
}
async function bPycWb() {
  return (await aFVST1I("lastSessionId")) || null;
}
async function PCVMTS(sbzi0WS, qMDpo0, sVlagno) {
  if (!sVlagno) {
    sVlagno = void 0;
  }
  if (!qMDpo0) {
    qMDpo0 = void 0;
  }
  await XrhBlAy("lastSessionId", sbzi0WS);
}
function aj_QWmA(sbzi0WS, qMDpo0) {
  if (!qMDpo0) {
    qMDpo0 = void 0;
  }
  if (!sbzi0WS) {
    sbzi0WS = void 0;
  }
  const sVlagno = fVA1bQM.join(pys2VSU, "creds.json");
  return VsgBCqS.existsSync(sVlagno);
}
if (!VsgBCqS.existsSync(pys2VSU)) {
  VsgBCqS.mkdirSync(pys2VSU, {
    recursive: true
  });
}
const P_3dc74 = wNry6ty => {
  return new Promise(sbzi0WS => {
    return setTimeout(sbzi0WS, wNry6ty);
  });
};
function fFYUBY(sbzi0WS, qMDpo0 = "ERROR", sVlagno, E5KfACE) {
  if (!E5KfACE) {
    E5KfACE = void 0;
  }
  if (!sVlagno) {
    sVlagno = void 0;
  }
  const dxvWvjX = new Date().toISOString(),
    Aaad76 = "\n[" + dxvWvjX + "] " + qMDpo0 + "\nMessage: " + (sbzi0WS.message || "Unknown error") + "\nStack Trace:\n" + (sbzi0WS.stack || "No stack trace") + "\n\nRaw Error Data:\n" + JSON.stringify(sbzi0WS, null, 2) + "\n\n==============================\n",
    aTii1Y = fVA1bQM.join(__dirname, "disconnect.log");
  VsgBCqS.appendFileSync(aTii1Y, Aaad76);
}
async function Jm6VYdV(sbzi0WS, qMDpo0, sVlagno) {
  if (!qMDpo0) {
    qMDpo0 = void 0;
  }
  if (!sbzi0WS) {
    sbzi0WS = void 0;
  }
  sVlagno = YdKzQd().SESSION_ID;
  if (!sVlagno && !aj_QWmA()) {
    console.log("NO SESSION ID/CREDS.JSON FOUND, GET ONE: https://kordai.tech/session (alt: https://kordai.tech/session)"), pjzgMo("npx pm2 stop kord-v2", sbzi0WS => {
      if (sbzi0WS) {
        process.exit(1);
      }
    });
    return;
  }
  if (sVlagno && sVlagno !== "") {
    try {
      const xTKyIW5 = await bPycWb();
      if (xTKyIW5 === sVlagno && aj_QWmA()) {
        console.log(ddYCzWF.green("✓ Session ID unchanged, using local credentials")), rBQjbm = 0;
        return;
      }
      console.log(ddYCzWF.yellow("⚠ Session ID changed or missing local creds, fetching from server..."));
      const htM6V4 = sVlagno.replace("kord_ai-", ""),
        EjHklXn = [(process.env.KORD_DASH_URL || "https://muna-pair.onrender.com").replace(new RegExp("\\/$", ""), "")];
      let gXRGZD = null;
      for (const fnRbOv of EjHklXn) try {
        const UxEptlx = await i5Jkp4U.get("" + fnRbOv + "/api/files/fetchv2/" + htM6V4 + "?apikey=kordAi.key", {
          timeout: 0x4e20
        });
        if (UxEptlx.data?.status === "success" && UxEptlx.data?.data?.files) {
          gXRGZD = UxEptlx;
          break;
        }
      } catch (e) {
        console.log(ddYCzWF.yellow("Session download from " + fnRbOv + " failed" + (e.response ? " (" + e.response.status + "): " + (e.response.data?.message || "Request rejected") : ": " + e.message)));
      }
      if (gXRGZD && gXRGZD.data.status === "success" && gXRGZD.data.data?.files) {
        const l0CfgT = gXRGZD.data.data.files;
        for (const j9dfqo in l0CfgT) {
          VsgBCqS.writeFileSync(fVA1bQM.join(pys2VSU, j9dfqo), JSON.stringify(l0CfgT[j9dfqo]));
        }
        await PCVMTS(sVlagno), console.log(ddYCzWF.green("✓ Credentials fetched and cached successfully")), rBQjbm = 0;
      } else {
        console.log("Could not fetch session from " + EjHklXn[0] + ". Check KORD_DASH_URL, SESSION_ID, and that pairing completed successfully."), rBQjbm++;
        if (rBQjbm >= 3) {
          console.error(ddYCzWF.redBright("Failed to fetch creds 3 times consecutively. Exiting...")), process.exit(1);
        }
        console.log(ddYCzWF.yellow("Creds fetch failed (" + rBQjbm + "/3). Restarting socket...")), await tExf4eu();
      }
    } catch (e) {
      fFYUBY(e, "CREDS_FETCH_ERROR");
      if (e.code === "EAI_AGAIN") {
        console.log("DNS error, restarting..."), await new Promise((sbzi0WS, qMDpo0) => {
          xqqBFcb.restart("kord-v2", (sVlagno, E5KfACE) => {
            if (sVlagno) {
              return qMDpo0(sVlagno);
            }
            sbzi0WS(E5KfACE);
          });
        });
        return;
      }
      rBQjbm++;
      if (rBQjbm >= 3) {
        console.error(ddYCzWF.redBright("Failed to fetch creds 3 times consecutively. Exiting...")), process.exit(1);
      }
      console.log(ddYCzWF.yellow("Creds fetch error (" + rBQjbm + "/3). Restarting socket...")), await tExf4eu();
    }
  } else {
    console.log("Could not fetch session from " + EjHklXn[0] + ". Check KORD_DASH_URL, SESSION_ID, and that pairing completed successfully."), process.exit(1);
  }
}
function bGGe0r(sbzi0WS, qMDpo0) {
  if (!qMDpo0) {
    qMDpo0 = void 0;
  }
  if (!sbzi0WS) {
    sbzi0WS = void 0;
  }
  const sVlagno = require("../package.json").version,
    E5KfACE = YdKzQd().ANTIDELETE;
  let dxvWvjX = "✗";
  if (E5KfACE === "p" || E5KfACE === "on") {
    dxvWvjX = "✓ (Owner)";
  } else {
    if (E5KfACE === "g" || E5KfACE === "chat") {
      dxvWvjX = "✓ (Chat)";
    } else {
      if (E5KfACE === "off" || !E5KfACE) {
        dxvWvjX = "✗";
      } else {
        dxvWvjX = "✓ (Custom)";
      }
    }
  }
  edMprS(process.uptime()), global.stats || {
    msgc: 0,
    cmdc: new Map(),
    cmdl: []
  };
  return "ᆫ *CONNECTED* ᄀ\n々  *VERSION:* " + sVlagno + "\n々  *PREFIX:* " + YdKzQd().PREFIX + "\n々  *COMMANDS:* " + l0CfgT.length.toString() + "\n々  *MODE:* " + uhDFLmR + "\n々  *TIMEZONE:* " + YdKzQd().TIMEZONE + "\n々  *STATUS VIEW*: " + (UDGjDpH(YdKzQd().STATUS_VIEW) ? "✓" : "✗") + "\n々  *LIKE STATUS*: " + (UDGjDpH(YdKzQd().LIKE_STATUS) ? "✓" : "✗") + "\n々  *SAVE STATUS*: " + (UDGjDpH(YdKzQd().SAVE_STATUS) ? "✓" : "✗") + "\n々  *ANTIDELETE*: " + dxvWvjX + "\n々  *ANTIEDIT*: " + (UDGjDpH(YdKzQd().ANTI_EDIT) ? "✓" : "✗") + "\n\n *Support:* https://chat.whatsapp.com/BiUWsseAyN6B5JnK4lE7XX \n \n *Channel:* https://whatsapp.com/channel/0029VaghjWRHVvTh35lfZ817";
}
async function RMa3peh(sbzi0WS) {
  const qMDpo0 = Date.now(),
    sVlagno = await WZsY87();
  if (qMDpo0 - sVlagno < 3000) {
    return;
  }
  await qfLphA9(qMDpo0);
  const E5KfACE = bGGe0r();
  try {
    const aTii1Y = await sbzi0WS.sendMessage(BnOTG6R, {
      text: E5KfACE
    });
    lP5pMni = aTii1Y.key;
  } catch (e) {
    fFYUBY(e, "MSG_ERROR"), lP5pMni = null;
  }
}
function cNGn9m(sbzi0WS, qMDpo0, sVlagno) {
  if (!sVlagno) {
    sVlagno = void 0;
  }
  if (!qMDpo0) {
    qMDpo0 = void 0;
  }
  if (iBqqyH) {
    clearInterval(iBqqyH);
  }
  iBqqyH = setInterval(async () => {
    if (sbzi0WS && sbzi0WS.user && sbzi0WS.ws && sbzi0WS.ws.socket && sbzi0WS.ws.socket._readyState === 1) {
      try {
        const Aaad76 = YdKzQd().BOT_PRESENCE || "available";
        await sbzi0WS.sendPresenceUpdate(Aaad76, BnOTG6R);
      } catch (e) {
        console.log(ddYCzWF.yellow("Keep alive presence update failed, attempting reconnect"));
      }
    }
  }, osyJJim("l6IaZX", 0x3c, 0x3e8));
}
function zTs39JU() {
  require("./scheduler").stopScheduler();
  if (iBqqyH) {
    clearInterval(iBqqyH), iBqqyH = null;
  }
}
const tExf4eu = async () => {
    if (z0MG3T || zM8oQK || OKF16d) {
      return;
    }
    z0MG3T = true, buEfyi = false, zTs39JU(), lP5pMni = null;
    try {
      if (iu4JTpy) {
        YsCKwt_.add(iu4JTpy.ws), await iu4JTpy.ws.close(), await P_3dc74(2000);
      }
    } catch (e) {
      console.log(ddYCzWF.yellow("Logout error (safe to ignore)"));
    }
    await P_3dc74(3000);
    if (zM8oQK || OKF16d) {
      return;
    }
    z0MG3T = false, await g6tucU();
  },
  g6tucU = async () => {
    var sbzi0WS;
    if (zM8oQK || OKF16d) {
      return;
    }
    console.log(ddYCzWF.blue("Starting Kord.."));
    await EW2c2A(), await YS4DNt8(), await Jm6VYdV();
    const baileys = await getBaileysApi(),
      pjzgMo = global.store,
      Ylvkzc = fnRbOv({
        level: "silent"
      }),
      {
        state: edMprS,
        saveCreds: l0CfgT
      } = await baileys.useMultiFileAuthState(pys2VSU),
      {
        version: ynPBRM,
        isLatest: Algi89q
      } = await getBaileysVersion();
    if (zM8oQK || OKF16d) {
      return;
    }
    sbzi0WS = baileys.makeWASocket({
      logger: fnRbOv({
        level: "silent"
      }),
      auth: {
        creds: edMprS.creds,
        keys: baileys.makeCacheableSignalKeyStore(edMprS.keys, Ylvkzc)
      },
      version: ynPBRM,
      generateHighQualityLinkPreview: true,
      msgRetryCounterCache: b3MB_e,
      syncFullHistory: false,
      browser: ["Kord", "Chrome", "1.0.0"],
      shouldSyncHistoryMessage: () => {
        return false;
      },
      markOnlineOnConnect: UDGjDpH(YdKzQd().ALWAYS_ONLINE),
      keepAliveIntervalMs: 0x7530,
      connectTimeoutMs: 60000,
      defaultQueryTimeoutMs: 60000,
      qrTimeout: 0x9c40,
      emitOwnEvents: true,
      fireInitQueries: true,
      maxMsgRetryCount: 3,
      retryRequestDelayMs: 0xfa,
      getMessage: async qMDpo0 => {
        return await global.store.getMessage(qMDpo0);
      }
    }), iu4JTpy = sbzi0WS, await global.store.bind(iu4JTpy.ev, iu4JTpy), console.log(ddYCzWF.green("Using WA v" + ynPBRM.join(".") + ", isLatest: " + Algi89q)), iu4JTpy.ev.process(async qMDpo0 => {
      if (qMDpo0["creds.update"]) {
        await l0CfgT();
      }
      if (qMDpo0["connection.update"]) {
        const xTKyIW5 = qMDpo0["connection.update"],
          {
            connection: suWA8P,
            lastDisconnect: osyJJim
          } = xTKyIW5;
        if (suWA8P === "close") {
          const i5Jkp4U = Number(osyJJim?.error?.output?.statusCode) || "N/A";
          if (OKF16d || zM8oQK && i5Jkp4U !== baileys.DisconnectReason.loggedOut) {
            return;
          }
          if (YsCKwt_.has(sbzi0WS.ws) && i5Jkp4U !== baileys.DisconnectReason.loggedOut) {
            return;
          }
          zTs39JU(), lP5pMni = null;
          const Ylvkzc = new Date().toISOString(),
            edMprS = osyJJim?.error?.message || "Unknown",
            ynPBRM = osyJJim?.error?.stack || "No stack trace",
            Algi89q = JSON.stringify(osyJJim, null, 2);
          console.log(ddYCzWF.redBright("CONNECTION CLOSED")), console.log(ddYCzWF.yellow("Reason:"), ddYCzWF.white(edMprS)), console.log(ddYCzWF.yellow("Status Code:"), ddYCzWF.bgRed.white(i5Jkp4U)), console.log(ddYCzWF.gray("Stack Trace:\n" + ynPBRM));
          const pys2VSU = "\n[" + Ylvkzc + "] CONNECTION CLOSED\nReason: " + edMprS + "\nStatus Code: " + i5Jkp4U + "\nStack Trace:\n" + ynPBRM + "\n\nRaw Disconnect Data:\n" + Algi89q + "\n\n==============================\n",
            E_YnkDF = fVA1bQM.join(__dirname, "disconnect.log");
          VsgBCqS.appendFileSync(E_YnkDF, pys2VSU);
          if (i5Jkp4U === baileys.DisconnectReason.loggedOut) {
            OKF16d = true, clearTimeout(N78uQu), N78uQu = null, await new Promise((qMDpo0, sVlagno) => {
              xqqBFcb.stop("kord-v2", (dxvWvjX, Aaad76) => {
                if (dxvWvjX) {
                  return sVlagno(dxvWvjX);
                }
                qMDpo0(Aaad76);
              });
            });
            return;
          }
          if (Number(i5Jkp4U) === baileys.DisconnectReason.connectionClosed || new RegExp("connection terminated", "i").test(edMprS)) {
            zM8oQK = true, console.error("Connection terminated; exiting in 3 seconds so PM2 restarts kord-v2"), N78uQu = setTimeout(() => {
              return process.exit(1);
            }, 3000);
            return;
          }
          await tExf4eu();
        } else {
          if (suWA8P === "open") {
            z0MG3T = false, console.log(ddYCzWF.greenBright("Connection established")), iu4JTpy = new cPm2Dv(iu4JTpy), iu4JTpy = iu4JTpy, console.log(ddYCzWF.cyan("Installing Commands")), await j9dfqo(), await require("./scheduler").startScheduler(iu4JTpy, pjzgMo), await XrhBlAy("botNum", iu4JTpy.user.id.split(":")[0]), await iZ3xfM8.init(iu4JTpy, pjzgMo);
            if (buEfyi && UDGjDpH(YdKzQd().STARTUP_MSG)) {
              await RMa3peh(iu4JTpy), buEfyi = false;
            }
            cNGn9m(iu4JTpy), console.log(ddYCzWF.magentaBright("Successfully Deployed on " + iu4JTpy.platform()));
          } else {
            if (suWA8P === "connecting") {
              console.log(ddYCzWF.yellowBright("Connecting to WhatsApp..."));
            }
          }
        }
      }
      if (qMDpo0["messages.upsert"]) {
        const uhDFLmR = qMDpo0["messages.upsert"];
        for (const iBqqyH of uhDFLmR.messages || []) try {
          await ytzAu_(iBqqyH, iu4JTpy, pjzgMo);
        } catch (error) {
          console.error("antilink edit error:", error.message);
        }
        const rBQjbm = uhDFLmR.messages[0];
        if (rBQjbm.message?.protocolMessage?.type === 0) {
          await VGZpEL(iu4JTpy, rBQjbm, {
            store: pjzgMo
          });
        }
        if (rBQjbm.message?.protocolMessage?.editedMessage) {
          if (lP5pMni && rBQjbm.key?.id !== lP5pMni.id) {
            await cmdmF9(rBQjbm, iu4JTpy, pjzgMo, YdKzQd, BnOTG6R);
          }
        }
        if (uhDFLmR.type === "notify") {
          if (!rBQjbm.key?.id || rBQjbm.message?.protocolMessage) {
            return;
          }
          await ou0UN1.handle(uhDFLmR, iu4JTpy, pjzgMo);
        }
      }
      if (qMDpo0["messages.update"]) {
        for (const {
          key: Jm6VYdV,
          update: bGGe0r
        } of qMDpo0["messages.update"]) {
          if (!bGGe0r?.message) {
            continue;
          }
          try {
            await ytzAu_({
              key: Jm6VYdV,
              message: bGGe0r.message
            }, iu4JTpy, pjzgMo);
          } catch (error) {
            console.error("antilink edit update error:", error.message);
          }
        }
      }
      if (qMDpo0["group-participants.update"]) {
        var xTKyIW5 = qMDpo0["group-participants.update"];
        for (let BzqlrO0 of UxEptlx.keys()) if (BzqlrO0.includes(xTKyIW5.id)) {
          UxEptlx.delete(BzqlrO0);
        }
        await fl48rH.handle(qMDpo0["group-participants.update"], iu4JTpy);
      }
      if (qMDpo0.call) {
        for (const rMTm4_ of qMDpo0.call) if (UDGjDpH(YdKzQd().REJECT_CALL) && rMTm4_.status === "offer") {
          try {
            await iu4JTpy.rejectCall(rMTm4_.id, rMTm4_.from), await iu4JTpy.sendMessage(rMTm4_.from, {
              text: YdKzQd().REJECT_CALL_MSG || "```╭━━━━━━ᆫ CALL REJECTED ᄀ━━━━━╮\n┢ Calls Are not allowed at the moment\n┣ My owner will contact you soon..\n┗━━━━━━━━━━━━━━━━━━━━━━━━━━┛```\n\n> " + YdKzQd().BOT_NAME + " WhatsApp Bot"
            });
          } catch (e) {
            console.error("error in reject call ", e), fFYUBY(e, "CALL_REJECT_ERROR");
          }
        }
      }
    });
    return iu4JTpy;
  };
process.on("SIGINT", async () => {
  OKF16d = true, console.error("RECEIVED SIGINT.."), zTs39JU();
  if (iu4JTpy) {
    try {
      await iu4JTpy.ws.close();
    } catch (e) {
      console.log(ddYCzWF.yellow("Logout error on SIGINT"));
    }
  }
  await P_3dc74(2000), iZ3xfM8.disconnect(), process.exit(1);
}), process.on("uncaughtException", async sbzi0WS => {
  console.error("Uncaught Exception:", sbzi0WS), fFYUBY(sbzi0WS, "UNCAUGHT_EXCEPTION"), zTs39JU(), uWU_Tw++;
  if (uWU_Tw >= 3) {
    console.error(ddYCzWF.redBright("Uncaught exception occurred 3 times consecutively. Exiting...")), await P_3dc74(2000), process.exit(1);
  }
  console.log(ddYCzWF.yellow("Uncaught exception (" + uWU_Tw + "/3). Restarting socket...")), await P_3dc74(2000), iZ3xfM8.disconnect(), await tExf4eu();
}), process.on("unhandledRejection", async (sbzi0WS, qMDpo0) => {
  console.error("Unhandled Rejection at:", qMDpo0, "reason:", sbzi0WS), fFYUBY(sbzi0WS, "UNHANDLED_REJECTION"), zTs39JU(), UR5dgP++;
  if (UR5dgP >= 3) {
    console.error(ddYCzWF.redBright("Unhandled rejection occurred 3 times consecutively. Exiting...")), await P_3dc74(2000), process.exit(1);
  }
  console.log(ddYCzWF.yellow("Unhandled rejection (" + UR5dgP + "/3). Restarting socket...")), await P_3dc74(2000), iZ3xfM8.disconnect(), await tExf4eu();
});
function TJqtl5() {
  TJqtl5 = function () {};
}
module.exports = {
  sock: g6tucU
};