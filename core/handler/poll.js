var K6yn_x, fFfvKj, EAgP4nl, TeorAg, qFtZYN, MgV0Nia, mhhBR3z, JFRHcW;
const ONkADr = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x9, 0xd, !0x1, 0x5b, 0x1fff, 0x58, 0xe, "slice", 0x15, 0x5, 0xb, 0x4, null, 0xf, 0x12, "id", 0x285, 0x2bb, 0x2e2, 0x1c3, 0x228, 0x32c, 0x343, 0xa, 0x34f, 0x3a2, 0x1b3, 0x427, 0x1a7, 0x432, 0x444, 0x45a, 0x451, 0x400, 0x38a, 0x13, 0x233, 0x163, 0x374, 0x548, 0x1e4, !0x0];
function kSMQuBU(K6yn_x) {
  var fFfvKj = "XKl[\"$Fe6jT37E].;5DnB=oaHZNL0tzc#V,wI9Q{k>Mbhgrd~}2+^@vA/U1:yq(GW*Pu_%&Rm)SiO<|!8Y`CpsJfx?4",
    EAgP4nl,
    TeorAg,
    qFtZYN,
    MgV0Nia,
    mhhBR3z,
    JFRHcW,
    kSMQuBU;
  EAgP4nl = "" + (K6yn_x || ""), TeorAg = EAgP4nl.length, qFtZYN = [], MgV0Nia = 0, mhhBR3z = 0, JFRHcW = -1;
  for (kSMQuBU = 0; kSMQuBU < TeorAg; kSMQuBU++) {
    var cg2ELp = fFfvKj.indexOf(EAgP4nl[kSMQuBU]);
    if (cg2ELp === -1) continue;
    if (JFRHcW < 0) {
      JFRHcW = cg2ELp;
    } else {
      JFRHcW += cg2ELp * 91, MgV0Nia |= JFRHcW << mhhBR3z, mhhBR3z += (JFRHcW & 8191) > 88 ? 13 : 14;
      do {
        qFtZYN.push(MgV0Nia & 255), MgV0Nia >>= 8, mhhBR3z -= 8;
      } while (mhhBR3z > 7);
      JFRHcW = -1;
    }
  }
  if (JFRHcW > -1) {
    qFtZYN.push((MgV0Nia | JFRHcW << mhhBR3z) & 255);
  }
  return CDAYw20(qFtZYN);
}
function cg2ELp(fFfvKj, EAgP4nl) {
  return kSMQuBU(K6yn_x.slice(fFfvKj, fFfvKj + EAgP4nl));
}
K6yn_x = "+<1kDVd}uZ_=RV9,tOHw}fIsk;]gLd2nF3LWioLnF[q+@~!vQQ~Df/k.s;$e4&Q3wcspp^#KOjR;z/6!XMhvuvHz:.lK<ZZa]iEOiG_&KMsTRkb=J4niqW_Ha6~Jd@7cbDv{r}~ABm_wdI9=B0Z|[$S\"^N79yv\"pup3M_HhZ@PW=NdR|Fi&cYMtHvO9y<ZH}[HjzR}ne2ZCJMD.=T9_;6F@GyS~U)vcR3eb*~},DWP+Qc<Y=dT(Y/KD?ku+ft.y<aOPzFZXU<x*Hz2&aKHXXHn%I+|d]*uiM!{#O}3u[5PLuU+&|/4C1:oud\"5RK7ULNNse=={PdvfowJJ+dX~FLlR/f\"4?3`JQ;7AYLJk>]+Ew_a,Ks3H]x6kFL7Uf^kR^#6${`\"Z68^3H]x!INw7UvNX4}en{R%D42D)fkK*//Ha%\"gc?^h&v,J@>0q:NZih)y5oX[Js2HqP+F$$^>`z9.M6t]Sn%R>r^|Bk(v3H]x2a]weY$I&k@#}]JWwFYBS<jWI|%I\"LirAH1@mnD,.C/X+H5LP:ZWS$n1(B]3|^<\"8{Oh:0W^6(=2$Q%%z]CB6/E7gGuH]&lW_g#r/4!Ek9EC%sW*>ye0}mdnH/YNs4L&1)Jt+W=_i?|yb,v*.}X0Ql%jn82%L(6!HlPp4Z%%&Q.TTP1kzeQ&BNdSRC+.WjsYSC(,`V4vJ:3]!}!a=q7QQN98rrBz4k*9N%>lj||g@ZKK\"h9SyQtfwB])=FIZR:H3(D[JCXT)LJ3a@d$Af1zIZR:H3(D[Ju]h4$]u^M,oA$u[hls]Of,T1bB;C0TQG_QR$7yG$$T2J))^WDs&M!lFD:b1b!/jJ}>5qoCmAX,tH7%\"pV1;#a<drwwo}WK|8#Q%q8eMKU3?a\"PA/Ha%lq93{2XqT(4JJdo]0w|$0x\"tt+)2Wp[\"6!=@w|A\")VcE`ClM#E16>dymGkh8;3vVEc6?qm5U#Kz+\"ZrS8KR`_N#WWa7|[KcYfM/#`u/s)LAiUE}doiq9;V,J@>0q:NZi.|W;lz[P#o]x%zZCr94WM;fl$z1>R53OEm*_A\"wX2/C03,DRAsv!4\"V/Tt/#a<#+1W{DJn|e/$vPOne%e.v*%2UOgqQR%j!?|I/#[`UG9e=,0$<z$#zjZ>Q^@wD$?3H]xK]eMLN*0|mLd!N0<^~NF[g;EJ7^x4k~QQpW0<^~>r&>\"qVKHQS<.d>e%RKE?zwJQ%rOfwkfVaA113k{QF<t?#oDx\"rQ15$L^}~~:!Y_5S|z2ev#&c*Tl^EiTF,Q(w:5N;fA#yc[Tz(56t]Q*0tTt(]Sn%R>LC\"5kGnW`e*E7Sog2hbNw|B`c|doJtoHY{%z=M@UvNX4?`O~^**fcnv>ezXMuU/`r;s=L|MS|8{d)ju@E^Mf^|ND`b~U_I<b8{neri[,e{`f[Wj=OBl3;5a6SFhuQ8j0f03rhXf6DoG4rIpdfzv4X49y8o7ULVvOxVwWjwyzmKa0iOo79i2Ksx8Hocr62YF1RYTW7PhQaODxldoROSJCMva6vld1Ksi6RQmeCr0fJ2J8Z3ljMKBGRireCgAOKyXwGmGJCOiL4qwdNZ7fjnwOqQIuTKd5Nskeh";
function Mkr9AU() {
  var K6yn_x = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    fFfvKj,
    EAgP4nl,
    TeorAg;
  fFfvKj = void 0x0, EAgP4nl = [];
  try {
    fFfvKj = Object, EAgP4nl.push("".__proto__.constructor.name);
  } catch (e) {}
  XuPmkn: for (TeorAg = 0; TeorAg < K6yn_x.length; TeorAg++) try {
    var qFtZYN;
    fFfvKj = K6yn_x[TeorAg]();
    for (qFtZYN = 0; qFtZYN < EAgP4nl.length; qFtZYN++) if (typeof fFfvKj[EAgP4nl[qFtZYN]] === "undefined") continue XuPmkn;
    return fFfvKj;
  } catch (e) {}
  return fFfvKj || this;
}
fFfvKj = Mkr9AU() || {}, EAgP4nl = fFfvKj.TextDecoder, TeorAg = fFfvKj.Uint8Array, qFtZYN = fFfvKj.Buffer, MgV0Nia = fFfvKj.String || String, mhhBR3z = fFfvKj.Array || Array, JFRHcW = function () {
  var K6yn_x = new mhhBR3z(0x80),
    fFfvKj,
    EAgP4nl;
  fFfvKj = MgV0Nia.fromCodePoint || MgV0Nia.fromCharCode, EAgP4nl = [];
  return function (TeorAg) {
    var qFtZYN, mhhBR3z, JFRHcW, kSMQuBU;
    mhhBR3z = void 0x0, JFRHcW = TeorAg.length, EAgP4nl.length = 0;
    for (kSMQuBU = 0; kSMQuBU < JFRHcW;) {
      mhhBR3z = TeorAg[kSMQuBU++], mhhBR3z <= 0x7f ? qFtZYN = mhhBR3z : mhhBR3z <= 0xdf ? qFtZYN = (mhhBR3z & 0x1f) << 6 | TeorAg[kSMQuBU++] & 63 : mhhBR3z <= 0xef ? qFtZYN = (mhhBR3z & 15) << 12 | (TeorAg[kSMQuBU++] & 63) << 6 | TeorAg[kSMQuBU++] & 63 : MgV0Nia.fromCodePoint ? qFtZYN = (mhhBR3z & 7) << 18 | (TeorAg[kSMQuBU++] & 63) << 12 | (TeorAg[kSMQuBU++] & 63) << 6 | TeorAg[kSMQuBU++] & 63 : (qFtZYN = 63, kSMQuBU += 0x3), EAgP4nl.push(K6yn_x[qFtZYN] || (K6yn_x[qFtZYN] = fFfvKj(qFtZYN)));
    }
    return EAgP4nl.join("");
  };
}();
function CDAYw20(K6yn_x) {
  return typeof EAgP4nl !== "undefined" && EAgP4nl ? new EAgP4nl().decode(new TeorAg(K6yn_x)) : typeof qFtZYN !== "undefined" && qFtZYN ? qFtZYN.from(K6yn_x).toString("utf-8") : JFRHcW(K6yn_x);
}
function BCuBIuj() {}
function EdvNTc() {}
const {
    smsg: dlnTUQF
  } = require("../message"),
  {
    Baileys: ckz3zN
  } = require("../func"),
  {
    getData: KmByvC7,
    storeData: ob0C2Ap
  } = require("../db"),
  {
    createHash: ENah0m
  } = require("crypto");
let AxPMjk = Promise.resolve();
async function KqAzLOY(fFfvKj, EAgP4nl, TeorAg, qFtZYN) {
  function MgV0Nia() {
    var fFfvKj = function (fFfvKj) {
        var TeorAg = [];
        if (fFfvKj === 1 || fFfvKj >= 4) EAgP4nl(TeorAg, [], fFfvKj, 0);
        return TeorAg;
      },
      EAgP4nl,
      TeorAg,
      qFtZYN;
    EAgP4nl = function (fFfvKj, MgV0Nia, mhhBR3z, JFRHcW) {
      var kSMQuBU;
      for (kSMQuBU = JFRHcW; kSMQuBU < mhhBR3z; kSMQuBU++) {
        var Mkr9AU;
        if (MgV0Nia.length !== kSMQuBU) return;
        for (Mkr9AU = 0; Mkr9AU < mhhBR3z; Mkr9AU++) if (qFtZYN(MgV0Nia, [kSMQuBU, Mkr9AU])) {
          MgV0Nia.push([kSMQuBU, Mkr9AU]), EAgP4nl(fFfvKj, MgV0Nia, mhhBR3z, kSMQuBU + 1);
          if (MgV0Nia.length === mhhBR3z) fFfvKj.push(TeorAg(MgV0Nia));
          MgV0Nia.pop();
        }
      }
    }, TeorAg = function (fFfvKj) {
      var EAgP4nl = [],
        TeorAg,
        qFtZYN;
      TeorAg = fFfvKj.length;
      for (qFtZYN = 0; qFtZYN < TeorAg; qFtZYN++) {
        var MgV0Nia;
        EAgP4nl[qFtZYN] = "";
        for (MgV0Nia = 0; MgV0Nia < TeorAg; MgV0Nia++) EAgP4nl[qFtZYN] += fFfvKj[qFtZYN][1] === MgV0Nia ? "Q" : ".";
      }
      return EAgP4nl;
    }, qFtZYN = function (fFfvKj, EAgP4nl) {
      var TeorAg = fFfvKj.length,
        qFtZYN;
      for (qFtZYN = 0; qFtZYN < TeorAg; qFtZYN++) {
        if (fFfvKj[qFtZYN][0] === EAgP4nl[0] || fFfvKj[qFtZYN][1] === EAgP4nl[1]) return false;
        if (Math.abs((fFfvKj[qFtZYN][0] - EAgP4nl[0]) / (fFfvKj[qFtZYN][1] - EAgP4nl[1])) === 1) return false;
      }
      return true;
    }, console.log(fFfvKj);
  }
  let mhhBR3z;
  try {
    function JFRHcW(fFfvKj) {
      var EAgP4nl = "9|CQ$T_6<x27@?lJ1UiM}g[jL\"oev,w`%Ap=EX!3#mtH:/ZI];hn^d{8bSNRksfBDY*a+OWz4&)Ku>5c0qrGP~V.Fy(",
        TeorAg,
        qFtZYN,
        MgV0Nia,
        mhhBR3z,
        JFRHcW,
        kSMQuBU,
        Mkr9AU;
      TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
      for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
        var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
        if (EdvNTc === -1) continue;
        if (kSMQuBU < 0) {
          kSMQuBU = EdvNTc;
        } else {
          kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
          do {
            MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
          } while (JFRHcW > 7);
          kSMQuBU = -1;
        }
      }
      if (kSMQuBU > -1) {
        MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
      }
      return CDAYw20(MgV0Nia);
    }
    function kSMQuBU(fFfvKj, EAgP4nl) {
      return JFRHcW(K6yn_x.slice(fFfvKj, fFfvKj + EAgP4nl));
    }
    const Mkr9AU = fFfvKj?.messages?.[0];
    if (!Mkr9AU) {
      return null;
    }
    const {
        normalizeMessageContent: EdvNTc,
        jidNormalizedUser: KqAzLOY,
        decryptPollVote: H23Rbk
      } = await ckz3zN(),
      yU2aPvH = EdvNTc(Mkr9AU.message);
    if (!yU2aPvH?.pollUpdateMessage) {
      return await dlnTUQF(EAgP4nl, Mkr9AU, TeorAg);
    }
    const sOK_h7 = AxPMjk;
    AxPMjk = new Promise(fFfvKj => {
      mhhBR3z = fFfvKj;
    }), await sOK_h7;
    const JtncQvq = yU2aPvH.pollUpdateMessage,
      Sr3ged = JtncQvq.pollCreationMessageKey;
    if (!Sr3ged?.id || !JtncQvq.vote || Sr3ged.remoteJid !== Mkr9AU.key?.remoteJid) {
      return null;
    }
    const DC1O7eL = JSON.parse(JSON.stringify((await KmByvC7("poll_message")) || null)),
      rMw8RU = DC1O7eL?.message?.find(fFfvKj => {
        function EAgP4nl(fFfvKj) {
          var EAgP4nl = "=Z.1NV>R6BCXd)Ti3jtJr!AsG#5]Mg:Q9l_S2&,}Py7px[o{(?%FaWz8^$~0@vKk|/\";+bcIY`Of*m<wE4nDeqLHuhU",
            TeorAg,
            qFtZYN,
            MgV0Nia,
            mhhBR3z,
            JFRHcW,
            kSMQuBU,
            Mkr9AU;
          TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
          for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
            var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
            if (EdvNTc === -1) continue;
            if (kSMQuBU < 0) {
              kSMQuBU = EdvNTc;
            } else {
              kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
              do {
                MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
              } while (JFRHcW > 7);
              kSMQuBU = -1;
            }
          }
          if (kSMQuBU > -1) {
            MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
          }
          return CDAYw20(MgV0Nia);
        }
        function TeorAg(fFfvKj, TeorAg) {
          return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
        }
        return Object.prototype.hasOwnProperty.call(fFfvKj, Sr3ged.id);
      }),
      ECad5B = rMw8RU?.[Sr3ged.id];
    if (!ECad5B || !Array.isArray(ECad5B.values)) {
      return null;
    }
    const cmQBg_f = fFfvKj => {
        function TeorAg(fFfvKj) {
          var TeorAg = "{_l6QNLIs$9~D!@8%U:2&k|1(5oG</qeupVxP`Mw,H)W?3h.A0>gBX]^aYCmE=Kf4*O\"T7z[j#riSJbFRyvtc+};dnZ",
            qFtZYN,
            MgV0Nia,
            mhhBR3z,
            JFRHcW,
            kSMQuBU,
            Mkr9AU,
            EdvNTc;
          qFtZYN = "" + (fFfvKj || ""), MgV0Nia = qFtZYN.length, mhhBR3z = [], JFRHcW = 0, kSMQuBU = 0, Mkr9AU = -1;
          for (EdvNTc = 0; EdvNTc < MgV0Nia; EdvNTc++) {
            var H23Rbk = TeorAg.indexOf(qFtZYN[EdvNTc]);
            if (H23Rbk === -1) continue;
            if (Mkr9AU < 0) {
              Mkr9AU = H23Rbk;
            } else {
              Mkr9AU += H23Rbk * 91, JFRHcW |= Mkr9AU << kSMQuBU, kSMQuBU += (Mkr9AU & 8191) > 88 ? 13 : 14;
              do {
                mhhBR3z.push(JFRHcW & 255), JFRHcW >>= 8, kSMQuBU -= 8;
              } while (kSMQuBU > 7);
              Mkr9AU = -1;
            }
          }
          if (Mkr9AU > -1) {
            mhhBR3z.push((JFRHcW | Mkr9AU << kSMQuBU) & 255);
          }
          return CDAYw20(mhhBR3z);
        }
        function qFtZYN(fFfvKj, qFtZYN) {
          return TeorAg(K6yn_x.slice(fFfvKj, fFfvKj + qFtZYN));
        }
        let MgV0Nia;
        if (fFfvKj.fromMe) {
          function mhhBR3z(fFfvKj) {
            var TeorAg = "Nl8V%&2[H3QKWq/.ZU,yGzFL:]6hX+aif4J0u|\"Oc7vBS)(Arb`dP_>*$ECow<DRkemMg91?x;T!=jI^sY}n@t{#p5~",
              qFtZYN,
              MgV0Nia,
              mhhBR3z,
              JFRHcW,
              kSMQuBU,
              Mkr9AU,
              EdvNTc;
            qFtZYN = "" + (fFfvKj || ""), MgV0Nia = qFtZYN.length, mhhBR3z = [], JFRHcW = 0, kSMQuBU = 0, Mkr9AU = -1;
            for (EdvNTc = 0; EdvNTc < MgV0Nia; EdvNTc++) {
              var H23Rbk = TeorAg.indexOf(qFtZYN[EdvNTc]);
              if (H23Rbk === -1) continue;
              if (Mkr9AU < 0) {
                Mkr9AU = H23Rbk;
              } else {
                Mkr9AU += H23Rbk * 91, JFRHcW |= Mkr9AU << kSMQuBU, kSMQuBU += (Mkr9AU & 8191) > 88 ? 13 : 14;
                do {
                  mhhBR3z.push(JFRHcW & 255), JFRHcW >>= 8, kSMQuBU -= 8;
                } while (kSMQuBU > 7);
                Mkr9AU = -1;
              }
            }
            if (Mkr9AU > -1) {
              mhhBR3z.push((JFRHcW | Mkr9AU << kSMQuBU) & 255);
            }
            return CDAYw20(mhhBR3z);
          }
          function JFRHcW(fFfvKj, TeorAg) {
            return mhhBR3z(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
          }
          const kSMQuBU = EAgP4nl.authState.creds.me,
            Mkr9AU = fFfvKj.addressingMode === "lid" || (fFfvKj.participant || fFfvKj.remoteJid)?.endsWith("@lid");
          MgV0Nia = Mkr9AU ? [kSMQuBU.lid, kSMQuBU.id] : [kSMQuBU.id, kSMQuBU.lid];
        } else {
          function EdvNTc(fFfvKj) {
            var TeorAg = "a]r+|gfmM>@6Ro$Zt5JqTS&V~BLkvIF0OQx;XPwdcE8*({[`N4C#\")<ep_D.%Y1,9yUi7sh/}^K!W:G2H3Az=?bulnj",
              qFtZYN,
              MgV0Nia,
              mhhBR3z,
              JFRHcW,
              kSMQuBU,
              Mkr9AU,
              EdvNTc;
            qFtZYN = "" + (fFfvKj || ""), MgV0Nia = qFtZYN.length, mhhBR3z = [], JFRHcW = 0, kSMQuBU = 0, Mkr9AU = -1;
            for (EdvNTc = 0; EdvNTc < MgV0Nia; EdvNTc++) {
              var H23Rbk = TeorAg.indexOf(qFtZYN[EdvNTc]);
              if (H23Rbk === -1) continue;
              if (Mkr9AU < 0) {
                Mkr9AU = H23Rbk;
              } else {
                Mkr9AU += H23Rbk * 91, JFRHcW |= Mkr9AU << kSMQuBU, kSMQuBU += (Mkr9AU & 8191) > 88 ? 13 : 14;
                do {
                  mhhBR3z.push(JFRHcW & 255), JFRHcW >>= 8, kSMQuBU -= 8;
                } while (kSMQuBU > 7);
                Mkr9AU = -1;
              }
            }
            if (Mkr9AU > -1) {
              mhhBR3z.push((JFRHcW | Mkr9AU << kSMQuBU) & 255);
            }
            return CDAYw20(mhhBR3z);
          }
          function H23Rbk(fFfvKj, TeorAg) {
            return EdvNTc(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
          }
          MgV0Nia = fFfvKj.participant ? [fFfvKj.participant, fFfvKj.participantAlt] : !fFfvKj.remoteJid?.endsWith("@g.us") ? [fFfvKj.remoteJid, fFfvKj.remoteJidAlt] : [];
        }
        return [...new Set(MgV0Nia.filter(fFfvKj => {
          function TeorAg(fFfvKj) {
            var TeorAg = "JKCFlLaYVyP`{ox<pkz^IH/6;SWmj5:N1r#!+g_Ge0Z>*h@}f\"DTn3X.?,$bv=7[)cE%~uQ4R2d]tBU&q(M|O9s8Awi",
              qFtZYN,
              MgV0Nia,
              mhhBR3z,
              JFRHcW,
              kSMQuBU,
              Mkr9AU,
              EdvNTc;
            qFtZYN = "" + (fFfvKj || ""), MgV0Nia = qFtZYN.length, mhhBR3z = [], JFRHcW = 0, kSMQuBU = 0, Mkr9AU = -1;
            for (EdvNTc = 0; EdvNTc < MgV0Nia; EdvNTc++) {
              var H23Rbk = TeorAg.indexOf(qFtZYN[EdvNTc]);
              if (H23Rbk === -1) continue;
              if (Mkr9AU < 0) {
                Mkr9AU = H23Rbk;
              } else {
                Mkr9AU += H23Rbk * 91, JFRHcW |= Mkr9AU << kSMQuBU, kSMQuBU += (Mkr9AU & 8191) > 88 ? 13 : 14;
                do {
                  mhhBR3z.push(JFRHcW & 255), JFRHcW >>= 8, kSMQuBU -= 8;
                } while (kSMQuBU > 7);
                Mkr9AU = -1;
              }
            }
            if (Mkr9AU > -1) {
              mhhBR3z.push((JFRHcW | Mkr9AU << kSMQuBU) & 255);
            }
            return CDAYw20(mhhBR3z);
          }
          function qFtZYN(fFfvKj, qFtZYN) {
            return TeorAg(K6yn_x.slice(fFfvKj, fFfvKj + qFtZYN));
          }
          return typeof fFfvKj === "string";
        }).map(KqAzLOY))];
      },
      AX00V1 = cmQBg_f(Mkr9AU.key);
    if (!Array.isArray(ECad5B.participates) || ECad5B.participates.length && !ECad5B.participates.some(fFfvKj => {
      return AX00V1.includes(KqAzLOY(fFfvKj));
    })) {
      return null;
    }
    if (!Mkr9AU.key.id || !AX00V1.length) {
      return null;
    }
    if (ECad5B.onlyOnce && (ECad5B.votes || []).some(fFfvKj => {
      function EAgP4nl(fFfvKj) {
        var EAgP4nl = "nO,]/$V|Tyw#?5>K+HNCo9[rv@d}R\"JU~_jI=A!SX<he)LDtz2Bk{(iZc&3b^.xgEM*qp%ma7l0;s8uYQ`4FP:fW61G",
          TeorAg,
          qFtZYN,
          MgV0Nia,
          mhhBR3z,
          JFRHcW,
          kSMQuBU,
          Mkr9AU;
        TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
        for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
          var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
          if (EdvNTc === -1) continue;
          if (kSMQuBU < 0) {
            kSMQuBU = EdvNTc;
          } else {
            kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
            do {
              MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
            } while (JFRHcW > 7);
            kSMQuBU = -1;
          }
        }
        if (kSMQuBU > -1) {
          MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
        }
        return CDAYw20(MgV0Nia);
      }
      function TeorAg(fFfvKj, TeorAg) {
        return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
      }
      return AX00V1.includes(KqAzLOY(fFfvKj));
    })) {
      return null;
    }
    const Ctw0Jid = AX00V1.map(fFfvKj => {
      function EAgP4nl(fFfvKj) {
        var EAgP4nl = "v@H5.A4jYIC$1U0EQ{k):Sc]%Bg_(#Zz[X+uqTR^DJ?byKG72fhp=xai3Wm\"|`8w}9*L,PrFteM;n6<V>d!O~os&l/N",
          TeorAg,
          qFtZYN,
          MgV0Nia,
          mhhBR3z,
          JFRHcW,
          kSMQuBU,
          Mkr9AU;
        TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
        for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
          var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
          if (EdvNTc === -1) continue;
          if (kSMQuBU < 0) {
            kSMQuBU = EdvNTc;
          } else {
            kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
            do {
              MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
            } while (JFRHcW > 7);
            kSMQuBU = -1;
          }
        }
        if (kSMQuBU > -1) {
          MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
        }
        return CDAYw20(MgV0Nia);
      }
      function TeorAg(fFfvKj, TeorAg) {
        return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
      }
      return JSON.stringify([Mkr9AU.key.remoteJid, fFfvKj, Mkr9AU.key.id]);
    });
    if (Ctw0Jid.some(fFfvKj => {
      function EAgP4nl(fFfvKj) {
        var EAgP4nl = "~ZlTH=)f_L1jidSybm/?7<u9\":aEvFWUwA4+06}&R,YQg5k]$K|3@N.28tC(nz>JxP[`%e{cXDBpqVr;^o#OGMIsh!*",
          TeorAg,
          qFtZYN,
          MgV0Nia,
          mhhBR3z,
          JFRHcW,
          kSMQuBU,
          Mkr9AU;
        TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
        for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
          var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
          if (EdvNTc === -1) continue;
          if (kSMQuBU < 0) {
            kSMQuBU = EdvNTc;
          } else {
            kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
            do {
              MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
            } while (JFRHcW > 7);
            kSMQuBU = -1;
          }
        }
        if (kSMQuBU > -1) {
          MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
        }
        return CDAYw20(MgV0Nia);
      }
      function TeorAg(fFfvKj, TeorAg) {
        return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
      }
      return (ECad5B.processedVotes || []).includes(fFfvKj);
    })) {
      return null;
    }
    const YemvEBb = [...new Set([Sr3ged.remoteJid, ...(!Sr3ged.remoteJid.endsWith("@g.us") ? [Mkr9AU.key.remoteJidAlt] : [])].filter(fFfvKj => {
      function EAgP4nl(fFfvKj) {
        var EAgP4nl = "`.3c4,W^O)e}:m*{|u7IZkGL0U1y5fV62dl9Y$sEQ]i&gqR!\"vHXDp+(Awh/_?b>MNB#oznPaF8JrCK%T[t<=~;jx@S",
          TeorAg,
          qFtZYN,
          MgV0Nia,
          mhhBR3z,
          JFRHcW,
          kSMQuBU,
          Mkr9AU;
        TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
        for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
          var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
          if (EdvNTc === -1) continue;
          if (kSMQuBU < 0) {
            kSMQuBU = EdvNTc;
          } else {
            kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
            do {
              MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
            } while (JFRHcW > 7);
            kSMQuBU = -1;
          }
        }
        if (kSMQuBU > -1) {
          MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
        }
        return CDAYw20(MgV0Nia);
      }
      function TeorAg(fFfvKj, TeorAg) {
        return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
      }
      function qFtZYN() {
        var fFfvKj = function (fFfvKj) {
          var EAgP4nl = fFfvKj.length,
            TeorAg,
            qFtZYN,
            MgV0Nia,
            mhhBR3z;
          TeorAg = [], qFtZYN = 0;
          for (MgV0Nia = 0; MgV0Nia < EAgP4nl; MgV0Nia++) TeorAg.push(MgV0Nia !== 0 && fFfvKj[MgV0Nia] > fFfvKj[MgV0Nia - 1] ? TeorAg[MgV0Nia - 1] + 1 : 1);
          for (mhhBR3z = EAgP4nl - 1; mhhBR3z >= 0; mhhBR3z--) {
            if (mhhBR3z !== EAgP4nl - 1 && fFfvKj[mhhBR3z] > fFfvKj[mhhBR3z + 1]) TeorAg[mhhBR3z] = Math.max(TeorAg[mhhBR3z], TeorAg[mhhBR3z + 1] + 1);
            qFtZYN += TeorAg[mhhBR3z];
          }
          return qFtZYN;
        };
        console.log(fFfvKj);
      }
      return typeof fFfvKj === "string" && fFfvKj;
    }))];
    let WBj6XNh;
    for (const xGay5Tj of YemvEBb) {
      function PXbvlr(fFfvKj) {
        var EAgP4nl = "\"e[&df}OGFj~:|8.hNgz^]w`kqxUV%>!p1t#2?(;JT@iMaHYR+DS$9vr=A<L,XlIy*bo{nZ4)s36KQEWP0B5_7/Ccmu",
          TeorAg,
          qFtZYN,
          MgV0Nia,
          mhhBR3z,
          JFRHcW,
          kSMQuBU,
          Mkr9AU;
        TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
        for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
          var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
          if (EdvNTc === -1) continue;
          if (kSMQuBU < 0) {
            kSMQuBU = EdvNTc;
          } else {
            kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
            do {
              MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
            } while (JFRHcW > 7);
            kSMQuBU = -1;
          }
        }
        if (kSMQuBU > -1) {
          MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
        }
        return CDAYw20(MgV0Nia);
      }
      function ylW61b(fFfvKj, EAgP4nl) {
        return PXbvlr(K6yn_x.slice(fFfvKj, fFfvKj + EAgP4nl));
      }
      WBj6XNh = await TeorAg?.loadMessage?.(xGay5Tj, Sr3ged.id);
      if (!WBj6XNh && global.store !== TeorAg) {
        WBj6XNh = await global.store?.loadMessage?.(xGay5Tj, Sr3ged.id);
      }
      if (WBj6XNh) {
        break;
      }
    }
    const X1oIjiB = EdvNTc(WBj6XNh?.message),
      VoHnig = X1oIjiB?.messageContextInfo?.messageSecret || X1oIjiB?.pollCreationMessage?.encKey || X1oIjiB?.pollCreationMessageV3?.encKey;
    if (!VoHnig) {
      return null;
    }
    const bMtoyQs = {
      encPayload: Buffer.from(JtncQvq.vote.encPayload, "base64"),
      encIv: Buffer.from(JtncQvq.vote.encIv, "base64")
    };
    let P8_rd1c;
    const MmW5yiw = {
        ...Sr3ged,
        ...WBj6XNh?.key
      },
      ajppcM9 = [...new Set([WBj6XNh?.key?.participant, WBj6XNh?.key?.participantAlt, ...cmQBg_f(MmW5yiw)].filter(fFfvKj => {
        function EAgP4nl(fFfvKj) {
          var EAgP4nl = "G6^8a(_H,U+e{TYrXgC7I0<`QV4i).syj\"Fq3tSwW|MK/D*O$1&z[~:!u#nZ@c5k%]P=;JdEbAo}h>L9xv?RBlN2fpm",
            TeorAg,
            qFtZYN,
            MgV0Nia,
            mhhBR3z,
            JFRHcW,
            kSMQuBU,
            Mkr9AU;
          TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
          for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
            var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
            if (EdvNTc === -1) continue;
            if (kSMQuBU < 0) {
              kSMQuBU = EdvNTc;
            } else {
              kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
              do {
                MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
              } while (JFRHcW > 7);
              kSMQuBU = -1;
            }
          }
          if (kSMQuBU > -1) {
            MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
          }
          return CDAYw20(MgV0Nia);
        }
        function TeorAg(fFfvKj, TeorAg) {
          return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
        }
        return typeof fFfvKj === "string";
      }).map(KqAzLOY))];
    emGO5_6: for (const vb5gGoU of ajppcM9) for (const RDwHup of AX00V1) try {
      function Jhy1Zb(fFfvKj) {
        var EAgP4nl = "{Q4|6=Pp*~C;qlmG}E@`wB_9%WoxHOg:dAha)kN0!>M<1S$F^3V8Rcr2nj[KfYT]IL7.Ju/sUb#v?i5+eX\"&,DZyt(z",
          TeorAg,
          qFtZYN,
          MgV0Nia,
          mhhBR3z,
          JFRHcW,
          kSMQuBU,
          Mkr9AU;
        TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
        for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
          var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
          if (EdvNTc === -1) continue;
          if (kSMQuBU < 0) {
            kSMQuBU = EdvNTc;
          } else {
            kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
            do {
              MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
            } while (JFRHcW > 7);
            kSMQuBU = -1;
          }
        }
        if (kSMQuBU > -1) {
          MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
        }
        return CDAYw20(MgV0Nia);
      }
      function dRq050N(fFfvKj, EAgP4nl) {
        return Jhy1Zb(K6yn_x.slice(fFfvKj, fFfvKj + EAgP4nl));
      }
      P8_rd1c = H23Rbk(bMtoyQs, {
        pollEncKey: Buffer.from(VoHnig, "base64"),
        pollCreatorJid: vb5gGoU,
        pollMsgId: Sr3ged.id,
        voterJid: RDwHup
      });
      break emGO5_6;
    } catch (error) {}
    if (P8_rd1c?.selectedOptions?.length !== 1) {
      return null;
    }
    const ID4wT3 = Buffer.from(P8_rd1c.selectedOptions[0]),
      mFEsXhv = ECad5B.values.find(fFfvKj => {
        function EAgP4nl(fFfvKj) {
          var EAgP4nl = "p!ToF<Jwxrb,KXyHa:R/*\"?L7(f2>jv#QD1UZ~;WnG4z@ieNtS[V^}A9.Ps8CM=B|`_hO{$Yugd]0&kIlcE5q6%m)3+",
            TeorAg,
            qFtZYN,
            MgV0Nia,
            mhhBR3z,
            JFRHcW,
            kSMQuBU,
            Mkr9AU;
          TeorAg = "" + (fFfvKj || ""), qFtZYN = TeorAg.length, MgV0Nia = [], mhhBR3z = 0, JFRHcW = 0, kSMQuBU = -1;
          for (Mkr9AU = 0; Mkr9AU < qFtZYN; Mkr9AU++) {
            var EdvNTc = EAgP4nl.indexOf(TeorAg[Mkr9AU]);
            if (EdvNTc === -1) continue;
            if (kSMQuBU < 0) {
              kSMQuBU = EdvNTc;
            } else {
              kSMQuBU += EdvNTc * 91, mhhBR3z |= kSMQuBU << JFRHcW, JFRHcW += (kSMQuBU & 8191) > 88 ? 13 : 14;
              do {
                MgV0Nia.push(mhhBR3z & 255), mhhBR3z >>= 8, JFRHcW -= 8;
              } while (JFRHcW > 7);
              kSMQuBU = -1;
            }
          }
          if (kSMQuBU > -1) {
            MgV0Nia.push((mhhBR3z | kSMQuBU << JFRHcW) & 255);
          }
          return CDAYw20(MgV0Nia);
        }
        function TeorAg(fFfvKj, TeorAg) {
          return EAgP4nl(K6yn_x.slice(fFfvKj, fFfvKj + TeorAg));
        }
        return ENah0m("sha256").update(fFfvKj.name).digest().equals(ID4wT3);
      });
    if (!mFEsXhv || typeof mFEsXhv.id !== "string" || !mFEsXhv.id.trim()) {
      return null;
    }
    const CEiN6N = (ECad5B.withPrefix ? qFtZYN : "") + mFEsXhv.id,
      MP66MwL = await dlnTUQF(EAgP4nl, {
        ...Mkr9AU,
        key: {
          ...Mkr9AU.key
        },
        message: {
          conversation: CEiN6N
        }
      }, TeorAg);
    if (!MP66MwL) {
      return null;
    }
    ECad5B.votes = [...new Set([...(ECad5B.votes || []), ...AX00V1])], ECad5B.processedVotes = [...(ECad5B.processedVotes || []), ...Ctw0Jid];
    if ((await ob0C2Ap("poll_message", DC1O7eL)) === false) {
      return null;
    }
    MP66MwL.isPollVote = true;
    return MP66MwL;
  } catch (error) {
    return null;
  } finally {
    mhhBR3z?.();
  }
}
function ZnlVEd() {
  ZnlVEd = function () {};
}
module.exports = {
  handle: KqAzLOY
};