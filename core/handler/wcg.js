var ilE3bz, mXA1A7f, Ji9Nsd8, iz9RL7, J0z_Ke, r13cL9, hXuBODS, oRu94K;
const E5bSgh = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x9, 0xf, 0x10, 0xb, !0x1, 0x12, 0x2d, 0x5, 0x4, 0x3e8, 0x275, 0xa, 0x310, 0x353, "@", 0x322, 0x1f, 0x2e7, 0x346, 0x4da, 0x4ce, 0x4f5, !0x0, 0x33, 0x20, 0x611, 0x630];
function fMPsf3(ilE3bz) {
  var mXA1A7f = "w2.<LBY@^gC4G)pjQ%&Ku!$0hN,oV5:*{ZHWy3A+i9;6vc?PbR]n(=lU~>mE#reF[JtOIsa1kT/M\"S8Ddf_7xq}X`z|",
    Ji9Nsd8,
    iz9RL7,
    J0z_Ke,
    r13cL9,
    hXuBODS,
    oRu94K,
    fMPsf3;
  Ji9Nsd8 = "" + (ilE3bz || ""), iz9RL7 = Ji9Nsd8.length, J0z_Ke = [], r13cL9 = 0, hXuBODS = 0, oRu94K = -1;
  for (fMPsf3 = 0; fMPsf3 < iz9RL7; fMPsf3++) {
    var vdgTLXN = mXA1A7f.indexOf(Ji9Nsd8[fMPsf3]);
    if (vdgTLXN === -1) continue;
    if (oRu94K < 0) {
      oRu94K = vdgTLXN;
    } else {
      oRu94K += vdgTLXN * 91, r13cL9 |= oRu94K << hXuBODS, hXuBODS += (oRu94K & 8191) > 88 ? 13 : 14;
      do {
        J0z_Ke.push(r13cL9 & 255), r13cL9 >>= 8, hXuBODS -= 8;
      } while (hXuBODS > 7);
      oRu94K = -1;
    }
  }
  if (oRu94K > -1) {
    J0z_Ke.push((r13cL9 | oRu94K << hXuBODS) & 255);
  }
  return S5LdrkT(J0z_Ke);
}
function vdgTLXN(mXA1A7f, Ji9Nsd8) {
  return fMPsf3(ilE3bz.slice(mXA1A7f, mXA1A7f + Ji9Nsd8));
}
ilE3bz = "a`.s1;Z(f\"iMOa7dVc_iDbq#WYF3]fPCp>A(FV!z#y{;FzZ_Jb24,.`v6p_kPw71DAj=jSq_D/MNsHJx!^!Sm4op+~XeqYSqpI[}f,@no.$[c}]g*bZ5kP;*AaW^p]xwpB{:P}FlK/w~r_|(#V3>b2j2(N6]/V|ub+8:ixV//s=[q#[Qj+HT&_lJ#[Qj+HMc_0m]@8ngQzjHC{c2;(vJGB:_KZXCSn%OFpES=_*Tg>/,PyA1(xs.KzpA+7m,PyA2WZI5G6t;KA,[2,PyA=S#~)K8L;_?PGlpH_a?gIVxf5/&fsB`<CSjHrwdy:=w~c`,Tea+H*^Q`Y_4eq5)&PE[>;lo)WO$TaPiA)9VO9w0qB0YXtvr>I<REl7Y:vBaE$I;@&+MW}Fi|MtQy]]r^egQz[q$!!w&5y)IBb:A0egQzJ5)&AGVpWgg?a}DqnngQzjHC{,ql7h2PuA;8rvKKoegQz5XC{9wS9f:%a3;z`G:b>kgWEM)AKsGl$4+&)X7d@KdQRr^Zcphd4r4Lhg574W.LsE9!lAVl<{vxgfjnb>(=ffz54uU/[%f`&dISbuX>iVBicWK?P#L:g[OL~*~KJyUkNGqm0[L:,rybU.]{Aq2>4lyyCeyu3Tp2QybU_|%zOvHYi$Ncqo\"4hrrybUPv0,,#A]?{+!h7,6nVTwrv]{ANWP7oq&,X/#W)3W(2X0UI,\"/<^kg?S=V+80hxwo!;t4H*k1.Ihxwo!;:qH+KZ[^GHQwY5_0_!4]ADJ~y\"c@9K!l^i?$t<b|9B]*W;<nXHVK{0SDi^P?<3!e(b8Y]`|F&;g*J^[s?t/$l&&+(tp9R1y)%q?,UvJiHQwHmj&se96.W/K0aS@+`vuGPsW/K0aSy^`j|VcTB3[vd]6E>t*VVI9AVR/d[8Q1n[/!xOn#d<Y~gW>|a~7^Yt%6r9Q6_X[3,B~b:Tl=_*3(vAjSzL5GQ1wTi.)(?q,||dp9S?EAN*i/E?Nc]LC&Q1Mg`1R(VW;@2]7ctP&F~9eL[?1Z`7I7elAS`YIV~Z.s9x76H;vA26k[ZRzjNsa%e(0H6+k*N_)jD7d?q`6JJ]7cto<.C5}{a|jG){farXc,<M^|~%xi4TDg*RN>@!.#xi4TDg8[N5YI)70_iChX\"+hzOid/g%T2%*>RnlmW(PxBI2I^Go#Io1T[z/8XoQTy8/RTe~VNouRuvEL=yQ?^ObfWGCRH^mB6,v)wz.xkG!<OPNPqSH6Q)wz.xkG,<hNi],OM$A/,g%xVi_k5g6@uoygA[vQ)wz.x_b,jlyB%vp.IRt7FJ!nym4|Xs{P={HOKZ(dj|Z:,loSB/g%/f*$U}fk\"9niCl7pPfxPwdsK5]3Yr?x?aJkXgh2T7Cik)a47sf~yv`k(s(=:cQ{\"LKm!@M+~}(^uWGOih3}8LcliXW;DZ{O|h;k7N7COp7Uh}/2721>sFRqZ8[7ub`4mG_)8~<9X:(RkiMeUafyhWXea0xEBD+lDA7|bh^o\"Zg|J?[8l;o\"Zg|Jic8n;8Y].8TEnCk)?va@=`jkxX}k2D)W`}FjJ0fxYVtB2l}}xIeRT2CklDX1z!*d~GZ5@sLyaQYQ:;=xIeRT2CkE!GFqJ<fc{ZD8=SlYBbr:o#3`(1=HX}FaSrclclOIU#TI.B2;3z9<9Q:C,f]G#~$^GS5<$X9$uLpiG2;:O2)b.CHxn0si7HuY_(e;_;f+Z}U2c52:nwpV22iU&;Kcn;9k>390Yd{fpiGS{^l*3~uHV=@`a[Gz2DK//pVGJCfTx0XTKB{9<N2o@#d?GITZN<}8K4j[MyK[!sx>]SV_kx>]xnvrm<ZL;RWpCD~3D>IyS6d+K@q+|p6BCyP7@b&9CR##W|Bng258kZKhdfB52Et67zh4rxBPGnf8LiyijurUFnzSP9wc6iTyY6MkDEicgLHj4LXcev5p9Z71tdLbyftnGdiaKuocApk5ucS9XPuhd9riuHRGrXOoypCE";
function _Tiw2hx() {
  var ilE3bz = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    mXA1A7f,
    Ji9Nsd8,
    iz9RL7;
  mXA1A7f = void 0x0, Ji9Nsd8 = [];
  try {
    mXA1A7f = Object, Ji9Nsd8.push("".__proto__.constructor.name);
  } catch (e) {}
  k7dm9V: for (iz9RL7 = 0; iz9RL7 < ilE3bz.length; iz9RL7++) try {
    var J0z_Ke;
    mXA1A7f = ilE3bz[iz9RL7]();
    for (J0z_Ke = 0; J0z_Ke < Ji9Nsd8.length; J0z_Ke++) if (typeof mXA1A7f[Ji9Nsd8[J0z_Ke]] === "undefined") continue k7dm9V;
    return mXA1A7f;
  } catch (e) {}
  return mXA1A7f || this;
}
mXA1A7f = _Tiw2hx() || {}, Ji9Nsd8 = mXA1A7f.TextDecoder, iz9RL7 = mXA1A7f.Uint8Array, J0z_Ke = mXA1A7f.Buffer, r13cL9 = mXA1A7f.String || String, hXuBODS = mXA1A7f.Array || Array, oRu94K = function () {
  var ilE3bz = new hXuBODS(0x80),
    mXA1A7f,
    Ji9Nsd8;
  mXA1A7f = r13cL9.fromCodePoint || r13cL9.fromCharCode, Ji9Nsd8 = [];
  return function (iz9RL7) {
    var J0z_Ke, hXuBODS, oRu94K, fMPsf3;
    hXuBODS = void 0x0, oRu94K = iz9RL7.length, Ji9Nsd8.length = 0;
    for (fMPsf3 = 0; fMPsf3 < oRu94K;) {
      hXuBODS = iz9RL7[fMPsf3++], hXuBODS <= 0x7f ? J0z_Ke = hXuBODS : hXuBODS <= 0xdf ? J0z_Ke = (hXuBODS & 31) << 6 | iz9RL7[fMPsf3++] & 63 : hXuBODS <= 0xef ? J0z_Ke = (hXuBODS & 15) << 12 | (iz9RL7[fMPsf3++] & 63) << 6 | iz9RL7[fMPsf3++] & 63 : r13cL9.fromCodePoint ? J0z_Ke = (hXuBODS & 7) << 18 | (iz9RL7[fMPsf3++] & 63) << 12 | (iz9RL7[fMPsf3++] & 63) << 6 | iz9RL7[fMPsf3++] & 63 : (J0z_Ke = 63, fMPsf3 += 0x3), Ji9Nsd8.push(ilE3bz[J0z_Ke] || (ilE3bz[J0z_Ke] = mXA1A7f(J0z_Ke)));
    }
    return Ji9Nsd8.join("");
  };
}();
function S5LdrkT(ilE3bz) {
  return typeof Ji9Nsd8 !== "undefined" && Ji9Nsd8 ? new Ji9Nsd8().decode(new iz9RL7(ilE3bz)) : typeof J0z_Ke !== "undefined" && J0z_Ke ? J0z_Ke.from(ilE3bz).toString("utf-8") : oRu94K(ilE3bz);
}
function iN1nIUA() {}
const x7kVaaK = {};
class _t_B3o {
  constructor() {
    function mXA1A7f(mXA1A7f) {
      var Ji9Nsd8 = "N;^_@yQs&3A4Tc2n)wK|Gi\"<{afUpDFje+[?1bu`B$/PR],(.:*XOSvzL05qgJ}7dE=r6MVH>t%!9lmZ~W8xCIYhok#",
        ilE3bz,
        iz9RL7,
        J0z_Ke,
        r13cL9,
        hXuBODS,
        oRu94K,
        fMPsf3;
      ilE3bz = "" + (mXA1A7f || ""), iz9RL7 = ilE3bz.length, J0z_Ke = [], r13cL9 = 0, hXuBODS = 0, oRu94K = -1;
      for (fMPsf3 = 0; fMPsf3 < iz9RL7; fMPsf3++) {
        var vdgTLXN = Ji9Nsd8.indexOf(ilE3bz[fMPsf3]);
        if (vdgTLXN === -1) continue;
        if (oRu94K < 0) {
          oRu94K = vdgTLXN;
        } else {
          oRu94K += vdgTLXN * 91, r13cL9 |= oRu94K << hXuBODS, hXuBODS += (oRu94K & 8191) > 88 ? 13 : 14;
          do {
            J0z_Ke.push(r13cL9 & 255), r13cL9 >>= 8, hXuBODS -= 8;
          } while (hXuBODS > 7);
          oRu94K = -1;
        }
      }
      if (oRu94K > -1) {
        J0z_Ke.push((r13cL9 | oRu94K << hXuBODS) & 255);
      }
      return S5LdrkT(J0z_Ke);
    }
    function Ji9Nsd8(Ji9Nsd8, iz9RL7) {
      return mXA1A7f(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + iz9RL7));
    }
    this.player1 = "", this.player2 = "", this.currentPlayer = "", this.previousWord = "", this.wordChain = "", this.wordsCount = 0, this.wordLength = 4, this.longestWordBy = "There's No Word yet", this.gameStatus = false, this.botPlayer = false, this.wrongAttempts = {}, this.maxAttempts = 5, this.turnTimeLimit = 45, this.turnStartTime = 0, this.currentRemTime = 45, this.turnIntervalId = null;
  }
  ["stopTurn"]() {
    function mXA1A7f(mXA1A7f) {
      var Ji9Nsd8 = "jcJnLM4_WZtg[A2Eo@BOUsy;7^QP9C<3lxqu=8~pSz1w.H(TNR|)#KI+G/&V$a%!6:5>?D`ik0r*d,vfbYmhX\"{]F}e",
        ilE3bz,
        iz9RL7,
        J0z_Ke,
        r13cL9,
        hXuBODS,
        oRu94K,
        fMPsf3;
      ilE3bz = "" + (mXA1A7f || ""), iz9RL7 = ilE3bz.length, J0z_Ke = [], r13cL9 = 0, hXuBODS = 0, oRu94K = -1;
      for (fMPsf3 = 0; fMPsf3 < iz9RL7; fMPsf3++) {
        var vdgTLXN = Ji9Nsd8.indexOf(ilE3bz[fMPsf3]);
        if (vdgTLXN === -1) continue;
        if (oRu94K < 0) {
          oRu94K = vdgTLXN;
        } else {
          oRu94K += vdgTLXN * 91, r13cL9 |= oRu94K << hXuBODS, hXuBODS += (oRu94K & 8191) > 88 ? 13 : 14;
          do {
            J0z_Ke.push(r13cL9 & 255), r13cL9 >>= 8, hXuBODS -= 8;
          } while (hXuBODS > 7);
          oRu94K = -1;
        }
      }
      if (oRu94K > -1) {
        J0z_Ke.push((r13cL9 | oRu94K << hXuBODS) & 255);
      }
      return S5LdrkT(J0z_Ke);
    }
    function Ji9Nsd8(Ji9Nsd8, iz9RL7) {
      return mXA1A7f(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + iz9RL7));
    }
    clearInterval(this.turnIntervalId);
  }
  async ["wait"](mXA1A7f) {
    function Ji9Nsd8(mXA1A7f) {
      var Ji9Nsd8 = "XR%t?J)^1P9$TFU8!<GzSE;NQL75hqm]D~I/&`yaC*3s0#kc(=}xVu,i6{4KrYWbjwB+O[Age|\"Hl:.>2MfoZ_npvd@",
        iz9RL7,
        ilE3bz,
        J0z_Ke,
        r13cL9,
        hXuBODS,
        oRu94K,
        fMPsf3;
      iz9RL7 = "" + (mXA1A7f || ""), ilE3bz = iz9RL7.length, J0z_Ke = [], r13cL9 = 0, hXuBODS = 0, oRu94K = -1;
      for (fMPsf3 = 0; fMPsf3 < ilE3bz; fMPsf3++) {
        var vdgTLXN = Ji9Nsd8.indexOf(iz9RL7[fMPsf3]);
        if (vdgTLXN === -1) continue;
        if (oRu94K < 0) {
          oRu94K = vdgTLXN;
        } else {
          oRu94K += vdgTLXN * 91, r13cL9 |= oRu94K << hXuBODS, hXuBODS += (oRu94K & 8191) > 88 ? 13 : 14;
          do {
            J0z_Ke.push(r13cL9 & 255), r13cL9 >>= 8, hXuBODS -= 8;
          } while (hXuBODS > 7);
          oRu94K = -1;
        }
      }
      if (oRu94K > -1) {
        J0z_Ke.push((r13cL9 | oRu94K << hXuBODS) & 255);
      }
      return S5LdrkT(J0z_Ke);
    }
    function iz9RL7(mXA1A7f, iz9RL7) {
      return Ji9Nsd8(ilE3bz.slice(mXA1A7f, mXA1A7f + iz9RL7));
    }
    await new Promise(Ji9Nsd8 => {
      return setTimeout(Ji9Nsd8, mXA1A7f * 1000);
    }), this.botPlayer = false;
  }
  async ["startTurn"](mXA1A7f) {
    function Ji9Nsd8(mXA1A7f) {
      var Ji9Nsd8 = "~#pZE+I.JP6z4`fnYVytjw]{>?cTgeRF&r:5(^/3Mk1O|U7G2WmuABqS%@b9dv}8H=h$0_;s\")K<i[CNLo*!XlxQD,a",
        iz9RL7,
        ilE3bz,
        J0z_Ke,
        r13cL9,
        hXuBODS,
        oRu94K,
        fMPsf3;
      iz9RL7 = "" + (mXA1A7f || ""), ilE3bz = iz9RL7.length, J0z_Ke = [], r13cL9 = 0, hXuBODS = 0, oRu94K = -1;
      for (fMPsf3 = 0; fMPsf3 < ilE3bz; fMPsf3++) {
        var vdgTLXN = Ji9Nsd8.indexOf(iz9RL7[fMPsf3]);
        if (vdgTLXN === -1) continue;
        if (oRu94K < 0) {
          oRu94K = vdgTLXN;
        } else {
          oRu94K += vdgTLXN * 91, r13cL9 |= oRu94K << hXuBODS, hXuBODS += (oRu94K & 8191) > 88 ? 13 : 14;
          do {
            J0z_Ke.push(r13cL9 & 255), r13cL9 >>= 8, hXuBODS -= 8;
          } while (hXuBODS > 7);
          oRu94K = -1;
        }
      }
      if (oRu94K > -1) {
        J0z_Ke.push((r13cL9 | oRu94K << hXuBODS) & 255);
      }
      return S5LdrkT(J0z_Ke);
    }
    function iz9RL7(mXA1A7f, iz9RL7) {
      return Ji9Nsd8(ilE3bz.slice(mXA1A7f, mXA1A7f + iz9RL7));
    }
    this.turnIntervalId = setInterval(async () => {
      function Ji9Nsd8(Ji9Nsd8) {
        var J0z_Ke = "^otTB?b9A;qw(I$Q{#[D2S:LzMa@41`_rnPCfkcE!0*NKGO/Z)g~XsjU}&]vy.xYJWhdu5>|78<,\"H3p6lF=%+ViemR",
          r13cL9,
          hXuBODS,
          oRu94K,
          fMPsf3,
          vdgTLXN,
          _Tiw2hx,
          iN1nIUA;
        r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
        for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
          var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
          if (_t_B3o === -1) continue;
          if (_Tiw2hx < 0) {
            _Tiw2hx = _t_B3o;
          } else {
            _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
            do {
              oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
            } while (vdgTLXN > 7);
            _Tiw2hx = -1;
          }
        }
        if (_Tiw2hx > -1) {
          oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
        }
        return S5LdrkT(oRu94K);
      }
      function J0z_Ke(J0z_Ke, r13cL9) {
        return Ji9Nsd8(ilE3bz.slice(J0z_Ke, J0z_Ke + r13cL9));
      }
      const r13cL9 = Math.floor((Date.now() - this.turnStartTime) / 1000);
      this.currentRemTime = this.turnTimeLimit - r13cL9;
      if (this.currentRemTime === 0 && this.gameStatus) {
        function hXuBODS(Ji9Nsd8) {
          var J0z_Ke = "A+0Hr\"w54>/Ntq<[#(K8SXMb]&}YTmfoc!xsjEZe6nL,U{IJ7$P`3Guya2?F~l_p%Q|9=:);1VzRW.Okd^vBig*DC@h",
            r13cL9,
            hXuBODS,
            oRu94K,
            fMPsf3,
            vdgTLXN,
            _Tiw2hx,
            iN1nIUA;
          r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
          for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
            var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
            if (_t_B3o === -1) continue;
            if (_Tiw2hx < 0) {
              _Tiw2hx = _t_B3o;
            } else {
              _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
              do {
                oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
              } while (vdgTLXN > 7);
              _Tiw2hx = -1;
            }
          }
          if (_Tiw2hx > -1) {
            oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
          }
          return S5LdrkT(oRu94K);
        }
        function oRu94K(Ji9Nsd8, J0z_Ke) {
          return hXuBODS(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
        }
        this.botPlayer = true;
        if (this.wordsCount !== 0 && this.player1 && this.player2) {
          function fMPsf3(Ji9Nsd8) {
            var J0z_Ke = ";?>`qcKC+wtr@^PH%E}je)vbiYs$AkG0|a/IozOh(8x7:n]<5*1XRM3{u#9\"V!p=QTg,LyZSB[m6JldF2&N.D~_4UfW",
              r13cL9,
              hXuBODS,
              oRu94K,
              fMPsf3,
              vdgTLXN,
              _Tiw2hx,
              iN1nIUA;
            r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
            for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
              var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
              if (_t_B3o === -1) continue;
              if (_Tiw2hx < 0) {
                _Tiw2hx = _t_B3o;
              } else {
                _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
                do {
                  oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
                } while (vdgTLXN > 7);
                _Tiw2hx = -1;
              }
            }
            if (_Tiw2hx > -1) {
              oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
            }
            return S5LdrkT(oRu94K);
          }
          function vdgTLXN(Ji9Nsd8, J0z_Ke) {
            return fMPsf3(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
          }
          await mXA1A7f.send("*_Damn, Time's up!_*\n_@" + this.currentPlayer.split("@")[0] + " Lost Game..._", {
            mentions: [this.currentPlayer]
          }), this.currentPlayer = this.currentPlayer === this.player1 ? this.player2 : this.player1;
          let _Tiw2hx = "@" + this.currentPlayer.split("@")[0] + " Won The Game.\nWrong Attempt By Player: " + this.wrongAttempts[this.currentPlayer] + "\n\n*Game Information*\n\nTotal Chain Words: " + this.wordsCount + "\n" + this.longestWordBy + "\n*_Chain Started From:_* " + this.wordChain;
          await mXA1A7f.send(_Tiw2hx, {
            mentions: [this.currentPlayer]
          });
        } else {
          function iN1nIUA(Ji9Nsd8) {
            var J0z_Ke = "F^`NU)4IR!{3*[f@hb+?,|S1pE&B(_$TYDie;0%7J=]GQyjK/uZ\"9L6qO#cl5~Po:dHA<82gsMzm}>krWaCvwX.tnVx",
              r13cL9,
              hXuBODS,
              oRu94K,
              fMPsf3,
              vdgTLXN,
              _Tiw2hx,
              iN1nIUA;
            r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
            for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
              var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
              if (_t_B3o === -1) continue;
              if (_Tiw2hx < 0) {
                _Tiw2hx = _t_B3o;
              } else {
                _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
                do {
                  oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
                } while (vdgTLXN > 7);
                _Tiw2hx = -1;
              }
            }
            if (_Tiw2hx > -1) {
              oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
            }
            return S5LdrkT(oRu94K);
          }
          function _t_B3o(Ji9Nsd8, J0z_Ke) {
            return iN1nIUA(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
          }
          if (this.wordsCount === 0 && this.player1 && this.player2) {
            function UoznmN3(Ji9Nsd8) {
              var J0z_Ke = "A7c,W<w\"G%Xykb?/jHP*}hVIBiUu>odzO.)n=EST4mZC`+]F@(t^682lYrv1!|5~gRq&s_;xLef[{p0MK$:93#DNaJQ",
                r13cL9,
                hXuBODS,
                oRu94K,
                fMPsf3,
                vdgTLXN,
                _Tiw2hx,
                iN1nIUA;
              r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
              for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
                var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
                if (_t_B3o === -1) continue;
                if (_Tiw2hx < 0) {
                  _Tiw2hx = _t_B3o;
                } else {
                  _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
                  do {
                    oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
                  } while (vdgTLXN > 7);
                  _Tiw2hx = -1;
                }
              }
              if (_Tiw2hx > -1) {
                oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
              }
              return S5LdrkT(oRu94K);
            }
            function ZUTJMCj(Ji9Nsd8, J0z_Ke) {
              return UoznmN3(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
            }
            await mXA1A7f.bot.sendMessage(mXA1A7f.chat, {
              text: "*WCG Session Terminated,*\nPlayer1 @" + this.player1.split("@")[0] + " and Player2 @" + this.player2.split("@")[0] + " didn't make any move yet.",
              mentions: [this.player1, this.player2]
            });
          } else {
            function rQpsdsK(Ji9Nsd8) {
              var J0z_Ke = "Hh%<3Rq}JPi{16^7Z|$wXnv?+\";(dklTmDEKQ:OfF]!9U,A8*.>atCx5I&=[B2VypsMbLgrGc~)S40Yo@NWe#/u`z_j",
                r13cL9,
                hXuBODS,
                oRu94K,
                fMPsf3,
                vdgTLXN,
                _Tiw2hx,
                iN1nIUA;
              r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
              for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
                var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
                if (_t_B3o === -1) continue;
                if (_Tiw2hx < 0) {
                  _Tiw2hx = _t_B3o;
                } else {
                  _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
                  do {
                    oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
                  } while (vdgTLXN > 7);
                  _Tiw2hx = -1;
                }
              }
              if (_Tiw2hx > -1) {
                oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
              }
              return S5LdrkT(oRu94K);
            }
            function Tjhr4x(Ji9Nsd8, J0z_Ke) {
              return rQpsdsK(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
            }
            await mXA1A7f.bot.sendMessage(mXA1A7f.chat, {
              text: "*WCG Session Expired,*\n_One Player Still Missing_"
            });
          }
        }
        this.stopTurn(), delete x7kVaaK[mXA1A7f.chat];
      } else {
        function ZUoxKgV(Ji9Nsd8) {
          var J0z_Ke = "pyqs7r83v,f$NFe_&=DB*O]?:!WEb@Q<}0g4Z6ah[YoUtu(cmT+HndI~KL.R)%{iJGwx#>P9/1z`^k;CS\"2|X5lMAjV",
            r13cL9,
            hXuBODS,
            oRu94K,
            fMPsf3,
            vdgTLXN,
            _Tiw2hx,
            iN1nIUA;
          r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
          for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
            var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
            if (_t_B3o === -1) continue;
            if (_Tiw2hx < 0) {
              _Tiw2hx = _t_B3o;
            } else {
              _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
              do {
                oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
              } while (vdgTLXN > 7);
              _Tiw2hx = -1;
            }
          }
          if (_Tiw2hx > -1) {
            oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
          }
          return S5LdrkT(oRu94K);
        }
        function zyCWQwj(Ji9Nsd8, J0z_Ke) {
          return ZUoxKgV(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
        }
        if (this.currentRemTime === 10) {
          function fbNWVXl(Ji9Nsd8) {
            var J0z_Ke = "mqf8RsZ![pE;?c&TBA2OYx}4Wa,9nC`g.|\":I*z@eP~0FthjQb=(lv_d^76#UyHKX{uwNi+J15k)D$L]>MGSrV3%/<o",
              r13cL9,
              hXuBODS,
              oRu94K,
              fMPsf3,
              vdgTLXN,
              _Tiw2hx,
              iN1nIUA;
            r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
            for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
              var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
              if (_t_B3o === -1) continue;
              if (_Tiw2hx < 0) {
                _Tiw2hx = _t_B3o;
              } else {
                _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
                do {
                  oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
                } while (vdgTLXN > 7);
                _Tiw2hx = -1;
              }
            }
            if (_Tiw2hx > -1) {
              oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
            }
            return S5LdrkT(oRu94K);
          }
          function uoGeYrw(Ji9Nsd8, J0z_Ke) {
            return fbNWVXl(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
          }
          this.botPlayer = true;
          if (this.player1 && this.player2) {
            function EuIaTsO(Ji9Nsd8) {
              var J0z_Ke = ":G}Y|3eKt]~#(E!x@?`v<,;ZkSm5iysTBojUL8d4fgP*pQlFW$_.0HqR[\"9DIJ+1>7u6^/A2Mwn)cX&b=raNCh{z%OV",
                r13cL9,
                hXuBODS,
                oRu94K,
                fMPsf3,
                vdgTLXN,
                _Tiw2hx,
                iN1nIUA;
              r13cL9 = "" + (Ji9Nsd8 || ""), hXuBODS = r13cL9.length, oRu94K = [], fMPsf3 = 0, vdgTLXN = 0, _Tiw2hx = -1;
              for (iN1nIUA = 0; iN1nIUA < hXuBODS; iN1nIUA++) {
                var _t_B3o = J0z_Ke.indexOf(r13cL9[iN1nIUA]);
                if (_t_B3o === -1) continue;
                if (_Tiw2hx < 0) {
                  _Tiw2hx = _t_B3o;
                } else {
                  _Tiw2hx += _t_B3o * 91, fMPsf3 |= _Tiw2hx << vdgTLXN, vdgTLXN += (_Tiw2hx & 8191) > 88 ? 13 : 14;
                  do {
                    oRu94K.push(fMPsf3 & 255), fMPsf3 >>= 8, vdgTLXN -= 8;
                  } while (vdgTLXN > 7);
                  _Tiw2hx = -1;
                }
              }
              if (_Tiw2hx > -1) {
                oRu94K.push((fMPsf3 | _Tiw2hx << vdgTLXN) & 255);
              }
              return S5LdrkT(oRu94K);
            }
            function IoC3WB(Ji9Nsd8, J0z_Ke) {
              return EuIaTsO(ilE3bz.slice(Ji9Nsd8, Ji9Nsd8 + J0z_Ke));
            }
            let BmcuWV = "*Reminder: Game Terminates After " + this.currentRemTime + "s*\n\n@" + this.currentPlayer.split("@")[0] + "'s Turn\nMake sure your word starts with *" + this.previousWord.slice(-1) + "* and has at least *" + this.wordLength + "* letters\nYou still have *" + this.currentRemTime + "s*";
            await mXA1A7f.send(BmcuWV, {
              mentions: [this.currentPlayer]
            });
          }
          this.wait(1);
        }
      }
    }, 1000);
  }
}
function xFnGgeI() {
  xFnGgeI = function () {};
}
module.exports = {
  WordChainGame: _t_B3o
};