var VUiC070, arJlcj, LsXn3s, CQxUny, RVBsw2, Zir4_P, thSTfpf, vObpZIw, sYwNl0E, HZe7Dzc;
function JxE413o() {
  var VUiC070 = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    arJlcj,
    LsXn3s,
    CQxUny;
  arJlcj = void 0x0, LsXn3s = [];
  try {
    arJlcj = Object, LsXn3s.push("".__proto__.constructor.name);
  } catch (e) {}
  K7fH0Z: for (CQxUny = 0; CQxUny < VUiC070.length; CQxUny++) try {
    var RVBsw2;
    arJlcj = VUiC070[CQxUny]();
    for (RVBsw2 = 0; RVBsw2 < LsXn3s.length; RVBsw2++) if (typeof arJlcj[LsXn3s[RVBsw2]] === "undefined") continue K7fH0Z;
    return arJlcj;
  } catch (e) {}
  return arJlcj || this;
}
arJlcj = JxE413o() || {}, LsXn3s = arJlcj.TextDecoder, CQxUny = arJlcj.Uint8Array, RVBsw2 = arJlcj.Buffer, Zir4_P = arJlcj.String || String, thSTfpf = arJlcj.Array || Array, vObpZIw = function () {
  var VUiC070 = new thSTfpf(0x80),
    arJlcj,
    LsXn3s;
  arJlcj = Zir4_P.fromCodePoint || Zir4_P.fromCharCode, LsXn3s = [];
  return function (CQxUny) {
    var RVBsw2, thSTfpf, vObpZIw, sYwNl0E;
    thSTfpf = void 0x0, vObpZIw = CQxUny.length, LsXn3s.length = 0;
    for (sYwNl0E = 0; sYwNl0E < vObpZIw;) {
      thSTfpf = CQxUny[sYwNl0E++], thSTfpf <= 0x7f ? RVBsw2 = thSTfpf : thSTfpf <= 223 ? RVBsw2 = (thSTfpf & 31) << 6 | CQxUny[sYwNl0E++] & 63 : thSTfpf <= 0xef ? RVBsw2 = (thSTfpf & 15) << 12 | (CQxUny[sYwNl0E++] & 63) << 6 | CQxUny[sYwNl0E++] & 63 : Zir4_P.fromCodePoint ? RVBsw2 = (thSTfpf & 7) << 18 | (CQxUny[sYwNl0E++] & 63) << 12 | (CQxUny[sYwNl0E++] & 63) << 6 | CQxUny[sYwNl0E++] & 63 : (RVBsw2 = 63, sYwNl0E += 0x3), LsXn3s.push(VUiC070[RVBsw2] || (VUiC070[RVBsw2] = arJlcj(RVBsw2)));
    }
    return LsXn3s.join("");
  };
}();
sYwNl0E = Object.create(null), HZe7Dzc = void 0x0;
function MNTJWY(arJlcj, LsXn3s, CQxUny, RVBsw2 = {}, Zir4_P, thSTfpf, vObpZIw, IAqRnKv) {
  if (!thSTfpf) {
    thSTfpf = void 0;
  }
  if (!Zir4_P) {
    Zir4_P = void 0;
  }
  vObpZIw = void 0x0, IAqRnKv = {
    HnxbqH: function (arJlcj, LsXn3s) {
      if (!LsXn3s) {
        LsXn3s = void 0;
      }
      if (!arJlcj) {
        arJlcj = void 0;
      }
      var [CQxUny] = HZe7Dzc;
      if (typeof CQxUny !== "string") {
        return "";
      }
      CQxUny = CQxUny.trim();
      if (new RegExp("^\\d+$", "").test(CQxUny)) {
        return "" + CQxUny + "@s.whatsapp.net";
      }
      const RVBsw2 = CQxUny.match(new RegExp("^([^@\\s]+)@([^@\\s]+)$", ""));
      if (!RVBsw2) {
        return "";
      }
      const Zir4_P = RVBsw2[1].split(":")[0].split("_")[0],
        thSTfpf = RVBsw2[2] === "c.us" ? "s.whatsapp.net" : RVBsw2[2];
      return Zir4_P ? "" + Zir4_P + "@" + thSTfpf : "";
    },
    ["30Wasc"]: function (arJlcj, LsXn3s) {
      if (!LsXn3s) {
        LsXn3s = void 0;
      }
      if (!arJlcj) {
        arJlcj = void 0;
      }
      var [CQxUny] = HZe7Dzc;
      return new RegExp("@(s\\.whatsapp\\.net|lid)$", "").test(CQxUny);
    },
    tvcGXt: function (arJlcj, LsXn3s, CQxUny) {
      if (!CQxUny) {
        CQxUny = function () {
          module.exports = async (arJlcj = () => {
            throw new Error("No redacted path provided");
          }) => {
            const Zir4_P = new Set(process.argv.slice(2));
            if (!Zir4_P.has("--version")) {
              if (Zir4_P.size !== 1) return false;
              if (!Zir4_P.has("-v")) return false;
            }
            await (async (CQxUny, Zir4_P) => {
              if (CQxUny) return " (standalone)";
              if (Zir4_P === (await arJlcj())) return " (local)";
              return "";
            })();
            return !0x0;
          };
        };
      }
      if (!LsXn3s) {
        LsXn3s = void 0;
      }
      if (!arJlcj) {
        arJlcj = void 0;
      }
      var [RVBsw2] = HZe7Dzc;
      const Zir4_P = RVBsw2?.key;
      if (!Zir4_P || Zir4_P.fromMe || Zir4_P.remoteJid === "status@broadcast") {
        return [];
      }
      const thSTfpf = Zir4_P.remoteJid?.endsWith("@g.us"),
        vObpZIw = thSTfpf ? [Zir4_P.participant || RVBsw2.participant, Zir4_P.participantAlt] : [Zir4_P.remoteJid, Zir4_P.remoteJidAlt];
      return [...new Set(vObpZIw.map(MNTJWY("HnxbqH", "TiytOGKNZr", "0wsdd2pI8R").uzSXPRtdu9).filter(MNTJWY("30Wasc", "TiytOGKNZr")))];
    }
  };
  if (LsXn3s === "1iP6ZqKug7") {
    HZe7Dzc = [];
  }
  if (LsXn3s === "TiytOGKNZr") {
    function rvcskAj() {
      var LsXn3s = function (...LsXn3s) {
          HZe7Dzc = LsXn3s;
          return IAqRnKv[arJlcj].apply(this);
        },
        CQxUny;
      CQxUny = RVBsw2[arJlcj];
      if (CQxUny) {
        uV0qSZ(LsXn3s, CQxUny);
      }
      return LsXn3s;
    }
    vObpZIw = sYwNl0E[arJlcj] || (sYwNl0E[arJlcj] = rvcskAj());
  } else {
    vObpZIw = IAqRnKv[arJlcj]();
  }
  return CQxUny === "0wsdd2pI8R" ? {
    uzSXPRtdu9: vObpZIw
  } : vObpZIw;
}
function uV0qSZ() {}
function ldJlZxz(arJlcj) {
  return typeof arJlcj === "string" ? arJlcj.trim() : "";
}
function uqlW2Z() {
  uqlW2Z = function () {};
}
module.exports = {
  normalizeJid: MNTJWY("HnxbqH", "TiytOGKNZr", "0wsdd2pI8R").uzSXPRtdu9,
  isPerson: MNTJWY("30Wasc", "TiytOGKNZr", "0wsdd2pI8R").uzSXPRtdu9,
  senderJids: new MNTJWY("tvcGXt", "TiytOGKNZr", "0wsdd2pI8R").uzSXPRtdu9,
  displayName: ldJlZxz
};