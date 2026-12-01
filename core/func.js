var W3kp4r, CqUxlF, ChTaqgl, gfQyWD, d6XHG4, XjEyukm, zNceGz, Dw33Hq, JPCDy1, e9qCw8X, NqoCPE;
W3kp4r = {}, void 0;
function LFb0SB() {
  var W3kp4r = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    CqUxlF,
    ChTaqgl,
    gfQyWD;
  CqUxlF = void 0x0, ChTaqgl = [];
  try {
    CqUxlF = Object, ChTaqgl.push("".__proto__.constructor.name);
  } catch (d6XHG4) {}
  mVyWkrc: for (gfQyWD = 0; gfQyWD < W3kp4r.length; gfQyWD++) try {
    var XjEyukm;
    CqUxlF = W3kp4r[gfQyWD]();
    for (XjEyukm = 0; XjEyukm < ChTaqgl.length; XjEyukm++) if (typeof CqUxlF[ChTaqgl[XjEyukm]] === "undefined") continue mVyWkrc;
    return CqUxlF;
  } catch (d6XHG4) {}
  return CqUxlF || this;
}
ChTaqgl = LFb0SB() || {}, gfQyWD = ChTaqgl.TextDecoder, d6XHG4 = ChTaqgl.Uint8Array, XjEyukm = ChTaqgl.Buffer, zNceGz = ChTaqgl.String || String, Dw33Hq = ChTaqgl.Array || Array, JPCDy1 = function () {
  var W3kp4r = new Dw33Hq(128),
    CqUxlF,
    ChTaqgl;
  CqUxlF = zNceGz.fromCodePoint || zNceGz.fromCharCode, ChTaqgl = [];
  return function (gfQyWD) {
    var d6XHG4, XjEyukm, Dw33Hq, JPCDy1;
    XjEyukm = void 0x0, Dw33Hq = gfQyWD.length, ChTaqgl.length = 0;
    for (JPCDy1 = 0; JPCDy1 < Dw33Hq;) {
      XjEyukm = gfQyWD[JPCDy1++], XjEyukm <= 127 ? d6XHG4 = XjEyukm : XjEyukm <= 223 ? d6XHG4 = (XjEyukm & 31) << 6 | gfQyWD[JPCDy1++] & 63 : XjEyukm <= 239 ? d6XHG4 = (XjEyukm & 15) << 12 | (gfQyWD[JPCDy1++] & 63) << 6 | gfQyWD[JPCDy1++] & 63 : zNceGz.fromCodePoint ? d6XHG4 = (XjEyukm & 7) << 18 | (gfQyWD[JPCDy1++] & 63) << 12 | (gfQyWD[JPCDy1++] & 63) << 6 | gfQyWD[JPCDy1++] & 63 : (d6XHG4 = 63, JPCDy1 += 3), ChTaqgl.push(W3kp4r[d6XHG4] || (W3kp4r[d6XHG4] = CqUxlF(d6XHG4)));
    }
    return ChTaqgl.join("");
  };
}();
function W_ZXXG(ChTaqgl, gfQyWD, d6XHG4) {
  switch (ChTaqgl) {
    case "zE78_no":
      return gfQyWD * d6XHG4;
    case "A9q9xd":
      return gfQyWD + d6XHG4;
  }
}
e9qCw8X = Object.create(null), NqoCPE = void 0x0;
function hcw_ke(ChTaqgl, gfQyWD, d6XHG4, XjEyukm = {
  GQXqYu: 3,
  Jw2LK0: 1,
  S9GxY9: 1,
  XTsHWQ: 1,
  WreYVf: 1,
  Qfvnkr: 1
}, zNceGz, Dw33Hq, JPCDy1, Jzps4AC) {
  if (!Dw33Hq) {
    Dw33Hq = function (ChTaqgl) {
      if (typeof W3kp4r[ChTaqgl] === "undefined") {
        return W3kp4r[ChTaqgl] = zNceGz(CqUxlF[ChTaqgl]);
      }
      return W3kp4r[ChTaqgl];
    };
  }
  if (!zNceGz) {
    zNceGz = void 0;
  }
  JPCDy1 = void 0x0, Jzps4AC = {
    GQXqYu: function (ChTaqgl, gfQyWD) {
      if (!gfQyWD) {
        gfQyWD = function (gfQyWD) {
          if (typeof W3kp4r[gfQyWD] === "undefined") {
            return W3kp4r[gfQyWD] = ChTaqgl(CqUxlF[gfQyWD]);
          }
          return W3kp4r[gfQyWD];
        };
      }
      if (!ChTaqgl) {
        ChTaqgl = void 0;
      }
      var [d6XHG4, XjEyukm, zNceGz] = NqoCPE;
      let JPCDy1;
      const Jzps4AC = Fq89gGb.writeFileSync(mdU1gJb.join(r3GxbjS, "cut.mp3"), d6XHG4);
      WTkUgA(Jzps4AC).setStartTime("00:" + XjEyukm).setDuration(zNceGz).output(mdU1gJb.join(r3GxbjS, "ouputcut.mp4")).on("end", function (ChTaqgl) {
        if (!ChTaqgl) {
          JPCDy1 = Fq89gGb.readFileSync(mdU1gJb.join(r3GxbjS, "ouputcut.mp4"));
        }
      }).on("error", ChTaqgl => {
        return JPCDy1 = false;
      });
      return JPCDy1;
    },
    Jw2LK0: function (ChTaqgl, gfQyWD) {
      if (!gfQyWD) {
        gfQyWD = function (gfQyWD) {
          if (typeof W3kp4r[gfQyWD] === "undefined") {
            return W3kp4r[gfQyWD] = ChTaqgl(CqUxlF[gfQyWD]);
          }
          return W3kp4r[gfQyWD];
        };
      }
      if (!ChTaqgl) {
        ChTaqgl = void 0;
      }
      var [d6XHG4] = NqoCPE;
      const XjEyukm = new Date(),
        zNceGz = Math.floor((XjEyukm - d6XHG4) / 1000);
      if (zNceGz < 60) {
        return zNceGz === 1 ? "1 second ago" : "" + zNceGz + " seconds ago";
      }
      const Jzps4AC = Math.floor(zNceGz / 60);
      if (Jzps4AC < 60) {
        return Jzps4AC === 1 ? "1 minute ago" : "" + Jzps4AC + " minutes ago";
      }
      const hcw_ke = Math.floor(Jzps4AC / 60);
      if (hcw_ke < 24) {
        return hcw_ke === 1 ? "1 hour ago" : "" + hcw_ke + " hours ago";
      }
      const FulFiDR = Math.floor(hcw_ke / 24);
      return FulFiDR === 1 ? "1 day ago" : "" + FulFiDR + " days ago";
    },
    S9GxY9: function (ChTaqgl, gfQyWD) {
      if (!gfQyWD) {
        gfQyWD = function (gfQyWD) {
          if (typeof W3kp4r[gfQyWD] === "undefined") {
            return W3kp4r[gfQyWD] = ChTaqgl(CqUxlF[gfQyWD]);
          }
          return W3kp4r[gfQyWD];
        };
      }
      if (!ChTaqgl) {
        ChTaqgl = void 0;
      }
      var [d6XHG4] = NqoCPE;
      if (!d6XHG4) {
        return false;
      }
      const XjEyukm = String(d6XHG4).toLowerCase();
      if (["false", "null", "off", "no"].includes(XjEyukm)) {
        return false;
      }
      if (["true", "on", "yes"].includes(XjEyukm)) {
        return true;
      }
      return Boolean(d6XHG4);
    },
    XTsHWQ: function (ChTaqgl, gfQyWD) {
      if (!gfQyWD) {
        gfQyWD = function (gfQyWD) {
          if (typeof W3kp4r[gfQyWD] === "undefined") {
            return W3kp4r[gfQyWD] = ChTaqgl(CqUxlF[gfQyWD]);
          }
          return W3kp4r[gfQyWD];
        };
      }
      if (!ChTaqgl) {
        ChTaqgl = void 0;
      }
      var [d6XHG4] = NqoCPE;
      let XjEyukm = new RegExp("\n" + d6XHG4 + "\n");
      if (languageRegex.match(XjEyukm)) {
        return true;
      }
      return false;
    },
    WreYVf: function (ChTaqgl, gfQyWD) {
      if (!gfQyWD) {
        gfQyWD = function (gfQyWD) {
          if (typeof W3kp4r[gfQyWD] === "undefined") {
            return W3kp4r[gfQyWD] = ChTaqgl(CqUxlF[gfQyWD]);
          }
          return W3kp4r[gfQyWD];
        };
      }
      if (!ChTaqgl) {
        ChTaqgl = void 0;
      }
      var [d6XHG4] = NqoCPE;
      const XjEyukm = mdU1gJb.extname(d6XHG4).toLowerCase();
      return z0War5L.has(XjEyukm);
    },
    Qfvnkr: function (ChTaqgl, gfQyWD) {
      if (!gfQyWD) {
        gfQyWD = function (gfQyWD) {
          if (typeof W3kp4r[gfQyWD] === "undefined") {
            return W3kp4r[gfQyWD] = ChTaqgl(CqUxlF[gfQyWD]);
          }
          return W3kp4r[gfQyWD];
        };
      }
      if (!ChTaqgl) {
        ChTaqgl = void 0;
      }
      var [d6XHG4] = NqoCPE;
      const XjEyukm = mdU1gJb.extname(d6XHG4).toLowerCase(),
        zNceGz = {
          [".mp3"]: "audio/mpeg",
          [".wav"]: "audio/wav",
          [".m4a"]: "audio/mp4",
          [".aac"]: "audio/aac",
          [".ogg"]: "audio/ogg",
          [".flac"]: "audio/flac",
          [".opus"]: "audio/ogg",
          [".webm"]: "audio/webm",
          [".mp4"]: "video/mp4",
          [".mov"]: "video/quicktime",
          [".avi"]: "video/x-msvideo",
          [".mkv"]: "video/x-matroska",
          [".wmv"]: "video/x-ms-wmv",
          [".m4v"]: "video/x-m4v",
          [".wma"]: "audio/x-ms-wma",
          [".aiff"]: "audio/aiff"
        };
      return zNceGz[XjEyukm] || "application/octet-stream";
    }
  };
  if (gfQyWD === "8vizHD4u8X") {
    NqoCPE = [];
  }
  if (gfQyWD === "rcI121pcY1") {
    function LFb0SB() {
      var gfQyWD = function (...gfQyWD) {
          NqoCPE = gfQyWD;
          return Jzps4AC[ChTaqgl].apply(this);
        },
        d6XHG4;
      d6XHG4 = XjEyukm[ChTaqgl];
      if (d6XHG4) {
        g7keSh(gfQyWD, d6XHG4);
      }
      return gfQyWD;
    }
    JPCDy1 = e9qCw8X[ChTaqgl] || (e9qCw8X[ChTaqgl] = LFb0SB());
  } else {
    JPCDy1 = Jzps4AC[ChTaqgl]();
  }
  if (d6XHG4 === "EPBtBqGaQi") {
    return {
      ["5cy6ACEPef"]: JPCDy1
    };
  } else {
    return JPCDy1;
  }
}
function g7keSh(ChTaqgl, gfQyWD = 1) {
  Object.defineProperty(ChTaqgl, "length", {
    value: gfQyWD,
    configurable: false
  });
  return ChTaqgl;
}
const uCP8Lw9 = require("axios"),
  Fq89gGb = require("fs"),
  IZza1d = require("crypto"),
  mdU1gJb = require("path"),
  XjfixJ = () => {
    return require("../config");
  },
  {
    spawn: EU5C2p
  } = require("child_process"),
  WTkUgA = require("fluent-ffmpeg"),
  yjH9_C = require("./store/fonts"),
  D5lPtrY = require("fluent-ffmpeg"),
  HIO6qgs = require("cheerio"),
  {
    getData: c1Ewewu,
    storeData: FM155H
  } = require("./db"),
  bFQJHAO = require("form-data"),
  VAHgHf = require("sharp"),
  pjqfsR = require("os"),
  vBUwZiJ = require("util");
let dr8Nrx = null;
async function USOByDQ() {
  if (!dr8Nrx) {
    const d6XHG4 = ["baileys", "baileys"];
    let XjEyukm;
    for (const zNceGz of d6XHG4) try {
      dr8Nrx = await import(zNceGz);
      break;
    } catch (Dw33Hq) {
      XjEyukm = Dw33Hq;
    }
    if (!dr8Nrx) {
      throw XjEyukm || new Error("No Baileys implementation found");
    }
  }
  return dr8Nrx;
}
async function M3b7b4() {
  const d6XHG4 = mdU1gJb.join(__dirname, "./store/pngs.json");
  if (!Fq89gGb.existsSync(d6XHG4)) {
    return;
  }
  const XjEyukm = JSON.parse(Fq89gGb.readFileSync(d6XHG4)),
    zNceGz = mdU1gJb.join(__dirname, "./store");
  if (!Fq89gGb.existsSync(zNceGz)) {
    Fq89gGb.mkdirSync(zNceGz, {
      recursive: true
    });
  }
  for (const {
    name: e9qCw8X,
    url: NqoCPE
  } of XjEyukm) {
    function zfGMzof(ChTaqgl) {
      if (typeof W3kp4r[ChTaqgl] === "undefined") {
        return W3kp4r[ChTaqgl] = Jzps4AC(CqUxlF[ChTaqgl]);
      }
      return W3kp4r[ChTaqgl];
    }
    const LFb0SB = mdU1gJb.join(zNceGz, e9qCw8X);
    if (Fq89gGb.existsSync(LFb0SB)) {
      continue;
    }
    try {
      function FulFiDR(ChTaqgl) {
        if (typeof W3kp4r[ChTaqgl] === "undefined") {
          return W3kp4r[ChTaqgl] = W_ZXXG(CqUxlF[ChTaqgl]);
        }
        return W3kp4r[ChTaqgl];
      }
      const hcw_ke = await uCP8Lw9.get(NqoCPE, {
        responseType: "stream"
      });
      await new Promise((ChTaqgl, gfQyWD) => {
        const zNceGz = Fq89gGb.createWriteStream(LFb0SB);
        hcw_ke.data.pipe(zNceGz), zNceGz.on("finish", ChTaqgl), zNceGz.on("error", gfQyWD);
      });
    } catch (g7keSh) {}
  }
}
const HDoXmp = W3kp4r => {
    return new Promise(CqUxlF => {
      return setTimeout(CqUxlF, W3kp4r);
    });
  },
  r3GxbjS = mdU1gJb.join(__dirname, "bin");
if (!Fq89gGb.existsSync(r3GxbjS)) {
  Fq89gGb.mkdirSync(r3GxbjS, {
    recursive: true
  });
}
const ybQO0sJ = mdU1gJb.join(__dirname, "./bin", "" + IZza1d.randomBytes(6).readUIntLE(0, 6).toString(36) + "."),
  YgCknt = mdU1gJb.join(__dirname, "./bin", "" + IZza1d.randomBytes(6).readUIntLE(0, 6).toString(36) + ".");
function yIhToL7(ChTaqgl, gfQyWD = [], d6XHG4 = "", XjEyukm = "") {
  return new Promise(async (zNceGz, Dw33Hq) => {
    try {
      let Jzps4AC = YgCknt + d6XHG4,
        LFb0SB = ybQO0sJ + XjEyukm;
      console.log(Jzps4AC, LFb0SB), await Fq89gGb.promises.writeFile(Jzps4AC, ChTaqgl), EU5C2p("ffmpeg", ["-y", "-i", Jzps4AC, ...gfQyWD, LFb0SB]).on("error", Dw33Hq).on("close", async JPCDy1 => {
        try {
          if (JPCDy1 !== 0) {
            return Dw33Hq(JPCDy1);
          }
          zNceGz(await Fq89gGb.promises.readFile(LFb0SB)), await Fq89gGb.promises.unlink(LFb0SB);
        } catch (ChTaqgl) {
          Dw33Hq(ChTaqgl);
        }
      });
    } catch (W_ZXXG) {
      Dw33Hq(W_ZXXG);
    }
  });
}
async function PqLpVt(ChTaqgl) {
  const XjEyukm = mdU1gJb.join(pjqfsR.tmpdir(), "webp_frames_" + Date.now()),
    zNceGz = mdU1gJb.join(pjqfsR.tmpdir(), "output_" + Date.now() + ".mp4");
  try {
    await Fq89gGb.promises.mkdir(XjEyukm, {
      recursive: true
    });
    const e9qCw8X = await VAHgHf(ChTaqgl, {
      animated: true
    }).metadata();
    if (!e9qCw8X.pages || e9qCw8X.pages === 1) {
      const LFb0SB = await VAHgHf(ChTaqgl).png().toBuffer();
      await Fq89gGb.promises.writeFile(mdU1gJb.join(XjEyukm, "frame_001.png"), LFb0SB);
    } else {
      for (let W_ZXXG = 0; W_ZXXG < e9qCw8X.pages; W_ZXXG++) {
        function g7keSh(ChTaqgl) {
          if (typeof W3kp4r[ChTaqgl] === "undefined") {
            return W3kp4r[ChTaqgl] = hcw_ke(CqUxlF[ChTaqgl]);
          }
          return W3kp4r[ChTaqgl];
        }
        const uCP8Lw9 = await VAHgHf(ChTaqgl, {
          page: W_ZXXG
        }).png().toBuffer();
        await Fq89gGb.promises.writeFile(mdU1gJb.join(XjEyukm, "frame_" + String(W_ZXXG + 1).padStart(3, "0") + ".png"), uCP8Lw9);
      }
    }
    let IZza1d = 10;
    if (e9qCw8X.delay && e9qCw8X.delay.length > 0) {
      const XjfixJ = e9qCw8X.delay.reduce((ChTaqgl, gfQyWD) => {
        return ChTaqgl + gfQyWD;
      }, 0) / e9qCw8X.delay.length;
      IZza1d = Math.round(1000 / XjfixJ);
    }
    await new Promise((ChTaqgl, gfQyWD) => {
      const NqoCPE = EU5C2p("ffmpeg", ["-y", "-framerate", String(IZza1d), "-i", mdU1gJb.join(XjEyukm, "frame_%03d.png"), "-r", String(IZza1d), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-preset", "fast", "-crf", "23", zNceGz]);
      let Jzps4AC = "";
      NqoCPE.stderr.on("data", ChTaqgl => {
        Jzps4AC += ChTaqgl.toString();
      }), NqoCPE.on("error", gfQyWD), NqoCPE.on("close", d6XHG4 => {
        if (d6XHG4 !== 0) {
          gfQyWD(new Error("FFmpeg failed with code " + d6XHG4 + ": " + Jzps4AC));
        } else {
          ChTaqgl();
        }
      });
    });
    const WTkUgA = await Fq89gGb.promises.readFile(zNceGz);
    await Fq89gGb.promises.rm(XjEyukm, {
      recursive: true,
      force: true
    }), await Fq89gGb.promises.unlink(zNceGz);
    return WTkUgA;
  } catch (yjH9_C) {
    await Fq89gGb.promises.rm(XjEyukm, {
      recursive: true,
      force: true
    }).catch(() => {}), await Fq89gGb.promises.unlink(zNceGz).catch(() => {});
    throw yjH9_C;
  }
}
function A5P81Rx() {
  let d6XHG4 = XjfixJ().SUDO || "";
  if (d6XHG4 === "null" || d6XHG4 === "false" || !d6XHG4) {
    return [];
  }
  return d6XHG4.replaceAll(" ", "").split(new RegExp("[,|]", ""));
}
function easEAVg() {
  let d6XHG4 = XjfixJ().MODS || "";
  if (d6XHG4 === "null" || d6XHG4 === "false" || !d6XHG4) {
    return [];
  }
  return d6XHG4.replaceAll(" ", "").split(new RegExp("[,|]", ""));
}
function Iw7UNE(ChTaqgl, gfQyWD, d6XHG4) {
  let Dw33Hq;
  const JPCDy1 = Fq89gGb.writeFileSync(mdU1gJb.join(r3GxbjS, "cut.mp3"), ChTaqgl);
  WTkUgA(JPCDy1).setStartTime("00:" + gfQyWD).setDuration(d6XHG4).output(mdU1gJb.join(r3GxbjS, "ouputcut.mp3")).on("end", function (ChTaqgl) {
    if (!ChTaqgl) {
      Dw33Hq = Fq89gGb.readFileSync(mdU1gJb.join(r3GxbjS, "ouputcut.mp3"));
    }
  }).on("error", ChTaqgl => {
    return Dw33Hq = false;
  });
  return Dw33Hq;
}
async function yO6SnTH(ChTaqgl, gfQyWD, d6XHG4) {
  const XjEyukm = await ChTaqgl.client.dlandsave(ChTaqgl.quoted),
    zNceGz = mdU1gJb.join(r3GxbjS, "" + gfQyWD + ".mp3");
  return new Promise((ChTaqgl, gfQyWD) => {
    D5lPtrY(XjEyukm).outputOptions(d6XHG4).save(zNceGz).on("error", ChTaqgl => {
      console.error(ChTaqgl), gfQyWD("" + ChTaqgl);
    }).on("end", async () => {
      ChTaqgl(zNceGz), Fq89gGb.unlinkSync(XjEyukm);
    });
  });
}
function IG5XyAq(ChTaqgl, gfQyWD) {
  return yIhToL7(ChTaqgl, ["-vn", "-ac", "2", "-b:a", "128k", "-ar", "44100", "-f", "mp3"], gfQyWD, "mp3");
}
function ypGgJkF(ChTaqgl, gfQyWD) {
  return yIhToL7(ChTaqgl, ["-vn", "-c:a", "libopus", "-b:a", "128k", "-vbr", "on", "-compression_level", "10"], gfQyWD || "mp3", "opus");
}
const BlNjw7 = new Map(),
  dA1AQim = W_ZXXG("zE78_no", 5, 60) * 1000;
async function OdCSJU(ChTaqgl, gfQyWD) {
  const d6XHG4 = BlNjw7.get(ChTaqgl);
  if (d6XHG4 && Date.now() - d6XHG4.time < dA1AQim) {
    return d6XHG4.data;
  }
  try {
    const e9qCw8X = await gfQyWD();
    BlNjw7.set(ChTaqgl, {
      data: e9qCw8X,
      time: Date.now()
    });
    return e9qCw8X;
  } catch (NqoCPE) {
    return d6XHG4?.data || false;
  }
}
async function FVSHORu(ChTaqgl, gfQyWD) {
  const zNceGz = "meta:" + gfQyWD,
    Dw33Hq = BlNjw7.get(zNceGz);
  if (Dw33Hq && Date.now() - Dw33Hq.time < 20000) {
    return Dw33Hq.data;
  }
  try {
    const NqoCPE = await ChTaqgl.groupMetadata(gfQyWD);
    BlNjw7.set(zNceGz, {
      data: NqoCPE,
      time: Date.now()
    });
    return NqoCPE;
  } catch (Jzps4AC) {
    return Dw33Hq?.data;
  }
}
async function uslKpKT(ChTaqgl, gfQyWD, d6XHG4) {
  if (!d6XHG4) {
    return null;
  }
  if (d6XHG4.endsWith("@s.whatsapp.net")) {
    return d6XHG4;
  }
  const Dw33Hq = (await c1Ewewu("lidJids")) || {};
  if (Dw33Hq[d6XHG4]) {
    return Dw33Hq[d6XHG4];
  }
  try {
    const JPCDy1 = await FVSHORu(ChTaqgl, gfQyWD);
    for (let e9qCw8X of JPCDy1.participants) if (e9qCw8X.id === d6XHG4) {
      return e9qCw8X.jid || e9qCw8X.phoneNumber;
    }
  } catch (NqoCPE) {
    console.log("Failed to get metadata, lid not found");
  }
  return null;
}
async function SwjM1u(W3kp4r, CqUxlF) {
  return OdCSJU("admins:" + CqUxlF, async () => {
    const ChTaqgl = await FVSHORu(W3kp4r, CqUxlF);
    return ChTaqgl.participants.filter(ChTaqgl => {
      return ChTaqgl.admin !== null;
    }).map(ChTaqgl => {
      return ChTaqgl.jid || ChTaqgl.phoneNumber || ChTaqgl.lid || ChTaqgl.id;
    });
  });
}
async function sOvKfCo(ChTaqgl) {
  if (!ChTaqgl.isGroup) {
    return false;
  }
  return OdCSJU("admin:" + ChTaqgl.chat + ":" + ChTaqgl.sender, async () => {
    const XjEyukm = await SwjM1u(ChTaqgl.client, ChTaqgl.chat);
    return XjEyukm.includes(ChTaqgl.sender || ChTaqgl.lid);
  });
}
async function unVCtn(ChTaqgl) {
  if (!ChTaqgl.isGroup) {
    return false;
  }
  return OdCSJU("bot:" + ChTaqgl.chat + ":" + ChTaqgl.user.jid, async () => {
    const XjEyukm = await SwjM1u(ChTaqgl.client, ChTaqgl.chat);
    return XjEyukm.includes(ChTaqgl.user.jid);
  });
}
async function cmxNgEj(W3kp4r, CqUxlF) {
  if (!W3kp4r.isGroup) {
    return false;
  }
  return OdCSJU("admin:" + W3kp4r.chat + ":" + CqUxlF, async () => {
    const gfQyWD = await SwjM1u(W3kp4r.client, W3kp4r.chat);
    return gfQyWD.includes(CqUxlF);
  });
}
const {
  isUrl: hNqKyJe
} = require("./tools.js");
async function Nq81rrf(ChTaqgl) {
  let XjEyukm = new bFQJHAO(),
    zNceGz = typeof ChTaqgl === "string" && new RegExp("https?:\\/\\/", "").test(ChTaqgl);
  if (zNceGz) {
    XjEyukm.append("new-image-url", ChTaqgl), XjEyukm.append("new-image", Buffer.alloc(0));
  } else {
    const e9qCw8X = Buffer.isBuffer(ChTaqgl) ? ChTaqgl : Buffer.from(ChTaqgl);
    XjEyukm.append("new-image", e9qCw8X, "image.webp"), XjEyukm.append("new-image-url", "");
  }
  let NqoCPE = await uCP8Lw9.post("https://s6.ezgif.com/webp-to-png", XjEyukm, {
      headers: XjEyukm.getHeaders()
    }),
    Jzps4AC = HIO6qgs.load(NqoCPE.data),
    LFb0SB = new bFQJHAO(),
    W_ZXXG = {};
  Jzps4AC("form input[name]").each((ChTaqgl, gfQyWD) => {
    const Dw33Hq = Jzps4AC(gfQyWD).attr("name"),
      JPCDy1 = Jzps4AC(gfQyWD).attr("value") || "";
    W_ZXXG[Dw33Hq] = JPCDy1, LFb0SB.append(Dw33Hq, JPCDy1);
  });
  let FulFiDR = await uCP8Lw9.post("https://ezgif.com/webp-to-png/" + W_ZXXG.file, LFb0SB, {
      headers: LFb0SB.getHeaders()
    }),
    hcw_ke = HIO6qgs.load(FulFiDR.data);
  const g7keSh = hcw_ke("div#output > p.outfile > img").attr("src");
  if (!g7keSh) {
    throw new Error("Converted image not found in response");
  }
  return new URL(g7keSh, FulFiDR.config.url).toString();
}
function gMyEZ3(W3kp4r) {
  const CqUxlF = W3kp4r.match(new RegExp("[0-9]+(-[0-9]+|)(@g.us|@s.whatsapp.net)", "g"));
  return CqUxlF ? CqUxlF.length === 1 ? CqUxlF[0] : CqUxlF : null;
}
function LNBV52(W3kp4r) {
  const CqUxlF = W3kp4r.match(new RegExp("[0-9]+(-[0-9]+|)@(g.us|s.whatsapp.net)", "g"));
  return CqUxlF ? CqUxlF : [];
}
const uq5ANn = XjfixJ().PREFIX,
  osfB0h = !uq5ANn || uq5ANn == "false" || uq5ANn == "null" ? "" : uq5ANn.includes("[") && uq5ANn.includes("]") ? (() => {
    const d6XHG4 = (uq5ANn.match(new RegExp("\\[([^\\]]+)\\]", "")) || [])[1] || uq5ANn.trim(),
      XjEyukm = d6XHG4.includes("/") ? d6XHG4.split("/") : d6XHG4.split("");
    return XjEyukm[Math.floor(Math.random() * XjEyukm.length)].trim();
  })() : uq5ANn.replace(new RegExp("^[\"']|[\"']$", "g"), "").trim(),
  zcfBdN = !XjfixJ().WORKTYPE || XjfixJ().WORKTYPE.toLowerCase().trim() !== "public" ? "yes" : "no",
  wn3wr6 = () => {
    const W3kp4r = XjfixJ().WORKTYPE;
    return !W3kp4r || W3kp4r.toLowerCase().trim() !== "public" ? "yes" : "no";
  };
function MmD5Vgs(ChTaqgl) {
  if (!ChTaqgl) {
    return false;
  }
  const XjEyukm = new RegExp("https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()'@:%_\\+.~#?!&//=]*)", "gi");
  let zNceGz = ChTaqgl.match(XjEyukm);
  return zNceGz ? zNceGz : false;
}
async function P1GsDEj(ChTaqgl, gfQyWD) {
  if (typeof ChTaqgl !== "string" || typeof gfQyWD !== "string") {
    throw new Error("Both 'text' and 'font' must be of type string.");
  }
  const zNceGz = yjH9_C[gfQyWD];
  if (!zNceGz) {
    throw new Error("Font '" + gfQyWD + "' is not available in fonts list.");
  }
  await HDoXmp(10);
  return ChTaqgl.split("").map(ChTaqgl => {
    return zNceGz[ChTaqgl] || ChTaqgl;
  }).join("");
}
const twJbzaY = (ChTaqgl, gfQyWD) => {
    if (typeof ChTaqgl === "string") {
      return "" + gfQyWD + ChTaqgl.replace(new RegExp("'", "g"), "\\'").replace(new RegExp("\"", "g"), "\\\"") + gfQyWD;
    }
    if (Array.isArray(ChTaqgl)) {
      return "[" + ChTaqgl.map(ChTaqgl => {
        return twJbzaY(ChTaqgl, gfQyWD);
      }).join(", ") + "]";
    }
    if (typeof ChTaqgl === "boolean" || ChTaqgl === "true" || ChTaqgl === "false") {
      return ChTaqgl.toString();
    }
    return ChTaqgl;
  },
  eg8zp0 = async (ChTaqgl, gfQyWD, d6XHG4 = {}) => {
    const Dw33Hq = require("fs/promises"),
      JPCDy1 = require("path"),
      {
        replace: e9qCw8X = false,
        remove: NqoCPE = false
      } = d6XHG4,
      Jzps4AC = JPCDy1.join(__dirname, "../config.js");
    let LFb0SB;
    try {
      LFb0SB = await Dw33Hq.readFile(Jzps4AC, "utf8");
    } catch (g7keSh) {
      throw new Error("Read error: " + g7keSh.message);
    }
    const uCP8Lw9 = ChTaqgl => {
        if (ChTaqgl === null) {
          return "null";
        }
        if (ChTaqgl === undefined) {
          return "undefined";
        }
        if (typeof ChTaqgl === "boolean") {
          return ChTaqgl.toString();
        }
        if (typeof ChTaqgl === "string") {
          return "\"" + ChTaqgl + "\"";
        }
        if (Array.isArray(ChTaqgl)) {
          return "[" + ChTaqgl.map(ChTaqgl => {
            return uCP8Lw9(ChTaqgl);
          }).join(", ") + "]";
        }
        if (typeof ChTaqgl === "object") {
          return JSON.stringify(ChTaqgl);
        }
        return ChTaqgl.toString();
      },
      Fq89gGb = LFb0SB.match(new RegExp("module\\.exports\\s*=\\s*{", ""));
    if (!Fq89gGb) {
      throw new Error("No module.exports object found");
    }
    const IZza1d = Fq89gGb.index + Fq89gGb[0].length;
    let XjfixJ = 1,
      EU5C2p = IZza1d;
    for (let WTkUgA = IZza1d; WTkUgA < LFb0SB.length && XjfixJ > 0; WTkUgA++) {
      if (LFb0SB[WTkUgA] === "{") {
        XjfixJ++;
      } else {
        if (LFb0SB[WTkUgA] === "}") {
          XjfixJ--;
        }
      }
      EU5C2p = WTkUgA;
    }
    const yjH9_C = LFb0SB.slice(IZza1d, EU5C2p),
      D5lPtrY = LFb0SB.slice(0, IZza1d),
      Rokmul = LFb0SB.slice(EU5C2p),
      HIO6qgs = yjH9_C.split("\n"),
      c1Ewewu = HIO6qgs.findIndex(gfQyWD => {
        const d6XHG4 = gfQyWD.trim();
        return d6XHG4.startsWith("" + ChTaqgl + ":") || d6XHG4.startsWith("" + ChTaqgl + " :");
      });
    let FM155H;
    if (NqoCPE) {
      if (c1Ewewu !== -1) {
        HIO6qgs.splice(c1Ewewu, 1);
        for (let WTkUgA = 0; WTkUgA < HIO6qgs.length; WTkUgA++) {
          const bFQJHAO = HIO6qgs[WTkUgA].trim(),
            _vnOMgO = HIO6qgs[WTkUgA + 1]?.trim();
          if (bFQJHAO && !bFQJHAO.endsWith(",") && _vnOMgO && !_vnOMgO.startsWith("}") && bFQJHAO !== "") {
            HIO6qgs[WTkUgA] = HIO6qgs[WTkUgA].replace(bFQJHAO, bFQJHAO + ",");
          }
          if (bFQJHAO.endsWith(",") && _vnOMgO && _vnOMgO.startsWith("}")) {
            HIO6qgs[WTkUgA] = HIO6qgs[WTkUgA].replace(new RegExp(",\\s*$", ""), "");
          }
        }
        FM155H = HIO6qgs.join("\n");
      } else {
        FM155H = yjH9_C;
      }
    } else {
      const VAHgHf = "process.env." + ChTaqgl,
        pjqfsR = uCP8Lw9(gfQyWD),
        vBUwZiJ = "    " + ChTaqgl + ": " + VAHgHf + " || " + pjqfsR;
      if (c1Ewewu !== -1 && e9qCw8X) {
        HIO6qgs[c1Ewewu] = vBUwZiJ + ",";
        const uMVr6cm = HIO6qgs.findLastIndex(ChTaqgl => {
          const d6XHG4 = ChTaqgl.trim();
          return d6XHG4 && !d6XHG4.startsWith("}") && d6XHG4.includes(":");
        });
        if (uMVr6cm !== -1) {
          HIO6qgs[uMVr6cm] = HIO6qgs[uMVr6cm].replace(new RegExp(",\\s*$", ""), "");
        }
        FM155H = HIO6qgs.join("\n");
      } else {
        if (c1Ewewu !== -1 && !e9qCw8X) {
          const dr8Nrx = HIO6qgs[c1Ewewu].trim(),
            USOByDQ = dr8Nrx.match(new RegExp("\\|\\|\\s*(.+?)(?=,|$)", ""));
          if (USOByDQ) {
            const M3b7b4 = dr8Nrx.replace(new RegExp("(\\|\\|\\s*)(.+?)(?=,|$)", ""), "$1" + pjqfsR);
            HIO6qgs[c1Ewewu] = "    " + M3b7b4;
          } else {
            const MdC0Dx = dr8Nrx.replace(new RegExp(",\\s*$", ""), "");
            HIO6qgs[c1Ewewu] = "    " + MdC0Dx + " || " + pjqfsR;
          }
          const uMVr6cm = HIO6qgs.findLastIndex(ChTaqgl => {
            const gfQyWD = ChTaqgl.trim();
            return gfQyWD && !gfQyWD.startsWith("}") && gfQyWD.includes(":");
          });
          for (let WTkUgA = 0; WTkUgA < HIO6qgs.length; WTkUgA++) {
            const P6ykNzD = HIO6qgs[WTkUgA].trim();
            if (P6ykNzD.includes(":")) {
              if (WTkUgA === uMVr6cm) {
                HIO6qgs[WTkUgA] = HIO6qgs[WTkUgA].replace(new RegExp(",\\s*$", ""), "");
              } else {
                if (!HIO6qgs[WTkUgA].trim().endsWith(",")) {
                  HIO6qgs[WTkUgA] = HIO6qgs[WTkUgA] + ",";
                }
              }
            }
          }
          FM155H = HIO6qgs.join("\n");
        } else {
          const uMVr6cm = HIO6qgs.findLastIndex(ChTaqgl => {
            const XjEyukm = ChTaqgl.trim();
            return XjEyukm && !XjEyukm.startsWith("}") && XjEyukm.includes(":");
          });
          if (uMVr6cm !== -1) {
            if (!HIO6qgs[uMVr6cm].trim().endsWith(",")) {
              HIO6qgs[uMVr6cm] += ",";
            }
            HIO6qgs.splice(uMVr6cm + 1, 0, vBUwZiJ);
          } else {
            const yIhToL7 = HIO6qgs.findIndex(ChTaqgl => {
              return ChTaqgl.trim() === "";
            }) || 0;
            HIO6qgs.splice(yIhToL7, 0, vBUwZiJ);
          }
          FM155H = HIO6qgs.join("\n");
        }
      }
    }
    FM155H = FM155H.replace(new RegExp("\\n\\s*\\n\\s*\\n", "g"), "\n\n").replace(new RegExp(",\\s*\\n\\s*}", "g"), "\n}").replace(new RegExp("^\\s*,", "gm"), "");
    const PqLpVt = D5lPtrY + FM155H + Rokmul;
    try {
      await Dw33Hq.writeFile(Jzps4AC, PqLpVt, "utf8");
      return {
        success: true,
        path: Jzps4AC,
        key: ChTaqgl,
        value: NqoCPE ? undefined : gfQyWD,
        action: NqoCPE ? "removed" : e9qCw8X ? "replaced" : "updated"
      };
    } catch (g7keSh) {
      throw new Error("Write error: " + g7keSh.message);
    }
  },
  hTiyc8 = (W3kp4r, CqUxlF, ChTaqgl, gfQyWD = "cutted") => {
    return new Promise((d6XHG4, XjEyukm) => {
      D5lPtrY(W3kp4r).setStartTime(CqUxlF).setDuration(ChTaqgl - CqUxlF).save(gfQyWD + ".mp3").on("error", d6XHG4 => {
        return XjEyukm(new Error(d6XHG4.message));
      }).on("end", () => {
        const XjEyukm = Fq89gGb.readFileSync(gfQyWD + ".mp3");
        d6XHG4({
          data: XjEyukm,
          path: gfQyWD + ".mp3"
        });
      });
    });
  },
  fpSWqBm = W3kp4r => {
    return W3kp4r.match(new RegExp(new RegExp("https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)", ""), "gi"));
  };
async function oM1zKwx(W3kp4r) {
  return new Promise(CqUxlF => {
    setTimeout(CqUxlF, W3kp4r);
  });
}
function it5Lk5() {
  const ChTaqgl = "abcdefghijklmnopqrstuvwxyz";
  return Array.from({
    length: 7
  }, () => {
    return ChTaqgl[Math.floor(Math.random() * ChTaqgl.length)];
  }).join("");
}
function NqXJ_BO(W3kp4r) {
  W3kp4r = Number(W3kp4r);
  const CqUxlF = Math.floor(W3kp4r / 86400),
    ChTaqgl = Math.floor(W3kp4r % 86400 / 3600),
    gfQyWD = Math.floor(W3kp4r % 3600 / 60),
    d6XHG4 = Math.floor(W3kp4r % 60),
    XjEyukm = [];
  if (CqUxlF > 0) {
    XjEyukm.push("" + CqUxlF + " day" + (CqUxlF > 1 ? "s" : ""));
  }
  if (ChTaqgl > 0) {
    XjEyukm.push("" + ChTaqgl + " hour" + (ChTaqgl > 1 ? "s" : ""));
  }
  if (gfQyWD > 0) {
    XjEyukm.push("" + gfQyWD + " minute" + (gfQyWD > 1 ? "s" : ""));
  }
  XjEyukm.push("" + d6XHG4 + " second" + (d6XHG4 !== 1 ? "s" : ""));
  return XjEyukm.join(" ");
}
async function V74QfnW(W3kp4r) {
  var CqUxlF = W3kp4r.split(" "),
    ChTaqgl;
  ChTaqgl = [];
  for (i = 0; i < CqUxlF.length; i++) ChTaqgl.push(String.fromCharCode(parseInt(CqUxlF[i], 2)));
  return ChTaqgl.join("");
}
function Hq7vuQ2(W3kp4r) {
  let CqUxlF = [];
  const ChTaqgl = new RegExp("https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()'@:%_\\+.~#?!&//=]*)", "gi");
  let gfQyWD = W3kp4r.match(ChTaqgl);
  if (gfQyWD) {
    gfQyWD.map(W3kp4r => {
      if (["jpg", "jpeg", "png", "gif", "mp4", "webp"].includes(W3kp4r.split(".").pop().toLowerCase())) {
        CqUxlF.push(W3kp4r);
      }
    });
    return CqUxlF;
  } else {
    return false;
  }
}
const reNWoQQ = "https://nekos.life/api/v2/img",
  Af5qFiv = new Set(["ngif", "hug", "gecg", "pat", "cuddle", "meow", "tickle", "gasm", "goose", "lewd", "v3", "spank", "feed", "slap", "wallpaper", "neko", "lizard", "woof", "fox_girl", "8ball", "kiss", "avatar", "waifu", "smug"]);
async function yZiB7CR(W3kp4r = "neko") {
  if (!Af5qFiv.has(W3kp4r)) {
    throw new Error("Invalid category \"" + W3kp4r + "\". Valid: " + [...Af5qFiv].join(", "));
  }
  const CqUxlF = mdU1gJb.join(__dirname, "./bin/temp.gif"),
    ChTaqgl = mdU1gJb.join(__dirname, "./bin/temp.mp4");
  try {
    const {
      data: gfQyWD
    } = await uCP8Lw9.get("" + reNWoQQ + "/" + W3kp4r);
    if (!gfQyWD.url) {
      throw new Error("No URL in nekos.life response");
    }
    const d6XHG4 = gfQyWD.url,
      XjEyukm = d6XHG4.split(".").pop().toLowerCase();
    if (XjEyukm === "gif") {
      const {
        data: zNceGz
      } = await uCP8Lw9.get(d6XHG4, {
        responseType: "arraybuffer"
      });
      Fq89gGb.writeFileSync(CqUxlF, Buffer.from(zNceGz)), await new Promise((W3kp4r, gfQyWD) => {
        D5lPtrY(CqUxlF).output(ChTaqgl).noAudio().videoCodec("libx264").size("320x240").outputOptions("-pix_fmt yuv420p").outputOptions("-movflags faststart").outputOptions("-t 5").on("end", W3kp4r).on("error", gfQyWD).run();
      });
      const Dw33Hq = Fq89gGb.readFileSync(ChTaqgl);
      Fq89gGb.unlinkSync(CqUxlF), Fq89gGb.unlinkSync(ChTaqgl);
      return {
        gif: true,
        buff: Dw33Hq
      };
    } else {
      return {
        gif: false,
        buff: d6XHG4
      };
    }
  } catch (JPCDy1) {
    console.error("Error in fetchWaifu:", JPCDy1);
    throw JPCDy1;
  }
}
async function YaVvTfz(W3kp4r = "") {
  let CqUxlF = "";
  CqUxlF = W3kp4r.split("").map(W3kp4r => {
    return W3kp4r.charCodeAt(0).toString(2);
  }).join(" ");
  return CqUxlF;
}
const Kbe8bv = async (W3kp4r, CqUxlF, ChTaqgl) => {
    let gfQyWD = (await c1Ewewu(ChTaqgl)) || {},
      d6XHG4 = ChTaqgl === "gfilter" ? W3kp4r.chat : "pm";
    gfQyWD[d6XHG4] = gfQyWD[d6XHG4] || {};
    if (!W3kp4r.quoted) {
      return await W3kp4r.send("reply to a message to set as response");
    }
    if (!CqUxlF) {
      return await W3kp4r.send("provide a keyword\nexample: " + W3kp4r.body + " hello (reply to message)");
    }
    let XjEyukm = {};
    if (W3kp4r.quoted.media) {
      let zNceGz = await W3kp4r.quoted.download();
      XjEyukm = {
        type: W3kp4r.quoted.mtype,
        mimetype: W3kp4r.quoted.mimetype,
        file: zNceGz.toString("base64"),
        caption: W3kp4r.quoted.text || ""
      };
    } else {
      XjEyukm = {
        msg: W3kp4r.quoted.text,
        sender: W3kp4r.sender
      };
    }
    gfQyWD[d6XHG4][CqUxlF.toLowerCase()] = XjEyukm, await FM155H(ChTaqgl, gfQyWD), await W3kp4r.send("" + (ChTaqgl === "gfilter" ? "Group" : "PM") + " filter set for: " + CqUxlF);
  },
  LedRMqz = async (W3kp4r, CqUxlF) => {
    let ChTaqgl = (await c1Ewewu(CqUxlF)) || {},
      gfQyWD = CqUxlF === "gfilter" ? W3kp4r.chat : "pm",
      d6XHG4 = ChTaqgl[gfQyWD] || {},
      XjEyukm = Object.keys(d6XHG4);
    if (!XjEyukm.length) {
      return await W3kp4r.send("No " + (CqUxlF === "gfilter" ? "group" : "PM") + " filters set");
    }
    return await W3kp4r.send("" + (CqUxlF === "gfilter" ? "Group" : "PM") + " filters:\n" + XjEyukm.join("\n"));
  },
  erjWgG = async (W3kp4r, CqUxlF, ChTaqgl) => {
    let gfQyWD = (await c1Ewewu(ChTaqgl)) || {},
      d6XHG4 = ChTaqgl === "gfilter" ? W3kp4r.chat : "pm";
    if (!gfQyWD[d6XHG4] || !gfQyWD[d6XHG4][CqUxlF.toLowerCase()]) {
      return await W3kp4r.send("No " + (ChTaqgl === "gfilter" ? "group" : "PM") + " filter found for " + CqUxlF);
    }
    delete gfQyWD[d6XHG4][CqUxlF.toLowerCase()], await FM155H(ChTaqgl, gfQyWD), await W3kp4r.send("" + (ChTaqgl === "gfilter" ? "Group" : "PM") + " filter removed for: " + CqUxlF);
  };
if (!global.activeTimers) {
  global.activeTimers = new Map();
}
const bQALwb = global.activeTimers;
async function KmPIekL(W3kp4r) {
  if (!W3kp4r) {
    console.log("No client provided to restoreMuteTimers");
    return;
  }
  console.log("Starting mute timer restoration...");
  try {
    const ChTaqgl = (await c1Ewewu("mute_timers")) || {},
      gfQyWD = Date.now(),
      d6XHG4 = Object.keys(ChTaqgl);
    console.log("Found " + d6XHG4.length + " stored timer(s)");
    for (const [XjEyukm, zNceGz] of Object.entries(ChTaqgl)) {
      if (bQALwb.has(XjEyukm)) {
        console.log("Timer already exists for " + XjEyukm + ", skipping");
        continue;
      }
      const Dw33Hq = zNceGz.unmuteTime - gfQyWD;
      if (Dw33Hq <= 0) {
        console.log("Timer expired for " + XjEyukm + ", executing now"), delete ChTaqgl[XjEyukm], await FM155H("mute_timers", ChTaqgl);
        continue;
      }
      console.log("Restoring timer for " + XjEyukm + ": " + Math.round(Dw33Hq / 1000) + "s remaining, type: " + zNceGz.type);
      const JPCDy1 = setTimeout(async () => {
        try {
          const CqUxlF = await W3kp4r.groupMetadata(XjEyukm).catch(() => {
            return null;
          });
          if (CqUxlF) {
            if (zNceGz.type === "timer_mute" && CqUxlF.announce === true) {
              await W3kp4r.groupSettingUpdate(XjEyukm, "not_announcement"), await W3kp4r.sendMessage(XjEyukm, {
                text: "✓ Group Unmuted"
              });
            } else {
              if (zNceGz.type === "timer_unmute" && CqUxlF.announce === false) {
                await W3kp4r.groupSettingUpdate(XjEyukm, "announcement"), await W3kp4r.sendMessage(XjEyukm, {
                  text: "✓ Group Muted"
                });
              }
            }
          }
          const ChTaqgl = (await c1Ewewu("mute_timers")) || {};
          if (ChTaqgl[XjEyukm]) {
            delete ChTaqgl[XjEyukm], await FM155H("mute_timers", ChTaqgl);
          }
          bQALwb.delete(XjEyukm);
        } catch (d6XHG4) {
          console.log("Timer execution error for " + XjEyukm + ":", d6XHG4);
        }
      }, Dw33Hq);
      bQALwb.set(XjEyukm, JPCDy1);
    }
    console.log("✓ Restored " + bQALwb.size + " mute timer(s)");
  } catch (e9qCw8X) {
    console.log("Error restoring mute timers:", e9qCw8X);
  }
}
const mMa6aqG = ["plugins.kordai.tech", "plugins.kordai.tech", "plugins.kord-ai.web.id"],
  CCRT1l = ["plugins.kordai.tech", "plugins.kordai.tech", "plugins.kord-ai.web.id"],
  zzp6f6 = mdU1gJb.join(__dirname, "../cmds");
function eFh14b(W3kp4r) {
  try {
    const CqUxlF = new URL(W3kp4r);
    return mMa6aqG.includes(CqUxlF.host);
  } catch {
    return false;
  }
}
async function LKjj4U(W3kp4r, CqUxlF) {
  const ChTaqgl = CqUxlF || W3kp4r.quoted?.text?.trim();
  if (!ChTaqgl || !hNqKyJe(ChTaqgl)) {
    return await W3kp4r.send("send a valid plugin url");
  }
  const d6XHG4 = await MmD5Vgs(ChTaqgl);
  for (const XjEyukm of d6XHG4) {
    if (!eFh14b(XjEyukm)) {
      await W3kp4r.send("only plugins from " + mMa6aqG.join(" or ") + " can be installed");
      continue;
    }
    let zNceGz;
    try {
      const Dw33Hq = new URL(XjEyukm);
      CCRT1l.includes(Dw33Hq.host) ? zNceGz = Dw33Hq.toString().includes("/raw") ? Dw33Hq.toString() : Dw33Hq.toString().replace("/plugin/", "/api/plugin/") + "/raw" : zNceGz = Dw33Hq.toString();
    } catch {
      return await W3kp4r.send("invalid url");
    }
    try {
      const {
        data: JPCDy1,
        status: e9qCw8X
      } = await uCP8Lw9.get(zNceGz);
      if (e9qCw8X !== 200) {
        return await W3kp4r.send("plugin fetch failed");
      }
      let NqoCPE = JPCDy1?.code || JPCDy1;
      const Jzps4AC = NqoCPE.match(new RegExp("cmd:\\s*[\"'](.*?)[\"']", "")),
        LFb0SB = Jzps4AC ? Jzps4AC[1].trim().replace(new RegExp("['\"]", "g"), "") : null,
        fqLC45 = (LFb0SB || "__" + Math.random().toString(36).substring(8)) + ".js",
        hcw_ke = mdU1gJb.join(zzp6f6, fqLC45);
      Fq89gGb.writeFileSync(hcw_ke, NqoCPE);
      try {
        require(mdU1gJb.join(zzp6f6, fqLC45));
      } catch (g7keSh) {
        Fq89gGb.unlinkSync(hcw_ke);
        return await W3kp4r.send("invalid plugin\n\n" + vBUwZiJ.format(g7keSh));
      }
      const IZza1d = NqoCPE.includes("kord({") && NqoCPE.includes("on:"),
        XjfixJ = {
          name: LFb0SB || fqLC45.replace(".js", ""),
          url: zNceGz,
          type: IZza1d ? "event" : "cmd"
        },
        EU5C2p = (await c1Ewewu("plugins")) || [];
      await FM155H("plugins", [...EU5C2p, XjfixJ]), await W3kp4r.send(XjfixJ.name === LFb0SB ? "plugin \"" + LFb0SB + "\" installed" : "plugin installed"), await oM1zKwx(0x5dc);
    } catch (WTkUgA) {
      await W3kp4r.send("plugin fetch failed\n\n" + WTkUgA);
    }
  }
}
async function H0n7W6(W3kp4r, CqUxlF) {
  if (!CqUxlF) {
    return await W3kp4r.send("provide plugin name or url to remove");
  }
  const ChTaqgl = (await c1Ewewu("plugins")) || [];
  if (!ChTaqgl.length) {
    return await W3kp4r.send("no external plugins installed");
  }
  const gfQyWD = CqUxlF.trim();
  let d6XHG4 = gfQyWD;
  if (CCRT1l.some(W3kp4r => {
    return d6XHG4.includes(W3kp4r);
  }) && !d6XHG4.includes("/raw")) {
    d6XHG4 = d6XHG4.replace("/plugin/", "/api/plugin/") + "/raw";
  }
  let zNceGz = ChTaqgl.find(W3kp4r => {
    return W3kp4r.name === gfQyWD || W3kp4r.url === d6XHG4;
  });
  if (!zNceGz) {
    return await W3kp4r.send("plugin not found or not installed via url");
  }
  const Dw33Hq = zNceGz.name + ".js",
    JPCDy1 = mdU1gJb.join(zzp6f6, Dw33Hq);
  try {
    if (Fq89gGb.existsSync(JPCDy1)) {
      delete require.cache[require.resolve(mdU1gJb.join(zzp6f6, Dw33Hq))], Fq89gGb.unlinkSync(JPCDy1);
    }
    const e9qCw8X = ChTaqgl.filter(W3kp4r => {
      return W3kp4r.name !== zNceGz.name;
    });
    await FM155H("plugins", e9qCw8X), await W3kp4r.send("plugin \"" + zNceGz.name + "\" removed");
  } catch (NqoCPE) {
    await W3kp4r.send("remove failed\n\n" + vBUwZiJ.format(NqoCPE));
  }
}
async function Bly83Ga(W3kp4r) {
  try {
    const CqUxlF = (await c1Ewewu("plugins")) || [];
    if (!CqUxlF.length) {
      return await W3kp4r.send("no plugins installed");
    }
    const ChTaqgl = CqUxlF.map((W3kp4r, CqUxlF) => {
      const ChTaqgl = W3kp4r.type === "event" ? " (event)" : "";
      return "" + (CqUxlF + 1) + ". " + W3kp4r.name + ChTaqgl + " → " + W3kp4r.url;
    }).join("\n");
    await W3kp4r.send("```" + ChTaqgl + "```");
  } catch (gfQyWD) {
    console.log("cmd error", gfQyWD);
    return await W3kp4r.sendErr(gfQyWD);
  }
}
const z0War5L = new Set([".m4a", ".mp3", ".wav", ".ogg", ".flac", ".aac", ".wma", ".aiff", ".opus", ".webm", ".mp4", ".mov", ".avi", ".mkv", ".wmv", ".m4v"]);
function oM1zKwx(W3kp4r) {
  return new Promise(CqUxlF => {
    return setTimeout(CqUxlF, W3kp4r);
  });
}
const {
    extractLinks: pXMjs96,
    isPermitted: rBlVXy8,
    messageText: hM6s3T,
    handleAntilink: zAWYLs,
    handleAntilinkEdit: JJgd6B
  } = function () {
    const {
        getData: W3kp4r,
        storeData: CqUxlF
      } = require("./db"),
      ChTaqgl = globalThis[Symbol.for("kord.antilink.handled.v1")] ||= new Map();
    function gfQyWD(W3kp4r) {
      if (typeof W3kp4r !== "string") {
        return [];
      }
      const CqUxlF = new RegExp("(?:https?:\\/\\/[^\\s<>\"\\x27`]+)|(?<![\\p{L}\\p{N}_@.\\-])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})(?::\\d{1,5})?(?:[/?#][^\\s<>\"'`]*)?(?![\\p{L}\\p{N}_@\\-])", "giu");
      return Array.from(W3kp4r.matchAll(CqUxlF), W3kp4r => {
        return W3kp4r[0].replace(new RegExp("[.,!?;:)\\]}]+$", ""), "");
      });
    }
    function d6XHG4(W3kp4r, CqUxlF) {
      try {
        const ChTaqgl = W3kp4r => {
            return new URL(new RegExp("^https?:\\/\\/", "i").test(W3kp4r) ? W3kp4r : "https://" + W3kp4r);
          },
          gfQyWD = ChTaqgl(W3kp4r),
          d6XHG4 = ChTaqgl(String(CqUxlF).trim()),
          XjEyukm = W3kp4r => {
            return W3kp4r.toLowerCase().replace(new RegExp("^www\\.", ""), "").replace(new RegExp("\\.$", ""), "");
          },
          zNceGz = XjEyukm(gfQyWD.hostname),
          Dw33Hq = XjEyukm(d6XHG4.hostname);
        if (zNceGz !== Dw33Hq && !zNceGz.endsWith("." + Dw33Hq)) {
          return false;
        }
        const JPCDy1 = d6XHG4.pathname.replace(new RegExp("\\/$", ""), "");
        if (JPCDy1 && gfQyWD.pathname !== JPCDy1 && !gfQyWD.pathname.startsWith("" + JPCDy1 + "/")) {
          return false;
        }
        if (d6XHG4.search && gfQyWD.search !== d6XHG4.search) {
          return false;
        }
        if (d6XHG4.hash && gfQyWD.hash !== d6XHG4.hash) {
          return false;
        }
        return true;
      } catch {
        return false;
      }
    }
    function XjEyukm(W3kp4r, CqUxlF = 0) {
      if (!W3kp4r || typeof W3kp4r !== "object" || CqUxlF > 10) {
        return "";
      }
      const ChTaqgl = [W3kp4r.conversation, W3kp4r.extendedTextMessage?.text, W3kp4r.imageMessage?.caption, W3kp4r.videoMessage?.caption, W3kp4r.documentMessage?.caption];
      for (const gfQyWD of ["pollCreationMessage", "pollCreationMessageV2", "pollCreationMessageV3"]) {
        const d6XHG4 = W3kp4r[gfQyWD];
        if (d6XHG4) {
          function zNceGz() {
            var W3kp4r;
            function CqUxlF() {}
            W3kp4r = function (W3kp4r, ChTaqgl) {
              var gfQyWD = 0,
                d6XHG4,
                zNceGz,
                Dw33Hq,
                XjEyukm,
                JPCDy1;
              d6XHG4 = 0, zNceGz = new CqUxlF(0), Dw33Hq = zNceGz, XjEyukm = W3kp4r, JPCDy1 = ChTaqgl;
              while (XjEyukm !== null || JPCDy1 !== null) {
                d6XHG4 = (XjEyukm ? XjEyukm.val : 0) + (JPCDy1 ? JPCDy1.val : 0) + gfQyWD, gfQyWD = Math.floor(d6XHG4 / 10), Dw33Hq.next = new CqUxlF(d6XHG4 % 10), Dw33Hq = Dw33Hq.next, XjEyukm = XjEyukm ? XjEyukm.next : null, JPCDy1 = JPCDy1 ? JPCDy1.next : null;
              }
              if (gfQyWD) Dw33Hq.next = new CqUxlF(gfQyWD);
              return zNceGz.next;
            }, console.log(W3kp4r);
          }
          ChTaqgl.push(d6XHG4.name, ...(d6XHG4.options || []).map(W3kp4r => {
            return W3kp4r.optionName;
          }));
        }
      }
      for (const Dw33Hq of ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension", "documentWithCaptionMessage", "editedMessage"]) if (W3kp4r[Dw33Hq]?.message) {
        ChTaqgl.push(XjEyukm(W3kp4r[Dw33Hq].message, CqUxlF + 1));
      }
      return ChTaqgl.filter(W3kp4r => {
        return typeof W3kp4r === "string";
      }).join("\n");
    }
    async function zNceGz(zNceGz, Dw33Hq) {
      if (!zNceGz?.isGroup || zNceGz.fromMe || zNceGz.isPollVote) {
        return false;
      }
      const JPCDy1 = gfQyWD([XjEyukm(zNceGz.message), Dw33Hq].filter(zNceGz => {
        return typeof zNceGz === "string";
      }).join("\n"));
      if (!JPCDy1.length) {
        return false;
      }
      const e9qCw8X = (await W3kp4r("antilink")) || {},
        NqoCPE = e9qCw8X[zNceGz.chat];
      if (!NqoCPE?.active || !["delete", "kick", "warn"].includes(NqoCPE.action)) {
        return false;
      }
      if ((await sOvKfCo(zNceGz)) || !(await unVCtn(zNceGz))) {
        return false;
      }
      if (JPCDy1.every(zNceGz => {
        return (NqoCPE.permitted || []).some(Dw33Hq => {
          return d6XHG4(zNceGz, Dw33Hq);
        });
      })) {
        return false;
      }
      if (!zNceGz.key?.id || !zNceGz.sender) {
        return false;
      }
      const Jzps4AC = Date.now();
      for (const [LFb0SB, fqLC45] of ChTaqgl) if (fqLC45 < Jzps4AC) {
        ChTaqgl.delete(LFb0SB);
      }
      const FulFiDR = "" + zNceGz.chat + ":" + zNceGz.key.id + ":" + zNceGz.sender;
      if (ChTaqgl.has(FulFiDR)) {
        return false;
      }
      if (ChTaqgl.size >= 5000) {
        ChTaqgl.delete(ChTaqgl.keys().next().value);
      }
      ChTaqgl.set(FulFiDR, Jzps4AC + W_ZXXG("zE78_no", 10, 60) * 1000);
      let hcw_ke = false;
      const g7keSh = async () => {
        await zNceGz.client.sendMessage(zNceGz.chat, {
          delete: {
            ...zNceGz.key
          }
        }), hcw_ke = true;
      };
      try {
        const uCP8Lw9 = {
          mentions: [zNceGz.sender],
          q: false
        };
        if (NqoCPE.action === "kick") {
          await g7keSh(), await zNceGz.client.groupParticipantsUpdate(zNceGz.chat, [zNceGz.sender], "remove"), await zNceGz.send("```Links Are Not Allowed!!```\n```@" + zNceGz.sender.split("@")[0] + " kicked!```", uCP8Lw9);
        } else {
          if (NqoCPE.action === "delete") {
            await g7keSh(), await zNceGz.send("```@" + zNceGz.sender.split("@")[0] + " Links Are Not Allowed!!```", uCP8Lw9);
          } else {
            if (!e9qCw8X.warnCounts) {
              e9qCw8X.warnCounts = {};
            }
            if (!e9qCw8X.warnCounts[zNceGz.chat]) {
              e9qCw8X.warnCounts[zNceGz.chat] = {};
            }
            const Fq89gGb = (e9qCw8X.warnCounts[zNceGz.chat][zNceGz.sender] || 0) + 1,
              IZza1d = NqoCPE.warnc || 3;
            await g7keSh(), e9qCw8X.warnCounts[zNceGz.chat][zNceGz.sender] = Fq89gGb, Fq89gGb < IZza1d ? await zNceGz.send("```@" + zNceGz.sender.split("@")[0] + "\nLinks Are Not Allowed\nWarning(s): " + Fq89gGb + "/" + IZza1d + "```", uCP8Lw9) : (await zNceGz.client.groupParticipantsUpdate(zNceGz.chat, [zNceGz.sender], "remove"), await zNceGz.send("```@" + zNceGz.sender.split("@")[0] + "\nLinks Are Not Allowed\nWarning(s): " + Fq89gGb + "/" + IZza1d + "\nGoodbye!```", uCP8Lw9), delete e9qCw8X.warnCounts[zNceGz.chat][zNceGz.sender]), await CqUxlF("antilink", e9qCw8X);
          }
        }
        return true;
      } finally {
        if (!hcw_ke) {
          ChTaqgl.delete(FulFiDR);
        }
      }
    }
    async function Dw33Hq(W3kp4r, CqUxlF, ChTaqgl) {
      const d6XHG4 = W3kp4r?.key;
      if (!d6XHG4?.remoteJid?.endsWith("@g.us") || d6XHG4.fromMe || !d6XHG4.participant) {
        return false;
      }
      let Dw33Hq = W3kp4r.message,
        JPCDy1,
        e9qCw8X;
      for (let NqoCPE = 0; Dw33Hq && NqoCPE < 10; NqoCPE++) {
        if (Dw33Hq.secretEncryptedMessage) {
          function Jzps4AC() {
            var W3kp4r = function (W3kp4r, ChTaqgl) {
                return CqUxlF({}, W3kp4r, ChTaqgl);
              },
              CqUxlF;
            CqUxlF = function (W3kp4r, ChTaqgl, Dw33Hq) {
              var JPCDy1 = {},
                e9qCw8X,
                NqoCPE,
                Jzps4AC;
              if (W3kp4r[ChTaqgl + Dw33Hq] !== undefined) return W3kp4r[ChTaqgl + Dw33Hq];
              if (ChTaqgl === Dw33Hq) return true;
              for (e9qCw8X = 0; e9qCw8X < ChTaqgl.length; e9qCw8X++) {
                if (JPCDy1[ChTaqgl[e9qCw8X]] === undefined) JPCDy1[ChTaqgl[e9qCw8X]] = 0;
                if (JPCDy1[Dw33Hq[e9qCw8X]] === undefined) JPCDy1[Dw33Hq[e9qCw8X]] = 0;
                JPCDy1[ChTaqgl[e9qCw8X]]++, JPCDy1[Dw33Hq[e9qCw8X]]--;
              }
              for (NqoCPE in JPCDy1) if (JPCDy1[NqoCPE] !== 0) {
                W3kp4r[ChTaqgl + Dw33Hq] = false;
                return false;
              }
              for (Jzps4AC = 1; Jzps4AC < ChTaqgl.length; Jzps4AC++) if (CqUxlF(W3kp4r, ChTaqgl.substr(0, Jzps4AC), Dw33Hq.substr(0, Jzps4AC)) && CqUxlF(W3kp4r, ChTaqgl.substr(Jzps4AC), Dw33Hq.substr(Jzps4AC)) || CqUxlF(W3kp4r, ChTaqgl.substr(0, Jzps4AC), Dw33Hq.substr(Dw33Hq.length - Jzps4AC)) && CqUxlF(W3kp4r, ChTaqgl.substr(Jzps4AC), Dw33Hq.substr(0, Dw33Hq.length - Jzps4AC))) {
                W3kp4r[ChTaqgl + Dw33Hq] = true;
                return true;
              }
              W3kp4r[ChTaqgl + Dw33Hq] = false;
              return false;
            }, console.log(W3kp4r);
          }
          const {
            proto: LFb0SB
          } = await USOByDQ();
          Dw33Hq = await zSycXm({
            ...W3kp4r,
            message: Dw33Hq
          }, ChTaqgl, LFb0SB);
          if (!Dw33Hq) {
            return false;
          }
          continue;
        }
        const fqLC45 = Dw33Hq.protocolMessage;
        if (fqLC45?.editedMessage) {
          if (!fqLC45.key?.id || fqLC45.key.remoteJid && fqLC45.key.remoteJid !== d6XHG4.remoteJid) {
            return false;
          }
          e9qCw8X = fqLC45.key.id, JPCDy1 = fqLC45.editedMessage;
          break;
        }
        if (Dw33Hq.editedMessage?.message) {
          e9qCw8X = d6XHG4.id, JPCDy1 = Dw33Hq.editedMessage.message;
          break;
        }
        const W_ZXXG = ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension"].find(W3kp4r => {
          return Dw33Hq[W3kp4r]?.message;
        });
        if (!W_ZXXG) {
          return false;
        }
        Dw33Hq = Dw33Hq[W_ZXXG].message;
      }
      if (!e9qCw8X || !gfQyWD(XjEyukm(JPCDy1)).length) {
        return false;
      }
      const hcw_ke = {
          ...W3kp4r,
          key: {
            ...d6XHG4,
            id: e9qCw8X
          },
          message: JPCDy1
        },
        {
          smsg: g7keSh
        } = require("./message");
      return zNceGz(await g7keSh(CqUxlF, hcw_ke, ChTaqgl), "");
    }
    return {
      extractLinks: gfQyWD,
      isPermitted: d6XHG4,
      messageText: XjEyukm,
      handleAntilink: zNceGz,
      handleAntilinkEdit: Dw33Hq
    };
  }(),
  {
    decodeSecretEdit: zSycXm
  } = function () {
    const {
      hkdfSync: W3kp4r,
      createDecipheriv: CqUxlF
    } = require("crypto");
    function ChTaqgl(W3kp4r) {
      if (Buffer.isBuffer(W3kp4r)) {
        return W3kp4r;
      }
      if (W3kp4r instanceof Uint8Array) {
        return Buffer.from(W3kp4r);
      }
      if (typeof W3kp4r === "string") {
        return Buffer.from(W3kp4r, "base64");
      }
      if (W3kp4r?.type === "Buffer" && Array.isArray(W3kp4r.data)) {
        return Buffer.from(W3kp4r.data);
      }
      return Buffer.alloc(0);
    }
    const gfQyWD = W3kp4r => {
        return typeof W3kp4r === "string" ? W3kp4r.replace(new RegExp(":\\d+(?=@)", ""), "") : "";
      },
      d6XHG4 = W3kp4r => {
        return [...new Set([W3kp4r?.participant, W3kp4r?.participantAlt].map(gfQyWD).filter(W3kp4r => {
          return new RegExp("@(lid|s\\.whatsapp\\.net)$", "").test(W3kp4r);
        }))];
      };
    async function XjEyukm(gfQyWD, XjEyukm, zNceGz) {
      const Dw33Hq = gfQyWD?.key,
        JPCDy1 = gfQyWD?.message?.secretEncryptedMessage,
        e9qCw8X = JPCDy1?.secretEncType,
        NqoCPE = zNceGz?.Message?.SecretEncryptedMessage?.SecretEncType?.MESSAGE_EDIT;
      if (e9qCw8X !== "MESSAGE_EDIT" && !(Number.isInteger(e9qCw8X) && e9qCw8X === NqoCPE)) {
        return null;
      }
      const Jzps4AC = JPCDy1.targetMessageKey,
        LFb0SB = Dw33Hq?.remoteJid;
      if (!LFb0SB?.endsWith("@g.us") || Dw33Hq.fromMe || !Dw33Hq.participant || !Jzps4AC?.id) {
        return null;
      }
      if (Jzps4AC.remoteJid && Jzps4AC.remoteJid !== LFb0SB) {
        return null;
      }
      if (typeof XjEyukm?.loadMessage !== "function") {
        return null;
      }
      let fqLC45;
      for (const W_ZXXG of [0, 100, 250, 500]) {
        if (W_ZXXG) {
          await new Promise(gfQyWD => {
            return setTimeout(gfQyWD, W_ZXXG);
          });
        }
        fqLC45 = await XjEyukm.loadMessage(LFb0SB, Jzps4AC.id);
        if (fqLC45) {
          break;
        }
      }
      if (!fqLC45 || fqLC45.key?.remoteJid !== LFb0SB || fqLC45.key?.id !== Jzps4AC.id || fqLC45.key.fromMe) {
        return null;
      }
      const FulFiDR = d6XHG4(fqLC45.key),
        hcw_ke = d6XHG4(Dw33Hq);
      if (!FulFiDR.some(gfQyWD => {
        return hcw_ke.includes(gfQyWD);
      })) {
        return null;
      }
      const g7keSh = ChTaqgl(fqLC45.message?.messageContextInfo?.messageSecret),
        uCP8Lw9 = ChTaqgl(JPCDy1.encIv),
        Fq89gGb = ChTaqgl(JPCDy1.encPayload);
      if (g7keSh.length !== 32 || uCP8Lw9.length !== 12 || Fq89gGb.length <= 16 || Fq89gGb.length > 0x40000) {
        return null;
      }
      for (const IZza1d of FulFiDR) for (const mdU1gJb of hcw_ke) {
        let XjfixJ;
        try {
          const EU5C2p = Buffer.from(Jzps4AC.id + IZza1d + mdU1gJb + "Message Edit"),
            WTkUgA = Buffer.from(W3kp4r("sha256", g7keSh, Buffer.alloc(32), EU5C2p, 32)),
            yjH9_C = CqUxlF("aes-256-gcm", WTkUgA, uCP8Lw9);
          yjH9_C.setAuthTag(Fq89gGb.subarray(-16)), XjfixJ = Buffer.concat([yjH9_C.update(Fq89gGb.subarray(0, -16)), yjH9_C.final()]);
        } catch {
          continue;
        }
        let D5lPtrY;
        try {
          D5lPtrY = zNceGz.Message.decode(XjfixJ);
        } catch {
          return null;
        }
        const Rokmul = D5lPtrY.protocolMessage,
          HIO6qgs = zNceGz.Message.ProtocolMessage.Type.MESSAGE_EDIT;
        if (!Rokmul || Rokmul.type !== HIO6qgs && Rokmul.type !== "MESSAGE_EDIT" || !Rokmul.editedMessage) {
          return null;
        }
        if (Rokmul.key?.id !== Jzps4AC.id || Rokmul.key.remoteJid && Rokmul.key.remoteJid !== LFb0SB) {
          return null;
        }
        return D5lPtrY;
      }
      return null;
    }
    return {
      decodeSecretEdit: XjEyukm
    };
  }(),
  {
    senderUsername: OgSHPI0,
    permissions: PgJLIQ
  } = function () {
    "use strict";

    const W3kp4r = new WeakMap(),
      CqUxlF = new WeakMap(),
      ChTaqgl = W3kp4r => {
        return typeof W3kp4r === "string" ? W3kp4r.trim().replace(new RegExp(":\\d+(?=@)", ""), "") : "";
      },
      gfQyWD = W3kp4r => {
        return typeof W3kp4r === "string" ? W3kp4r.trim().replace(new RegExp("^@", ""), "").toLowerCase() : "";
      };
    async function d6XHG4(d6XHG4, {
      sender: XjEyukm,
      aliases: zNceGz = [],
      isGroup: Dw33Hq = false,
      chat: JPCDy1,
      fromMe: e9qCw8X = false,
      protocolUsername: NqoCPE
    } = {}, Jzps4AC) {
      const LFb0SB = new Set([XjEyukm, ...zNceGz].map(ChTaqgl).filter(Boolean));
      if (Dw33Hq && !e9qCw8X && gfQyWD(NqoCPE)) {
        return gfQyWD(NqoCPE);
      }
      if (Dw33Hq) {
        let fqLC45 = CqUxlF.get(d6XHG4);
        if (!fqLC45) {
          fqLC45 = new Map(), CqUxlF.set(d6XHG4, fqLC45);
        }
        let W_ZXXG = fqLC45.get(JPCDy1);
        if (!W_ZXXG || W_ZXXG.until <= Date.now()) {
          const FulFiDR = (async () => {
            let XjEyukm;
            try {
              return await Promise.race([d6XHG4.groupMetadata(JPCDy1), new Promise(d6XHG4 => {
                XjEyukm = setTimeout(() => {
                  return d6XHG4(null);
                }, 3000), XjEyukm.unref?.();
              })]);
            } catch {
              return null;
            } finally {
              clearTimeout(XjEyukm);
            }
          })();
          W_ZXXG = {
            value: FulFiDR,
            until: Date.now() + 5000
          }, fqLC45.set(JPCDy1, W_ZXXG);
          if (fqLC45.size > 500) {
            fqLC45.delete(fqLC45.keys().next().value);
          }
        }
        const hcw_ke = await W_ZXXG.value,
          g7keSh = (hcw_ke?.participants || []).find(d6XHG4 => {
            return [d6XHG4.id, d6XHG4.lid, d6XHG4.jid, d6XHG4.phoneNumber].some(d6XHG4 => {
              return LFb0SB.has(ChTaqgl(d6XHG4));
            });
          });
        if (gfQyWD(g7keSh?.username)) {
          return gfQyWD(g7keSh.username);
        }
      }
      const uCP8Lw9 = [...LFb0SB].find(d6XHG4 => {
        return d6XHG4.endsWith("@lid");
      }) || [...LFb0SB].find(d6XHG4 => {
        return d6XHG4.endsWith("@s.whatsapp.net");
      });
      if (!uCP8Lw9 || typeof d6XHG4.executeUSyncQuery !== "function") {
        return "";
      }
      let Fq89gGb = W3kp4r.get(d6XHG4);
      if (!Fq89gGb) {
        Fq89gGb = new Map(), W3kp4r.set(d6XHG4, Fq89gGb);
      }
      const IZza1d = Fq89gGb.get(uCP8Lw9);
      if (IZza1d && IZza1d.until > Date.now()) {
        return IZza1d.value;
      }
      const FulFiDR = (async () => {
        let XjEyukm;
        try {
          const {
            USyncQuery: zNceGz,
            USyncUser: Dw33Hq
          } = await Jzps4AC();
          if (!zNceGz || !Dw33Hq) {
            return "";
          }
          const JPCDy1 = new zNceGz().withUsernameProtocol().withUser(new Dw33Hq().withId(uCP8Lw9)),
            e9qCw8X = await Promise.race([d6XHG4.executeUSyncQuery(JPCDy1), new Promise(zNceGz => {
              XjEyukm = setTimeout(() => {
                return zNceGz(null);
              }, 5000), XjEyukm.unref?.();
            })]),
            NqoCPE = e9qCw8X?.list?.find(XjEyukm => {
              return LFb0SB.has(ChTaqgl(XjEyukm.id));
            });
          return gfQyWD(NqoCPE?.username);
        } catch {
          return "";
        } finally {
          clearTimeout(XjEyukm);
        }
      })();
      Fq89gGb.set(uCP8Lw9, {
        value: FulFiDR,
        until: Date.now() + 5000
      });
      const mdU1gJb = await FulFiDR;
      Fq89gGb.set(uCP8Lw9, {
        value: mdU1gJb,
        until: Date.now() + (mdU1gJb ? 0xea60 : 5000)
      });
      if (Fq89gGb.size > 1000) {
        Fq89gGb.delete(Fq89gGb.keys().next().value);
      }
      return mdU1gJb;
    }
    function XjEyukm(W3kp4r, CqUxlF) {
      return function d6XHG4({
        sender: XjEyukm,
        aliases: Dw33Hq = [],
        username: JPCDy1,
        config: e9qCw8X,
        mods: NqoCPE = [],
        sudo: Jzps4AC = []
      }) {
        const LFb0SB = new Set([XjEyukm, ...Dw33Hq].map(W3kp4r).filter(Boolean)),
          fqLC45 = W3kp4r(String(e9qCw8X.OWNER_NUMBER || "")),
          W_ZXXG = fqLC45 && (fqLC45.includes("@") ? fqLC45 : "" + fqLC45 + "@s.whatsapp.net"),
          FulFiDR = CqUxlF(e9qCw8X.OWNER_USERNAME),
          hcw_ke = Boolean(W_ZXXG && LFb0SB.has(W_ZXXG) || FulFiDR && CqUxlF(JPCDy1) === FulFiDR),
          g7keSh = d6XHG4 => {
            return d6XHG4.some(d6XHG4 => {
              const XjEyukm = W3kp4r(String(d6XHG4 || ""));
              return XjEyukm && XjEyukm !== "false" && XjEyukm !== "null" && [...LFb0SB].some(d6XHG4 => {
                return d6XHG4 === XjEyukm || !XjEyukm.includes("@") && d6XHG4.split("@")[0] === XjEyukm;
              });
            });
          };
        return {
          isCreator: hcw_ke || g7keSh(NqoCPE),
          isSudo: hcw_ke || g7keSh(Jzps4AC)
        };
      };
    }
    const zNceGz = XjEyukm(ChTaqgl, gfQyWD);
    return {
      senderUsername: d6XHG4,
      permissions: zNceGz
    };
  }(),
  {
    transcribeAudio: pTPKDv
  } = function () {
    const W3kp4r = require("fs"),
      CqUxlF = require("path"),
      ChTaqgl = require("node-fetch"),
      gfQyWD = require("form-data");
    async function d6XHG4(d6XHG4, {
      locale: XjEyukm = "auto"
    } = {}) {
      const zNceGz = await W3kp4r.promises.stat(d6XHG4);
      if (!zNceGz.isFile() || !zNceGz.size) {
        throw new Error("The audio file is empty or missing.");
      }
      if (zNceGz.size > W_ZXXG("zE78_no", 10, 1024) * 1024) {
        throw new Error("File is too large. Maximum upload is 10 MB.");
      }
      const Dw33Hq = (process.env.KORD_API_URL || process.env.KORD_API || "https://api.kordai.tech/api").replace(new RegExp("\\/$", ""), ""),
        JPCDy1 = new gfQyWD();
      JPCDy1.append("file", W3kp4r.createReadStream(d6XHG4), {
        filename: CqUxlF.basename(d6XHG4),
        knownLength: zNceGz.size
      }), JPCDy1.append("language", XjEyukm);
      const e9qCw8X = await ChTaqgl("" + Dw33Hq + "/audio2text", {
        method: "POST",
        body: JPCDy1,
        headers: JPCDy1.getHeaders(),
        signal: AbortSignal.timeout(0x2bf20)
      });
      let NqoCPE;
      try {
        NqoCPE = await e9qCw8X.json();
      } catch {
        throw new Error("Transcription service returned an invalid response. Please try again later.");
      }
      if (!e9qCw8X.ok || !NqoCPE.success || !NqoCPE.text?.trim()) {
        throw new Error(NqoCPE.message || "Unable to transcribe this recording.");
      }
      return NqoCPE;
    }
    return {
      transcribeAudio: d6XHG4
    };
  }();
async function SckTd6(W3kp4r, CqUxlF = {}) {
  return pTPKDv(W3kp4r, CqUxlF);
}
function TTMazZN() {
  TTMazZN = function () {};
}
module.exports = {
  cutAudio: Iw7UNE,
  cutVideo: hcw_ke("GQXqYu", "rcI121pcY1", "EPBtBqGaQi")["5cy6ACEPef"],
  toAudio: IG5XyAq,
  toPTT: ypGgJkF,
  isAdmin: sOvKfCo,
  isBotAdmin: unVCtn,
  isadminn: cmxNgEj,
  getMeta: FVSHORu,
  cache: BlNjw7,
  getAdmins: SwjM1u,
  rand: it5Lk5,
  sleep: oM1zKwx,
  webp2png: Nq81rrf,
  webp2mp4: PqLpVt,
  parsedJid: gMyEZ3,
  prefix: osfB0h,
  wtype: zcfBdN,
  getWtype: wn3wr6,
  extractUrlsFromString: MmD5Vgs,
  getUrl: fpSWqBm,
  updateConfig: eg8zp0,
  changeFont: P1GsDEj,
  MediaUrls: Hq7vuQ2,
  audioCut: hTiyc8,
  processAudio: yO6SnTH,
  formatTime: NqXJ_BO,
  fetchWaifu: yZiB7CR,
  parseJid: LNBV52,
  mySudo: A5P81Rx,
  myMods: easEAVg,
  eBinary: YaVvTfz,
  dBinary: V74QfnW,
  timeAgo: hcw_ke("Jw2LK0", "rcI121pcY1"),
  toBoolean: new hcw_ke("S9GxY9", "rcI121pcY1", "EPBtBqGaQi")["5cy6ACEPef"],
  lidToJid: uslKpKT,
  dlPngs: M3b7b4,
  listFilters: LedRMqz,
  saveFilter: Kbe8bv,
  removeFilter: erjWgG,
  check: hcw_ke("XTsHWQ", "rcI121pcY1"),
  Baileys: USOByDQ,
  restoreMuteTimers: KmPIekL,
  installPlugin: LKjj4U,
  removePlugin: H0n7W6,
  listPlugins: Bly83Ga,
  transcribeATT: SckTd6,
  extractLinks: pXMjs96,
  isPermitted: rBlVXy8,
  messageText: hM6s3T,
  handleAntilink: zAWYLs,
  handleAntilinkEdit: JJgd6B,
  decodeSecretEdit: zSycXm,
  senderUsername: OgSHPI0,
  permissions: PgJLIQ,
  transcribeAudio: pTPKDv
};