var trpODb, FHizPgC, kEyEiCi, QOLTZ56, bLxpPL, HGlqhG, iwYejh, VRzJKOS;
function SRzGWz() {
  var trpODb = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    FHizPgC,
    kEyEiCi,
    QOLTZ56;
  FHizPgC = void 0x0, kEyEiCi = [];
  try {
    FHizPgC = Object, kEyEiCi.push("".__proto__.constructor.name);
  } catch (e) {}
  TcIpMw: for (QOLTZ56 = 0; QOLTZ56 < trpODb.length; QOLTZ56++) try {
    var bLxpPL;
    FHizPgC = trpODb[QOLTZ56]();
    for (bLxpPL = 0; bLxpPL < kEyEiCi.length; bLxpPL++) if (typeof FHizPgC[kEyEiCi[bLxpPL]] === "undefined") continue TcIpMw;
    return FHizPgC;
  } catch (e) {}
  return FHizPgC || this;
}
FHizPgC = SRzGWz() || {}, kEyEiCi = FHizPgC.TextDecoder, QOLTZ56 = FHizPgC.Uint8Array, bLxpPL = FHizPgC.Buffer, HGlqhG = FHizPgC.String || String, iwYejh = FHizPgC.Array || Array, VRzJKOS = function () {
  var trpODb = new iwYejh(0x80),
    FHizPgC,
    kEyEiCi;
  FHizPgC = HGlqhG.fromCodePoint || HGlqhG.fromCharCode, kEyEiCi = [];
  return function (QOLTZ56) {
    var bLxpPL, iwYejh, VRzJKOS, ou_Lrd4;
    iwYejh = void 0x0, VRzJKOS = QOLTZ56.length, kEyEiCi.length = 0;
    for (ou_Lrd4 = 0; ou_Lrd4 < VRzJKOS;) {
      iwYejh = QOLTZ56[ou_Lrd4++], iwYejh <= 0x7f ? bLxpPL = iwYejh : iwYejh <= 0xdf ? bLxpPL = (iwYejh & 0x1f) << 6 | QOLTZ56[ou_Lrd4++] & 63 : iwYejh <= 0xef ? bLxpPL = (iwYejh & 15) << 12 | (QOLTZ56[ou_Lrd4++] & 63) << 6 | QOLTZ56[ou_Lrd4++] & 63 : HGlqhG.fromCodePoint ? bLxpPL = (iwYejh & 7) << 0x12 | (QOLTZ56[ou_Lrd4++] & 63) << 12 | (QOLTZ56[ou_Lrd4++] & 63) << 6 | QOLTZ56[ou_Lrd4++] & 63 : (bLxpPL = 63, ou_Lrd4 += 3), kEyEiCi.push(trpODb[bLxpPL] || (trpODb[bLxpPL] = FHizPgC(bLxpPL)));
    }
    return kEyEiCi.join("");
  };
}();
module.exports = new xlTyZZH();
function xlTyZZH() {
  this.tools = {
    flip: {
      init: function () {
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }
      },
      encode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56;
        kEyEiCi = [], QOLTZ56 = void 0x0;
        for (var iwYejh = 0, VRzJKOS = FHizPgC.length; iwYejh < VRzJKOS; iwYejh++) {
          QOLTZ56 = FHizPgC.charAt(iwYejh);
          if (iwYejh > 0 && (QOLTZ56 == "̤" || QOLTZ56 == "̗" || QOLTZ56 == "̖" || QOLTZ56 == "̮")) {
            QOLTZ56 = this.map[FHizPgC.charAt(iwYejh - 1) + QOLTZ56], kEyEiCi.pop();
          } else {
            QOLTZ56 = this.map[QOLTZ56];
            if (typeof QOLTZ56 == "undefined") {
              QOLTZ56 = FHizPgC.charAt(iwYejh);
            }
          }
          kEyEiCi.push(QOLTZ56);
        }
        return kEyEiCi.reverse().join("");
      },
      decode: function (FHizPgC) {
        var QOLTZ56, bLxpPL;
        QOLTZ56 = [], bLxpPL = void 0x0;
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          bLxpPL = FHizPgC.charAt(VRzJKOS);
          if (VRzJKOS > 0 && (bLxpPL == "̤" || bLxpPL == "̗" || bLxpPL == "̖" || bLxpPL == "̮")) {
            bLxpPL = this.map[FHizPgC.charAt(VRzJKOS - 1) + bLxpPL], QOLTZ56.pop();
          } else {
            bLxpPL = this.map[bLxpPL];
            if (typeof bLxpPL == "undefined") {
              function PcTdeTh() {}
              bLxpPL = FHizPgC.charAt(VRzJKOS);
            }
          }
          QOLTZ56.push(bLxpPL);
        }
        return QOLTZ56.reverse().join("");
      },
      map: {
        a: "ɐ",
        b: "q",
        c: "ɔ",
        d: "p",
        e: "ǝ",
        f: "\u025F",
        g: "\u0253",
        h: "\u0265",
        i: "\u0131",
        j: "ɾ",
        k: "ʞ",
        l: "l",
        m: "\u026F",
        n: "u",
        r: "\u0279",
        t: "\u0287",
        v: "\u028C",
        w: "ʍ",
        y: "\u028E",
        A: "∀",
        B: "ᙠ",
        C: "Ɔ",
        D: "ᗡ",
        E: "Ǝ",
        F: "\u2132",
        G: "\u2141",
        J: "\u017F",
        K: "⋊",
        L: "\u02E5",
        M: "W",
        P: "\u0500",
        Q: "\u038C",
        R: "\u1D1A",
        T: "\u22A5",
        U: "∩",
        V: "\u039B",
        Y: "\u2144",
        [1]: "\u21C2",
        [2]: "\u1105",
        [3]: "Ɛ",
        [4]: "\u3123",
        [5]: "\u078E",
        [6]: "9",
        [7]: "\u3125",
        ["&"]: "⅋",
        ".": "\u02D9",
        "\"": "\u201E",
        [";"]: "\u061B",
        ["["]: "]",
        ["("]: ")",
        ["{"]: "}",
        ["?"]: "\xBF",
        "!": "\xA1",
        "'": ",",
        ["<"]: ">",
        "\u203E": "_",
        "\xAF": "_",
        "\u203F": "\u2040",
        "\u2045": "\u2046",
        "\u2234": "\u2235",
        "\r": "\n",
        ["ß"]: "ᙠ",
        ["̈"]: "̤",
        ["ä"]: "ɐ" + "̤",
        ["ö"]: "o" + "̤",
        ["ü"]: "n" + "̤",
        ["Ä"]: "∀" + "̤",
        ["Ö"]: "O" + "̤",
        ["Ü"]: "∩" + "̤",
        ["´"]: " \u0317",
        ["é"]: "ǝ" + "̗",
        ["á"]: "ɐ" + "̗",
        ["ó"]: "o" + "̗",
        ["ú"]: "n" + "̗",
        ["É"]: "Ǝ" + "̗",
        ["Á"]: "∀" + "̗",
        ["Ó"]: "O" + "̗",
        ["Ú"]: "∩" + "̗",
        ["`"]: " \u0316",
        ["è"]: "ǝ" + "̖",
        ["à"]: "ɐ" + "̖",
        ["ò"]: "o" + "̖",
        ["ù"]: "n" + "̖",
        ["È"]: "Ǝ" + "̖",
        ["À"]: "∀" + "̖",
        ["Ò"]: "O" + "̖",
        ["Ù"]: "∩" + "̖",
        "^": " \u032E",
        ["ê"]: "ǝ" + "̮",
        ["â"]: "ɐ" + "̮",
        ["ô"]: "o" + "̮",
        ["û"]: "n" + "̮",
        ["Ê"]: "Ǝ" + "̮",
        ["Â"]: "∀" + "̮",
        ["Ô"]: "O" + "̮",
        ["Û"]: "∩" + "̮"
      }
    },
    mirror: {
      init: function () {
        for (i in this.map) this.map[this.map[i]] = i;
      },
      encode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56, bLxpPL;
        kEyEiCi = [], QOLTZ56 = void 0x0, bLxpPL = [];
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          QOLTZ56 = FHizPgC.charAt(VRzJKOS);
          if (VRzJKOS > 0 && (QOLTZ56 == "̈" || QOLTZ56 == "̀" || QOLTZ56 == "́" || QOLTZ56 == "̂")) {
            QOLTZ56 = this.map[FHizPgC.charAt(VRzJKOS - 1) + QOLTZ56], kEyEiCi.pop();
          } else {
            QOLTZ56 = this.map[QOLTZ56];
            if (typeof QOLTZ56 == "undefined") {
              QOLTZ56 = FHizPgC.charAt(VRzJKOS);
            }
          }
          if (QOLTZ56 == "\n") {
            bLxpPL.push(kEyEiCi.reverse().join("")), kEyEiCi = [];
          } else {
            kEyEiCi.push(QOLTZ56);
          }
        }
        bLxpPL.push(kEyEiCi.reverse().join(""));
        return bLxpPL.join("\n");
      },
      decode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56, bLxpPL;
        kEyEiCi = [], QOLTZ56 = void 0x0, bLxpPL = [];
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          QOLTZ56 = FHizPgC.charAt(VRzJKOS);
          if (VRzJKOS > 0 && (QOLTZ56 == "̈" || QOLTZ56 == "̀" || QOLTZ56 == "́" || QOLTZ56 == "̂")) {
            QOLTZ56 = this.map[FHizPgC.charAt(VRzJKOS - 1) + QOLTZ56], kEyEiCi.pop();
          } else {
            QOLTZ56 = this.map[QOLTZ56];
            if (typeof QOLTZ56 == "undefined") {
              QOLTZ56 = FHizPgC.charAt(VRzJKOS);
            }
          }
          if (QOLTZ56 == "\n") {
            bLxpPL.push(kEyEiCi.reverse().join("")), kEyEiCi = [];
          } else {
            kEyEiCi.push(QOLTZ56);
          }
        }
        bLxpPL.push(kEyEiCi.reverse().join(""));
        return bLxpPL.join("\n");
      },
      map: {
        a: "ɒ",
        b: "d",
        c: "ɔ",
        e: "ɘ",
        f: "\u13B8",
        g: "\u01EB",
        h: "ʜ",
        j: "\uA781",
        k: "ʞ",
        l: "|",
        n: "\u1D0E",
        p: "q",
        r: "\u027F",
        s: "\uA645",
        t: "\u019A",
        y: "ʏ",
        z: "\u01B9",
        B: "ᙠ",
        C: "Ɔ",
        D: "ᗡ",
        E: "Ǝ",
        F: "\uA7FB",
        G: "\u13AE",
        J: "\u10B1",
        K: "⋊",
        L: "\u2143",
        N: "\u0376",
        P: "\uA7FC",
        Q: "\u1ECC",
        R: "\u042F",
        S: "\uA644",
        Z: "\u01B8",
        [1]: "",
        [2]: "",
        [3]: "",
        [4]: "",
        [5]: "",
        [6]: "",
        [7]: "",
        ["&"]: "",
        [";"]: "",
        ["["]: "]",
        ["("]: ")",
        ["{"]: "}",
        ["?"]: "\u2E2E",
        ["<"]: ">",
        ["ä"]: "ɒ" + "̈",
        ["ß"]: "ᙠ",
        ["´"]: "`",
        ["é"]: "ɘ" + "̀",
        ["á"]: "ɒ" + "̀",
        ["ó"]: "ò",
        ["ú"]: "ù",
        ["É"]: "Ǝ" + "̀",
        ["Á"]: "À",
        ["Ó"]: "Ò",
        ["Ú"]: "Ù",
        ["`"]: "´",
        ["è"]: "ɘ" + "́",
        ["à"]: "ɒ" + "́",
        ["È"]: "Ǝ" + "́",
        ["ê"]: "ɘ" + "̂",
        ["â"]: "ɒ" + "̂",
        ["Ê"]: "Ǝ" + "̂",
        Ø: "ᴓ",
        ø: "ᴓ"
      }
    },
    creepify: {
      init: function () {
        var FHizPgC, FHizPgC, FHizPgC, FHizPgC, FHizPgC;
        for (FHizPgC = 768; FHizPgC <= 0x315; FHizPgC++) this.diacriticsTop.push(String.fromCharCode(FHizPgC));
        for (FHizPgC = 0x316; FHizPgC <= 0x333; FHizPgC++) if (FHizPgC != 794 && FHizPgC != 795) {
          this.diacriticsBottom.push(String.fromCharCode(FHizPgC));
        }
        this.diacriticsTop.push(String.fromCharCode(794)), this.diacriticsTop.push(String.fromCharCode(795));
        for (FHizPgC = 0x334; FHizPgC <= 0x338; FHizPgC++) {
          this.diacriticsMiddle.push(String.fromCharCode(FHizPgC));
        }
        for (FHizPgC = 0x339; FHizPgC <= 0x33c; FHizPgC++) {
          this.diacriticsBottom.push(String.fromCharCode(FHizPgC));
        }
        for (FHizPgC = 0x33d; FHizPgC <= 836; FHizPgC++) {
          this.diacriticsTop.push(String.fromCharCode(FHizPgC));
        }
        this.diacriticsTop.push(String.fromCharCode(836)), this.diacriticsBottom.push(String.fromCharCode(0x345)), this.diacriticsTop.push(String.fromCharCode(0x346)), this.diacriticsBottom.push(String.fromCharCode(0x347)), this.diacriticsBottom.push(String.fromCharCode(0x348)), this.diacriticsBottom.push(String.fromCharCode(0x349)), this.diacriticsTop.push(String.fromCharCode(0x34a)), this.diacriticsTop.push(String.fromCharCode(0x34b)), this.diacriticsTop.push(String.fromCharCode(0x34c)), this.diacriticsBottom.push(String.fromCharCode(0x34d)), this.diacriticsBottom.push(String.fromCharCode(0x34e)), this.diacriticsTop.push(String.fromCharCode(0x350)), this.diacriticsTop.push(String.fromCharCode(0x351)), this.diacriticsTop.push(String.fromCharCode(0x352)), this.diacriticsBottom.push(String.fromCharCode(0x353)), this.diacriticsBottom.push(String.fromCharCode(0x354)), this.diacriticsBottom.push(String.fromCharCode(0x355)), this.diacriticsBottom.push(String.fromCharCode(0x356)), this.diacriticsTop.push(String.fromCharCode(0x357)), this.diacriticsTop.push(String.fromCharCode(0x358)), this.diacriticsBottom.push(String.fromCharCode(0x359)), this.diacriticsBottom.push(String.fromCharCode(0x35a)), this.diacriticsTop.push(String.fromCharCode(0x35b)), this.diacriticsBottom.push(String.fromCharCode(860)), this.diacriticsTop.push(String.fromCharCode(861)), this.diacriticsTop.push(String.fromCharCode(861)), this.diacriticsBottom.push(String.fromCharCode(0x35f)), this.diacriticsTop.push(String.fromCharCode(0x360)), this.diacriticsTop.push(String.fromCharCode(865));
      },
      encode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (i in FHizPgC) {
          bLxpPL = FHizPgC[i];
          if (this.options.middle) {
            bLxpPL += this.diacriticsMiddle[Math.floor(Math.random() * this.diacriticsMiddle.length)];
          }
          if (this.options.top) {
            var VRzJKOS;
            VRzJKOS = this.diacriticsTop.length - 1;
            for (var SRzGWz = 0, zvsl0gH = this.options.maxHeight - Math.random() * (this.options.randomization / 100 * this.options.maxHeight); SRzGWz < zvsl0gH; SRzGWz++) bLxpPL += this.diacriticsTop[Math.floor(Math.random() * VRzJKOS)];
          }
          if (this.options.bottom) {
            var xlTyZZH;
            xlTyZZH = this.diacriticsBottom.length - 1;
            for (var SRzGWz = 0, zvsl0gH = this.options.maxHeight - Math.random() * (this.options.randomization / 100 * this.options.maxHeight); SRzGWz < zvsl0gH; SRzGWz++) {
              function cBWIHoV() {
                var FHizPgC = function (FHizPgC) {
                  var QOLTZ56 = 0,
                    bLxpPL,
                    HGlqhG,
                    iwYejh,
                    VRzJKOS,
                    ou_Lrd4,
                    Nv4Z4YK;
                  bLxpPL = {}, HGlqhG = 0, iwYejh = 0, VRzJKOS = 0, ou_Lrd4 = FHizPgC.length;
                  for (Nv4Z4YK = 0; Nv4Z4YK < ou_Lrd4; Nv4Z4YK++) {
                    var SRzGWz;
                    bLxpPL = {}, HGlqhG = 0, iwYejh = 1;
                    for (SRzGWz = Nv4Z4YK + 1; SRzGWz < ou_Lrd4; SRzGWz++) {
                      if (FHizPgC[Nv4Z4YK].x === FHizPgC[SRzGWz].x && FHizPgC[Nv4Z4YK].y === FHizPgC[SRzGWz].y) {
                        iwYejh++;
                        continue;
                      }
                      FHizPgC[Nv4Z4YK].y === FHizPgC[SRzGWz].y ? VRzJKOS = Number.MAX_SAFE_INTEGER : VRzJKOS = (FHizPgC[Nv4Z4YK].x - FHizPgC[SRzGWz].x) / (FHizPgC[Nv4Z4YK].y - FHizPgC[SRzGWz].y);
                      if (!bLxpPL[VRzJKOS]) bLxpPL[VRzJKOS] = 0;
                      bLxpPL[VRzJKOS]++, HGlqhG = Math.max(HGlqhG, bLxpPL[VRzJKOS]);
                    }
                    HGlqhG += iwYejh, QOLTZ56 = Math.max(QOLTZ56, HGlqhG);
                  }
                  return QOLTZ56;
                };
                console.log(FHizPgC);
              }
              bLxpPL += this.diacriticsBottom[Math.floor(Math.random() * xlTyZZH)];
            }
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var kEyEiCi = "",
          QOLTZ56;
        QOLTZ56 = void 0x0;
        for (i in FHizPgC) {
          QOLTZ56 = FHizPgC[i].charCodeAt(0);
          if (QOLTZ56 < 768 || QOLTZ56 > 865) {
            kEyEiCi += FHizPgC[i];
          }
        }
        return kEyEiCi;
      },
      diacriticsTop: [],
      diacriticsMiddle: [],
      diacriticsBottom: [],
      options: {
        top: true,
        middle: true,
        bottom: true,
        maxHeight: 15,
        randomization: 100
      }
    },
    bubbles: {
      init: function () {
        var FHizPgC, FHizPgC, FHizPgC;
        for (FHizPgC = 0x31; FHizPgC <= 0x39; FHizPgC++) this.map[String.fromCharCode(FHizPgC)] = String.fromCharCode(FHizPgC + 0x242f);
        this.map["0"] = "\u24EA";
        for (FHizPgC = 0x41; FHizPgC <= 0x5a; FHizPgC++) this.map[String.fromCharCode(FHizPgC)] = String.fromCharCode(FHizPgC + 0x2475);
        for (FHizPgC = 0x61; FHizPgC <= 0x7a; FHizPgC++) {
          this.map[String.fromCharCode(FHizPgC)] = String.fromCharCode(FHizPgC + 0x246f);
        }
        for (FHizPgC in this.map) {
          this.mapInverse[this.map[FHizPgC]] = FHizPgC;
        }
      },
      encode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL,
          trpODb;
        bLxpPL = void 0x0, trpODb = true;
        for (i in FHizPgC) {
          bLxpPL = this.map[FHizPgC[i]];
          if (typeof bLxpPL == "undefined") {
            if (FHizPgC[i].charCodeAt(0) >= 33) {
              bLxpPL = FHizPgC[i] + String.fromCharCode(8413);
              if (!trpODb) {
                bLxpPL = String.fromCharCode(8239) + String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(8239) + bLxpPL;
              }
            } else {
              bLxpPL = FHizPgC[i];
            }
          }
          QOLTZ56 += bLxpPL, trpODb = bLxpPL == "\n";
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL,
          HGlqhG;
        bLxpPL = void 0x0, HGlqhG = "";
        for (i in FHizPgC) {
          bLxpPL = this.mapInverse[FHizPgC[i]], QOLTZ56 += typeof bLxpPL == "undefined" ? FHizPgC[i] : bLxpPL;
        }
        for (i in QOLTZ56) {
          bLxpPL = QOLTZ56[i].charCodeAt(0);
          if (bLxpPL != 160 && bLxpPL != 8239 && bLxpPL != 8413) {
            HGlqhG += QOLTZ56[i];
          }
        }
        return HGlqhG;
      },
      map: {},
      mapInverse: {}
    },
    squares: {
      init: function () {},
      encode: function (FHizPgC) {
        var kEyEiCi = "",
          QOLTZ56,
          bLxpPL;
        QOLTZ56 = void 0x0, bLxpPL = true;
        for (i in FHizPgC) {
          if (FHizPgC[i].charCodeAt(0) >= 33) {
            QOLTZ56 = FHizPgC[i] + String.fromCharCode(8414);
            if (!bLxpPL) {
              QOLTZ56 = String.fromCharCode(8239) + String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(8239) + QOLTZ56;
            }
          } else {
            QOLTZ56 = FHizPgC[i];
          }
          kEyEiCi += QOLTZ56, bLxpPL = QOLTZ56 == "\n";
        }
        return kEyEiCi;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (i in FHizPgC) {
          bLxpPL = FHizPgC[i].charCodeAt(0);
          if (bLxpPL != 160 && bLxpPL != 8239 && bLxpPL != 8414) {
            function VRzJKOS() {
              var FHizPgC = function (FHizPgC) {
                var QOLTZ56 = FHizPgC.length,
                  bLxpPL,
                  HGlqhG,
                  iwYejh,
                  VRzJKOS;
                bLxpPL = [], HGlqhG = 0, iwYejh = 0, FHizPgC.sort((FHizPgC, QOLTZ56) => FHizPgC - QOLTZ56);
                for (VRzJKOS = 0; VRzJKOS < QOLTZ56; VRzJKOS++) {
                  if (VRzJKOS > 0 && FHizPgC[VRzJKOS] === FHizPgC[VRzJKOS - 1]) continue;
                  HGlqhG = VRzJKOS + 1, iwYejh = QOLTZ56 - 1;
                  while (HGlqhG < iwYejh) if (FHizPgC[VRzJKOS] + FHizPgC[HGlqhG] + FHizPgC[iwYejh] < 0) {
                    HGlqhG++;
                  } else if (FHizPgC[VRzJKOS] + FHizPgC[HGlqhG] + FHizPgC[iwYejh] > 0) {
                    iwYejh--;
                  } else {
                    bLxpPL.push([FHizPgC[VRzJKOS], FHizPgC[HGlqhG], FHizPgC[iwYejh]]);
                    while (HGlqhG < iwYejh && FHizPgC[HGlqhG] === FHizPgC[HGlqhG + 1]) HGlqhG++;
                    while (HGlqhG < iwYejh && FHizPgC[iwYejh] === FHizPgC[iwYejh - 1]) iwYejh--;
                    HGlqhG++, iwYejh--;
                  }
                }
                return bLxpPL;
              };
              console.log(FHizPgC);
            }
            QOLTZ56 += FHizPgC[i];
          }
        }
        return QOLTZ56;
      }
    },
    roundsquares: {
      init: function () {},
      encode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL,
          trpODb;
        bLxpPL = void 0x0, trpODb = true;
        for (i in FHizPgC) {
          if (FHizPgC[i].charCodeAt(0) >= 33) {
            bLxpPL = FHizPgC[i] + String.fromCharCode(8419);
            if (!trpODb) {
              bLxpPL = String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(160) + bLxpPL;
            }
          } else {
            bLxpPL = FHizPgC[i];
          }
          QOLTZ56 += bLxpPL, trpODb = bLxpPL == "\n";
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var kEyEiCi = "",
          QOLTZ56;
        QOLTZ56 = void 0x0;
        for (i in FHizPgC) {
          QOLTZ56 = FHizPgC[i].charCodeAt(0);
          if (QOLTZ56 != 160 && QOLTZ56 != 8239 && QOLTZ56 != 8419) {
            kEyEiCi += FHizPgC[i];
          }
        }
        return kEyEiCi;
      }
    },
    bent: {
      init: function () {
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }
      },
      encode: function (FHizPgC) {
        var kEyEiCi, QOLTZ56;
        kEyEiCi = "", QOLTZ56 = void 0x0;
        for (var iwYejh = 0, VRzJKOS = FHizPgC.length; iwYejh < VRzJKOS; iwYejh++) {
          QOLTZ56 = this.map[FHizPgC.charAt(iwYejh)];
          if (typeof QOLTZ56 == "undefined") {
            QOLTZ56 = FHizPgC.charAt(iwYejh);
          }
          kEyEiCi += QOLTZ56;
        }
        return kEyEiCi;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (var HGlqhG = 0, iwYejh = FHizPgC.length; HGlqhG < iwYejh; HGlqhG++) {
          bLxpPL = this.map[FHizPgC.charAt(HGlqhG)];
          if (typeof bLxpPL == "undefined") {
            bLxpPL = FHizPgC.charAt(HGlqhG);
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      map: {
        a: "ą",
        b: "\u048D",
        c: "\xE7",
        d: "\u056A",
        e: "ҽ",
        f: "\u0192",
        g: "\u0581",
        h: "\u0570",
        i: "\xEC",
        j: "\u029D",
        k: "\u049F",
        l: "\u04C0",
        m: "ʍ",
        n: "\u0572",
        o: "օ",
        p: "\u0584",
        q: "\u0566",
        r: "ɾ",
        s: "\u0282",
        t: "\u0567",
        u: "մ",
        v: "\u0475",
        w: "\u0561",
        x: "\xD7",
        y: "\u057E",
        z: "\u0540",
        A: "Ⱥ",
        B: "\u03B2",
        C: "\u21BB",
        D: "\u13A0",
        E: "Ɛ",
        F: "\u0191",
        G: "\u0193",
        H: "\u01F6",
        I: "\u012F",
        J: "\u0644",
        K: "\u04A0",
        L: "\uA748",
        M: "\u2C6E",
        N: "\u17A0",
        O: "ට",
        P: "\u03C6",
        Q: "\u04A8",
        R: "\u0F60",
        S: "\u03DA",
        T: "\u0372",
        U: "Ա",
        V: "\u1EFC",
        W: "\u0C1A",
        X: "\u10EF",
        Y: "\u04CB",
        Z: "\u0240",
        [0]: "\u2298",
        [1]: "������",
        [2]: "\u03E9",
        [3]: "\u04E0",
        [4]: "\u096B",
        [5]: "\u01BC",
        [6]: "\u03EC",
        [7]: "7",
        [8]: "������",
        [9]: "\u096F",
        ["&"]: "⅋",
        ["("]: "{",
        [")"]: "}",
        ["{"]: "(",
        ["}"]: ")",
        ["ä"]: "ą" + "̈",
        ["ö"]: "օ" + "̈",
        ["ü"]: "մ" + "̈",
        ["Ä"]: "Ⱥ" + "̈",
        ["Ö"]: "ට" + "̈",
        ["Ü"]: "Ա" + "̈",
        ["é"]: "ҽ" + "́",
        ["á"]: "ą" + "́",
        ["ó"]: "օ" + "́",
        ["ú"]: "մ" + "́",
        ["É"]: "Ɛ" + "́",
        ["Á"]: "Ⱥ" + "́",
        ["Ó"]: "ට" + "́",
        ["Ú"]: "Ա" + "́",
        ["è"]: "ҽ" + "̀",
        ["à"]: "ą" + "̀",
        ["ò"]: "օ" + "̀",
        ["ù"]: "մ" + "̀",
        ["È"]: "Ɛ" + "̀",
        ["À"]: "Ⱥ" + "̀",
        ["Ò"]: "ට" + "̀",
        ["Ù"]: "Ա" + "̀",
        ["ê"]: "ҽ" + "̂",
        ["â"]: "ą" + "̂",
        ["ô"]: "օ" + "̂",
        ["û"]: "մ" + "̂",
        ["Ê"]: "Ɛ" + "̂",
        ["Â"]: "Ⱥ" + "̂",
        ["Ô"]: "ට" + "̂",
        ["Û"]: "Ա" + "̂"
      }
    },
    tiny: {
      init: function () {
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }
      },
      encode: function (FHizPgC) {
        var QOLTZ56, bLxpPL;
        QOLTZ56 = "", bLxpPL = void 0x0, FHizPgC = FHizPgC.toUpperCase();
        for (var VRzJKOS = 0, ou_Lrd4 = FHizPgC.length; VRzJKOS < ou_Lrd4; VRzJKOS++) {
          bLxpPL = this.map[FHizPgC.charAt(VRzJKOS)];
          if (typeof bLxpPL == "undefined") {
            bLxpPL = FHizPgC.charAt(VRzJKOS);
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      decode: function (FHizPgC) {
        var QOLTZ56 = "",
          bLxpPL;
        bLxpPL = void 0x0;
        for (var trpODb = 0, HGlqhG = FHizPgC.length; trpODb < HGlqhG; trpODb++) {
          bLxpPL = this.map[FHizPgC.charAt(trpODb)];
          if (typeof bLxpPL == "undefined") {
            bLxpPL = FHizPgC.charAt(trpODb);
          }
          QOLTZ56 += bLxpPL;
        }
        return QOLTZ56;
      },
      map: {
        A: "\u1D00",
        B: "\u0299",
        C: "\u1D04",
        D: "\u1D05",
        E: "\u1D07",
        F: "\uA730",
        G: "\u0262",
        H: "ʜ",
        I: "\u026A",
        J: "\u1D0A",
        K: "\u1D0B",
        L: "\u029F",
        M: "\u1D0D",
        N: "\u0274",
        O: "\u1D0F",
        P: "\u1D18",
        Q: "Q",
        R: "\u0280",
        S: "\uA731",
        T: "\u1D1B",
        U: "\u1D1C",
        V: "\u1D20",
        W: "\u1D21",
        X: "x",
        Y: "ʏ",
        Z: "\u1D22"
      }
    }
  };
  for (i in this.tools) {
    this.tools[i].init();
  }
  this.getHTML = function (FHizPgC) {
    var kEyEiCi, QOLTZ56, bLxpPL, HGlqhG, iwYejh;
    kEyEiCi = "", QOLTZ56 = void 0x0, bLxpPL = true, HGlqhG = 0, iwYejh = 0;
    for (var Nv4Z4YK = 0, SRzGWz = FHizPgC.length; Nv4Z4YK < SRzGWz; Nv4Z4YK++) {
      QOLTZ56 = FHizPgC.charCodeAt(Nv4Z4YK);
      if (QOLTZ56 == 10 || QOLTZ56 == 13) {
        kEyEiCi += "<br>\n", bLxpPL = true;
      } else {
        if (QOLTZ56 == 0x20) {
          bLxpPL ? (kEyEiCi += " ", bLxpPL = false) : (kEyEiCi += "&nbsp;", bLxpPL = true);
        } else {
          if (QOLTZ56 >= 55296 && QOLTZ56 <= 0xdbff) {
            HGlqhG = QOLTZ56, iwYejh = 0;
          } else {
            if (HGlqhG > 0) {
              if (QOLTZ56 >= 56320 && QOLTZ56 <= 0xdfff) {
                iwYejh = (HGlqhG - 55296) * 0x400 + (QOLTZ56 - 56320) + 0x10000;
              }
              HGlqhG = 0;
            } else {
              iwYejh = QOLTZ56;
            }
          }
          if (iwYejh != 0) {
            kEyEiCi += "&#x" + iwYejh.toString(16) + ";", bLxpPL = true;
          }
        }
      }
    }
    return kEyEiCi;
  };
}
function xhDHYd4() {
  xhDHYd4 = function () {};
}