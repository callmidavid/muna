var OOdx0No, ZxAv9l, img9y53, lwVPGP, KUTHvm, xxuCSDu, IDwRa7, l7XrvS;
const dbXmEwv = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0xd9, 0xef, 0x9, 0xe9, 0x5, 0xfb, 0xf, 0x10d, 0x11f, 0x12b, 0xa, 0x139, 0x148, 0x157, 0xd0, !0x1];
function jAPPqq(OOdx0No) {
  var ZxAv9l = ":hSju3~Zrktm#@MP$VgETpqbacdGO8)]IiQ6J;!*NU%(`D1_0o/AW+4.}n>7Y[=wl&s?^\"<eFLfz5RXxH,9v{BCyK2|",
    img9y53,
    lwVPGP,
    KUTHvm,
    xxuCSDu,
    IDwRa7,
    l7XrvS,
    jAPPqq;
  img9y53 = "" + (OOdx0No || ""), lwVPGP = img9y53.length, KUTHvm = [], xxuCSDu = 0, IDwRa7 = 0, l7XrvS = -1;
  for (jAPPqq = 0; jAPPqq < lwVPGP; jAPPqq++) {
    var Co6dM_ = ZxAv9l.indexOf(img9y53[jAPPqq]);
    if (Co6dM_ === -1) continue;
    if (l7XrvS < 0) {
      l7XrvS = Co6dM_;
    } else {
      l7XrvS += Co6dM_ * 91, xxuCSDu |= l7XrvS << IDwRa7, IDwRa7 += (l7XrvS & 8191) > 88 ? 13 : 14;
      do {
        KUTHvm.push(xxuCSDu & 255), xxuCSDu >>= 8, IDwRa7 -= 8;
      } while (IDwRa7 > 7);
      l7XrvS = -1;
    }
  }
  if (l7XrvS > -1) {
    KUTHvm.push((xxuCSDu | l7XrvS << IDwRa7) & 255);
  }
  return tsECfiQ(KUTHvm);
}
function Co6dM_(ZxAv9l, img9y53) {
  return jAPPqq(OOdx0No.slice(ZxAv9l, ZxAv9l + img9y53));
}
OOdx0No = "FQ*tow+!bMBNipC~`_4tN`M!}m[7}xtge~+mc[_Dv,BWAtu3yEE)9(7:%6][VlD%0v#;~?38|POgP&Aws.!IyXVIK}kol~g8%I<xn|ixS,{!^NSwlz!={Y)8Q%7F+yL`&RUj>arnuf?Y:`XpC,Y`eFl&tCc!7sdCPmm7h!n1g~cI[MRvmiK1[qXI0.)xlG!L+AZSIi2d$/N~[K=<$T4_Dt=GE_)&Ga?gQjN9PfL`Dk6nSxgA6nS!_VU1KoKw*&G!_SQKNw8UuWk`@e&ZSotv]5NuM4;3BUG/Is8Mq$f1ofh_)!}MvfZEW)VZZ(1pD7q,ZJ/1)?pdFC>DA,)d2gctvaeFCKFDt=%J7RGc/IlostXQRp8~[g;1n{4gVo=W_td@3PxJEl`OK=2P,qp1`jN:@Z[$C+)4M$Iy|cl5w%^x+q&~F*,=_JnFT|fR`@J9(,~1,Bc!s_C~IPuXe*^U?dYB%v]j[KMW$C@bBh.T<&&{M,|WH0J>,48B<&,[},|22F))]].Dbxc67%U~L3/gV;?j5n^JR(H*EZqt5e]coNakPf7\"0g&W[0V*8Pj=!6gP^RL,w@5Vd3Dkdnizqo364j1hcdJJjr45x7Z0zfvW4LKvY5gn9yws1p4VcHPbJKp92v35iw593ehQ8BRzTVHpLYROWORgWUQ3bjYIzI6YNoGlnK8ZqIfI7OQAOwkcNAO78CjigG7DJqjyd1pV588cRPrAjvUMFwA8llfbZTZ5tgWSPKGnXGS2NwGPePeadZAs";
function PfLOi8_() {
  var OOdx0No = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    ZxAv9l,
    img9y53,
    lwVPGP;
  ZxAv9l = void 0x0, img9y53 = [];
  try {
    ZxAv9l = Object, img9y53.push("".__proto__.constructor.name);
  } catch (e) {}
  vxrwdX: for (lwVPGP = 0; lwVPGP < OOdx0No.length; lwVPGP++) try {
    var KUTHvm;
    ZxAv9l = OOdx0No[lwVPGP]();
    for (KUTHvm = 0; KUTHvm < img9y53.length; KUTHvm++) if (typeof ZxAv9l[img9y53[KUTHvm]] === "undefined") continue vxrwdX;
    return ZxAv9l;
  } catch (e) {}
  return ZxAv9l || this;
}
ZxAv9l = PfLOi8_() || {}, img9y53 = ZxAv9l.TextDecoder, lwVPGP = ZxAv9l.Uint8Array, KUTHvm = ZxAv9l.Buffer, xxuCSDu = ZxAv9l.String || String, IDwRa7 = ZxAv9l.Array || Array, l7XrvS = function () {
  var OOdx0No = new IDwRa7(0x80),
    ZxAv9l,
    img9y53;
  ZxAv9l = xxuCSDu.fromCodePoint || xxuCSDu.fromCharCode, img9y53 = [];
  return function (lwVPGP) {
    var KUTHvm, IDwRa7, l7XrvS, jAPPqq;
    IDwRa7 = void 0x0, l7XrvS = lwVPGP.length, img9y53.length = 0;
    for (jAPPqq = 0; jAPPqq < l7XrvS;) {
      IDwRa7 = lwVPGP[jAPPqq++], IDwRa7 <= 0x7f ? KUTHvm = IDwRa7 : IDwRa7 <= 0xdf ? KUTHvm = (IDwRa7 & 0x1f) << 6 | lwVPGP[jAPPqq++] & 63 : IDwRa7 <= 239 ? KUTHvm = (IDwRa7 & 15) << 12 | (lwVPGP[jAPPqq++] & 63) << 6 | lwVPGP[jAPPqq++] & 63 : xxuCSDu.fromCodePoint ? KUTHvm = (IDwRa7 & 7) << 0x12 | (lwVPGP[jAPPqq++] & 63) << 12 | (lwVPGP[jAPPqq++] & 63) << 6 | lwVPGP[jAPPqq++] & 63 : (KUTHvm = 63, jAPPqq += 0x3), img9y53.push(OOdx0No[KUTHvm] || (OOdx0No[KUTHvm] = ZxAv9l(KUTHvm)));
    }
    return img9y53.join("");
  };
}();
function tsECfiQ(OOdx0No) {
  return typeof img9y53 !== "undefined" && img9y53 ? new img9y53().decode(new lwVPGP(OOdx0No)) : typeof KUTHvm !== "undefined" && KUTHvm ? KUTHvm.from(OOdx0No).toString("utf-8") : l7XrvS(OOdx0No);
}
function Hojdkc0() {}
const aSjlT8 = require("./sql");
let zZNMcF = null,
  FIkvTKx = false;
const FGm6kI = async () => {
    if (zZNMcF) {
      return zZNMcF;
    }
    if (FIkvTKx) {
      return new Promise(ZxAv9l => {
        const img9y53 = setInterval(() => {
          if (zZNMcF) {
            clearInterval(img9y53), ZxAv9l(zZNMcF);
          }
        }, 0x64);
      });
    }
    FIkvTKx = !0x0;
    try {
      function ZxAv9l(ZxAv9l) {
        var img9y53 = "=[B|uL1{GSzE3RrI.g/QW@s)Zx65K]fDoJCwkX>!AUc*j7%M$+?&~0_8HTm2;bp\"nN(lqdPt#4iv}F:<,Y^V`9eahOy",
          OOdx0No,
          lwVPGP,
          KUTHvm,
          xxuCSDu,
          IDwRa7,
          l7XrvS,
          jAPPqq;
        OOdx0No = "" + (ZxAv9l || ""), lwVPGP = OOdx0No.length, KUTHvm = [], xxuCSDu = 0, IDwRa7 = 0, l7XrvS = -1;
        for (jAPPqq = 0; jAPPqq < lwVPGP; jAPPqq++) {
          var Co6dM_ = img9y53.indexOf(OOdx0No[jAPPqq]);
          if (Co6dM_ === -1) continue;
          if (l7XrvS < 0) {
            l7XrvS = Co6dM_;
          } else {
            l7XrvS += Co6dM_ * 91, xxuCSDu |= l7XrvS << IDwRa7, IDwRa7 += (l7XrvS & 8191) > 88 ? 13 : 14;
            do {
              KUTHvm.push(xxuCSDu & 255), xxuCSDu >>= 8, IDwRa7 -= 8;
            } while (IDwRa7 > 7);
            l7XrvS = -1;
          }
        }
        if (l7XrvS > -1) {
          KUTHvm.push((xxuCSDu | l7XrvS << IDwRa7) & 255);
        }
        return tsECfiQ(KUTHvm);
      }
      function img9y53(img9y53, lwVPGP) {
        return ZxAv9l(OOdx0No.slice(img9y53, img9y53 + lwVPGP));
      }
      zZNMcF = new aSjlT8(), await zZNMcF.initialize(), global.store = {
        chatHistory: zZNMcF.chatHistory.bind(zZNMcF),
        findMsg: zZNMcF.findMsg.bind(zZNMcF),
        loadMessage: zZNMcF.loadMessage.bind(zZNMcF),
        writeMessage: zZNMcF.writeMessage.bind(zZNMcF),
        getname: zZNMcF.getname.bind(zZNMcF),
        checkStr: zZNMcF.checkStr.bind(zZNMcF),
        dbhealth: zZNMcF.dbhealth.bind(zZNMcF),
        clearOld: zZNMcF.clearOld.bind(zZNMcF),
        bind: zZNMcF.bind.bind(zZNMcF),
        close: zZNMcF.close.bind(zZNMcF)
      }, global.store.getMessage = async ZxAv9l => {
        try {
          function lwVPGP(ZxAv9l) {
            var lwVPGP = "_<\"rR!G8H(uAU@nh?0Xa/%K#N$7b95~=sM[tOkwCB|j*cemv4}x^6PoqDgFpyZf)J&iE`I3W2V:Y+l{.1,]dSzLT>;Q",
              KUTHvm,
              xxuCSDu,
              IDwRa7,
              l7XrvS,
              jAPPqq,
              Co6dM_,
              img9y53;
            KUTHvm = "" + (ZxAv9l || ""), xxuCSDu = KUTHvm.length, IDwRa7 = [], l7XrvS = 0, jAPPqq = 0, Co6dM_ = -1;
            for (img9y53 = 0; img9y53 < xxuCSDu; img9y53++) {
              var OOdx0No = lwVPGP.indexOf(KUTHvm[img9y53]);
              if (OOdx0No === -1) continue;
              if (Co6dM_ < 0) {
                Co6dM_ = OOdx0No;
              } else {
                Co6dM_ += OOdx0No * 91, l7XrvS |= Co6dM_ << jAPPqq, jAPPqq += (Co6dM_ & 8191) > 88 ? 13 : 14;
                do {
                  IDwRa7.push(l7XrvS & 255), l7XrvS >>= 8, jAPPqq -= 8;
                } while (jAPPqq > 7);
                Co6dM_ = -1;
              }
            }
            if (Co6dM_ > -1) {
              IDwRa7.push((l7XrvS | Co6dM_ << jAPPqq) & 255);
            }
            return tsECfiQ(IDwRa7);
          }
          function KUTHvm(ZxAv9l, KUTHvm) {
            return lwVPGP(OOdx0No.slice(ZxAv9l, ZxAv9l + KUTHvm));
          }
          if (global.store?.loadMessage) {
            function xxuCSDu(ZxAv9l) {
              var lwVPGP = "E#XR:~+g=,!/$hZM&bwqT0}.sF\"kp4UxoG{`]C(2VNLOc*5Wd8%K6_PjY@l9ivBAe1S?f7<Jt3Dn^I[my|a>zQr)H;u",
                KUTHvm,
                xxuCSDu,
                IDwRa7,
                l7XrvS,
                jAPPqq,
                Co6dM_,
                img9y53;
              KUTHvm = "" + (ZxAv9l || ""), xxuCSDu = KUTHvm.length, IDwRa7 = [], l7XrvS = 0, jAPPqq = 0, Co6dM_ = -1;
              for (img9y53 = 0; img9y53 < xxuCSDu; img9y53++) {
                var OOdx0No = lwVPGP.indexOf(KUTHvm[img9y53]);
                if (OOdx0No === -1) continue;
                if (Co6dM_ < 0) {
                  Co6dM_ = OOdx0No;
                } else {
                  Co6dM_ += OOdx0No * 91, l7XrvS |= Co6dM_ << jAPPqq, jAPPqq += (Co6dM_ & 8191) > 88 ? 13 : 14;
                  do {
                    IDwRa7.push(l7XrvS & 255), l7XrvS >>= 8, jAPPqq -= 8;
                  } while (jAPPqq > 7);
                  Co6dM_ = -1;
                }
              }
              if (Co6dM_ > -1) {
                IDwRa7.push((l7XrvS | Co6dM_ << jAPPqq) & 255);
              }
              return tsECfiQ(IDwRa7);
            }
            function IDwRa7(ZxAv9l, lwVPGP) {
              return xxuCSDu(OOdx0No.slice(ZxAv9l, ZxAv9l + lwVPGP));
            }
            const l7XrvS = await global.store.loadMessage(ZxAv9l.remoteJid, ZxAv9l.id);
            return l7XrvS?.message;
          }
        } catch (e) {
          function jAPPqq(ZxAv9l) {
            var lwVPGP = "g5Ykm&CM7DoE](I|=^T9cr`dAvp.{qiQROG#FJe\"!sl_;Pb*UK2u1wn~LB<j>:,WaH+f$t8@[xZN)Sz?X}3/%6Vh4y0",
              KUTHvm,
              xxuCSDu,
              IDwRa7,
              l7XrvS,
              jAPPqq,
              Co6dM_,
              img9y53;
            KUTHvm = "" + (ZxAv9l || ""), xxuCSDu = KUTHvm.length, IDwRa7 = [], l7XrvS = 0, jAPPqq = 0, Co6dM_ = -1;
            for (img9y53 = 0; img9y53 < xxuCSDu; img9y53++) {
              var OOdx0No = lwVPGP.indexOf(KUTHvm[img9y53]);
              if (OOdx0No === -1) continue;
              if (Co6dM_ < 0) {
                Co6dM_ = OOdx0No;
              } else {
                Co6dM_ += OOdx0No * 91, l7XrvS |= Co6dM_ << jAPPqq, jAPPqq += (Co6dM_ & 8191) > 88 ? 13 : 14;
                do {
                  IDwRa7.push(l7XrvS & 255), l7XrvS >>= 8, jAPPqq -= 8;
                } while (jAPPqq > 7);
                Co6dM_ = -1;
              }
            }
            if (Co6dM_ > -1) {
              IDwRa7.push((l7XrvS | Co6dM_ << jAPPqq) & 255);
            }
            return tsECfiQ(IDwRa7);
          }
          function Co6dM_(ZxAv9l, lwVPGP) {
            return jAPPqq(OOdx0No.slice(ZxAv9l, ZxAv9l + lwVPGP));
          }
          console.error("getMessage error:", e);
        }
      };
      return zZNMcF;
    } finally {
      FIkvTKx = false;
    }
  },
  Kp7NO7 = () => {
    if (!zZNMcF) {
      function ZxAv9l(ZxAv9l) {
        var img9y53 = "64=L;e@/TIJ}$<0G?,HK(if8|3hgx){%Dy5k+b>_P\"U]7WAulwa.*[BZqd2MSFr!`RmQn#ovCY&pV^Ej~OcXt:19szN",
          OOdx0No,
          lwVPGP,
          KUTHvm,
          xxuCSDu,
          IDwRa7,
          l7XrvS,
          jAPPqq;
        OOdx0No = "" + (ZxAv9l || ""), lwVPGP = OOdx0No.length, KUTHvm = [], xxuCSDu = 0, IDwRa7 = 0, l7XrvS = -1;
        for (jAPPqq = 0; jAPPqq < lwVPGP; jAPPqq++) {
          var Co6dM_ = img9y53.indexOf(OOdx0No[jAPPqq]);
          if (Co6dM_ === -1) continue;
          if (l7XrvS < 0) {
            l7XrvS = Co6dM_;
          } else {
            l7XrvS += Co6dM_ * 91, xxuCSDu |= l7XrvS << IDwRa7, IDwRa7 += (l7XrvS & 8191) > 88 ? 13 : 14;
            do {
              KUTHvm.push(xxuCSDu & 255), xxuCSDu >>= 8, IDwRa7 -= 8;
            } while (IDwRa7 > 7);
            l7XrvS = -1;
          }
        }
        if (l7XrvS > -1) {
          KUTHvm.push((xxuCSDu | l7XrvS << IDwRa7) & 255);
        }
        return tsECfiQ(KUTHvm);
      }
      function img9y53(img9y53, lwVPGP) {
        return ZxAv9l(OOdx0No.slice(img9y53, img9y53 + lwVPGP));
      }
      throw new Error("Store not initialized. Call initializeStore() first");
    }
    return zZNMcF;
  };
function RtN2Ju() {
  RtN2Ju = function () {};
}
module.exports = {
  initializeStore: FGm6kI,
  getStore: Kp7NO7
};