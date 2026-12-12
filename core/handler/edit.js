var igGhEA, TY9FGMC, bohLpT, EhG_tOv, Vr1URE, zDViEZz, lVZ48E, Mq6hEc, kYalks, VEEDTfi;
const _BHfWC = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x4, null, 0x9, 0x169, 0x18e, 0x19d, 0x13, 0xb, 0xa, 0x5, "id", 0x260, 0xf, 0x10, 0x12, 0x484, 0x4b8, 0x48a, "@"];
function AsialE8(igGhEA) {
  var TY9FGMC = ")^%S}tXH2*M+NdQk(oFq[,5BuYlU]VK><ZOh|3#`mG4_sJ=aRCwz8Dr?\"T1ic;{x:Af!p0jb~eyvIW9E.6g7&$@/PLn",
    bohLpT,
    EhG_tOv,
    Vr1URE,
    zDViEZz,
    lVZ48E,
    Mq6hEc,
    kYalks;
  bohLpT = "" + (igGhEA || ""), EhG_tOv = bohLpT.length, Vr1URE = [], zDViEZz = 0, lVZ48E = 0, Mq6hEc = -1;
  for (kYalks = 0; kYalks < EhG_tOv; kYalks++) {
    var VEEDTfi = TY9FGMC.indexOf(bohLpT[kYalks]);
    if (VEEDTfi === -1) continue;
    if (Mq6hEc < 0) {
      Mq6hEc = VEEDTfi;
    } else {
      Mq6hEc += VEEDTfi * 91, zDViEZz |= Mq6hEc << lVZ48E, lVZ48E += (Mq6hEc & 8191) > 88 ? 13 : 14;
      do {
        Vr1URE.push(zDViEZz & 255), zDViEZz >>= 8, lVZ48E -= 8;
      } while (lVZ48E > 7);
      Mq6hEc = -1;
    }
  }
  if (Mq6hEc > -1) {
    Vr1URE.push((zDViEZz | Mq6hEc << lVZ48E) & 255);
  }
  return c5lZ3vI(Vr1URE);
}
function AHe49t(TY9FGMC, bohLpT) {
  return AsialE8(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
}
igGhEA = "*S68z*xqeA<pXdIl#;X]moL.vlbn)0,?nqO/u(RE+$je2,asSx>_aE.oqjFx8my[GaAP4|&z/,gC%r)Z]F=fwaC](S*)=7t[ss3Ah*e%Rfb?9.0,Sirh_zQJVd%42;!\"wXoMlP;)M`A=7s46a}EtWa$~>DLul!Zfz#>W6[%=18WC)M.5zJh:eyAMG%!W\"yA`W,^BwJ+llJWdQ;tp}!<Y4Xwuxj_..N:\"j~}#t;Kcuoe[!#A5tehFXx|z?GgPOyxA8sI6utDp(T7Z_z|AfDM78L2A23__<eZ9=K+o?z?p?*<#x&G7v~hzPDWGAK@U?5n6Qa,LAIB47a@hAV#>zD$.#4v~kN]a5{<L]+^i7yM`yU7`s}{4n)cDEYWd$x6w~_E4oVGQyyK`0Q~x78oAx\"Mc@9lEB$=JWXVD#+E|<lFa|fSoW4Ay)WIkHo#;P}ft[kDQZY+m3alW~A=g4A:m8F#e)ZhldMLyN>?$hWz3*%!GsFE_Mu_k(O=3VtThwBleF]bqj~PPE(H[qq+q,2[b_Q(rZ7GJ`,kJ&_gnL^!j>QDZZ><9r[{+Tl=W;(;^b<tOD?y,ITSH9AF#^PU,Z9AF#^P1/g[_|0!A%v&67N`7Ld>w2zVr;SKZ2:>N`=xHeq993A+;sc?,YtNj/a{V=ox[j2j6DDs#v6S)8s8K6toa2LKQ3e:Mj3}X/(v1g~st,q&6Vo{Np7#_E~euM(_|l1^:NN5tCzYzi[)I1GfSH0ZYf]sms8$_!=8A)8:;|(J/f]hG~8r3{(ULGH6GA/p7GvOzoyfet!{r$~W3j^;|y2dv1zoyfet!{r$~W3j^;|y2dv1zoyfet!{r$~ti*~^XJeTc_^B[jf,S|c1T/z1=y>VB~Nr$~W3j^;|b3!T}b~9y5~^XJeTc_^B[jf,S|!l5MWoL^iK[j2jG8MMbl(yGo&1Uy;X/!uI7M2*j))PaI_o^>QchDpSWwyQ<a_%}A.g3j8L3oAF#AtJ/8&X5uF\"<Xk3AH\"L/{_U4??!/(#mZ30p,oLHaN:dbks1L>C7xXS,HQ_jHdt/0z*y:}50[RgCV0WI1ISN\".GGA~7Z37[5j<vO&~3a6nqWQ7Iw`SrjyOB8Ljv^j)ocq%bl_/mntm(jkQEzP/$2,DC`>f?gM%y6\"Y*SjRbDPoEE@4/MM&KAcQ/+KTZyo8puL$H2+`OIN^Y?JJvW=cW`aP4xWYvLo(M=pOV>\"VV)cK!!n{j`Sc)vvgNE|#kH@W:u5LK&hXt2J/P@/WHwuakUo(4ro+IH@67*o/#NrN!JKjM%\"u:YOeJKjM%\"woc3pn[@XC$h@v|b7n:7},uc)~4bhTp|W_.`qH7C>UyyhxfaByqVZsba6qPwDjbH7PqBEXsx2l00xtKpTD4Csjm0SbYPsjg0c14B6mHeDsscm2U1ZA14WWFQeJQncCDzqRBzkw9VYsHITKBFYPLY2CE72TYP1ubD5cW5Kr22jiLB8Cz09";
function oeoXgAx() {
  var igGhEA = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    TY9FGMC,
    bohLpT,
    EhG_tOv;
  TY9FGMC = void 0x0, bohLpT = [];
  try {
    TY9FGMC = Object, bohLpT.push("".__proto__.constructor.name);
  } catch (e) {}
  MhZDdKh: for (EhG_tOv = 0; EhG_tOv < igGhEA.length; EhG_tOv++) try {
    var Vr1URE;
    TY9FGMC = igGhEA[EhG_tOv]();
    for (Vr1URE = 0; Vr1URE < bohLpT.length; Vr1URE++) if (typeof TY9FGMC[bohLpT[Vr1URE]] === "undefined") continue MhZDdKh;
    return TY9FGMC;
  } catch (e) {}
  return TY9FGMC || this;
}
TY9FGMC = oeoXgAx() || {}, bohLpT = TY9FGMC.TextDecoder, EhG_tOv = TY9FGMC.Uint8Array, Vr1URE = TY9FGMC.Buffer, zDViEZz = TY9FGMC.String || String, lVZ48E = TY9FGMC.Array || Array, Mq6hEc = function () {
  var igGhEA = new lVZ48E(0x80),
    TY9FGMC,
    bohLpT;
  TY9FGMC = zDViEZz.fromCodePoint || zDViEZz.fromCharCode, bohLpT = [];
  return function (EhG_tOv) {
    var Vr1URE, lVZ48E, Mq6hEc, kYalks;
    lVZ48E = void 0x0, Mq6hEc = EhG_tOv.length, bohLpT.length = 0;
    for (kYalks = 0; kYalks < Mq6hEc;) {
      lVZ48E = EhG_tOv[kYalks++], lVZ48E <= 0x7f ? Vr1URE = lVZ48E : lVZ48E <= 0xdf ? Vr1URE = (lVZ48E & 0x1f) << 6 | EhG_tOv[kYalks++] & 63 : lVZ48E <= 0xef ? Vr1URE = (lVZ48E & 15) << 12 | (EhG_tOv[kYalks++] & 63) << 6 | EhG_tOv[kYalks++] & 63 : zDViEZz.fromCodePoint ? Vr1URE = (lVZ48E & 7) << 18 | (EhG_tOv[kYalks++] & 63) << 12 | (EhG_tOv[kYalks++] & 63) << 6 | EhG_tOv[kYalks++] & 63 : (Vr1URE = 63, kYalks += 0x3), bohLpT.push(igGhEA[Vr1URE] || (igGhEA[Vr1URE] = TY9FGMC(Vr1URE)));
    }
    return bohLpT.join("");
  };
}();
function c5lZ3vI(igGhEA) {
  return typeof bohLpT !== "undefined" && bohLpT ? new bohLpT().decode(new EhG_tOv(igGhEA)) : typeof Vr1URE !== "undefined" && Vr1URE ? Vr1URE.from(igGhEA).toString("utf-8") : Mq6hEc(igGhEA);
}
function bEIYCIh() {}
kYalks = Object.create(null), VEEDTfi = void 0x0;
function mqMtzYG(TY9FGMC, bohLpT, EhG_tOv, Vr1URE = {}, zDViEZz, lVZ48E, Mq6hEc, AsialE8) {
  if (!lVZ48E) {
    lVZ48E = function (TY9FGMC, bohLpT) {
      return zDViEZz(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
    };
  }
  if (!zDViEZz) {
    zDViEZz = function (TY9FGMC) {
      var bohLpT = "Kue3VzXA)tLk?&;gI=<461ElCj9n\"#!8`BNW/S:roi>^p_Rw]xDQPyFfTH%vJ}asm.ZY7O(Gc~*+U,$hM[|d5b2{@0q",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        lVZ48E,
        Mq6hEc,
        AsialE8,
        AHe49t;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, AsialE8 = -1;
      for (AHe49t = 0; AHe49t < Vr1URE; AHe49t++) {
        var oeoXgAx = bohLpT.indexOf(EhG_tOv[AHe49t]);
        if (oeoXgAx === -1) continue;
        if (AsialE8 < 0) {
          AsialE8 = oeoXgAx;
        } else {
          AsialE8 += oeoXgAx * 91, lVZ48E |= AsialE8 << Mq6hEc, Mq6hEc += (AsialE8 & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
          } while (Mq6hEc > 7);
          AsialE8 = -1;
        }
      }
      if (AsialE8 > -1) {
        zDViEZz.push((lVZ48E | AsialE8 << Mq6hEc) & 255);
      }
      return c5lZ3vI(zDViEZz);
    };
  }
  Mq6hEc = void 0x0, AsialE8 = {
    kwCDqn: function (TY9FGMC, bohLpT) {
      if (!bohLpT) {
        bohLpT = function (bohLpT, EhG_tOv) {
          return TY9FGMC(igGhEA.slice(bohLpT, bohLpT + EhG_tOv));
        };
      }
      if (!TY9FGMC) {
        TY9FGMC = function (TY9FGMC) {
          var bohLpT = "CdZ>[=u2,DWt&IE%obGfF!l:V\"ek9XxHKm?4#yrSPLqA*`]c)~6;_R37|jhJ./iap^OTYs$zw@8<QM0}vN(n+Ug1{B5",
            EhG_tOv,
            Vr1URE,
            zDViEZz,
            lVZ48E,
            Mq6hEc,
            AsialE8,
            AHe49t;
          EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, AsialE8 = -1;
          for (AHe49t = 0; AHe49t < Vr1URE; AHe49t++) {
            var oeoXgAx = bohLpT.indexOf(EhG_tOv[AHe49t]);
            if (oeoXgAx === -1) continue;
            if (AsialE8 < 0) {
              AsialE8 = oeoXgAx;
            } else {
              AsialE8 += oeoXgAx * 91, lVZ48E |= AsialE8 << Mq6hEc, Mq6hEc += (AsialE8 & 8191) > 88 ? 13 : 14;
              do {
                zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
              } while (Mq6hEc > 7);
              AsialE8 = -1;
            }
          }
          if (AsialE8 > -1) {
            zDViEZz.push((lVZ48E | AsialE8 << Mq6hEc) & 255);
          }
          return c5lZ3vI(zDViEZz);
        };
      }
      var [EhG_tOv] = VEEDTfi;
      const Vr1URE = lTphXz7.get(EhG_tOv),
        zDViEZz = Date.now();
      if (!Vr1URE || zDViEZz - Vr1URE > 0x1388) {
        function lVZ48E(TY9FGMC) {
          var bohLpT = "h|=8F0nCZAl$]5_J[RS69+O!^.,v@rw{zptL(m)cG%x?X>uM*QeN;Yd}`i:Vqj/PbKkWUBI~y3&<7\"#2sTEgfD1oH4a",
            EhG_tOv,
            Vr1URE,
            zDViEZz,
            lVZ48E,
            Mq6hEc,
            AsialE8,
            AHe49t;
          EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, AsialE8 = -1;
          for (AHe49t = 0; AHe49t < Vr1URE; AHe49t++) {
            var oeoXgAx = bohLpT.indexOf(EhG_tOv[AHe49t]);
            if (oeoXgAx === -1) continue;
            if (AsialE8 < 0) {
              AsialE8 = oeoXgAx;
            } else {
              AsialE8 += oeoXgAx * 91, lVZ48E |= AsialE8 << Mq6hEc, Mq6hEc += (AsialE8 & 8191) > 88 ? 13 : 14;
              do {
                zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
              } while (Mq6hEc > 7);
              AsialE8 = -1;
            }
          }
          if (AsialE8 > -1) {
            zDViEZz.push((lVZ48E | AsialE8 << Mq6hEc) & 255);
          }
          return c5lZ3vI(zDViEZz);
        }
        function Mq6hEc(TY9FGMC, bohLpT) {
          return lVZ48E(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
        }
        lTphXz7.set(EhG_tOv, zDViEZz);
        return !0x0;
      }
      return !0x1;
    }
  };
  if (bohLpT === "t2hlWBCpva") {
    VEEDTfi = [];
  }
  if (bohLpT === "WLC1hF5P0s") {
    function AHe49t(TY9FGMC) {
      var bohLpT = "T;]e|MI.9X+1ancs3(tV?w#GS^bW[FmB_u\"}*/Jxf%NdQCgkHL{jDvp8<OE>:Z5~lUz@YA`=)4!&ry,$R6iqo2h07PK",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        lVZ48E,
        Mq6hEc,
        AsialE8,
        AHe49t;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, AsialE8 = -1;
      for (AHe49t = 0; AHe49t < Vr1URE; AHe49t++) {
        var oeoXgAx = bohLpT.indexOf(EhG_tOv[AHe49t]);
        if (oeoXgAx === -1) continue;
        if (AsialE8 < 0) {
          AsialE8 = oeoXgAx;
        } else {
          AsialE8 += oeoXgAx * 91, lVZ48E |= AsialE8 << Mq6hEc, Mq6hEc += (AsialE8 & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
          } while (Mq6hEc > 7);
          AsialE8 = -1;
        }
      }
      if (AsialE8 > -1) {
        zDViEZz.push((lVZ48E | AsialE8 << Mq6hEc) & 255);
      }
      return c5lZ3vI(zDViEZz);
    }
    function oeoXgAx(TY9FGMC, bohLpT) {
      return AHe49t(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
    }
    function mqMtzYG() {
      var TY9FGMC = function (TY9FGMC) {
        this.capacity = TY9FGMC, this.length = 0, this.map = {}, this.head = null, this.tail = null;
      };
      TY9FGMC.prototype.get = function (TY9FGMC) {
        var bohLpT = this.map[TY9FGMC];
        return bohLpT ? (this.remove(bohLpT), this.insert(bohLpT.key, bohLpT.val), bohLpT.val) : -1;
      }, TY9FGMC.prototype.put = function (TY9FGMC, bohLpT) {
        this.map[TY9FGMC] ? (this.remove(this.map[TY9FGMC]), this.insert(TY9FGMC, bohLpT)) : this.length === this.capacity ? (this.remove(this.head), this.insert(TY9FGMC, bohLpT)) : (this.insert(TY9FGMC, bohLpT), this.length++);
      }, TY9FGMC.prototype.remove = function (TY9FGMC) {
        var bohLpT = TY9FGMC.prev,
          EhG_tOv;
        EhG_tOv = TY9FGMC.next;
        if (EhG_tOv) EhG_tOv.prev = bohLpT;
        if (bohLpT) bohLpT.next = EhG_tOv;
        if (this.head === TY9FGMC) this.head = EhG_tOv;
        if (this.tail === TY9FGMC) this.tail = bohLpT;
        delete this.map[TY9FGMC.key];
      }, TY9FGMC.prototype.insert = function (TY9FGMC, bohLpT) {
        var EhG_tOv = new List(TY9FGMC, bohLpT);
        !this.tail ? (this.tail = EhG_tOv, this.head = EhG_tOv) : (this.tail.next = EhG_tOv, EhG_tOv.prev = this.tail, this.tail = EhG_tOv), this.map[TY9FGMC] = EhG_tOv;
      }, console.log(TY9FGMC);
    }
    function yfmUtQ() {
      var bohLpT = function (...bohLpT) {
          VEEDTfi = bohLpT;
          return AsialE8[TY9FGMC].apply(this);
        },
        EhG_tOv;
      EhG_tOv = Vr1URE[TY9FGMC];
      if (EhG_tOv) {
        e11lP_(bohLpT, EhG_tOv);
      }
      return bohLpT;
    }
    Mq6hEc = kYalks[TY9FGMC] || (kYalks[TY9FGMC] = yfmUtQ());
  } else {
    Mq6hEc = AsialE8[TY9FGMC]();
  }
  if (EhG_tOv === "IyQrLWAhYN") {
    function chqVkZ(TY9FGMC) {
      var bohLpT = "/A}[1g9M$bNH+BQo7w3XJS~4.5`x2|k!=rmWL^;lEcid@C0KY6e&?D_>hO)j8<UZIy(,Vns%at]R*:#fvuzFq{TGpP\"",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        lVZ48E,
        Mq6hEc,
        AsialE8,
        AHe49t;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, AsialE8 = -1;
      for (AHe49t = 0; AHe49t < Vr1URE; AHe49t++) {
        var oeoXgAx = bohLpT.indexOf(EhG_tOv[AHe49t]);
        if (oeoXgAx === -1) continue;
        if (AsialE8 < 0) {
          AsialE8 = oeoXgAx;
        } else {
          AsialE8 += oeoXgAx * 91, lVZ48E |= AsialE8 << Mq6hEc, Mq6hEc += (AsialE8 & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
          } while (Mq6hEc > 7);
          AsialE8 = -1;
        }
      }
      if (AsialE8 > -1) {
        zDViEZz.push((lVZ48E | AsialE8 << Mq6hEc) & 255);
      }
      return c5lZ3vI(zDViEZz);
    }
    function hLzlrT(TY9FGMC, bohLpT) {
      return chqVkZ(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
    }
    return {
      q3TYpYAV1T: Mq6hEc
    };
  } else {
    return Mq6hEc;
  }
}
function e11lP_() {}
const lTphXz7 = new Map(),
  {
    toBoolean: yfmUtQ
  } = require("../func");
function chqVkZ(TY9FGMC, bohLpT, EhG_tOv) {
  if (!EhG_tOv) {
    EhG_tOv = function (TY9FGMC, EhG_tOv) {
      return bohLpT(igGhEA.slice(TY9FGMC, TY9FGMC + EhG_tOv));
    };
  }
  if (!bohLpT) {
    bohLpT = function (TY9FGMC) {
      var bohLpT = "ukLaf+)GF[3$NDo7X>p&.0VMU6Ee5~n2x|@;4TOQw8WdbtJK}\"(mrqgjRvB9`/ZC_]y={PI1!#H,lsch?Yi<Sz*^A:%",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        igGhEA,
        lVZ48E,
        Mq6hEc,
        kYalks;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], igGhEA = 0, lVZ48E = 0, Mq6hEc = -1;
      for (kYalks = 0; kYalks < Vr1URE; kYalks++) {
        var VEEDTfi = bohLpT.indexOf(EhG_tOv[kYalks]);
        if (VEEDTfi === -1) continue;
        if (Mq6hEc < 0) {
          Mq6hEc = VEEDTfi;
        } else {
          Mq6hEc += VEEDTfi * 91, igGhEA |= Mq6hEc << lVZ48E, lVZ48E += (Mq6hEc & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(igGhEA & 255), igGhEA >>= 8, lVZ48E -= 8;
          } while (lVZ48E > 7);
          Mq6hEc = -1;
        }
      }
      if (Mq6hEc > -1) {
        zDViEZz.push((igGhEA | Mq6hEc << lVZ48E) & 255);
      }
      return c5lZ3vI(zDViEZz);
    };
  }
  const Vr1URE = ["ᆫ *CONNECTED* ᄀ", " ᆫ *CONNECTED* ᄀ "],
    zDViEZz = TY9FGMC.message?.conversation || TY9FGMC.message?.extendedTextMessage?.text || TY9FGMC.message?.protocolMessage?.editedMessage?.conversation || TY9FGMC.message?.protocolMessage?.editedMessage?.extendedTextMessage?.text || "";
  return Vr1URE.some(TY9FGMC => {
    function bohLpT(TY9FGMC) {
      var bohLpT = ":DWL02OIV9^ugbapiC$;`X]{+(Km.!yzq@?k>/834B5d}fnxeE*FcGtA|SP,JN7HY&Mov=ZU<l~16s#)_wQh[T%rRj\"",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        igGhEA,
        lVZ48E,
        Mq6hEc,
        kYalks;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], igGhEA = 0, lVZ48E = 0, Mq6hEc = -1;
      for (kYalks = 0; kYalks < Vr1URE; kYalks++) {
        var VEEDTfi = bohLpT.indexOf(EhG_tOv[kYalks]);
        if (VEEDTfi === -1) continue;
        if (Mq6hEc < 0) {
          Mq6hEc = VEEDTfi;
        } else {
          Mq6hEc += VEEDTfi * 91, igGhEA |= Mq6hEc << lVZ48E, lVZ48E += (Mq6hEc & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(igGhEA & 255), igGhEA >>= 8, lVZ48E -= 8;
          } while (lVZ48E > 7);
          Mq6hEc = -1;
        }
      }
      if (Mq6hEc > -1) {
        zDViEZz.push((igGhEA | Mq6hEc << lVZ48E) & 255);
      }
      return c5lZ3vI(zDViEZz);
    }
    function EhG_tOv(TY9FGMC, EhG_tOv) {
      return bohLpT(igGhEA.slice(TY9FGMC, TY9FGMC + EhG_tOv));
    }
    return zDViEZz.includes(TY9FGMC);
  });
}
const hLzlrT = async (TY9FGMC, bohLpT, EhG_tOv, Vr1URE, zDViEZz) => {
  try {
    function lVZ48E(TY9FGMC) {
      var bohLpT = "!0,yQ7l2d#g:HvjAG]4J&5~uo18r^39};kW+@OSemhaN{sUKMb?V|.)$Bw_Yx=[(F>`pcz6PDItfi\"EXL/nZCq<%R*T",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        lVZ48E,
        Mq6hEc,
        kYalks,
        AsialE8;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
      for (AsialE8 = 0; AsialE8 < Vr1URE; AsialE8++) {
        var AHe49t = bohLpT.indexOf(EhG_tOv[AsialE8]);
        if (AHe49t === -1) continue;
        if (kYalks < 0) {
          kYalks = AHe49t;
        } else {
          kYalks += AHe49t * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
          } while (Mq6hEc > 7);
          kYalks = -1;
        }
      }
      if (kYalks > -1) {
        zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
      }
      return c5lZ3vI(zDViEZz);
    }
    function Mq6hEc(TY9FGMC, bohLpT) {
      return lVZ48E(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
    }
    const kYalks = TY9FGMC.message.protocolMessage.editedMessage,
      AsialE8 = TY9FGMC.message.protocolMessage.key;
    if (chqVkZ(TY9FGMC)) {
      return;
    }
    let AHe49t = null;
    try {
      AHe49t = await EhG_tOv.findMsg(AsialE8.id);
    } catch {}
    if (!AHe49t) {
      function oeoXgAx(TY9FGMC) {
        var bohLpT = "q+08PsJ`?en4k\"a_6WTzmo&NbFBXvuGH1c/<7.UYw5C,3#t;rAh>E@yfiRVxQg|~l*K^ZL![d9]}I(2jO={p)%:$DSM",
          EhG_tOv,
          Vr1URE,
          zDViEZz,
          lVZ48E,
          Mq6hEc,
          kYalks,
          AsialE8;
        EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
        for (AsialE8 = 0; AsialE8 < Vr1URE; AsialE8++) {
          var AHe49t = bohLpT.indexOf(EhG_tOv[AsialE8]);
          if (AHe49t === -1) continue;
          if (kYalks < 0) {
            kYalks = AHe49t;
          } else {
            kYalks += AHe49t * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
            do {
              zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
            } while (Mq6hEc > 7);
            kYalks = -1;
          }
        }
        if (kYalks > -1) {
          zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
        }
        return c5lZ3vI(zDViEZz);
      }
      function bEIYCIh(TY9FGMC, bohLpT) {
        return oeoXgAx(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
      }
      const e11lP_ = await EhG_tOv.chatHistory(AsialE8.remoteJid, 10),
        lTphXz7 = e11lP_.find(TY9FGMC => {
          return JSON.parse(TY9FGMC.message).key.id === AsialE8.id;
        });
      if (lTphXz7) {
        function hLzlrT(TY9FGMC) {
          var bohLpT = "[Np/ZxyS8u@AdCs^WP})HwjR;BqQUY?9EJ3{DeV0&n(2X=$.t`,a>m|vi5%Tb*6#:+_IOlcrog7!k<~zF\"h1GfML]4K",
            EhG_tOv,
            Vr1URE,
            zDViEZz,
            lVZ48E,
            Mq6hEc,
            kYalks,
            AsialE8;
          EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
          for (AsialE8 = 0; AsialE8 < Vr1URE; AsialE8++) {
            var AHe49t = bohLpT.indexOf(EhG_tOv[AsialE8]);
            if (AHe49t === -1) continue;
            if (kYalks < 0) {
              kYalks = AHe49t;
            } else {
              kYalks += AHe49t * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
              do {
                zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
              } while (Mq6hEc > 7);
              kYalks = -1;
            }
          }
          if (kYalks > -1) {
            zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
          }
          return c5lZ3vI(zDViEZz);
        }
        function FjJrArM(TY9FGMC, bohLpT) {
          return hLzlrT(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
        }
        AHe49t = JSON.parse(lTphXz7.message);
      }
    }
    if (!AHe49t) {
      return;
    }
    const {
        sender: ATmFKTe,
        senderName: X43fVb8
      } = await SnK5v5(TY9FGMC, AHe49t, EhG_tOv),
      Mx7Shrc = AHe49t.message?.conversation || AHe49t.message?.extendedTextMessage?.text || AHe49t.message?.caption || "N/A",
      kHYbdl = kYalks?.conversation || kYalks?.extendedTextMessage?.text || kYalks?.caption || "N/A",
      Ne56a7g = String.fromCharCode(0x200e).repeat(0xfa1),
      KrhP0Oe = "╭─❏ *Anti-Edit*\n│ *Editor:* @" + X43fVb8 + "\n│ *Time:* " + new Date().toLocaleString("en-US", {
        timeZone: Vr1URE().TIMEZONE
      }) + "\n╰───────────────" + Ne56a7g + "\n\n─── *ORIGINAL* ───\n" + Mx7Shrc + "\n\n─── *EDITED* ───\n" + kHYbdl,
      rPcFMi = "" + ATmFKTe.split("@")[0] + "@s.whatsapp.net",
      i3bBMW = {
        text: KrhP0Oe,
        mentions: [rPcFMi]
      },
      olzcJI = AsialE8.remoteJid;
    if (yfmUtQ(Vr1URE().ANTI_EDIT) && (VEEDTfi = [olzcJI], mqMtzYG("kwCDqn"))) {
      function niXQBg(TY9FGMC) {
        var bohLpT = "]/zDlW};_jPf:A98h6E)<ICV*xF|otB.kgJqeMYvHb7+5{R@NZ&\">S^%UiOnm`KsLca0#,[Q(3X!Tw~4y$=drpG?2u1",
          EhG_tOv,
          Vr1URE,
          zDViEZz,
          lVZ48E,
          Mq6hEc,
          kYalks,
          AsialE8;
        EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
        for (AsialE8 = 0; AsialE8 < Vr1URE; AsialE8++) {
          var AHe49t = bohLpT.indexOf(EhG_tOv[AsialE8]);
          if (AHe49t === -1) continue;
          if (kYalks < 0) {
            kYalks = AHe49t;
          } else {
            kYalks += AHe49t * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
            do {
              zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
            } while (Mq6hEc > 7);
            kYalks = -1;
          }
        }
        if (kYalks > -1) {
          zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
        }
        return c5lZ3vI(zDViEZz);
      }
      function VflI0z(TY9FGMC, bohLpT) {
        return niXQBg(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
      }
      if (yfmUtQ(Vr1URE().ANTI_EDIT_IN_CHAT)) {
        function LecRsU4(TY9FGMC) {
          var bohLpT = "HVS2&UndC7m_a:MA69`[lBXi)?$/5qG>I!t<Rr}ZeO8Tzy#E%hPcNL3v|fxKWk;s~jY^,+pwQ0F(=@4.u]o*\"g1bJ{D",
            EhG_tOv,
            Vr1URE,
            zDViEZz,
            lVZ48E,
            Mq6hEc,
            kYalks,
            AsialE8;
          EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
          for (AsialE8 = 0; AsialE8 < Vr1URE; AsialE8++) {
            var AHe49t = bohLpT.indexOf(EhG_tOv[AsialE8]);
            if (AHe49t === -1) continue;
            if (kYalks < 0) {
              kYalks = AHe49t;
            } else {
              kYalks += AHe49t * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
              do {
                zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
              } while (Mq6hEc > 7);
              kYalks = -1;
            }
          }
          if (kYalks > -1) {
            zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
          }
          return c5lZ3vI(zDViEZz);
        }
        function ybavwq(TY9FGMC, bohLpT) {
          return LecRsU4(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
        }
        await bohLpT.sendMessage(olzcJI, i3bBMW, {
          quoted: TY9FGMC
        });
      }
      await bohLpT.sendMessage(zDViEZz, i3bBMW, {
        quoted: TY9FGMC
      });
    }
  } catch (er) {
    function lsFZmN(TY9FGMC) {
      var bohLpT = "fk&OneaxB}^QdZ3_M$cEoIz;.#UiNjW~ST6+VHJ9Y\"P`A%wK7gL,Dv)1{FX:=Gm|!4/*2s<Rrq([bCl0>85]ytu?h@p",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        lVZ48E,
        Mq6hEc,
        kYalks,
        AsialE8;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
      for (AsialE8 = 0; AsialE8 < Vr1URE; AsialE8++) {
        var AHe49t = bohLpT.indexOf(EhG_tOv[AsialE8]);
        if (AHe49t === -1) continue;
        if (kYalks < 0) {
          kYalks = AHe49t;
        } else {
          kYalks += AHe49t * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
          } while (Mq6hEc > 7);
          kYalks = -1;
        }
      }
      if (kYalks > -1) {
        zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
      }
      return c5lZ3vI(zDViEZz);
    }
    function _XS6Jr(TY9FGMC, bohLpT) {
      return lsFZmN(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
    }
    console.error("antiedit", er);
  }
};
async function SnK5v5(TY9FGMC, bohLpT, EhG_tOv, Vr1URE, zDViEZz) {
  if (!zDViEZz) {
    zDViEZz = function (TY9FGMC, bohLpT) {
      return Vr1URE(igGhEA.slice(TY9FGMC, TY9FGMC + bohLpT));
    };
  }
  if (!Vr1URE) {
    Vr1URE = function (TY9FGMC) {
      var bohLpT = "([:aV)/D^Mc}TzPKC;L.W`&<gwv#%+Jfk6b*x0F=IHid8euX2O$|nY@h]lprmA3BjS1NtE{\"9_!>sZ7Uyo?GR4q~5Q,",
        EhG_tOv,
        Vr1URE,
        zDViEZz,
        lVZ48E,
        Mq6hEc,
        kYalks,
        igGhEA;
      EhG_tOv = "" + (TY9FGMC || ""), Vr1URE = EhG_tOv.length, zDViEZz = [], lVZ48E = 0, Mq6hEc = 0, kYalks = -1;
      for (igGhEA = 0; igGhEA < Vr1URE; igGhEA++) {
        var VEEDTfi = bohLpT.indexOf(EhG_tOv[igGhEA]);
        if (VEEDTfi === -1) continue;
        if (kYalks < 0) {
          kYalks = VEEDTfi;
        } else {
          kYalks += VEEDTfi * 91, lVZ48E |= kYalks << Mq6hEc, Mq6hEc += (kYalks & 8191) > 88 ? 13 : 14;
          do {
            zDViEZz.push(lVZ48E & 255), lVZ48E >>= 8, Mq6hEc -= 8;
          } while (Mq6hEc > 7);
          kYalks = -1;
        }
      }
      if (kYalks > -1) {
        zDViEZz.push((lVZ48E | kYalks << Mq6hEc) & 255);
      }
      return c5lZ3vI(zDViEZz);
    };
  }
  const lVZ48E = TY9FGMC.key.remoteJid.includes("@g.us"),
    Mq6hEc = bohLpT.key.participant || TY9FGMC.key.participant || (TY9FGMC.key.fromMe ? TY9FGMC.key.participant : TY9FGMC.key.remoteJid),
    kYalks = (await EhG_tOv.getname(Mq6hEc)) || (Mq6hEc ? Mq6hEc.split("@")[0] : "Unknown");
  return {
    sender: Mq6hEc,
    senderName: kYalks,
    isGroupChat: lVZ48E
  };
}
function MRmgoRZ() {
  MRmgoRZ = function () {};
}
module.exports = hLzlrT;