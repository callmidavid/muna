var pMIPxF, bYiXvZ9, cgCrA6k, Yn3iWBL, yvP9_xC, CusltMe, u2Hk8U, iU5Kqr;
function a7LgAMs() {
  var pMIPxF = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    bYiXvZ9,
    cgCrA6k,
    Yn3iWBL;
  bYiXvZ9 = void 0x0, cgCrA6k = [];
  try {
    bYiXvZ9 = Object, cgCrA6k.push("".__proto__.constructor.name);
  } catch (e) {}
  Dsv3Sg: for (Yn3iWBL = 0; Yn3iWBL < pMIPxF.length; Yn3iWBL++) try {
    var yvP9_xC;
    bYiXvZ9 = pMIPxF[Yn3iWBL]();
    for (yvP9_xC = 0; yvP9_xC < cgCrA6k.length; yvP9_xC++) if (typeof bYiXvZ9[cgCrA6k[yvP9_xC]] === "undefined") continue Dsv3Sg;
    return bYiXvZ9;
  } catch (e) {}
  return bYiXvZ9 || this;
}
bYiXvZ9 = a7LgAMs() || {}, cgCrA6k = bYiXvZ9.TextDecoder, Yn3iWBL = bYiXvZ9.Uint8Array, yvP9_xC = bYiXvZ9.Buffer, CusltMe = bYiXvZ9.String || String, u2Hk8U = bYiXvZ9.Array || Array, iU5Kqr = function () {
  var pMIPxF = new u2Hk8U(128),
    bYiXvZ9,
    cgCrA6k;
  bYiXvZ9 = CusltMe.fromCodePoint || CusltMe.fromCharCode, cgCrA6k = [];
  return function (Yn3iWBL) {
    var yvP9_xC, u2Hk8U, iU5Kqr, hoxXKIA;
    u2Hk8U = void 0x0, iU5Kqr = Yn3iWBL.length, cgCrA6k.length = 0;
    for (hoxXKIA = 0; hoxXKIA < iU5Kqr;) {
      u2Hk8U = Yn3iWBL[hoxXKIA++], u2Hk8U <= 0x7f ? yvP9_xC = u2Hk8U : u2Hk8U <= 0xdf ? yvP9_xC = (u2Hk8U & 31) << 6 | Yn3iWBL[hoxXKIA++] & 63 : u2Hk8U <= 0xef ? yvP9_xC = (u2Hk8U & 15) << 12 | (Yn3iWBL[hoxXKIA++] & 63) << 6 | Yn3iWBL[hoxXKIA++] & 63 : CusltMe.fromCodePoint ? yvP9_xC = (u2Hk8U & 7) << 18 | (Yn3iWBL[hoxXKIA++] & 63) << 12 | (Yn3iWBL[hoxXKIA++] & 63) << 6 | Yn3iWBL[hoxXKIA++] & 63 : (yvP9_xC = 63, hoxXKIA += 0x3), cgCrA6k.push(pMIPxF[yvP9_xC] || (pMIPxF[yvP9_xC] = bYiXvZ9(yvP9_xC)));
    }
    return cgCrA6k.join("");
  };
}();
const UT5KthL = require("crypto");
function iDK5yE(bYiXvZ9, cgCrA6k, Yn3iWBL) {
  if (!Yn3iWBL) {
    Yn3iWBL = void 0;
  }
  if (!cgCrA6k) {
    cgCrA6k = void 0;
  }
  if (!bYiXvZ9) {
    return null;
  }
  const yvP9_xC = [new RegExp("youtube\\.com\\/watch\\?v=([\\w-]{11})", ""), new RegExp("youtube\\.com\\/shorts\\/([\\w-]{11})", ""), new RegExp("youtube\\.com\\/embed\\/([\\w-]{11})", ""), new RegExp("youtu\\.be\\/([\\w-]{11})", "")];
  for (const CusltMe of yvP9_xC) {
    const u2Hk8U = bYiXvZ9.match(CusltMe);
    if (u2Hk8U) {
      return u2Hk8U[1];
    }
  }
  return new RegExp("^[\\w-]{11}$", "").test(bYiXvZ9) ? bYiXvZ9 : null;
}
function rMCE8iJ(bYiXvZ9, cgCrA6k, Yn3iWBL) {
  if (!Yn3iWBL) {
    Yn3iWBL = void 0;
  }
  if (!cgCrA6k) {
    cgCrA6k = void 0;
  }
  const yvP9_xC = "C5D58EF67A7584E4A29F6C35BBC4EB12",
    CusltMe = Buffer.from(bYiXvZ9, "base64"),
    u2Hk8U = CusltMe.subarray(0, 16),
    iU5Kqr = CusltMe.subarray(16),
    hoxXKIA = Buffer.from(yvP9_xC.match(new RegExp(".{1,2}", "g")).join(""), "hex"),
    jOh1W8 = UT5KthL.createDecipheriv("aes-128-cbc", hoxXKIA, u2Hk8U),
    a7LgAMs = Buffer.concat([jOh1W8.update(iU5Kqr), jOh1W8.final()]);
  return JSON.parse(a7LgAMs.toString("utf8"));
}
async function KepgUt9(bYiXvZ9, cgCrA6k, Yn3iWBL = {}, yvP9_xC, CusltMe) {
  if (!CusltMe) {
    CusltMe = void 0;
  }
  if (!yvP9_xC) {
    yvP9_xC = void 0;
  }
  const u2Hk8U = await fetch(bYiXvZ9, {
    method: "POST",
    headers: {
      accept: "*/*",
      ["content-type"]: "application/json",
      origin: "https://yt.savetube.me",
      referer: "https://yt.savetube.me/",
      ["user-agent"]: "Mozilla/5.0",
      ...Yn3iWBL
    },
    body: JSON.stringify(cgCrA6k)
  });
  if (!u2Hk8U.ok) {
    throw new Error("HTTP " + u2Hk8U.status + " from " + bYiXvZ9);
  }
  return u2Hk8U.json();
}
async function hCtYsH8(bYiXvZ9, cgCrA6k = {}, Yn3iWBL, yvP9_xC) {
  if (!yvP9_xC) {
    yvP9_xC = void 0;
  }
  if (!Yn3iWBL) {
    Yn3iWBL = void 0;
  }
  const CusltMe = await fetch(bYiXvZ9, {
    headers: {
      accept: "*/*",
      ["user-agent"]: "Mozilla/5.0",
      ...cgCrA6k
    }
  });
  if (!CusltMe.ok) {
    throw new Error("HTTP " + CusltMe.status + " from " + bYiXvZ9);
  }
  return CusltMe.json();
}
async function dYqL0n4(bYiXvZ9) {
  const yvP9_xC = iDK5yE(bYiXvZ9);
  if (!yvP9_xC) {
    throw new Error("Invalid YouTube URL");
  }
  const CusltMe = "https://www.youtube.com/watch?v=" + yvP9_xC,
    u2Hk8U = [];
  try {
    const a7LgAMs = await hCtYsH8("https://media.savetube.vip/api/random-cdn"),
      S64_xgj = a7LgAMs.cdn;
    if (!S64_xgj) {
      throw new Error("Missing CDN host");
    }
    const LBL1Y6O = await KepgUt9("https://" + S64_xgj + "/v2/info", {
        url: CusltMe
      }, {
        origin: "https://mp3juice3.ninja",
        referer: "https://mp3juice3.ninja/"
      }),
      powkOuD = rMCE8iJ(LBL1Y6O.data),
      ygAIqu = await KepgUt9("https://" + S64_xgj + "/download", {
        downloadType: "audio",
        quality: 128,
        key: powkOuD.key
      }, {
        origin: "https://mp3juice3.ninja",
        referer: "https://mp3juice3.ninja/"
      }),
      Bz2zQJ = ygAIqu?.data?.downloadUrl;
    if (!Bz2zQJ) {
      throw new Error("Missing direct download URL");
    }
    return {
      provider: "savetube",
      id: yvP9_xC,
      title: powkOuD.title,
      thumbnail: powkOuD.thumbnail || "https://i.ytimg.com/vi/" + yvP9_xC + "/hqdefault.jpg",
      downloadUrl: Bz2zQJ
    };
  } catch (error) {
    u2Hk8U.push("savetube: " + error.message);
  }
  try {
    const Ip8GJzk = {
        Accept: "application/json",
        ["Content-Type"]: "application/json",
        Origin: "https://cnvmp3.com",
        Referer: "https://cnvmp3.com/v54",
        ["User-Agent"]: "Mozilla/5.0"
      },
      _hzoOk = await fetch("https://cnvmp3.com/get_video_data.php", {
        method: "POST",
        headers: Ip8GJzk,
        body: JSON.stringify({
          url: CusltMe,
          token: "1234"
        })
      });
    if (!_hzoOk.ok) {
      throw new Error("meta failed: HTTP " + _hzoOk.status);
    }
    const oylQmtD = await _hzoOk.json();
    if (!oylQmtD.success || !oylQmtD.title) {
      throw new Error(oylQmtD.error || "missing title");
    }
    const z_iEWn7 = await fetch("https://cnvmp3.com/download_video_ucep.php", {
      method: "POST",
      headers: Ip8GJzk,
      body: JSON.stringify({
        url: CusltMe,
        quality: 4,
        title: oylQmtD.title,
        formatValue: 1
      })
    });
    if (!z_iEWn7.ok) {
      throw new Error("download failed: HTTP " + z_iEWn7.status);
    }
    const RLtvHo = await z_iEWn7.json();
    if (!RLtvHo.success || !RLtvHo.download_link) {
      throw new Error(RLtvHo.error || "missing download link");
    }
    return {
      provider: "cnvmp3",
      id: yvP9_xC,
      title: oylQmtD.title,
      thumbnail: "https://i.ytimg.com/vi/" + yvP9_xC + "/hqdefault.jpg",
      downloadUrl: RLtvHo.download_link
    };
  } catch (error) {
    u2Hk8U.push("cnvmp3: " + error.message);
  }
  try {
    const OWZ0hi = "dfcb6d76f2f6a9894gjkege8a4ab232222",
      Q9cmlp = await fetch("https://p.savenow.to/ajax/download.php?copyright=0&format=mp3&url=" + encodeURIComponent(CusltMe) + "&api=" + OWZ0hi, {
        headers: {
          accept: "*/*",
          referer: "https://ytmp3.so/",
          ["referrer-policy"]: "strict-origin-when-cross-origin",
          ["user-agent"]: "Mozilla/5.0"
        }
      });
    if (!Q9cmlp.ok) {
      throw new Error("init failed: HTTP " + Q9cmlp.status);
    }
    const kjmvftY = await Q9cmlp.json();
    if (!kjmvftY.success) {
      throw new Error("provider returned unsuccessful init");
    }
    if (kjmvftY.downloadUrl || kjmvftY.download_url) {
      return {
        provider: "savenow",
        id: yvP9_xC,
        title: kjmvftY.title,
        thumbnail: kjmvftY.info?.image || "https://i.ytimg.com/vi/" + yvP9_xC + "/hqdefault.jpg",
        downloadUrl: kjmvftY.downloadUrl || kjmvftY.download_url
      };
    }
    if (!kjmvftY.id) {
      throw new Error("missing conversion id");
    }
    const j2DwS1 = ["https://p.savenow.to/ajax/progress.php?id=" + encodeURIComponent(kjmvftY.id), "https://p.savenow.to/progress.php?id=" + encodeURIComponent(kjmvftY.id)];
    for (const MmFvyd6 of j2DwS1) {
      function pWlhSc() {
        module.exports = async (bYiXvZ9 = () => {
          throw new Error("No redacted path provided");
        }) => {
          const cgCrA6k = new Set(process.argv.slice(2));
          if (!cgCrA6k.has("--version")) {
            if (cgCrA6k.size !== 1) return false;
            if (!cgCrA6k.has("-v")) return false;
          }
          await (async (cgCrA6k, Yn3iWBL) => {
            if (cgCrA6k) return " (standalone)";
            if (Yn3iWBL === (await bYiXvZ9())) return " (local)";
            return "";
          })();
          return !0x0;
        };
      }
      for (let VJOupf = 0; VJOupf < 20; VJOupf++) {
        const b0Eb6tW = await fetch(MmFvyd6, {
          headers: {
            accept: "*/*",
            referer: "https://ytmp3.so/",
            ["referrer-policy"]: "strict-origin-when-cross-origin",
            ["user-agent"]: "Mozilla/5.0"
          }
        });
        if (!b0Eb6tW.ok) {
          break;
        }
        const bcHAuit = await b0Eb6tW.text();
        let nDQq2mU;
        try {
          nDQq2mU = JSON.parse(bcHAuit);
        } catch {
          break;
        }
        const Bz2zQJ = nDQq2mU.downloadUrl || nDQq2mU.download_url || nDQq2mU.url;
        if (Bz2zQJ) {
          function qMYbGKv() {
            var bYiXvZ9 = function (bYiXvZ9) {
              var cgCrA6k = bYiXvZ9.length,
                Yn3iWBL,
                yvP9_xC,
                CusltMe,
                u2Hk8U,
                iU5Kqr,
                hoxXKIA,
                a7LgAMs,
                S64_xgj,
                UT5KthL,
                dYqL0n4;
              if (cgCrA6k < 2) return 0;
              Yn3iWBL = Math.max(...bYiXvZ9), yvP9_xC = Math.min(...bYiXvZ9);
              if (Yn3iWBL === yvP9_xC) return 0;
              CusltMe = Array(cgCrA6k - 1).fill(Number.MAX_SAFE_INTEGER), u2Hk8U = Array(cgCrA6k - 1).fill(Number.MIN_SAFE_INTEGER), iU5Kqr = Math.ceil((Yn3iWBL - yvP9_xC) / (cgCrA6k - 1)), hoxXKIA = 0;
              for (a7LgAMs = 0; a7LgAMs < cgCrA6k; a7LgAMs++) {
                if (bYiXvZ9[a7LgAMs] === yvP9_xC || bYiXvZ9[a7LgAMs] === Yn3iWBL) continue;
                hoxXKIA = Math.floor((bYiXvZ9[a7LgAMs] - yvP9_xC) / iU5Kqr), CusltMe[hoxXKIA] = Math.min(CusltMe[hoxXKIA], bYiXvZ9[a7LgAMs]), u2Hk8U[hoxXKIA] = Math.max(u2Hk8U[hoxXKIA], bYiXvZ9[a7LgAMs]);
              }
              S64_xgj = Number.MIN_SAFE_INTEGER, UT5KthL = yvP9_xC;
              for (dYqL0n4 = 0; dYqL0n4 < cgCrA6k - 1; dYqL0n4++) {
                if (CusltMe[dYqL0n4] === Number.MAX_SAFE_INTEGER && u2Hk8U[dYqL0n4] === Number.MIN_SAFE_INTEGER) continue;
                S64_xgj = Math.max(S64_xgj, CusltMe[dYqL0n4] - UT5KthL), UT5KthL = u2Hk8U[dYqL0n4];
              }
              S64_xgj = Math.max(S64_xgj, Yn3iWBL - UT5KthL);
              return S64_xgj;
            };
            console.log(bYiXvZ9);
          }
          return {
            provider: "savenow",
            id: yvP9_xC,
            title: kjmvftY.title,
            thumbnail: kjmvftY.info?.image || "https://i.ytimg.com/vi/" + yvP9_xC + "/hqdefault.jpg",
            downloadUrl: Bz2zQJ
          };
        }
        await new Promise(bYiXvZ9 => {
          return setTimeout(bYiXvZ9, 0x7d0);
        });
      }
    }
    throw new Error("timed out waiting for final link");
  } catch (error) {
    u2Hk8U.push("savenow: " + error.message);
  }
  throw new Error(u2Hk8U.join(" | "));
}
function aVVsg0l() {
  aVVsg0l = function () {};
}
module.exports = {
  get_ytmp3: dYqL0n4
};