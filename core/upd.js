var SxCMOZE, m9A1z1, _XhrFh, CFuwUzf, RQ11Qb, LncIRC, eZplzjJ, CAO7uPK, BB9Oyiy;
SxCMOZE = {}, void 0;
function kEP6yq2() {
  var SxCMOZE = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    m9A1z1,
    _XhrFh,
    CFuwUzf;
  m9A1z1 = void 0x0, _XhrFh = [];
  try {
    m9A1z1 = Object, _XhrFh.push("".__proto__.constructor.name);
  } catch (RQ11Qb) {}
  fKHGA0E: for (CFuwUzf = 0; CFuwUzf < SxCMOZE.length; CFuwUzf++) try {
    var LncIRC;
    m9A1z1 = SxCMOZE[CFuwUzf]();
    for (LncIRC = 0; LncIRC < _XhrFh.length; LncIRC++) if (typeof m9A1z1[_XhrFh[LncIRC]] === "undefined") continue fKHGA0E;
    return m9A1z1;
  } catch (RQ11Qb) {}
  return m9A1z1 || this;
}
_XhrFh = kEP6yq2() || {}, CFuwUzf = _XhrFh.TextDecoder, RQ11Qb = _XhrFh.Uint8Array, LncIRC = _XhrFh.Buffer, eZplzjJ = _XhrFh.String || String, CAO7uPK = _XhrFh.Array || Array, BB9Oyiy = function () {
  var SxCMOZE = new CAO7uPK(128),
    m9A1z1,
    _XhrFh;
  m9A1z1 = eZplzjJ.fromCodePoint || eZplzjJ.fromCharCode, _XhrFh = [];
  return function (CFuwUzf) {
    var RQ11Qb, LncIRC, CAO7uPK, BB9Oyiy;
    LncIRC = void 0x0, CAO7uPK = CFuwUzf.length, _XhrFh.length = 0;
    for (BB9Oyiy = 0; BB9Oyiy < CAO7uPK;) {
      LncIRC = CFuwUzf[BB9Oyiy++], LncIRC <= 127 ? RQ11Qb = LncIRC : LncIRC <= 223 ? RQ11Qb = (LncIRC & 0x1f) << 6 | CFuwUzf[BB9Oyiy++] & 63 : LncIRC <= 239 ? RQ11Qb = (LncIRC & 0xf) << 12 | (CFuwUzf[BB9Oyiy++] & 63) << 6 | CFuwUzf[BB9Oyiy++] & 63 : eZplzjJ.fromCodePoint ? RQ11Qb = (LncIRC & 7) << 0x12 | (CFuwUzf[BB9Oyiy++] & 63) << 12 | (CFuwUzf[BB9Oyiy++] & 63) << 6 | CFuwUzf[BB9Oyiy++] & 63 : (RQ11Qb = 63, BB9Oyiy += 0x3), _XhrFh.push(SxCMOZE[RQ11Qb] || (SxCMOZE[RQ11Qb] = m9A1z1(RQ11Qb)));
    }
    return _XhrFh.join("");
  };
}();
const joQMno = require("fs").promises,
  WbEDtm = require("path"),
  ASTRbAk = require("node-fetch"),
  {
    prefix: XzpSzK
  } = require("./func"),
  {
    getPlatformInfo: GhDfmo
  } = require("./dclient");
let fhFoBF = "M3264",
  sQaNuNw = "Kord-Ai",
  ippPCs = "master",
  PZVaKRE = ["ghp_0Nj3YWP9cEO", "DG5bHAn7oFJr", "9u2rIE63qs9lX"],
  MeV597g = WbEDtm.resolve(__dirname, ".."),
  I7KKdb = WbEDtm.join(WbEDtm.resolve(__dirname, ".."), ".version"),
  g8cpn6 = ["node_modules", "config.env", "config.js", ".env", "session", WbEDtm.join("..", "../core/session")];
async function KYBsF9(_XhrFh, CFuwUzf, RQ11Qb) {
  if (!RQ11Qb) {
    RQ11Qb = function (_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    };
  }
  if (!CFuwUzf) {
    CFuwUzf = void 0;
  }
  const LncIRC = await ASTRbAk(_XhrFh, {
    headers: {
      Authorization: "Bearer " + PZVaKRE.join(""),
      Accept: "application/vnd.github.v3+json",
      ["User-Agent"]: "KordAi"
    }
  });
  if (!LncIRC.ok) {
    throw new Error("API error: " + LncIRC.status);
  }
  return LncIRC;
}
function ttApPa_(_XhrFh, CFuwUzf, RQ11Qb, LncIRC) {
  if (!LncIRC) {
    LncIRC = function () {
      var _XhrFh = function (_XhrFh) {
        var CFuwUzf = _XhrFh.length,
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          SxCMOZE,
          m9A1z1,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          MPEQIw,
          kEP6yq2;
        if (CFuwUzf < 0x2) return 0;
        RQ11Qb = Math.max(..._XhrFh), LncIRC = Math.min(..._XhrFh);
        if (RQ11Qb === LncIRC) return 0;
        eZplzjJ = Array(CFuwUzf - 1).fill(Number.MAX_SAFE_INTEGER), SxCMOZE = Array(CFuwUzf - 1).fill(Number.MIN_SAFE_INTEGER), m9A1z1 = Math.ceil((RQ11Qb - LncIRC) / (CFuwUzf - 1)), CAO7uPK = 0;
        for (BB9Oyiy = 0; BB9Oyiy < CFuwUzf; BB9Oyiy++) {
          if (_XhrFh[BB9Oyiy] === LncIRC || _XhrFh[BB9Oyiy] === RQ11Qb) continue;
          CAO7uPK = Math.floor((_XhrFh[BB9Oyiy] - LncIRC) / m9A1z1), eZplzjJ[CAO7uPK] = Math.min(eZplzjJ[CAO7uPK], _XhrFh[BB9Oyiy]), SxCMOZE[CAO7uPK] = Math.max(SxCMOZE[CAO7uPK], _XhrFh[BB9Oyiy]);
        }
        Lvwcby_ = Number.MIN_SAFE_INTEGER, MPEQIw = LncIRC;
        for (kEP6yq2 = 0; kEP6yq2 < CFuwUzf - 1; kEP6yq2++) {
          if (eZplzjJ[kEP6yq2] === Number.MAX_SAFE_INTEGER && SxCMOZE[kEP6yq2] === Number.MIN_SAFE_INTEGER) continue;
          Lvwcby_ = Math.max(Lvwcby_, eZplzjJ[kEP6yq2] - MPEQIw), MPEQIw = SxCMOZE[kEP6yq2];
        }
        Lvwcby_ = Math.max(Lvwcby_, RQ11Qb - MPEQIw);
        return Lvwcby_;
      };
      console.log(_XhrFh);
    };
  }
  if (!RQ11Qb) {
    RQ11Qb = function (_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    };
  }
  if (!CFuwUzf) {
    CFuwUzf = void 0;
  }
  const eZplzjJ = WbEDtm.normalize(_XhrFh).replace(new RegExp("\\\\", "g"), "/");
  return g8cpn6.some(CFuwUzf => {
    const CAO7uPK = WbEDtm.normalize(CFuwUzf).replace(new RegExp("\\\\", "g"), "/");
    return eZplzjJ === CAO7uPK || eZplzjJ.startsWith(CAO7uPK + "/") || eZplzjJ.includes("/" + CAO7uPK + "/");
  });
}
async function faqoFWV() {
  return new Promise((_XhrFh, CFuwUzf) => {
    ikAvlJ("npm install", {
      cwd: MeV597g
    }, (RQ11Qb, LncIRC, eZplzjJ) => {
      if (RQ11Qb) {
        console.error("Yarn install failed:", RQ11Qb.message), CFuwUzf(RQ11Qb);
      } else {
        console.log("Dependencies installed successfully"), _XhrFh();
      }
    });
  });
}
function ILVtibc() {
  return new Promise(_XhrFh => {
    ikAvlJ("npx pm2 restart kord-v2", (CFuwUzf, LncIRC, eZplzjJ) => {
      if (CFuwUzf) {
        console.log("PM2 restart failed, using npm start"), ikAvlJ("npm start", CFuwUzf => {
          if (CFuwUzf) {
            console.error("Both PM2 and npm start failed:", CFuwUzf.message), process.exit(1);
          }
          _XhrFh();
        });
      } else {
        console.log("PM2 restart successful"), _XhrFh();
      }
    });
  });
}
async function eO7Kxx(_XhrFh) {
  try {
    await joQMno.access(_XhrFh);
  } catch {
    await joQMno.mkdir(_XhrFh, {
      recursive: true
    });
  }
}
async function hn8hXs() {
  try {
    let RQ11Qb;
    try {
      RQ11Qb = (await joQMno.readFile(I7KKdb, "utf-8")).trim();
    } catch {
      const Lvwcby_ = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits?per_page=2"),
        MPEQIw = await Lvwcby_.json();
      RQ11Qb = MPEQIw.length > 1 ? MPEQIw[1].sha : MPEQIw[0].sha, await joQMno.writeFile(I7KKdb, RQ11Qb);
    }
    const kEP6yq2 = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits/" + ippPCs),
      rNAMTKC = await kEP6yq2.json();
    if (RQ11Qb === rNAMTKC.sha) {
      return {
        upToDate: true,
        curr: RQ11Qb.substring(0, 8),
        latest: rNAMTKC.sha.substring(0, 8),
        msg: rNAMTKC.commit.message
      };
    }
    const u59UzEw = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/compare/" + RQ11Qb + "..." + rNAMTKC.sha),
      ikAvlJ = await u59UzEw.json(),
      MPEQIw = ikAvlJ.commits.map(_XhrFh => {
        return {
          hash: _XhrFh.sha.substring(0, 8),
          msg: _XhrFh.commit.message,
          date: new Date(_XhrFh.commit.author.date).toLocaleDateString()
        };
      });
    return {
      upToDate: false,
      curr: RQ11Qb.substring(0, 8),
      latest: rNAMTKC.sha.substring(0, 8),
      commits: MPEQIw,
      totalCommits: MPEQIw.length
    };
  } catch (ASTRbAk) {
    throw ASTRbAk;
  }
}
async function ezqxaX() {
  try {
    let RQ11Qb;
    try {
      RQ11Qb = (await joQMno.readFile(I7KKdb, "utf-8")).trim();
    } catch {
      const Lvwcby_ = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits?per_page=2"),
        kEP6yq2 = await Lvwcby_.json();
      RQ11Qb = kEP6yq2.length > 1 ? kEP6yq2[1].sha : kEP6yq2[0].sha, await joQMno.writeFile(I7KKdb, RQ11Qb);
    }
    const rNAMTKC = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits/" + ippPCs),
      wc3mCYk = await rNAMTKC.json();
    if (RQ11Qb === wc3mCYk.sha) {
      return {
        ok: true,
        upToDate: true,
        curr: RQ11Qb.substring(0, 8),
        latest: wc3mCYk.sha.substring(0, 8),
        msg: wc3mCYk.commit.message
      };
    }
    const ASTRbAk = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/compare/" + RQ11Qb + "..." + wc3mCYk.sha),
      XzpSzK = await ASTRbAk.json(),
      kEP6yq2 = XzpSzK.commits.map(_XhrFh => {
        return {
          hash: _XhrFh.sha.substring(0, 8),
          msg: _XhrFh.commit.message
        };
      }),
      GhDfmo = XzpSzK.files || [],
      PZVaKRE = [],
      g8cpn6 = [],
      ILVtibc = [];
    let hn8hXs = false;
    for (const ezqxaX of GhDfmo) {
      function kshLh9(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = XjzeZyl(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      if (ttApPa_(ezqxaX.filename)) {
        continue;
      }
      if (ezqxaX.filename === "package.json") {
        hn8hXs = true;
      }
      if (ezqxaX.status === "removed") {
        try {
          function ZvrcXMm(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = UzG8Vd(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          await joQMno.unlink(WbEDtm.join(MeV597g, ezqxaX.filename)), g8cpn6.push(ezqxaX.filename);
        } catch (Q_br7M9) {
          function McWrdj(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = ZhyCsSo(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          if (Q_br7M9.code !== "ENOENT") {
            function Qx8EAGb(_XhrFh) {
              if (typeof SxCMOZE[_XhrFh] === "undefined") {
                return SxCMOZE[_XhrFh] = DiX8ToI(m9A1z1[_XhrFh]);
              }
              return SxCMOZE[_XhrFh];
            }
            ILVtibc.push(ezqxaX.filename);
          }
        }
      } else {
        try {
          function LfQtPs(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = YyqpB2(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          const HPPaDen = "https://raw.githubusercontent.com/" + fhFoBF + "/" + sQaNuNw + "/" + wc3mCYk.sha + "/" + ezqxaX.filename,
            Lvwcby_ = await KYBsF9(HPPaDen),
            i0eprp = await Lvwcby_.arrayBuffer(),
            gJk7K_ = WbEDtm.join(MeV597g, ezqxaX.filename);
          await eO7Kxx(WbEDtm.dirname(gJk7K_)), await joQMno.writeFile(gJk7K_, Buffer.from(i0eprp)), PZVaKRE.push(ezqxaX.filename);
        } catch {
          ILVtibc.push(ezqxaX.filename);
        }
      }
    }
    if (ILVtibc.length === 0) {
      await joQMno.writeFile(I7KKdb, wc3mCYk.sha);
    }
    if (hn8hXs && ILVtibc.length === 0) {
      try {
        await faqoFWV();
      } catch (Q_br7M9) {
        console.error("Failed to install dependencies:", Q_br7M9.message);
      }
    }
    const e7w7smN = [...PZVaKRE, ...g8cpn6].some(_XhrFh => {
      if (_XhrFh.includes("/cmds/") || _XhrFh.includes("/plugins/")) {
        return false;
      }
      return _XhrFh.includes("core/") || _XhrFh.includes("core\\") || _XhrFh.startsWith("core/") || _XhrFh.startsWith("core\\") || _XhrFh.includes("index.js") || _XhrFh.includes("package.json");
    });
    return {
      ok: ILVtibc.length === 0,
      upToDate: false,
      curr: RQ11Qb.substring(0, 8),
      latest: wc3mCYk.sha.substring(0, 8),
      commits: kEP6yq2,
      updated: PZVaKRE,
      removed: g8cpn6,
      failed: ILVtibc,
      needRestart: e7w7smN,
      total: GhDfmo.length
    };
  } catch (Q_br7M9) {
    throw Q_br7M9;
  }
}
async function XjzeZyl() {
  try {
    const RQ11Qb = GhDfmo();
    if (RQ11Qb.platform == "render") {
      return;
    }
    const LncIRC = await ezqxaX();
    if (LncIRC.upToDate) {
      console.log("Bot is up to date");
      return true;
    }
    if (!LncIRC.ok) {
      console.log("Update failed with " + LncIRC.failed.length + " errors");
      return false;
    }
    console.log("Update completed successfully"), LncIRC.commits.forEach((_XhrFh, CFuwUzf) => {
      console.log("" + (CFuwUzf + 1) + ". [" + _XhrFh.hash + "] " + _XhrFh.msg);
    });
    if (LncIRC.needRestart) {
      console.log("Restarting bot..."), await ILVtibc();
    }
    return true;
  } catch (kEP6yq2) {
    console.error("Auto-update error:", kEP6yq2.message);
    return false;
  }
}
async function kshLh9(_XhrFh, CFuwUzf) {
  try {
    if (_XhrFh.client.platform == "render") {
      const BB9Oyiy = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits/" + ippPCs),
        Lvwcby_ = await BB9Oyiy.json();
      if (process.env.RENDER_GIT_COMMIT == Lvwcby_.sha) {
        return await _XhrFh.send("Bot is up to date");
      }
      await _XhrFh.send("updating..");
      return await updateApp();
    }
    if (!CFuwUzf || CFuwUzf.trim() === "") {
      await _XhrFh.send("Checking for updates...");
      const WbEDtm = await hn8hXs();
      if (WbEDtm.upToDate) {
        await _XhrFh.send("Bot is up to date\n");
        return;
      }
      const ASTRbAk = WbEDtm.commits.slice(0, 10).map((_XhrFh, CFuwUzf) => {
          return "" + (CFuwUzf + 1) + ". [" + _XhrFh.hash + "] " + _XhrFh.msg + " (" + _XhrFh.date + ")";
        }).join("\n"),
        GhDfmo = WbEDtm.totalCommits > 10 ? "\n... and " + (WbEDtm.totalCommits - 10) + " more commits" : "",
        PZVaKRE = "Updates Available\n\n" + ("Total updates: " + WbEDtm.totalCommits + "\n\n") + ("Recent update:\n" + ASTRbAk + GhDfmo + "\n\n") + ("Use *" + XzpSzK + "update now* to update");
      await _XhrFh.send(PZVaKRE);
      return;
    }
    if (CFuwUzf.trim().toLowerCase() === "now") {
      await _XhrFh.send("Updating...");
      const g8cpn6 = await ezqxaX();
      if (g8cpn6.upToDate) {
        await _XhrFh.send("Bot is up to date");
        return;
      }
      if (!g8cpn6.ok) {
        await _XhrFh.send("Update failed with " + g8cpn6.failed.length + " errors");
        return;
      }
      const ASTRbAk = g8cpn6.commits.map((_XhrFh, CFuwUzf) => {
          return "" + (CFuwUzf + 1) + ". [" + _XhrFh.hash + "] " + _XhrFh.msg;
        }).join("\n"),
        PZVaKRE = "Update completed successfully\n\nApplied commits:\n" + ASTRbAk;
      await _XhrFh.send(PZVaKRE);
      if (g8cpn6.needRestart) {
        await _XhrFh.send("Restarting bot..."), await ILVtibc();
      }
      return;
    }
    await _XhrFh.send("Invalid argument. Use:\n" + XzpSzK + "update - Check available updates\n" + XzpSzK + "update now - Update now");
  } catch (kshLh9) {
    console.error("Update error:", kshLh9), await _XhrFh.send("Update failed: " + kshLh9.message);
  }
}
function dwaUFVM() {
  dwaUFVM = function () {};
}
module.exports = {
  updateBot: kshLh9,
  checkNdUpdate: XjzeZyl
};