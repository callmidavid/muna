var kdBpNR, OI5Sc91, s4Lb7B, qroN57, SgRl8b, qFhACv, wZULsu, hFaeycy;
function fk44J4() {
  var kdBpNR = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    OI5Sc91,
    s4Lb7B,
    qroN57;
  OI5Sc91 = void 0x0, s4Lb7B = [];
  try {
    OI5Sc91 = Object, s4Lb7B.push("".__proto__.constructor.name);
  } catch (e) {}
  mgYuKl1: for (qroN57 = 0; qroN57 < kdBpNR.length; qroN57++) try {
    var SgRl8b;
    OI5Sc91 = kdBpNR[qroN57]();
    for (SgRl8b = 0; SgRl8b < s4Lb7B.length; SgRl8b++) if (typeof OI5Sc91[s4Lb7B[SgRl8b]] === "undefined") continue mgYuKl1;
    return OI5Sc91;
  } catch (e) {}
  return OI5Sc91 || this;
}
OI5Sc91 = fk44J4() || {}, s4Lb7B = OI5Sc91.TextDecoder, qroN57 = OI5Sc91.Uint8Array, SgRl8b = OI5Sc91.Buffer, qFhACv = OI5Sc91.String || String, wZULsu = OI5Sc91.Array || Array, hFaeycy = function () {
  var kdBpNR = new wZULsu(0x80),
    OI5Sc91,
    s4Lb7B;
  OI5Sc91 = qFhACv.fromCodePoint || qFhACv.fromCharCode, s4Lb7B = [];
  return function (qroN57) {
    var SgRl8b, wZULsu, hFaeycy, h6Ekdy;
    wZULsu = void 0x0, hFaeycy = qroN57.length, s4Lb7B.length = 0;
    for (h6Ekdy = 0; h6Ekdy < hFaeycy;) {
      wZULsu = qroN57[h6Ekdy++], wZULsu <= 0x7f ? SgRl8b = wZULsu : wZULsu <= 0xdf ? SgRl8b = (wZULsu & 0x1f) << 6 | qroN57[h6Ekdy++] & 63 : wZULsu <= 0xef ? SgRl8b = (wZULsu & 15) << 12 | (qroN57[h6Ekdy++] & 63) << 6 | qroN57[h6Ekdy++] & 63 : qFhACv.fromCodePoint ? SgRl8b = (wZULsu & 7) << 0x12 | (qroN57[h6Ekdy++] & 63) << 12 | (qroN57[h6Ekdy++] & 63) << 6 | qroN57[h6Ekdy++] & 63 : (SgRl8b = 63, h6Ekdy += 0x3), s4Lb7B.push(kdBpNR[SgRl8b] || (kdBpNR[SgRl8b] = OI5Sc91(SgRl8b)));
    }
    return s4Lb7B.join("");
  };
}();
const MHuaEs = require("fs"),
  Z6GvNA = require("crypto"),
  MVy7Wn = require("fluent-ffmpeg"),
  bRpinMC = require("node-webpmux"),
  xLhiOPn = require("path");
async function sDEI4Lq(OI5Sc91) {
  const SgRl8b = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    qFhACv = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".jpg");
  MHuaEs.writeFileSync(qFhACv, OI5Sc91), await new Promise((OI5Sc91, s4Lb7B) => {
    MVy7Wn(qFhACv).on("error", s4Lb7B).on("end", () => {
      return OI5Sc91(true);
    }).addOutputOptions(["-vcodec", "libwebp", "-vf", "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse"]).toFormat("webp").save(SgRl8b);
  });
  const wZULsu = MHuaEs.readFileSync(SgRl8b);
  MHuaEs.unlinkSync(SgRl8b), MHuaEs.unlinkSync(qFhACv);
  return wZULsu;
}
async function vMjGapP(OI5Sc91) {
  const SgRl8b = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    qFhACv = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".mp4");
  MHuaEs.writeFileSync(qFhACv, OI5Sc91), await new Promise((OI5Sc91, s4Lb7B) => {
    MVy7Wn(qFhACv).on("error", s4Lb7B).on("end", () => {
      return OI5Sc91(true);
    }).addOutputOptions(["-vcodec", "libwebp", "-vf", "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse", "-loop", "0", "-ss", "00:00:00", "-t", "00:00:05", "-preset", "default", "-an", "-vsync", "0"]).toFormat("webp").save(SgRl8b);
  });
  const wZULsu = MHuaEs.readFileSync(SgRl8b);
  MHuaEs.unlinkSync(SgRl8b), MHuaEs.unlinkSync(qFhACv);
  return wZULsu;
}
async function rIwqR8(OI5Sc91, s4Lb7B) {
  let qFhACv = await sDEI4Lq(OI5Sc91);
  const wZULsu = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    hFaeycy = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  MHuaEs.writeFileSync(wZULsu, qFhACv);
  if (s4Lb7B.packname || s4Lb7B.author) {
    const vIe2kIs = new bRpinMC.Image(),
      lZsW47 = {
        ["sticker-pack-id"]: "https://github.com/M3264",
        ["sticker-pack-name"]: s4Lb7B.packname,
        ["sticker-pack-publisher"]: s4Lb7B.author,
        emojis: s4Lb7B.categories ? s4Lb7B.categories : [""]
      },
      MVy7Wn = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      vMjGapP = Buffer.from(JSON.stringify(lZsW47), "utf-8"),
      rIwqR8 = Buffer.concat([MVy7Wn, vMjGapP]);
    rIwqR8.writeUIntLE(vMjGapP.length, 14, 4), await vIe2kIs.load(wZULsu), MHuaEs.unlinkSync(wZULsu), vIe2kIs.exif = rIwqR8, await vIe2kIs.save(hFaeycy);
    return hFaeycy;
  }
}
async function WnnipU(OI5Sc91, s4Lb7B) {
  let qFhACv = await vMjGapP(OI5Sc91);
  const wZULsu = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    hFaeycy = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  MHuaEs.writeFileSync(wZULsu, qFhACv);
  if (s4Lb7B.packname || s4Lb7B.author) {
    const vIe2kIs = new bRpinMC.Image(),
      lZsW47 = {
        ["sticker-pack-id"]: "https://github.com/M3264",
        ["sticker-pack-name"]: s4Lb7B.packname,
        ["sticker-pack-publisher"]: s4Lb7B.author,
        emojis: s4Lb7B.categories ? s4Lb7B.categories : [""]
      },
      MVy7Wn = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      sDEI4Lq = Buffer.from(JSON.stringify(lZsW47), "utf-8"),
      rIwqR8 = Buffer.concat([MVy7Wn, sDEI4Lq]);
    rIwqR8.writeUIntLE(sDEI4Lq.length, 14, 4), await vIe2kIs.load(wZULsu), MHuaEs.unlinkSync(wZULsu), vIe2kIs.exif = rIwqR8, await vIe2kIs.save(hFaeycy);
    return hFaeycy;
  }
}
async function KEKQi2d(OI5Sc91, s4Lb7B) {
  const wZULsu = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp"),
    hFaeycy = xLhiOPn.join(__dirname, "./store", "" + Z6GvNA.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  MHuaEs.writeFileSync(wZULsu, OI5Sc91);
  if (s4Lb7B.packname || s4Lb7B.author) {
    const fk44J4 = new bRpinMC.Image(),
      lZsW47 = {
        ["sticker-pack-id"]: "https://github.com/M3264",
        ["sticker-pack-name"]: s4Lb7B.packname,
        ["sticker-pack-publisher"]: s4Lb7B.author,
        emojis: s4Lb7B.categories ? s4Lb7B.categories : [""]
      },
      MVy7Wn = await Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      sDEI4Lq = await Buffer.from(JSON.stringify(lZsW47), "utf-8"),
      vMjGapP = await Buffer.concat([MVy7Wn, sDEI4Lq]);
    await vMjGapP.writeUIntLE(sDEI4Lq.length, 14, 4), await fk44J4.load(wZULsu), MHuaEs.unlinkSync(wZULsu), fk44J4.exif = vMjGapP, await fk44J4.save(hFaeycy);
    return hFaeycy;
  }
}
function WT23p50() {
  WT23p50 = function () {};
}
module.exports = {
  imageToWebp: sDEI4Lq,
  videoToWebp: vMjGapP,
  writeExifImg: rIwqR8,
  writeExifVid: WnnipU,
  writeExifWebp: KEKQi2d
};