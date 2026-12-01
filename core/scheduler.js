"use strict";

var aypc5YE, Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_, uePGYr3, WJibBje, rm4jvIq, usPVFz, GKsgth;
function Dr1WU5G() {
  var aypc5YE = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Zwc0xy,
    f0jGEvl,
    dFgtAX;
  Zwc0xy = void 0x0, f0jGEvl = [];
  try {
    Zwc0xy = Object, f0jGEvl.push("".__proto__.constructor.name);
  } catch (e) {}
  c2zhts: for (dFgtAX = 0; dFgtAX < aypc5YE.length; dFgtAX++) try {
    var OdYiBR_;
    Zwc0xy = aypc5YE[dFgtAX]();
    for (OdYiBR_ = 0; OdYiBR_ < f0jGEvl.length; OdYiBR_++) if (typeof Zwc0xy[f0jGEvl[OdYiBR_]] === "undefined") continue c2zhts;
    return Zwc0xy;
  } catch (e) {}
  return Zwc0xy || this;
}
Zwc0xy = Dr1WU5G() || {}, f0jGEvl = Zwc0xy.TextDecoder, dFgtAX = Zwc0xy.Uint8Array, OdYiBR_ = Zwc0xy.Buffer, uePGYr3 = Zwc0xy.String || String, WJibBje = Zwc0xy.Array || Array, rm4jvIq = function () {
  var aypc5YE = new WJibBje(0x80),
    Zwc0xy,
    f0jGEvl;
  Zwc0xy = uePGYr3.fromCodePoint || uePGYr3.fromCharCode, f0jGEvl = [];
  return function (dFgtAX) {
    var OdYiBR_, WJibBje, rm4jvIq, usPVFz;
    WJibBje = void 0x0, rm4jvIq = dFgtAX.length, f0jGEvl.length = 0;
    for (usPVFz = 0; usPVFz < rm4jvIq;) {
      WJibBje = dFgtAX[usPVFz++], WJibBje <= 0x7f ? OdYiBR_ = WJibBje : WJibBje <= 0xdf ? OdYiBR_ = (WJibBje & 31) << 6 | dFgtAX[usPVFz++] & 63 : WJibBje <= 0xef ? OdYiBR_ = (WJibBje & 15) << 12 | (dFgtAX[usPVFz++] & 63) << 6 | dFgtAX[usPVFz++] & 63 : uePGYr3.fromCodePoint ? OdYiBR_ = (WJibBje & 7) << 18 | (dFgtAX[usPVFz++] & 63) << 12 | (dFgtAX[usPVFz++] & 63) << 6 | dFgtAX[usPVFz++] & 63 : (OdYiBR_ = 63, usPVFz += 3), f0jGEvl.push(aypc5YE[OdYiBR_] || (aypc5YE[OdYiBR_] = Zwc0xy(OdYiBR_)));
    }
    return f0jGEvl.join("");
  };
}();
function PCmcD8Z(Zwc0xy, f0jGEvl, dFgtAX) {
  switch (Zwc0xy) {
    case "CgIw6S_":
      return f0jGEvl * dFgtAX;
  }
}
usPVFz = Object.create(null), GKsgth = void 0x0;
function cqWMD7g(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_ = {}, uePGYr3, WJibBje, rm4jvIq, LJbsDYY) {
  if (!WJibBje) {
    WJibBje = void 0;
  }
  if (!uePGYr3) {
    uePGYr3 = void 0;
  }
  rm4jvIq = void 0x0, LJbsDYY = {
    Q45V1L: function (Zwc0xy, f0jGEvl) {
      if (!f0jGEvl) {
        f0jGEvl = void 0;
      }
      if (!Zwc0xy) {
        Zwc0xy = void 0;
      }
      var [dFgtAX, OdYiBR_] = GKsgth;
      if (!YhY1DPo.client || YhY1DPo.epoch !== OdYiBR_ || !_IDqWjA(dFgtAX)) {
        return;
      }
      clearTimeout(YhY1DPo.timers.get(dFgtAX.id));
      const uePGYr3 = setTimeout(() => {
        YhY1DPo.timers.delete(dFgtAX.id), EiBR0Hu(dFgtAX.id, OdYiBR_).catch(Zwc0xy => {
          console.error("Scheduled command failed:", Zwc0xy.message), RbzDB2N(dFgtAX, OdYiBR_);
        });
      }, Math.min(0x7fffffff, Math.max(1, dFgtAX.exectime - Date.now())));
      uePGYr3.unref?.(), YhY1DPo.timers.set(dFgtAX.id, uePGYr3);
    }
  };
  if (f0jGEvl === "lXCRKDzdsv") {
    GKsgth = [];
  }
  if (f0jGEvl === "GBldd0Szbw") {
    function TS_9Jg() {
      var f0jGEvl = function (...f0jGEvl) {
          GKsgth = f0jGEvl;
          return LJbsDYY[Zwc0xy].apply(this);
        },
        dFgtAX;
      dFgtAX = OdYiBR_[Zwc0xy];
      if (dFgtAX) {
        MMtf8k3(f0jGEvl, dFgtAX);
      }
      return f0jGEvl;
    }
    rm4jvIq = usPVFz[Zwc0xy] || (usPVFz[Zwc0xy] = TS_9Jg());
  } else {
    rm4jvIq = LJbsDYY[Zwc0xy]();
  }
  if (dFgtAX === "yCAAYAk1On") {
    return {
      Z7BbJWzaIF: rm4jvIq
    };
  } else {
    return rm4jvIq;
  }
}
function MMtf8k3() {}
const {
    randomUUID: bAf1xj
  } = require("crypto"),
  {
    commands: Y5lB7tj
  } = require("./plugin"),
  {
    getData: eRIeXZ,
    storeData: qmtTQS
  } = require("./db"),
  {
    Baileys: VCZxO6,
    prefix: d3kKS9D,
    toBoolean: jdsasVh
  } = require("./func"),
  {
    smsg: _g7Urh
  } = require("./message"),
  OCBAIw = require("./handler/cmd"),
  vOnr25 = () => {
    return require("../config");
  },
  bsynpQ = "schdlcmd_timers",
  IqtkUhB = PCmcD8Z("CgIw6S_", 7, 86400000),
  NZvEJp = Symbol.for("kord.commandScheduler.v1"),
  YhY1DPo = globalThis[NZvEJp] ||= {
    timers: new Map(),
    queue: Promise.resolve(),
    epoch: 0,
    client: null,
    store: null
  };
function IwMZdkz(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  if (!f0jGEvl) {
    f0jGEvl = void 0;
  }
  const OdYiBR_ = YhY1DPo.queue.then(Zwc0xy);
  YhY1DPo.queue = OdYiBR_.catch(() => {});
  return OdYiBR_;
}
function _IDqWjA(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  if (!f0jGEvl) {
    f0jGEvl = void 0;
  }
  return Zwc0xy && typeof Zwc0xy.id === "string" && typeof Zwc0xy.chat === "string" && typeof Zwc0xy.command === "string" && typeof Zwc0xy.args === "string" && Number.isFinite(Zwc0xy.exectime) && Zwc0xy.raw?.key?.id && Zwc0xy.raw?.message && Zwc0xy.chat === (Zwc0xy.raw.key.remoteJidAlt || Zwc0xy.raw.key.remoteJid);
}
async function hjaBtK() {
  const aypc5YE = await eRIeXZ(bsynpQ);
  return aypc5YE && typeof aypc5YE === "object" && !Array.isArray(aypc5YE) ? aypc5YE : {};
}
function GHooOBf(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  if (!f0jGEvl) {
    f0jGEvl = void 0;
  }
  return Y5lB7tj.findLast(f0jGEvl => {
    return f0jGEvl.cmd?.split("|").some(f0jGEvl => {
      return f0jGEvl.trim().toLowerCase() === Zwc0xy;
    });
  });
}
function xtqLNX(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  if (!OdYiBR_) {
    OdYiBR_ = void 0;
  }
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  const uePGYr3 = GHooOBf(f0jGEvl);
  if (!uePGYr3) {
    return "Unknown command.";
  }
  if (f0jGEvl === "schdlcmd") {
    return "Scheduling another schedule is not supported.";
  }
  if (jdsasVh(uePGYr3.pm) && Zwc0xy.isGroup) {
    return "PM only command.";
  }
  if (jdsasVh(uePGYr3.gc) && !Zwc0xy.isGroup) {
    return "Group only command.";
  }
  if (jdsasVh(uePGYr3.adminOnly) && (!Zwc0xy.isGroup || !Zwc0xy.isAdmin)) {
    return "Admin only command.";
  }
  if (jdsasVh(uePGYr3.fromMe) && !Zwc0xy.isCreator) {
    return "Owner only command.";
  }
  return null;
}
const PqEaIjP = Zwc0xy => {
  return typeof Zwc0xy === "string" ? Zwc0xy.replace(new RegExp(":\\d+(?=@)", ""), "") : "";
};
async function QghduKA(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  if (!f0jGEvl) {
    f0jGEvl = void 0;
  }
  if (!Zwc0xy.isGroup) {
    return false;
  }
  const OdYiBR_ = await Zwc0xy.client.groupMetadata(Zwc0xy.chat),
    uePGYr3 = new Set([Zwc0xy.sender, Zwc0xy.lid, Zwc0xy.key.participant, Zwc0xy.key.participantAlt].map(PqEaIjP).filter(Boolean));
  return (OdYiBR_.participants || []).some(Zwc0xy => {
    return ["admin", "superadmin"].includes(Zwc0xy.admin) && [Zwc0xy.id, Zwc0xy.jid, Zwc0xy.phoneNumber, Zwc0xy.lid].some(Zwc0xy => {
      return uePGYr3.has(PqEaIjP(Zwc0xy));
    });
  });
}
function i5CubRU() {
  YhY1DPo.epoch++, YhY1DPo.client = null;
  for (const dFgtAX of YhY1DPo.timers.values()) clearTimeout(dFgtAX);
  YhY1DPo.timers.clear();
}
function RbzDB2N(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  if (!OdYiBR_) {
    OdYiBR_ = void 0;
  }
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
    return;
  }
  const uePGYr3 = setTimeout(() => {
    YhY1DPo.timers.delete(Zwc0xy.id), EiBR0Hu(Zwc0xy.id, f0jGEvl).catch(dFgtAX => {
      console.error("Scheduled command retry failed:", dFgtAX.message), RbzDB2N(Zwc0xy, f0jGEvl);
    });
  }, 0x7530);
  uePGYr3.unref?.(), YhY1DPo.timers.set(Zwc0xy.id, uePGYr3);
}
async function EiBR0Hu(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  if (!OdYiBR_) {
    OdYiBR_ = void 0;
  }
  if (!dFgtAX) {
    dFgtAX = void 0;
  }
  if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
    return;
  }
  const uePGYr3 = YhY1DPo.client,
    WJibBje = await IwMZdkz(async () => {
      return (await hjaBtK())[Zwc0xy];
    });
  if (!_IDqWjA(WJibBje)) {
    return;
  }
  if (WJibBje.exectime > Date.now()) {
    return GKsgth = [WJibBje, f0jGEvl], new cqWMD7g("Q45V1L", "qxddNP7JyQ", "yCAAYAk1On").Z7BbJWzaIF;
  }
  const {
      proto: LJbsDYY
    } = await VCZxO6(),
    TS_9Jg = LJbsDYY.WebMessageInfo.fromObject({
      ...WJibBje.raw,
      messageTimestamp: WJibBje.raw.messageTimestamp ?? Math.floor((Number.isFinite(WJibBje.setAt) ? WJibBje.setAt : WJibBje.exectime) / 1000)
    });
  TS_9Jg.key = {
    ...WJibBje.raw.key
  };
  const Dr1WU5G = await _g7Urh(uePGYr3, TS_9Jg, YhY1DPo.store);
  if (!Dr1WU5G || Dr1WU5G.chat !== WJibBje.chat || Dr1WU5G.sender !== WJibBje.setBy) {
    throw new Error("Scheduled message identity could not be restored");
  }
  Dr1WU5G.isAdmin = await QghduKA(Dr1WU5G);
  const PCmcD8Z = xtqLNX(Dr1WU5G, WJibBje.command),
    MMtf8k3 = (await eRIeXZ("banned")) || [],
    bAf1xj = Dr1WU5G.isGroup && jdsasVh(vOnr25().DISABLE_GRP) || !Dr1WU5G.isGroup && jdsasVh(vOnr25().DISABLE_PM);
  if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
    return;
  }
  const IqtkUhB = await IwMZdkz(async () => {
    if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
      return false;
    }
    const uePGYr3 = await hjaBtK();
    if (!uePGYr3[Zwc0xy]) {
      return false;
    }
    delete uePGYr3[Zwc0xy], await qmtTQS(bsynpQ, uePGYr3);
    return true;
  });
  if (!IqtkUhB) {
    return;
  }
  if (PCmcD8Z) {
    return Dr1WU5G.send("Scheduled " + WJibBje.command + " cancelled: " + PCmcD8Z);
  }
  if (bAf1xj || Array.isArray(MMtf8k3) && MMtf8k3.includes(Dr1WU5G.sender)) {
    return;
  }
  Dr1WU5G.body = "" + WJibBje.command + (WJibBje.args ? " " + WJibBje.args : ""), Dr1WU5G.text = WJibBje.args, Dr1WU5G.command = "" + (d3kKS9D || "") + WJibBje.command, await OCBAIw.handle(Dr1WU5G, uePGYr3, YhY1DPo.store, false, d3kKS9D || "", Y5lB7tj);
}
async function wZICoQN(Zwc0xy, f0jGEvl) {
  i5CubRU(), YhY1DPo.client = Zwc0xy, YhY1DPo.store = f0jGEvl;
  const uePGYr3 = YhY1DPo.epoch,
    WJibBje = await IwMZdkz(hjaBtK);
  let rm4jvIq = 0;
  for (const usPVFz of Object.values(WJibBje)) if (_IDqWjA(usPVFz)) {
    GKsgth = [usPVFz, uePGYr3], cqWMD7g("Q45V1L", "qxddNP7JyQ", "yCAAYAk1On").Z7BbJWzaIF;
  } else {
    rm4jvIq++;
  }
  if (rm4jvIq) {
    console.warn("Scheduler: skipped " + rm4jvIq + " legacy records without a recoverable command/context");
  }
}
async function px8GS2(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  try {
    const rm4jvIq = String(f0jGEvl || "").trim();
    if (!rm4jvIq) {
      return Zwc0xy.send("Usage: " + dFgtAX + " 20m ping\n" + dFgtAX + " list\n" + dFgtAX + " cancel <id>");
    }
    if (new RegExp("^list$", "i").test(rm4jvIq)) {
      const MMtf8k3 = await IwMZdkz(hjaBtK),
        Y5lB7tj = Object.values(MMtf8k3).filter(f0jGEvl => {
          return _IDqWjA(f0jGEvl) && f0jGEvl.chat === Zwc0xy.chat && (Zwc0xy.isCreator || f0jGEvl.setBy === Zwc0xy.sender);
        });
      return Zwc0xy.send(Y5lB7tj.length ? Y5lB7tj.map(Zwc0xy => {
        return "" + Zwc0xy.id + ": " + Zwc0xy.command + (Zwc0xy.args ? " " + Zwc0xy.args : "") + "\n" + new Date(Zwc0xy.exectime).toISOString();
      }).join("\n\n") : "No scheduled commands here.");
    }
    const eRIeXZ = rm4jvIq.match(new RegExp("^cancel\\s+(\\S+)$", "i"));
    if (eRIeXZ) {
      const _g7Urh = await IwMZdkz(async () => {
        const OdYiBR_ = await hjaBtK(),
          uePGYr3 = OdYiBR_[eRIeXZ[1]];
        if (!_IDqWjA(uePGYr3) || uePGYr3.chat !== Zwc0xy.chat || !Zwc0xy.isCreator && uePGYr3.setBy !== Zwc0xy.sender) {
          return false;
        }
        delete OdYiBR_[uePGYr3.id], await qmtTQS(bsynpQ, OdYiBR_), clearTimeout(YhY1DPo.timers.get(uePGYr3.id)), YhY1DPo.timers.delete(uePGYr3.id);
        return true;
      });
      return Zwc0xy.send(_g7Urh ? "Schedule cancelled." : "Schedule not found.");
    }
    const OCBAIw = rm4jvIq.match(new RegExp("^(\\d+)(s|m|hr|h|d|w)\\s+(\\S+)(?:\\s+([\\s\\S]*))?$", "i"));
    if (!OCBAIw) {
      return Zwc0xy.send("Usage: " + dFgtAX + " 20m ping (units: s, m, h, hr, d, w)");
    }
    const GHooOBf = Number(OCBAIw[1]) * {
      s: 1000,
      m: 0xea60,
      h: 3600000,
      hr: 3600000,
      d: 86400000,
      w: 0x240c8400
    }[OCBAIw[2].toLowerCase()];
    if (!Number.isSafeInteger(GHooOBf) || GHooOBf <= 0 || GHooOBf > IqtkUhB) {
      return Zwc0xy.send("Schedule time must be greater than zero and no more than 7 days.");
    }
    const PqEaIjP = OCBAIw[3].toLowerCase();
    Zwc0xy.isAdmin = await QghduKA(Zwc0xy);
    const i5CubRU = xtqLNX(Zwc0xy, PqEaIjP);
    if (i5CubRU) {
      return Zwc0xy.send(i5CubRU);
    }
    const {
        proto: wZICoQN
      } = await VCZxO6(),
      px8GS2 = wZICoQN.WebMessageInfo.toObject(wZICoQN.WebMessageInfo.fromObject(Zwc0xy.data), {
        bytes: String,
        longs: String
      });
    px8GS2.key = {
      ...Zwc0xy.data.key
    };
    const hLErnT = {
      id: bAf1xj(),
      chat: Zwc0xy.chat,
      setBy: Zwc0xy.sender,
      setAt: Date.now(),
      command: PqEaIjP,
      args: OCBAIw[4] || "",
      exectime: Date.now() + GHooOBf,
      raw: px8GS2
    };
    if (!_IDqWjA(hLErnT)) {
      throw new Error("Message context could not be saved");
    }
    await IwMZdkz(async () => {
      const Zwc0xy = await hjaBtK();
      Zwc0xy[hLErnT.id] = hLErnT, await qmtTQS(bsynpQ, Zwc0xy);
    }), YhY1DPo.store = OdYiBR_ || YhY1DPo.store, GKsgth = [hLErnT, YhY1DPo.epoch], new cqWMD7g("Q45V1L", "qxddNP7JyQ", "yCAAYAk1On").Z7BbJWzaIF;
    return Zwc0xy.send("\u2713 " + PqEaIjP + " scheduled for " + OCBAIw[1] + OCBAIw[2] + "\nID: " + hLErnT.id);
  } catch (error) {
    console.error("Schedule error:", error.message);
    return Zwc0xy.send("Unable to save the schedule. Please try again.");
  }
}
function izn_Fv7() {
  izn_Fv7 = function () {};
}
module.exports = {
  scheduleCommand: px8GS2,
  startScheduler: wZICoQN,
  stopScheduler: i5CubRU
};