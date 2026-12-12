var vWOfmv, Znmfkn, Inz7CCK, f3lESgw, urfY3P, ym2U5z, oQ7Aza, Y2C7E9;
const e9JIO4u = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x9, 0xa, 0xb, 0xf, 0x18e, 0xe, 0x5, 0x1ae, null, 0x5b, 0x1fff, 0x58, 0xd, "slice", 0x4, 0xea60, 0x13, 0x27f, "id", !0x0, 0x10, 0x1d, 0x29d, 0x4a6, void 0x0, !0x1, "gi", 0x60e, 0x631, 0x66b, 0x755, 0x743, 0x825, "[", "]", 0x3ff, 0x10000, 0xd800, 0xdc00, 0x80, 0x1f, 0xe0, 0x12, 0x17, 0xc0, 0xf0, 0x1b, 0x9bd, 0x88d, 0x84f, 0x9f0, 0x9ea, 0xa53, 0xac7, 0xcc2, 0xce4, "on", 0xd44, 0x18, 0x3c, 0x3e8, 0xd81, 0xe71, 0xe67, 0x19, 0xf87, 0x15, 0xfd5, ")", 0xf90];
function Eu0ENB(vWOfmv) {
  var Znmfkn = "JQF05%BU@Vs1c_fKtCy^RnY:iE}<aH|rk3o8&bNDX=!g/2`S+I?(;~6*z]WuZxve47T>ApM#Gql$d.w[\"O,Lj{)mh9P",
    Inz7CCK,
    f3lESgw,
    urfY3P,
    ym2U5z,
    oQ7Aza,
    Y2C7E9,
    Eu0ENB;
  Inz7CCK = "" + (vWOfmv || ""), f3lESgw = Inz7CCK.length, urfY3P = [], ym2U5z = 0, oQ7Aza = 0, Y2C7E9 = -1;
  for (Eu0ENB = 0; Eu0ENB < f3lESgw; Eu0ENB++) {
    var fmnO9AK = Znmfkn.indexOf(Inz7CCK[Eu0ENB]);
    if (fmnO9AK === -1) continue;
    if (Y2C7E9 < 0) {
      Y2C7E9 = fmnO9AK;
    } else {
      Y2C7E9 += fmnO9AK * 91, ym2U5z |= Y2C7E9 << oQ7Aza, oQ7Aza += (Y2C7E9 & 8191) > 88 ? 13 : 14;
      do {
        urfY3P.push(ym2U5z & 255), ym2U5z >>= 8, oQ7Aza -= 8;
      } while (oQ7Aza > 7);
      Y2C7E9 = -1;
    }
  }
  if (Y2C7E9 > -1) {
    urfY3P.push((ym2U5z | Y2C7E9 << oQ7Aza) & 255);
  }
  return dJb9bX(urfY3P);
}
function fmnO9AK(Znmfkn, Inz7CCK) {
  return Eu0ENB(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
}
vWOfmv = "n\"?o~yOlh&T/Y^Vt\"@6l9ak%Wsz$}b.&o_{%Cr{o6{@}ORMvWkyfh`HwR@048d^ftzsQ@q`%(Q1=%Rd5/>|b$(;G.klGf.+iw#+&^8Q:gU&I=^=N=^BIqzo`)WNQ^:Y]n/vs|JH,[;K/l^T^*Lpjh|Jhh^Aj>IrTsx0)^tSEY7DuQ7$d2)I%7acGe@!SG%eb_Vel((.9H5N:NR=Y}g1kSAji}Ri&tj7DyKnsbAt@B_7=+]q6r#1Ug7+nFN.rU1dbZ.E:CVM;]xsr#JpZgDEO[(j~1lWF5~.6yKA.lOZFdCsC\"yK>kY#t@B1+L?K55;.r#i;uC?%Dxf5I0iV|#I^UP[{ggkq3w`|1C*l#@;78Hw]w\"JZn0?Es|%=r2f66#!qWia75A=G>No]0/XfgAlEumQCcggnlPLg_[ziG=5%e,L(Mr<aZu@_ltFdE[(E6IAv|B0Y^&++](@yOJ^&Mu6*di8:6VZbrdiB;sZb$@<\"0L.ukjoUzY55~<0$(t@0nxNZ11k^o)iKZ.+A&|B];U*Lr:p!ysXbg2sMbVLO076|#yF4(fo%ho]AWqV0pxg/_<XXAn|gtxX1#@zLv*#8kEZq:;bg>kFGZFV${Eyr8jG|.$\"PV${Eyr8j{:TIja{=7$ds2$pfJbYdlf`6C3/Oj$KfmiWA4@f\"w,~$\"EhmF/nN]o.8|*GNmk}3`i=5V*v(R`F*:v)X+@/?8?]=pPo:JRnAd_HuOuyr,F__%W&HH~yU.mthsKxbC)kzn}Y:1N%yT}>(SO09g[>GzKv%BEv+[`l#E4YSP!NjQ&tBkF0o9=D^sTsH221P&.WH&4We@3k9l(o6nq\",:@O(Q/QdmKUey#Mf(4?CLoxnV2xiq6@dzk6^lN~ziY_:$Pqu}9~+261A4#g.r9*y?%NiX_&5|)%2+JV%Trc9N_pKV${Eyr8jb2UxqNQd9b8UK$AI%V7nj[Em^It;^RC!qwrq*y}#eNmkY&q_M%V8Zq4W<jQ;|11lST(Q^VwiY;b[2%wlb,],LSJ=Jt.oD~qqb||qeJ:oUz*(:p&u*arI5zT);xCl/#7V_3#e~#Ro<#r`fX}3Iett}5kNP*<7.)R&$*WR9lk_MS8[n2UKE^[FZDZf{>[vI]V,#&SL$D]V:Jc|fPtl4sk&;PXDhy}#eMHyBsT(?Ga1W._KfrBX5~Pk<#P)QqXzQ(,?YD)2Sg\"Z^h|I^~zW0_d[fpe8a)x(b+h?;5ChutYS$TRFaR]$`9?8,D9_7L0pf{)7m$aC0fwp@OVh@mg@Z$4#>U?mtQu[;pYk.a_.#>Zc?)|3E7fGIcxq5Zxw]p/U{Q7]ihGJ;4~~<qnB(Q?6~sj|)&MnYIM_1*OfMt\"k&!Z\"y[G:EHDP&r1~HF:+q>9<b.{qukypN*Tnw1~<w()lLRH2S@S{n&`E:e5O{_5hbLw:2*jrvV}c12xgBGH4[}iU[=T1q#+V%M2={>GcZL~~_}~oV%dPh&D0QJokc=7%^dbMS^lwA{)u#I)%x=DvH09uzU`SM_gF@#ON1g@OQY>|^O]^D4FC;h]gmgd?Rl#[ipj!4oy6_CY}j8vyV8rG{YRr!RW.KMw,7?k}=v$:D_S_EIJS^PXe+_0YrjQ5#h:el[8sn,,DI_$$L17m~IDwyFW]@q;@zu,4$?}^&W)#r<n7WmeTafv!%K9BUev7WdleaC=7YWb#73P`M$A*v!%qL4NO0}}g#WXXUE]D,#gEU_A.QeiGCo9[Z0Y/O@#ON1g@OQYdSAX62mN+QRl7\"O5|{K`}Ub;enpX5crp:tN2$+Y=Gt*0jt*W.U+PHRt:TjSKl2~||7HYF:18:];7lrQ+dkWP~5uW2~1d:zYPhbx>C/0FCAh5IRC~ZS#|x+!(`=`S~BvUFfYBaz|W|fk=`ODA(Emx=@|0TB3bM.fn:GkpvCivK)0,TB3bM.U+n=y,|WW!fn:GkpvCihcy,|WW!Ua1yJmMl%ht:f&5<PiqlB97Ml%ht:bRK=u^Td2QU|bU|ArD_;DEMGqPJkBlemVGElJOcF7Ht<RnCQDl.Ld~>:(Lk(I~qq+98qeRsKX!yR#e8:?mkX`Um4OZKW8uR3wuMje`0[EgjaY=0c@.#0#y#D9lM;<DdCE[`kGKEBW:`G{y07E@^!#Q[7}5Ky}u*mm!x.NHo9Ldx{%p@&[%@ptV^Nx:+7+~$h0.rSjbed*+ZBO1Mk?0(\"CJx@KRDu.uE5~VpccrEfSqO/}+OWvC~_M]feNGEde>r]{=N$ztQjK`Mc0`Dv<AEML2.$YW=5j!\"XB%lMk;VnVYWU3|NSK)eNhX[?ka%m\"9=<K{y\"jcRk!Q}o4z,2@6>K3SWfjLY]z&DCl[c*<mH*}N:)N0na!+q0I<9b2Xp>&/haC3>J\"Z2QxMNJl@Sa|fBQxk/X[sZe?D(|R43n`F]r*;u|oQSK)eNhX[;q3z2<Bb|]YPQXdF?ka%m\"wA4_m6./dxW1Kr7JE`xGqIcDdzxg\"r1.J3@i/5W.r<%Vc[4Ta+7x[U2JXE,2D#E{y{$}.<>xQ%8LI6{Ht4$V}O)YCyZ&G0|>Vpu?5u~]w|s4j[jz44KtP!4lUoVRxCFbr$g$gy}FH^}Ty}Pt$CxGLkKNHy>d9gy41ot[sy}Y%h5HVbr6%mn=}pf[`k}fg.,y}`%.I4l}/GR~<g8f9~6q_e09Wfqi`W*5#7g7r,M.`x_&Gdgq/!ZU*2%knvM;oA^^q]);]4@J$Qvc69#XRn^q:qQxTN1XJa&(e*HjjG|$oMOj$,0S`nBht7IbGI~_nc~r<?N9RuBM_G#W+uBZL26@Y.);bGI~_nc~5p,syd5:3L{HIt]39>Wb0~bM=heH7.I8rT2B#C{IlnTqy14Zwh_J]!B%GbAR0#HnjjemQ:pl5+7wtF[;E;V]OS6BlS4fCLfSr[IeTg1KsN:~\"ka|&R;@NIo=nG<iEadXD_j*iu@QG*KFdIeuWvT3u[7Gn@V!<9Ea&w@,WIy4L)u{&dgF02G#ZKo>8DUBPcD:Ms3%T>ollDUe$A*UrBO\":=*U`=mi9Xsq5UX>XF*{ZSn0|3)?0wMfNBl~zLpb&[gR^Eb.>6iI~&6?$mz<tb]_Z>dV=/pjf@D?0wMUMH1;CENjf)D|t7hm<bv;Cobuf63;tb]3|%i;#!.e$98imIO[_<8vYd,0K%|Bh7M_*t3%\"8ui;u9&&Gy0g`nBpn_6TO5#7gx_|BxM_D][`/V_i}Sw:4PBoQCX9,kz<~)a|<_j\"gadA`x3nm5,_)a=(z@T&pnUc_#m<&GRO^lDQZ$|Gp&og8\"AZ/V:1LKc#3$W~kiipy&^MwH{&glosA\"Ly)b#b;!\"T\"[wHdR07Ojm2@$F;kPEnDP0%mm[*{hDrR{DZ+~dni4hmU@TRMq<r&&me3`R^~Q:,M4C40NK)}WMOQ/UVB>R&w<*[X_#CPAwO>`E_oyC(FPCWewtL$nnM75Fdd=U+YNE`!K^gUg92B\".CVQo%0rAj=!hNQIzV6$Ba:(C2+fc](sp@Ki]g.;<j2~zIl[[u\"mm3qRBvmnhZz<Oc!.Kf2pYl1ENzdj8B2fpTi/x*2?z@dmH1E{R/Z\"+]YC2w_LvDz4M4V4u$>6wDxe)v~zYx(!BMsV(4ibE!BMsV(@<QNbpDu0B4Z`++,[@bTl;Yrv:PZ+7y(<h3L?XQGbL/eCOI98!x_ZRc2.VsPzT,hIX9g:Smd3xyD:hH~cKP#nQ7~_gECU!hQw==V#Tp0+*|dV+PhQw==VrlSktYyKqhv}K\"__R(3[dPUy3]JK_:x;wFvaLC{~JedRF&x34GQ>&+YxM]F`Ox\"p:By)=p#x86gZHKw=+V#YA?`(OKy}t9Y^hRx(4/Bu(H##q\"6k[U8y<dgL&KPCA9avG;,yRZ/N.dI`N8w=`.Ga3T>r#uE4hkJDY0~,)#qeY=5#JS$3p%K^A^8W+6ThBuzJ>!}te_)UQ$ry*Zd4`cA_8N{qNfc8fw4e0/7`JGZqT$dg_R=U/J^5K:<kCavu3qpN!1}\"hI9I/fL*NkueHFMmZ\"JP/hx#[ezjYgFFYUV(A(,B<?j|Xq_/}R|xcncj,oX\"j^lEPJ^5K%6%zF2D2*5{{lEK5M{j,0UD7m\"T+[}MjFe[e@wl6[Mhxq[I1+2%}Eg5RJ^5K.)k:Y%p)Vw<s\"+Eo5gGEK*K&jXXSm8i.Cu<=PHz#NM1BYeO~mGT8^\":#O(Pj8;\"{z+f&<`xoP$^31)>(kuqxg\"M{2J^SfJS5hxg\"M{[3!~vP:`^*<DxM.SlLZZu5h6xj<)rBe~vLZ`)}TfiORm=PZ^QT(7uJ^5K4xq^Q4!e$^0DzqIGs&}dgERz#B{Y(y%GSJWX`LC%.O&g3WK[(uR,4ZoN<EdDzqIGs&}dgERz#B{Y(y%GSJWX`LC%.O&g3WK[(uR,4ZoN<EdDzqIGs&}dgERz#B{Y(y%GSJWX`LC~#S^rA(;.g\"JbU&(;.g\"r(b^ge^N6XpRL@nq,\"uCW;+<U(Cn@a+]UdS$Je]h]A&.g\"D^U;:l?m04VndRF?$6CgfCo7RnO7TEp4gngDsJt5F0vMAtFRKVMwIpDP3EuP37Yq22pHD6EvfqXUAVJN85k7T3px3tbFUZp5pUFsaTJnlQyMfGLf6XoEo46c0rz9cuczPct5MnMDBeOWBTqi5ozaTue6O8vETgh";
function ecUtF2() {
  var vWOfmv = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Znmfkn,
    Inz7CCK,
    f3lESgw;
  Znmfkn = void 0x0, Inz7CCK = [];
  try {
    Znmfkn = Object, Inz7CCK.push("".__proto__.constructor.name);
  } catch (e) {}
  gyxTsi: for (f3lESgw = 0; f3lESgw < vWOfmv.length; f3lESgw++) try {
    var urfY3P;
    Znmfkn = vWOfmv[f3lESgw]();
    for (urfY3P = 0; urfY3P < Inz7CCK.length; urfY3P++) if (typeof Znmfkn[Inz7CCK[urfY3P]] === "undefined") continue gyxTsi;
    return Znmfkn;
  } catch (e) {}
  return Znmfkn || this;
}
Znmfkn = ecUtF2() || {}, Inz7CCK = Znmfkn.TextDecoder, f3lESgw = Znmfkn.Uint8Array, urfY3P = Znmfkn.Buffer, ym2U5z = Znmfkn.String || String, oQ7Aza = Znmfkn.Array || Array, Y2C7E9 = function () {
  var vWOfmv = new oQ7Aza(128),
    Znmfkn,
    Inz7CCK;
  Znmfkn = ym2U5z.fromCodePoint || ym2U5z.fromCharCode, Inz7CCK = [];
  return function (f3lESgw) {
    var urfY3P, oQ7Aza, Y2C7E9, Eu0ENB;
    oQ7Aza = void 0x0, Y2C7E9 = f3lESgw.length, Inz7CCK.length = 0;
    for (Eu0ENB = 0; Eu0ENB < Y2C7E9;) {
      oQ7Aza = f3lESgw[Eu0ENB++], oQ7Aza <= 0x7f ? urfY3P = oQ7Aza : oQ7Aza <= 0xdf ? urfY3P = (oQ7Aza & 31) << 6 | f3lESgw[Eu0ENB++] & 63 : oQ7Aza <= 0xef ? urfY3P = (oQ7Aza & 15) << 12 | (f3lESgw[Eu0ENB++] & 63) << 6 | f3lESgw[Eu0ENB++] & 63 : ym2U5z.fromCodePoint ? urfY3P = (oQ7Aza & 7) << 18 | (f3lESgw[Eu0ENB++] & 63) << 12 | (f3lESgw[Eu0ENB++] & 63) << 6 | f3lESgw[Eu0ENB++] & 63 : (urfY3P = 63, Eu0ENB += 0x3), Inz7CCK.push(vWOfmv[urfY3P] || (vWOfmv[urfY3P] = Znmfkn(urfY3P)));
    }
    return Inz7CCK.join("");
  };
}();
function dJb9bX(vWOfmv) {
  return typeof Inz7CCK !== "undefined" && Inz7CCK ? new Inz7CCK().decode(new f3lESgw(vWOfmv)) : typeof urfY3P !== "undefined" && urfY3P ? urfY3P.from(vWOfmv).toString("utf-8") : Y2C7E9(vWOfmv);
}
function osrQTJk(vWOfmv, Znmfkn, Inz7CCK) {
  switch (vWOfmv) {
    case "nvMJnTE":
      return Znmfkn * Inz7CCK;
  }
}
function EXQ5Ie() {}
function a0ippN() {}
const cWES8y2 = require("chalk"),
  mqT2QAk = require("path"),
  aLohtL = require("fs"),
  FWHmSC = () => {
    return require("../../config");
  },
  {
    commands: unZC759
  } = require("../plugin"),
  {
    getData: MDvLA9U,
    storeData: ognh0XZ
  } = require("../db"),
  {
    smsg: BSJ_eZA
  } = require("../message"),
  {
<<<<<<< HEAD
    wtype: fU1CGyi,
    prefix: ahP4nIu,
    getWtype: Z6bC6fc,
    getMeta: _P5aYw,
    parseJid: pfmNYF,
    Baileys: vHI_RWD,
    toBoolean: HGZ_zY
  } = require("../func"),
  Kia96E = require("./poll"),
  KbAfnce = require("./cmd"),
  ngzYzU = require("../kws"),
  lE9ONU = FWHmSC().OWNER_NUMBER,
  c1Comz = "" + lE9ONU + "@s.whatsapp.net",
  ZdiQB_e = (FWHmSC().WORKTYPE && FWHmSC().WORKTYPE.toLowerCase().trim()) == "public" ? "public" : "private";
=======
    Baileys: getBaileysApi
  } = require("../func"),
  Kia96E = require("./poll"),
  KbAfnce = require("./cmd");
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
global.stats = {
  msgc: 0,
  cmdc: new Map(),
  cmdl: []
};
const jU9n5UK = new Map(),
  Xl48GfE = new Map();
let LGeS7sX = null,
  io1jBbm = 0,
  AJR6xJ = null,
  DuAkK4 = 0;
const CLUV4nC = () => {
  function Znmfkn(Znmfkn) {
    var Inz7CCK = "!4vI)i0{VxX9fDz*MO$uST\"3ylrR>oJKqh(|;<`@cBp7=P5YAF61m~&tQE}gC[wNHb].d,?a:UZ+ek#%_8WLGn2js^/",
      vWOfmv,
      f3lESgw,
      urfY3P,
      ym2U5z,
      oQ7Aza,
      Y2C7E9,
      Eu0ENB;
    vWOfmv = "" + (Znmfkn || ""), f3lESgw = vWOfmv.length, urfY3P = [], ym2U5z = 0, oQ7Aza = 0, Y2C7E9 = -1;
    for (Eu0ENB = 0; Eu0ENB < f3lESgw; Eu0ENB++) {
      var fmnO9AK = Inz7CCK.indexOf(vWOfmv[Eu0ENB]);
      if (fmnO9AK === -1) continue;
      if (Y2C7E9 < 0) {
        Y2C7E9 = fmnO9AK;
      } else {
        Y2C7E9 += fmnO9AK * 91, ym2U5z |= Y2C7E9 << oQ7Aza, oQ7Aza += (Y2C7E9 & 8191) > 88 ? 13 : 14;
        do {
          urfY3P.push(ym2U5z & 255), ym2U5z >>= 8, oQ7Aza -= 8;
        } while (oQ7Aza > 7);
        Y2C7E9 = -1;
      }
    }
    if (Y2C7E9 > -1) {
      urfY3P.push((ym2U5z | Y2C7E9 << oQ7Aza) & 255);
    }
    return dJb9bX(urfY3P);
  }
  function Inz7CCK(Inz7CCK, f3lESgw) {
    return Znmfkn(vWOfmv.slice(Inz7CCK, Inz7CCK + f3lESgw));
  }
  setInterval(() => {
    function Znmfkn(Znmfkn) {
      var Inz7CCK = "d[t~1EznVro{gNS5=`Rp(^]|2abMD*)l<vemBuxX+;fk?j_I\"sZGQq8L,O7}T%c9Cy:#i@U3!A&64w0PH$WhJ/>KY.F",
        f3lESgw,
        urfY3P,
        ym2U5z,
        vWOfmv,
        oQ7Aza,
        Y2C7E9,
        Eu0ENB;
      f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], vWOfmv = 0, oQ7Aza = 0, Y2C7E9 = -1;
      for (Eu0ENB = 0; Eu0ENB < urfY3P; Eu0ENB++) {
        var fmnO9AK = Inz7CCK.indexOf(f3lESgw[Eu0ENB]);
        if (fmnO9AK === -1) continue;
        if (Y2C7E9 < 0) {
          Y2C7E9 = fmnO9AK;
        } else {
          Y2C7E9 += fmnO9AK * 91, vWOfmv |= Y2C7E9 << oQ7Aza, oQ7Aza += (Y2C7E9 & 8191) > 88 ? 13 : 14;
          do {
            ym2U5z.push(vWOfmv & 255), vWOfmv >>= 8, oQ7Aza -= 8;
          } while (oQ7Aza > 7);
          Y2C7E9 = -1;
        }
      }
      if (Y2C7E9 > -1) {
        ym2U5z.push((vWOfmv | Y2C7E9 << oQ7Aza) & 255);
      }
      return dJb9bX(ym2U5z);
    }
    function Inz7CCK(Inz7CCK, f3lESgw) {
      return Znmfkn(vWOfmv.slice(Inz7CCK, Inz7CCK + f3lESgw));
    }
    const f3lESgw = Date.now();
    for (const [urfY3P, ym2U5z] of jU9n5UK) if (f3lESgw - ym2U5z > 0x1b7740) {
      jU9n5UK.delete(urfY3P);
    }
  }, osrQTJk("nvMJnTE", 5, 60) * 1000);
};
CLUV4nC();
const FoGLQxV = Znmfkn => {
    function Inz7CCK(Znmfkn) {
      var Inz7CCK = "AkoH)T_;I|!(e[P:@cKm.Mr?UN&z~Q5fbDxnOt6C#y0d8Ss`EW<wg21%q9RLBp+\"^/=>4Z]u,7*h{v}$jFJilGYVaX3",
        f3lESgw,
        vWOfmv,
        urfY3P,
        ym2U5z,
        oQ7Aza,
        Y2C7E9,
        Eu0ENB;
      f3lESgw = "" + (Znmfkn || ""), vWOfmv = f3lESgw.length, urfY3P = [], ym2U5z = 0, oQ7Aza = 0, Y2C7E9 = -1;
      for (Eu0ENB = 0; Eu0ENB < vWOfmv; Eu0ENB++) {
        var fmnO9AK = Inz7CCK.indexOf(f3lESgw[Eu0ENB]);
        if (fmnO9AK === -1) continue;
        if (Y2C7E9 < 0) {
          Y2C7E9 = fmnO9AK;
        } else {
          Y2C7E9 += fmnO9AK * 91, ym2U5z |= Y2C7E9 << oQ7Aza, oQ7Aza += (Y2C7E9 & 8191) > 88 ? 13 : 14;
          do {
            urfY3P.push(ym2U5z & 255), ym2U5z >>= 8, oQ7Aza -= 8;
          } while (oQ7Aza > 7);
          Y2C7E9 = -1;
        }
      }
      if (Y2C7E9 > -1) {
        urfY3P.push((ym2U5z | Y2C7E9 << oQ7Aza) & 255);
      }
      return dJb9bX(urfY3P);
    }
    function f3lESgw(Znmfkn, f3lESgw) {
      return Inz7CCK(vWOfmv.slice(Znmfkn, Znmfkn + f3lESgw));
    }
    return Znmfkn && Znmfkn.message && Znmfkn.key?.id;
  },
  OAz7kZ0 = async () => {
    const vWOfmv = Date.now();
    if (LGeS7sX && vWOfmv - io1jBbm < 60000) {
      return LGeS7sX;
    }
    LGeS7sX = (await MDvLA9U("banned")) || [], io1jBbm = vWOfmv;
    return LGeS7sX;
  },
  Y_KPFPR = async () => {
    function Znmfkn(Znmfkn) {
      var Inz7CCK = "dt>[!6CR&Dq1(_7xwf^Hb|@2L85pGU0k/#o;)]P4?O$AZW=hB,agmsF}{JK+vQnyl.icr%I9\"3<j*euYS:MzNTX`E~V",
        f3lESgw,
        vWOfmv,
        urfY3P,
        ym2U5z,
        oQ7Aza,
        Y2C7E9,
        Eu0ENB;
      f3lESgw = "" + (Znmfkn || ""), vWOfmv = f3lESgw.length, urfY3P = [], ym2U5z = 0, oQ7Aza = 0, Y2C7E9 = -1;
      for (Eu0ENB = 0; Eu0ENB < vWOfmv; Eu0ENB++) {
        var fmnO9AK = Inz7CCK.indexOf(f3lESgw[Eu0ENB]);
        if (fmnO9AK === -1) continue;
        if (Y2C7E9 < 0) {
          Y2C7E9 = fmnO9AK;
        } else {
          Y2C7E9 += fmnO9AK * 91, ym2U5z |= Y2C7E9 << oQ7Aza, oQ7Aza += (Y2C7E9 & 8191) > 88 ? 13 : 14;
          do {
            urfY3P.push(ym2U5z & 255), ym2U5z >>= 8, oQ7Aza -= 8;
          } while (oQ7Aza > 7);
          Y2C7E9 = -1;
        }
      }
      if (Y2C7E9 > -1) {
        urfY3P.push((ym2U5z | Y2C7E9 << oQ7Aza) & 255);
      }
      return dJb9bX(urfY3P);
    }
    function Inz7CCK(Inz7CCK, f3lESgw) {
      return Znmfkn(vWOfmv.slice(Inz7CCK, Inz7CCK + f3lESgw));
    }
    const f3lESgw = Date.now();
    if (AJR6xJ && f3lESgw - DuAkK4 < 60000) {
      return AJR6xJ;
    }
    AJR6xJ = (await MDvLA9U("permit_cmd")) || {}, DuAkK4 = f3lESgw;
    return AJR6xJ;
  },
  jIcLR2_ = async (Znmfkn, Inz7CCK, f3lESgw) => {
    try {
      function urfY3P(Znmfkn) {
        var Inz7CCK = "k9BdCLbZe0fz\"l:$<TNi|K23VsG7S~j[g^Ww8AX)&x=4F@n.ya]#u*_Mo}/q{p;O,6?(r5Q`RctI%E+UhmH!JD1Y>vP",
          f3lESgw,
          urfY3P,
          ym2U5z,
          oQ7Aza,
          Y2C7E9,
          Eu0ENB,
          ecUtF2;
        f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
        for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
          var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
          if (osrQTJk === -1) continue;
          if (Eu0ENB < 0) {
            Eu0ENB = osrQTJk;
          } else {
            Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
            do {
              ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
            } while (Y2C7E9 > 7);
            Eu0ENB = -1;
          }
        }
        if (Eu0ENB > -1) {
          ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
        }
        return dJb9bX(ym2U5z);
      }
      function ym2U5z(Znmfkn, Inz7CCK) {
        return urfY3P(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
      }
      if (Znmfkn.type !== "notify") {
        return;
      }
      const oQ7Aza = Znmfkn.messages?.[0];
      if (!FoGLQxV(oQ7Aza)) {
        return;
      }
      if (oQ7Aza.messageStubType) {
        return;
      }
      const Y2C7E9 = oQ7Aza.key.id;
      if (jU9n5UK.has(Y2C7E9)) {
        return;
      }
      jU9n5UK.set(Y2C7E9, Date.now());
      if (oQ7Aza.key.remoteJid?.endsWith("@g.us")) {
        function Eu0ENB(Znmfkn) {
          var Inz7CCK = "~(c?e5G{#B=QF]}`Po@mEa3MOgzkqRZu\",h^$l%<C.4L)V+fIK/T>npy6JX_[ib;U1s92w7SH!dtj*DN:vx0r|&8AWY",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function ecUtF2(Znmfkn, Inz7CCK) {
          return Eu0ENB(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        const osrQTJk = oQ7Aza.key.remoteJid;
        if (!Xl48GfE.has(osrQTJk)) {
          try {
            function a0ippN(Znmfkn) {
              var Inz7CCK = "Mw:<_%}u8+Wl3*s&2xvO,.i;j>n)XbPILE#e\"Jh!r$DQqcR5=KZ4~d1|@]`7?kCSUm^a{Gy9oTHgAY/tVN(6z0FBp[f",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function mqT2QAk(Znmfkn, Inz7CCK) {
              return a0ippN(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            const aLohtL = await _P5aYw(Inz7CCK, osrQTJk);
            let fU1CGyi = (await MDvLA9U("lidJids")) || {},
              lE9ONU = false;
            for (let c1Comz of aLohtL.participants) {
              function ZdiQB_e(Znmfkn) {
                var Inz7CCK = "vl9Zcga&nom*A@uwU=YSf4(1bCkp+>y3BJxHq.\"KM!Vd)Rt72,$Q0O%sDWiG]L8[#?5:{r_T<NezP}/;|FIj`Eh~X6^",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function LGeS7sX(Znmfkn, Inz7CCK) {
                return ZdiQB_e(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              if (c1Comz.id && c1Comz.jid || c1Comz.phoneNumber && !fU1CGyi[c1Comz.id]) {
                function io1jBbm(Znmfkn) {
                  var Inz7CCK = "rtQX<&cev5o39R1CZ*M!h7P`8pz^}SE@VqaDsL?dWu;mGfn$]:2=jN#\"(>gT,.A{UJH[Fbk4wl6K0Yy/_|OI%)~i+xB",
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2;
                  f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                  for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                    var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                    if (osrQTJk === -1) continue;
                    if (Eu0ENB < 0) {
                      Eu0ENB = osrQTJk;
                    } else {
                      Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                      do {
                        ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                      } while (Y2C7E9 > 7);
                      Eu0ENB = -1;
                    }
                  }
                  if (Eu0ENB > -1) {
                    ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                  }
                  return dJb9bX(ym2U5z);
                }
                function AJR6xJ(Znmfkn, Inz7CCK) {
                  return io1jBbm(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                }
                fU1CGyi[c1Comz.id] = c1Comz.jid || c1Comz.phoneNumber, lE9ONU = true;
              }
            }
            if (lE9ONU) {
              function DuAkK4(Znmfkn) {
                var Inz7CCK = "Pm;nD`NsJZ2x@[UIOi>Te~d3?QovVc(H,b.*E16rk\"<CYt0|+A]Lf=yh$/&B)#pW54}7qMR%SG^X9K_!Fg:8auzlw{j",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function CLUV4nC(Znmfkn, Inz7CCK) {
                return DuAkK4(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              await ognh0XZ("lidJids", fU1CGyi);
            }
            Xl48GfE.set(osrQTJk, true);
          } catch (e) {
            function jIcLR2_(Znmfkn) {
              var Inz7CCK = "^p2D4x}C3kzy/]ZY!Q&L7{5>isMbGduEF`ceq1)<.6=@lv#w$|B\",(XNKJmT_n+ao[VIP%WRjH?hf:t8Or*UA~;S0g9",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function _8pFbOi(Znmfkn, Inz7CCK) {
              return jIcLR2_(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            console.log("Error saving lidJids for group:", e.message);
          }
        }
      }
      let LbpPqb;
      const {
          normalizeMessageContent: gYV2ELD
        } = await getBaileysApi(),
        kUW3qU = gYV2ELD(oQ7Aza.message),
        ZEr7lWO = Boolean(kUW3qU?.pollUpdateMessage);
      if (ZEr7lWO) {
        function N3_rBM(Znmfkn) {
          var Inz7CCK = "@f$d{hoscb\"j4e_pYtk~K8;2[R5|16x*i=E3mBHA!<%,P#v?CnDG7&>`wLJ(a/y)9F^zM:OXqg]NUVIluZW}0TSQ.r+",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function WWllcj(Znmfkn, Inz7CCK) {
          return N3_rBM(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        LbpPqb = await Kia96E.handle(Znmfkn, Inz7CCK, f3lESgw, ahP4nIu);
        if (!LbpPqb) {
          return;
        }
      } else {
        LbpPqb = await BSJ_eZA(Inz7CCK, oQ7Aza, f3lESgw);
      }
      global.stats.msgc++;
      const FIPeUe = FWHmSC().ALWAYS_ONLINE,
        XuGaZ_ = HGZ_zY(FIPeUe) ? "available" : FWHmSC().BOT_PRESENCE || "unavailable";
      if (LbpPqb.chat !== "120363420506313518@g.us") {
        function jpO8R6(Znmfkn) {
          var Inz7CCK = "&Q>ti8pYVUB`Ib/n!.(R_jTD~<XFN:[?,zLe*sha=CO+vM@;oKw]gd$rEf^5{x\"m2ZS3luy#HkcJ}41%90PWqG7)A|6",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function F06uQ3(Znmfkn, Inz7CCK) {
          return jpO8R6(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        Inz7CCK.sendPresenceUpdate(XuGaZ_, LbpPqb.chat).catch(() => {});
      }
      if (oQ7Aza.key.remoteJid === "status@broadcast") {
        function meybm7v(Znmfkn) {
          var Inz7CCK = "@)SY3P5,/;og|WM+kz$Gq=vuN]_wjFO>{82e\"Tt(`%rV1d*Cl.EUpam&f<6yQ~D[ci0#7s^Lbhx:?Rn}ZK4AHJXBI9!",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function o_gaZIw(Znmfkn, Inz7CCK) {
          return meybm7v(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        if (HGZ_zY(FWHmSC().STATUS_VIEW)) {
          function d3SmqrL(Znmfkn) {
            var Inz7CCK = "uZF0H\"DzQ;c#(lP$2I:vhp@<_].%kAtX7O)nB16~/{}URGsqNYw&C8Er!Sbm^y>3fKag,Txi9[V?We4+Ld*M=o|`J5j",
              f3lESgw,
              urfY3P,
              ym2U5z,
              oQ7Aza,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(ym2U5z);
          }
          function Pd_imZ(Znmfkn, Inz7CCK) {
            return d3SmqrL(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          if (HGZ_zY(FWHmSC().STATUS_VIEW) === true) {
            function Iy7NXa(Znmfkn) {
              var Inz7CCK = "{JV7U,~rx+]<K6ta%.Dh`gFWq3Bz?8YHNy159pu(^G@\"d!A|cvT)2wbCiolSPR:O/;snLE$>kf=Z}0*e#m_jX4MQI[&",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function qIWmSc(Znmfkn, Inz7CCK) {
              return Iy7NXa(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
          } else {
            function _JF9vWj(Znmfkn) {
              var Inz7CCK = "hfy4w{JHc&r9`2dB_;R0+?\"KPDLC<YSU#,~avOT!$oXMzq8(6=57bmjZ):Eu%^QG/ANepx1]}VIWt@gl|3is[n.Fk>*",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function ASpxsm(Znmfkn, Inz7CCK) {
              return _JF9vWj(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            if (FWHmSC().STATUS_VIEW.match(new RegExp("only-view", "gi"))) {
              function NcrD7X(Znmfkn) {
                var Inz7CCK = "Fcn/vI?]J|9=2[*s7Z8bqu_@oC<#)Q~H(Or1gX%wh!tA$^My6il}>;\":`fzVxTYBjDUGaS{&e.PLpd,mRk40E35K+WN",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function oAfmYg(Znmfkn, Inz7CCK) {
                return NcrD7X(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              function HRbtBd() {
                var Znmfkn = function (Znmfkn, f3lESgw) {
                    return Inz7CCK({}, Znmfkn, f3lESgw);
                  },
                  Inz7CCK;
                Inz7CCK = function (Znmfkn, f3lESgw, urfY3P) {
                  var ym2U5z = {},
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB;
                  if (Znmfkn[f3lESgw + urfY3P] !== undefined) return Znmfkn[f3lESgw + urfY3P];
                  if (f3lESgw === urfY3P) return true;
                  for (oQ7Aza = 0; oQ7Aza < f3lESgw.length; oQ7Aza++) {
                    if (ym2U5z[f3lESgw[oQ7Aza]] === undefined) ym2U5z[f3lESgw[oQ7Aza]] = 0;
                    if (ym2U5z[urfY3P[oQ7Aza]] === undefined) ym2U5z[urfY3P[oQ7Aza]] = 0;
                    ym2U5z[f3lESgw[oQ7Aza]]++, ym2U5z[urfY3P[oQ7Aza]]--;
                  }
                  for (Y2C7E9 in ym2U5z) if (ym2U5z[Y2C7E9] !== 0) {
                    Znmfkn[f3lESgw + urfY3P] = false;
                    return false;
                  }
                  for (Eu0ENB = 1; Eu0ENB < f3lESgw.length; Eu0ENB++) if (Inz7CCK(Znmfkn, f3lESgw.substr(0, Eu0ENB), urfY3P.substr(0, Eu0ENB)) && Inz7CCK(Znmfkn, f3lESgw.substr(Eu0ENB), urfY3P.substr(Eu0ENB)) || Inz7CCK(Znmfkn, f3lESgw.substr(0, Eu0ENB), urfY3P.substr(urfY3P.length - Eu0ENB)) && Inz7CCK(Znmfkn, f3lESgw.substr(Eu0ENB), urfY3P.substr(0, urfY3P.length - Eu0ENB))) {
                    Znmfkn[f3lESgw + urfY3P] = true;
                    return true;
                  }
                  Znmfkn[f3lESgw + urfY3P] = false;
                  return false;
                }, console.log(Znmfkn);
              }
              const NiExdsU = pfmNYF(FWHmSC().STATUS_VIEW);
              if (NiExdsU.includes(LbpPqb.sender)) {
                function rQyd1dg(Znmfkn) {
                  var Inz7CCK = ".x8q?KT;OtHc@V[1L${\"%7rXlw}:k_u^o(]!W<yfS6BgPFs/`=Y*0)MZRad|C~E35&Ai>JpnDbh4N9e,z#+G2ImUvjQ",
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2;
                  f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                  for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                    var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                    if (osrQTJk === -1) continue;
                    if (Eu0ENB < 0) {
                      Eu0ENB = osrQTJk;
                    } else {
                      Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                      do {
                        ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                      } while (Y2C7E9 > 7);
                      Eu0ENB = -1;
                    }
                  }
                  if (Eu0ENB > -1) {
                    ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                  }
                  return dJb9bX(ym2U5z);
                }
                function Q9jFGo(Znmfkn, Inz7CCK) {
                  return rQyd1dg(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                }
                Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
              }
            } else {
              function vPW1vLy(Znmfkn) {
                var Inz7CCK = "5nIL&TR)]Or.W_K0p<DJ1Uh+f8A7P>}Qj6CFt:[(V,d2ym4bHG%X$Y;xgNazwi{Sq|#*`=k\"9es@lEu?/Mov!^~ZB3c",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function DEKHcsh(Znmfkn, Inz7CCK) {
                return vPW1vLy(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              if (FWHmSC().STATUS_VIEW.match(new RegExp("not-view", "gi"))) {
                function B_fBCve(Znmfkn) {
                  var Inz7CCK = "24&qRHATc%98vKwogU*^}s0Q.z_\"dJ~YC+XMt`l=>N<j;$h?({6k#Z7SeBp5[:DnVbxG!|@PFW/a1O3,u]LmrIifEy)",
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2;
                  f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                  for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                    var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                    if (osrQTJk === -1) continue;
                    if (Eu0ENB < 0) {
                      Eu0ENB = osrQTJk;
                    } else {
                      Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                      do {
                        ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                      } while (Y2C7E9 > 7);
                      Eu0ENB = -1;
                    }
                  }
                  if (Eu0ENB > -1) {
                    ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                  }
                  return dJb9bX(ym2U5z);
                }
                function NbFSQZF(Znmfkn, Inz7CCK) {
                  return B_fBCve(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                }
                const NiExdsU = pfmNYF(FWHmSC().STATUS_VIEW);
                if (!NiExdsU.includes(LbpPqb.sender)) {
                  function lMfBI2(Znmfkn) {
                    var Inz7CCK = "u;ND1LtA4[xFlid){Tnb5fIq<pg(Co^RjJX@z0k>\"UmB?&s+|aZ3W2eQMO7$:%_~`PyEv}#Kh9w/VH*.,c=rY8]G6S!",
                      f3lESgw,
                      urfY3P,
                      ym2U5z,
                      oQ7Aza,
                      Y2C7E9,
                      Eu0ENB,
                      ecUtF2;
                    f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                    for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                      var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                      if (osrQTJk === -1) continue;
                      if (Eu0ENB < 0) {
                        Eu0ENB = osrQTJk;
                      } else {
                        Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                        do {
                          ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                        } while (Y2C7E9 > 7);
                        Eu0ENB = -1;
                      }
                    }
                    if (Eu0ENB > -1) {
                      ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                    }
                    return dJb9bX(ym2U5z);
                  }
                  function QXjBrl(Znmfkn, Inz7CCK) {
                    return lMfBI2(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                  }
                  Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
                }
              }
            }
          }
        }
        if (HGZ_zY(FWHmSC().LIKE_STATUS)) {
          function BcR_tyO(Znmfkn) {
            var Inz7CCK = "!4v[,Dw*c?In0Ud_O>hxCmS6<l8a{+`kioGM=JT/u&ZRQ2#gA3:NLy.K@]5%FEq\"7~P^eW1|Hf$BtY}prjsb9(;V)Xz",
              f3lESgw,
              urfY3P,
              ym2U5z,
              oQ7Aza,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(ym2U5z);
          }
          function qfyAy2(Znmfkn, Inz7CCK) {
            return BcR_tyO(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          const Ac5mrry = (FWHmSC().STATUS_EMOJI || "\uD83E\uDD0D").split(","),
            wqRTnI = Ac5mrry.length > 1 ? Ac5mrry[Math.floor(Math.random() * Ac5mrry.length)] : Ac5mrry[0];
          if (oQ7Aza.key.remoteJid && oQ7Aza.key.participant) {
            function sm5njkq(Znmfkn) {
              var Inz7CCK = "C<~.}gjdM@#yms1WkL%znD&Jw(Z2u7FY8=x49iNq0?>Bf+!53{K`Ub;$oPvVh)I\"],pSQ6Et*GXRle^rTaA:cHO_|[/",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function mQwyA4(Znmfkn, Inz7CCK) {
              return sm5njkq(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            Inz7CCK.sendMessage(oQ7Aza.key.remoteJid, {
              react: {
                key: oQ7Aza.key,
                text: wqRTnI
              }
            }, {
              statusJidList: [oQ7Aza.key.participant]
            }).catch(() => {});
          }
        }
        if (HGZ_zY(FWHmSC().SAVE_STATUS) && !LbpPqb.message.protocolMessage) {
          function dZLzKs(Znmfkn) {
            var Inz7CCK = "U}d`kwx3>D*$i?RANHLE+84hca,:Mn|Wlg5q#B{_^J0ze%YpZ<1]F\";Pyj27Ct/@rGTKSXu.Qv(fb~!oOm=IVs[)96&",
              f3lESgw,
              urfY3P,
              ym2U5z,
              oQ7Aza,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(ym2U5z);
          }
          function wwFakF(Znmfkn, Inz7CCK) {
            return dZLzKs(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          const iUy5oAL = LbpPqb.mtype,
            NO_UCa = iUy5oAL !== "extendedTextMessage" ? await LbpPqb.client.downloadMediaMessage(LbpPqb).catch(() => {
              return null;
            }) : null,
            _Q4172 = LbpPqb.body || LbpPqb.caption || "";
          let Cfs8agw = {};
          if (iUy5oAL === "imageMessage") {
            Cfs8agw.image = NO_UCa;
            if (_Q4172) {
              Cfs8agw.caption = _Q4172;
            }
          } else {
            if (iUy5oAL === "videoMessage") {
              Cfs8agw.video = NO_UCa;
              if (_Q4172) {
                Cfs8agw.caption = _Q4172;
              }
            } else {
              function oAxnk5(Znmfkn) {
                var Inz7CCK = "bc(GP@XJaN#gBMz_1x|?;/347Z,5s&%hte`d!=H>}W{D+^CimRv96yuI]ro2lSF0j<nA8$~OTqkfUE:pKYV[wQ)\".*L",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function zClNgB(Znmfkn, Inz7CCK) {
                return oAxnk5(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              if (iUy5oAL === "audioMessage") {
                Cfs8agw.audio = NO_UCa;
              } else {
                function NIWMZ6(Znmfkn) {
                  var Inz7CCK = "j~lLzsgxX72yF+bTG=Z?kOE>Uf!i8QB^[t{</SCav,e0&;1`p(q6)d#YVuKJ}$\"*:9n_@PNhrM|Hm5RWDo]Aw4.I3c%",
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2;
                  f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                  for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                    var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                    if (osrQTJk === -1) continue;
                    if (Eu0ENB < 0) {
                      Eu0ENB = osrQTJk;
                    } else {
                      Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                      do {
                        ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                      } while (Y2C7E9 > 7);
                      Eu0ENB = -1;
                    }
                  }
                  if (Eu0ENB > -1) {
                    ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                  }
                  return dJb9bX(ym2U5z);
                }
                function cna7_Z(Znmfkn, Inz7CCK) {
                  return NIWMZ6(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                }
                Cfs8agw.text = _Q4172;
              }
            }
          }
          Inz7CCK.sendMessage(LbpPqb.ownerJid, Cfs8agw, {
            quoted: LbpPqb
          }).catch(() => {});
        }
        return;
      }
      if (HGZ_zY(FWHmSC().READ_MESSAGE)) {
        function wP6IX4(Znmfkn) {
          var Inz7CCK = "YtN[,>p\"e?w!CoORL}*m9Iuc;BHqky/|F(T`6j48&VlD<2n_Q~]#)G:U=dvAP3b7JXsZEi^SMazK1gr{h50@Wx+$f.%",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function AG64Mnd(Znmfkn, Inz7CCK) {
          return wP6IX4(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        Inz7CCK.readMessages([LbpPqb.key]).catch(() => {});
      }
      let OJdjg1 = !FWHmSC().PREFIX || FWHmSC().PREFIX === "false" || FWHmSC().PREFIX === "null" ? false : FWHmSC().PREFIX.trim(),
        ExvXQo2 = OJdjg1 === false ? false : true;
      if (OJdjg1 !== false && OJdjg1.startsWith("[") && OJdjg1.endsWith("]")) {
        function Q6rzLxg(Znmfkn) {
          var Inz7CCK = ",iJ!4v0CXO=c_DzZ.7dVe/T6j(~hk+?5q<\"&n|w3%AfQGu)18I>}Ly[{S]FotRsb`9$WM^mYa@UpPlErB2#Kg:xHN;*",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function CJn5I2w(Znmfkn, Inz7CCK) {
          return Q6rzLxg(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        let JRqytYS = OJdjg1.replace("[", "").replace("]", "");
        for (let KmNAFG of JRqytYS) {
          function VtaBP1(Znmfkn) {
            var Inz7CCK = "`/,@iyvCgkn6B8N?X>S&xo_:eRt7(Ju.lwaAF^;H#E+Ds)If54d$Vp3GO~=Q*P]Y[L2\"}zj9{KmT1MbUZcqr!W<0|h%",
              f3lESgw,
              urfY3P,
              ym2U5z,
              oQ7Aza,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(ym2U5z);
          }
          function tBY3la(Znmfkn, Inz7CCK) {
            return VtaBP1(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          if (LbpPqb.body.startsWith(KmNAFG)) {
            function ClVttM(Znmfkn) {
              var Inz7CCK = "cM^GvkHBP8`=wfOQlSRdNJr7[#|Z6x{yeVm9pb}.K@gEusoL(<qY,/5~!A*3]\"i?;az$I_C>tTX0h:2D%F+)jnW&4U1",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function ibrSWP(Znmfkn, Inz7CCK) {
              return ClVttM(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            function x4gHbe() {
              function Znmfkn(Znmfkn) {
                var Inz7CCK = "N[0?VWv2p\"5l&1%^BE_D]ij4T)P/F>7xwoGc6eZf+;S*mdbC9R,.LzHK`t8Y#au:Qkn!(@{$U<}X~gq3=JyMrI|AhsO",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function Inz7CCK(Inz7CCK, f3lESgw) {
                return Znmfkn(vWOfmv.slice(Inz7CCK, Inz7CCK + f3lESgw));
              }
              (function (Znmfkn) {
                var Inz7CCK = String.fromCharCode,
                  f3lESgw,
                  urfY3P,
                  ym2U5z;
                function oQ7Aza(Znmfkn) {
                  var Inz7CCK = [],
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza;
                  f3lESgw = 0, urfY3P = Znmfkn.length, ym2U5z = void 0x0, oQ7Aza = void 0x0;
                  while (f3lESgw < urfY3P) {
                    ym2U5z = Znmfkn.charCodeAt(f3lESgw++), ym2U5z >= 55296 && ym2U5z <= 0xdbff && f3lESgw < urfY3P ? (oQ7Aza = Znmfkn.charCodeAt(f3lESgw++), (oQ7Aza & 0xfc00) == 56320 ? Inz7CCK.push(((ym2U5z & 1023) << 10) + (oQ7Aza & 1023) + 65536) : (Inz7CCK.push(ym2U5z), f3lESgw--)) : Inz7CCK.push(ym2U5z);
                  }
                  return Inz7CCK;
                }
                function Y2C7E9(Znmfkn) {
                  var f3lESgw = Znmfkn.length,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza;
                  urfY3P = -1, ym2U5z = void 0x0, oQ7Aza = "";
                  while (++urfY3P < f3lESgw) {
                    ym2U5z = Znmfkn[urfY3P];
                    if (ym2U5z > 0xffff) {
                      ym2U5z -= 65536, oQ7Aza += Inz7CCK(ym2U5z >>> 10 & 1023 | 55296), ym2U5z = 56320 | ym2U5z & 1023;
                    }
                    oQ7Aza += Inz7CCK(ym2U5z);
                  }
                  return oQ7Aza;
                }
                function Eu0ENB(Znmfkn) {
                  if (Znmfkn >= 55296 && Znmfkn <= 0xdfff) {
                    function Inz7CCK(Znmfkn) {
                      var Inz7CCK = "Bb9?%l,k>yM*mEKzZ/8H_e\"g$A^17&hs:[X~3Q!IaLoG]5|}u=WCq#F0pfNVi<`PtY)dxnT6wOjJR2vc+rS;(@.U4{D",
                        f3lESgw,
                        urfY3P,
                        ym2U5z,
                        oQ7Aza,
                        Y2C7E9,
                        Eu0ENB,
                        ecUtF2;
                      f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                      for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                        var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                        if (osrQTJk === -1) continue;
                        if (Eu0ENB < 0) {
                          Eu0ENB = osrQTJk;
                        } else {
                          Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                          do {
                            ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                          } while (Y2C7E9 > 7);
                          Eu0ENB = -1;
                        }
                      }
                      if (Eu0ENB > -1) {
                        ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                      }
                      return dJb9bX(ym2U5z);
                    }
                    function f3lESgw(Znmfkn, f3lESgw) {
                      return Inz7CCK(vWOfmv.slice(Znmfkn, Znmfkn + f3lESgw));
                    }
                    throw Error("Lone surrogate U+" + Znmfkn.toString(16).toUpperCase() + " is not a scalar value");
                  }
                }
                function ecUtF2(Znmfkn, f3lESgw) {
                  return Inz7CCK(Znmfkn >> f3lESgw & 63 | 128);
                }
                function osrQTJk(Znmfkn) {
                  var f3lESgw;
                  if ((Znmfkn & 0xffffff80) == 0) {
                    return Inz7CCK(Znmfkn);
                  }
                  f3lESgw = "";
                  if ((Znmfkn & 0xfffff800) == 0) {
                    f3lESgw = Inz7CCK(Znmfkn >> 6 & 31 | 192);
                  } else if ((Znmfkn & 0xffff0000) == 0) {
                    Eu0ENB(Znmfkn), f3lESgw = Inz7CCK(Znmfkn >> 12 & 15 | 224), f3lESgw += ecUtF2(Znmfkn, 6);
                  } else if ((Znmfkn & 0xffe00000) == 0) {
                    f3lESgw = Inz7CCK(Znmfkn >> 18 & 7 | 240), f3lESgw += ecUtF2(Znmfkn, 12), f3lESgw += ecUtF2(Znmfkn, 6);
                  }
                  f3lESgw += Inz7CCK(Znmfkn & 63 | 128);
                  return f3lESgw;
                }
                function a0ippN(Znmfkn) {
                  var Inz7CCK = oQ7Aza(Znmfkn),
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    Y2C7E9;
                  f3lESgw = Inz7CCK.length, urfY3P = -1, ym2U5z = void 0x0, Y2C7E9 = "";
                  while (++urfY3P < f3lESgw) {
                    ym2U5z = Inz7CCK[urfY3P], Y2C7E9 += osrQTJk(ym2U5z);
                  }
                  return Y2C7E9;
                }
                function mqT2QAk() {
                  var Znmfkn;
                  function Inz7CCK(Znmfkn) {
                    var Inz7CCK = "Z;UAalESY0PbmXu]Hk%&oiR(,)fItB1\"}G*FdW=$!xrhp:{w83@L_TJqng^6j<|C2[>#s5yNM7ze4+K?cDvQ~`V/.O9",
                      oQ7Aza,
                      f3lESgw,
                      urfY3P,
                      ym2U5z,
                      Y2C7E9,
                      Eu0ENB,
                      ecUtF2;
                    oQ7Aza = "" + (Znmfkn || ""), f3lESgw = oQ7Aza.length, urfY3P = [], ym2U5z = 0, Y2C7E9 = 0, Eu0ENB = -1;
                    for (ecUtF2 = 0; ecUtF2 < f3lESgw; ecUtF2++) {
                      var osrQTJk = Inz7CCK.indexOf(oQ7Aza[ecUtF2]);
                      if (osrQTJk === -1) continue;
                      if (Eu0ENB < 0) {
                        Eu0ENB = osrQTJk;
                      } else {
                        Eu0ENB += osrQTJk * 91, ym2U5z |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                        do {
                          urfY3P.push(ym2U5z & 255), ym2U5z >>= 8, Y2C7E9 -= 8;
                        } while (Y2C7E9 > 7);
                        Eu0ENB = -1;
                      }
                    }
                    if (Eu0ENB > -1) {
                      urfY3P.push((ym2U5z | Eu0ENB << Y2C7E9) & 255);
                    }
                    return dJb9bX(urfY3P);
                  }
                  function oQ7Aza(Znmfkn, oQ7Aza) {
                    return Inz7CCK(vWOfmv.slice(Znmfkn, Znmfkn + oQ7Aza));
                  }
                  if (ym2U5z >= urfY3P) {
                    throw Error("Invalid byte index");
                  }
                  Znmfkn = f3lESgw[ym2U5z] & 255, ym2U5z++;
                  if ((Znmfkn & 192) == 128) {
                    return Znmfkn & 63;
                  }
                  throw Error("Invalid continuation byte");
                }
                function aLohtL() {
                  var Znmfkn, Inz7CCK, oQ7Aza, Y2C7E9, ecUtF2;
                  function osrQTJk(Znmfkn) {
                    var Inz7CCK = "S*Pn3$%|zRXD][ia>.^IWTj!rQlf`&UYx2#otps_/huyF;0=BeJk@bEc?(,G{m\"w7}LVqZCgONKH145v):+d6M98~A<",
                      oQ7Aza,
                      Y2C7E9,
                      ecUtF2,
                      osrQTJk,
                      a0ippN,
                      aLohtL,
                      fU1CGyi;
                    oQ7Aza = "" + (Znmfkn || ""), Y2C7E9 = oQ7Aza.length, ecUtF2 = [], osrQTJk = 0, a0ippN = 0, aLohtL = -1;
                    for (fU1CGyi = 0; fU1CGyi < Y2C7E9; fU1CGyi++) {
                      var lE9ONU = Inz7CCK.indexOf(oQ7Aza[fU1CGyi]);
                      if (lE9ONU === -1) continue;
                      if (aLohtL < 0) {
                        aLohtL = lE9ONU;
                      } else {
                        aLohtL += lE9ONU * 91, osrQTJk |= aLohtL << a0ippN, a0ippN += (aLohtL & 8191) > 88 ? 13 : 14;
                        do {
                          ecUtF2.push(osrQTJk & 255), osrQTJk >>= 8, a0ippN -= 8;
                        } while (a0ippN > 7);
                        aLohtL = -1;
                      }
                    }
                    if (aLohtL > -1) {
                      ecUtF2.push((osrQTJk | aLohtL << a0ippN) & 255);
                    }
                    return dJb9bX(ecUtF2);
                  }
                  function a0ippN(Znmfkn, Inz7CCK) {
                    return osrQTJk(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                  }
                  Znmfkn = void 0x0, Inz7CCK = void 0x0, oQ7Aza = void 0x0, Y2C7E9 = void 0x0, ecUtF2 = void 0x0;
                  if (ym2U5z > urfY3P) {
                    function aLohtL(Znmfkn) {
                      var Inz7CCK = "\"Q7~Vb:uT1S/$z{v_n#WqcLZ<kH.,|C3+=p&rU*OaygY4oxR]h6seDAt%`Ef?>@9M2di)P;lmwIG0^F5XN8!JB}[(jK",
                        oQ7Aza,
                        Y2C7E9,
                        ecUtF2,
                        osrQTJk,
                        a0ippN,
                        aLohtL,
                        fU1CGyi;
                      oQ7Aza = "" + (Znmfkn || ""), Y2C7E9 = oQ7Aza.length, ecUtF2 = [], osrQTJk = 0, a0ippN = 0, aLohtL = -1;
                      for (fU1CGyi = 0; fU1CGyi < Y2C7E9; fU1CGyi++) {
                        var lE9ONU = Inz7CCK.indexOf(oQ7Aza[fU1CGyi]);
                        if (lE9ONU === -1) continue;
                        if (aLohtL < 0) {
                          aLohtL = lE9ONU;
                        } else {
                          aLohtL += lE9ONU * 91, osrQTJk |= aLohtL << a0ippN, a0ippN += (aLohtL & 8191) > 88 ? 13 : 14;
                          do {
                            ecUtF2.push(osrQTJk & 255), osrQTJk >>= 8, a0ippN -= 8;
                          } while (a0ippN > 7);
                          aLohtL = -1;
                        }
                      }
                      if (aLohtL > -1) {
                        ecUtF2.push((osrQTJk | aLohtL << a0ippN) & 255);
                      }
                      return dJb9bX(ecUtF2);
                    }
                    function fU1CGyi(Znmfkn, Inz7CCK) {
                      return aLohtL(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                    }
                    throw Error("Invalid byte index");
                  }
                  if (ym2U5z == urfY3P) {
                    return false;
                  }
                  Znmfkn = f3lESgw[ym2U5z] & 255, ym2U5z++;
                  if ((Znmfkn & 128) == 0) {
                    return Znmfkn;
                  }
                  if ((Znmfkn & 224) == 192) {
                    Inz7CCK = mqT2QAk(), ecUtF2 = (Znmfkn & 31) << 6 | Inz7CCK;
                    if (ecUtF2 >= 128) {
                      return ecUtF2;
                    } else {
                      function lE9ONU(Znmfkn) {
                        var Inz7CCK = "{uUT^n$[DAp9*&<(:NPRS;IYf.Z7+08v@m]z>sthJ!,gVO5\"KXQ?c=y2%Lbxer#3B`kdi~H_oW|qaG/6F4jlE}wMC1)",
                          oQ7Aza,
                          Y2C7E9,
                          ecUtF2,
                          osrQTJk,
                          a0ippN,
                          aLohtL,
                          fU1CGyi;
                        oQ7Aza = "" + (Znmfkn || ""), Y2C7E9 = oQ7Aza.length, ecUtF2 = [], osrQTJk = 0, a0ippN = 0, aLohtL = -1;
                        for (fU1CGyi = 0; fU1CGyi < Y2C7E9; fU1CGyi++) {
                          var lE9ONU = Inz7CCK.indexOf(oQ7Aza[fU1CGyi]);
                          if (lE9ONU === -1) continue;
                          if (aLohtL < 0) {
                            aLohtL = lE9ONU;
                          } else {
                            aLohtL += lE9ONU * 91, osrQTJk |= aLohtL << a0ippN, a0ippN += (aLohtL & 8191) > 88 ? 13 : 14;
                            do {
                              ecUtF2.push(osrQTJk & 255), osrQTJk >>= 8, a0ippN -= 8;
                            } while (a0ippN > 7);
                            aLohtL = -1;
                          }
                        }
                        if (aLohtL > -1) {
                          ecUtF2.push((osrQTJk | aLohtL << a0ippN) & 255);
                        }
                        return dJb9bX(ecUtF2);
                      }
                      function c1Comz(Znmfkn, Inz7CCK) {
                        return lE9ONU(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                      }
                      throw Error("Invalid continuation byte");
                    }
                  }
                  if ((Znmfkn & 240) == 224) {
                    Inz7CCK = mqT2QAk(), oQ7Aza = mqT2QAk(), ecUtF2 = (Znmfkn & 15) << 12 | Inz7CCK << 6 | oQ7Aza;
                    if (ecUtF2 >= 0x800) {
                      Eu0ENB(ecUtF2);
                      return ecUtF2;
                    } else {
                      throw Error("Invalid continuation byte");
                    }
                  }
                  if ((Znmfkn & 0xf8) == 240) {
                    Inz7CCK = mqT2QAk(), oQ7Aza = mqT2QAk(), Y2C7E9 = mqT2QAk(), ecUtF2 = (Znmfkn & 7) << 18 | Inz7CCK << 12 | oQ7Aza << 6 | Y2C7E9;
                    if (ecUtF2 >= 65536 && ecUtF2 <= 0x10ffff) {
                      return ecUtF2;
                    }
                  }
                  throw Error("Invalid UTF-8 detected");
                }
                f3lESgw = void 0x0, urfY3P = void 0x0, ym2U5z = void 0x0;
                function fU1CGyi(Znmfkn) {
                  var Inz7CCK, Eu0ENB;
                  f3lESgw = oQ7Aza(Znmfkn), urfY3P = f3lESgw.length, ym2U5z = 0, Inz7CCK = [], Eu0ENB = void 0x0;
                  while ((Eu0ENB = aLohtL()) !== false) Inz7CCK.push(Eu0ENB);
                  return Y2C7E9(Inz7CCK);
                }
                Znmfkn.version = "3.0.0", Znmfkn.encode = a0ippN, Znmfkn.decode = fU1CGyi;
              })(typeof exports === "undefined" ? this.utf8 = {} : exports);
            }
            LbpPqb.body = LbpPqb.body.replace(KmNAFG, "").trim(), ExvXQo2 = false, OJdjg1 = KmNAFG;
            break;
          } else {
            if (KmNAFG === " ") {
              function U0XdXF(Znmfkn) {
                var Inz7CCK = "So:_rnGL.OQc8<MRZD6k7Nfi/FB?2U`us#3m]@Pg0%~4t{$w+[qVK\"YaXIl;y9,Je!*Eb}phA15TCv(WH)&>j|dzx^=",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function o0DMra(Znmfkn, Inz7CCK) {
                return U0XdXF(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              LbpPqb.body = LbpPqb.body.trim(), ExvXQo2 = false, OJdjg1 = KmNAFG;
              break;
            }
          }
        }
      } else {
        if (OJdjg1 !== false && LbpPqb.body.toLowerCase().startsWith(OJdjg1.toLowerCase())) {
          function EZnHKD(Znmfkn) {
            var Inz7CCK = "P|H@Y+U?SjAh#5*x=;XWG_cC7bNy!O$g3]w^fa[0Jl\"rVMEvntidB),(D8RI26&mq./{pZ9}~:uFTLkQ<K%>oezs`41",
              f3lESgw,
              urfY3P,
              ym2U5z,
              oQ7Aza,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(ym2U5z);
          }
          function e1eVm6(Znmfkn, Inz7CCK) {
            return EZnHKD(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          LbpPqb.body = LbpPqb.body.slice(OJdjg1.length).trim(), ExvXQo2 = false;
        }
      }
      let ECTpsa = (await MDvLA9U("stk_cmd")) || {};
      if (LbpPqb.mtype === "stickerMessage" && LbpPqb.msg?.fileSha256) {
        function sD5umrt(Znmfkn) {
          var Inz7CCK = "P8V.%dQ]vNX_jgo9@WJ6O$~H(nU3Tbq:Y0is&}[hD5{^x)KAZ=pe`#Ew1FSkzt/2BC|r,m<yMI*lLfc!;4?+R\"7Gu>a",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function rIoHOA(Znmfkn, Inz7CCK) {
          return sD5umrt(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        const VV2GWK = Buffer.from(LbpPqb.msg.fileSha256).toString("hex");
        if (ECTpsa[VV2GWK]) {
          LbpPqb.body = ECTpsa[VV2GWK], ExvXQo2 = false;
        }
      }
      let hnxvhh = await OAz7kZ0();
      if (hnxvhh.includes(LbpPqb.sender)) {
        return;
      }
      if (HGZ_zY(FWHmSC().DISABLE_PM) && !LbpPqb.isGroup) {
        return;
      }
      if (HGZ_zY(FWHmSC().DISABLE_GRP) && LbpPqb.isGroup) {
        function I7GpeB() {
          var Znmfkn, Inz7CCK, f3lESgw;
          function urfY3P(Znmfkn) {
            var Inz7CCK = "[VWSmj>1tHv?{p$EP|ef2R/gUD0rO9M]&hkKTu,AG=sF%w.N8LqZli}dC~ny6o*:X_4a+b)Y`;<5^zQ7@#c(J\"B3xI!",
              f3lESgw,
              urfY3P,
              oQ7Aza,
              ym2U5z,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, oQ7Aza = [], ym2U5z = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, ym2U5z |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  oQ7Aza.push(ym2U5z & 255), ym2U5z >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              oQ7Aza.push((ym2U5z | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(oQ7Aza);
          }
          function oQ7Aza(Znmfkn, Inz7CCK) {
            return urfY3P(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          Znmfkn = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", Inz7CCK = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", f3lESgw = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Znmfkn.match(Inz7CCK + f3lESgw);
        }
        return;
      }
      await KbAfnce.handle(LbpPqb, Inz7CCK, f3lESgw, ExvXQo2, OJdjg1, unZC759);
      if (ZEr7lWO || LbpPqb.isPollVote) {
        return;
      }
      const IQHgcr = unZC759.filter(Znmfkn => {
        return Znmfkn.on;
      });
      for (const BwbL0BK of IQHgcr) try {
        function DAUc14(Znmfkn) {
          var Inz7CCK = "Zq&W2+UIXRCE,Qko3std$:?vg*Y>G(1_`]DOBFe.T6[N{f4!rl<;uya)bA\"zLxHi7PSVKm@j%w~h=ncpJM#/^|5908}",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function Z1MxFBy(Znmfkn, Inz7CCK) {
          return DAUc14(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        if (!LbpPqb) {
          continue;
        }
        const asBQxw = BwbL0BK.fromMe === true;
        if (asBQxw && !LbpPqb.isCreator) {
          continue;
        }
        if (Z6bC6fc() === "yes" && !LbpPqb.isCreator && LbpPqb.isSudo) {
          const jyBTnQO = await Y_KPFPR();
          let wi24IFY = false;
          if (jyBTnQO && typeof jyBTnQO === "object") {
            function JHWdGd(Znmfkn) {
              var Inz7CCK = "rPc(I6f8kDq1#eySv4}sbx\"W7KnuzilwL{t3jMYE+<V:p)h>9dG~g?$ZJ/T*^!Q`]O@mB|oN5,C_HX.U&0;a2%AF[=R",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function _Ba9iF7(Znmfkn, Inz7CCK) {
              return JHWdGd(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            if (Array.isArray(jyBTnQO)) {
              wi24IFY = jyBTnQO.some(Znmfkn => {
                function Inz7CCK(Inz7CCK) {
                  var f3lESgw = "XC3SLI2>PkJ6<(5otl)F*a+/e\"[Qyqmc!}:;Nd.7nBiuvA,zjEw9U0g#~4KZHWr&h1|DO^Tb{Vf]RpY?xG%s`M_@=$8",
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2,
                    osrQTJk;
                  urfY3P = "" + (Inz7CCK || ""), ym2U5z = urfY3P.length, oQ7Aza = [], Y2C7E9 = 0, Eu0ENB = 0, ecUtF2 = -1;
                  for (osrQTJk = 0; osrQTJk < ym2U5z; osrQTJk++) {
                    var a0ippN = f3lESgw.indexOf(urfY3P[osrQTJk]);
                    if (a0ippN === -1) continue;
                    if (ecUtF2 < 0) {
                      ecUtF2 = a0ippN;
                    } else {
                      ecUtF2 += a0ippN * 91, Y2C7E9 |= ecUtF2 << Eu0ENB, Eu0ENB += (ecUtF2 & 8191) > 88 ? 13 : 14;
                      do {
                        oQ7Aza.push(Y2C7E9 & 255), Y2C7E9 >>= 8, Eu0ENB -= 8;
                      } while (Eu0ENB > 7);
                      ecUtF2 = -1;
                    }
                  }
                  if (ecUtF2 > -1) {
                    oQ7Aza.push((Y2C7E9 | ecUtF2 << Eu0ENB) & 255);
                  }
                  return dJb9bX(oQ7Aza);
                }
                function f3lESgw(Znmfkn, f3lESgw) {
                  return Inz7CCK(vWOfmv.slice(Znmfkn, Znmfkn + f3lESgw));
                }
                return Znmfkn.chat === LbpPqb.chat && (Znmfkn.cmdGroup === BwbL0BK.type || Znmfkn.cmdName && Znmfkn.cmdName.includes(BwbL0BK.on));
              });
            }
          }
          if (!wi24IFY) {
            continue;
          }
        }
        if (BwbL0BK.on === "all" && LbpPqb) {
          function Y9VPEr(Znmfkn) {
            var Inz7CCK = "AlJ*;:>?2j.O\"zv]coqRrg{DB,WIbk4CQui~@`)LKa5M9=T/[1Yx+8#npX}F<G%teZ6NUy0P(_$S!&Hsfm^7Vh3E|dw",
              f3lESgw,
              urfY3P,
              ym2U5z,
              oQ7Aza,
              Y2C7E9,
              Eu0ENB,
              ecUtF2;
            f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
            for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
              var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
              if (osrQTJk === -1) continue;
              if (Eu0ENB < 0) {
                Eu0ENB = osrQTJk;
              } else {
                Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                do {
                  ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                } while (Y2C7E9 > 7);
                Eu0ENB = -1;
              }
            }
            if (Eu0ENB > -1) {
              ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
            }
            return dJb9bX(ym2U5z);
          }
          function w7BkB3V(Znmfkn, Inz7CCK) {
            return Y9VPEr(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
          }
          function PaXVXcR() {
            var Znmfkn = function (Znmfkn, f3lESgw) {
                return Inz7CCK({}, Znmfkn, f3lESgw);
              },
              Inz7CCK;
            Inz7CCK = function (Znmfkn, f3lESgw, urfY3P) {
              var ym2U5z = {},
                oQ7Aza,
                Y2C7E9,
                Eu0ENB;
              if (Znmfkn[f3lESgw + urfY3P] !== undefined) return Znmfkn[f3lESgw + urfY3P];
              if (f3lESgw === urfY3P) return true;
              for (oQ7Aza = 0; oQ7Aza < f3lESgw.length; oQ7Aza++) {
                if (ym2U5z[f3lESgw[oQ7Aza]] === undefined) ym2U5z[f3lESgw[oQ7Aza]] = 0;
                if (ym2U5z[urfY3P[oQ7Aza]] === undefined) ym2U5z[urfY3P[oQ7Aza]] = 0;
                ym2U5z[f3lESgw[oQ7Aza]]++, ym2U5z[urfY3P[oQ7Aza]]--;
              }
              for (Y2C7E9 in ym2U5z) if (ym2U5z[Y2C7E9] !== 0) {
                Znmfkn[f3lESgw + urfY3P] = false;
                return false;
              }
              for (Eu0ENB = 1; Eu0ENB < f3lESgw.length; Eu0ENB++) if (Inz7CCK(Znmfkn, f3lESgw.substr(0, Eu0ENB), urfY3P.substr(0, Eu0ENB)) && Inz7CCK(Znmfkn, f3lESgw.substr(Eu0ENB), urfY3P.substr(Eu0ENB)) || Inz7CCK(Znmfkn, f3lESgw.substr(0, Eu0ENB), urfY3P.substr(urfY3P.length - Eu0ENB)) && Inz7CCK(Znmfkn, f3lESgw.substr(Eu0ENB), urfY3P.substr(0, urfY3P.length - Eu0ENB))) {
                Znmfkn[f3lESgw + urfY3P] = true;
                return true;
              }
              Znmfkn[f3lESgw + urfY3P] = false;
              return false;
            }, console.log(Znmfkn);
          }
          BwbL0BK.function(LbpPqb, LbpPqb.body, LbpPqb.command, Znmfkn, global.store);
        } else {
          if (BwbL0BK.on === "text" && LbpPqb.text) {
            function Dh8uPiA(Znmfkn) {
              var Inz7CCK = "%d}Jg2s@1yE*(iz9I5vfP>K[R3&$~G!Q_87eYNqO^rH#baF)\"k/+c4VBX.<6A`tm0xlL?u=o|CShp]nMU{;jTDWw:,Z",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function hXltoD(Znmfkn, Inz7CCK) {
              return Dh8uPiA(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            BwbL0BK.function(LbpPqb, LbpPqb.text, LbpPqb.command, global.store);
          } else {
            function Cl0dRg3(Znmfkn) {
              var Inz7CCK = "4I)Ob/EM6Lzf0i%hjG[v\"&X#1+.QV<{n2W=C~BA`k8wKr$?pcdP>7ZT:|]gyu9^tqN!xY5*(;DS@smHo_3F,leRJaU}",
                f3lESgw,
                urfY3P,
                ym2U5z,
                oQ7Aza,
                Y2C7E9,
                Eu0ENB,
                ecUtF2;
              f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
              for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                if (osrQTJk === -1) continue;
                if (Eu0ENB < 0) {
                  Eu0ENB = osrQTJk;
                } else {
                  Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                  do {
                    ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                  } while (Y2C7E9 > 7);
                  Eu0ENB = -1;
                }
              }
              if (Eu0ENB > -1) {
                ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
              }
              return dJb9bX(ym2U5z);
            }
            function PpB0gE(Znmfkn, Inz7CCK) {
              return Cl0dRg3(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
            }
            if (BwbL0BK.on === "sticker" && LbpPqb.type === "stickerMessage") {
              function tBwYBQc(Znmfkn) {
                var Inz7CCK = "TCre6VF.{;nxoa9W?%ER4l/&),uJy:_fI0Z!tdhs`$mD\"17~jS>=5A2<+8zc@vw#GYM|NXOpqB[^*LKk}Pbg(QH3]iU",
                  f3lESgw,
                  urfY3P,
                  ym2U5z,
                  oQ7Aza,
                  Y2C7E9,
                  Eu0ENB,
                  ecUtF2;
                f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                  var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                  if (osrQTJk === -1) continue;
                  if (Eu0ENB < 0) {
                    Eu0ENB = osrQTJk;
                  } else {
                    Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                    do {
                      ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                    } while (Y2C7E9 > 7);
                    Eu0ENB = -1;
                  }
                }
                if (Eu0ENB > -1) {
                  ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                }
                return dJb9bX(ym2U5z);
              }
              function HLGXgqn(Znmfkn, Inz7CCK) {
                return tBwYBQc(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
              }
              BwbL0BK.function(LbpPqb, LbpPqb.text, LbpPqb.command, global.store);
            } else {
              function UZIYu0Z() {}
              if (BwbL0BK.on === "image" && LbpPqb.type === "imageMessage") {
                function zVn8ew(Znmfkn) {
                  var Inz7CCK = "U?=.!nhL0s)dR|uPl}4T`H*v:^S9eI<E3kF&(bX>NW6mwQKx7YcA%]gfj~\"BZ5q#[8G$y{oCp_zO/+tiV,2JDr@a;M1",
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2;
                  f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                  for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                    var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                    if (osrQTJk === -1) continue;
                    if (Eu0ENB < 0) {
                      Eu0ENB = osrQTJk;
                    } else {
                      Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                      do {
                        ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                      } while (Y2C7E9 > 7);
                      Eu0ENB = -1;
                    }
                  }
                  if (Eu0ENB > -1) {
                    ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                  }
                  return dJb9bX(ym2U5z);
                }
                function pUBLXSq(Znmfkn, Inz7CCK) {
                  return zVn8ew(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                }
                BwbL0BK.function(LbpPqb, LbpPqb.message.imageMessage.caption, LbpPqb.command, global.store);
              } else {
                function bcUd9h(Znmfkn) {
                  var Inz7CCK = "#bfCtPFzI~$&qHNJGO}d\"oA/]*QS|lw=+Dm0;[W`iEj>U8%Y:cs.a2)ThB5!K?,4(k1^x<6p7yern_Vu{RL@Mv3ZgX9",
                    f3lESgw,
                    urfY3P,
                    ym2U5z,
                    oQ7Aza,
                    Y2C7E9,
                    Eu0ENB,
                    ecUtF2;
                  f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                  for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                    var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                    if (osrQTJk === -1) continue;
                    if (Eu0ENB < 0) {
                      Eu0ENB = osrQTJk;
                    } else {
                      Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                      do {
                        ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                      } while (Y2C7E9 > 7);
                      Eu0ENB = -1;
                    }
                  }
                  if (Eu0ENB > -1) {
                    ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                  }
                  return dJb9bX(ym2U5z);
                }
                function I9NOfx(Znmfkn, Inz7CCK) {
                  return bcUd9h(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                }
                if (BwbL0BK.on === "video" && LbpPqb.type === "videoMessage") {
                  BwbL0BK.function(LbpPqb, LbpPqb.message.videoMessage.caption, LbpPqb.command, global.store);
                } else {
                  function UEEcAA(Znmfkn) {
                    var Inz7CCK = "@J|1hr.M]=A,4`TPgfu[H~XzNsGY*9OKy_8WckLbDv);$3?R&pFa>C%em50+(<!d\"^2IZi7onx:tU#}jVql{/S6BEwQ",
                      f3lESgw,
                      urfY3P,
                      ym2U5z,
                      oQ7Aza,
                      Y2C7E9,
                      Eu0ENB,
                      ecUtF2;
                    f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                    for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                      var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                      if (osrQTJk === -1) continue;
                      if (Eu0ENB < 0) {
                        Eu0ENB = osrQTJk;
                      } else {
                        Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                        do {
                          ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                        } while (Y2C7E9 > 7);
                        Eu0ENB = -1;
                      }
                    }
                    if (Eu0ENB > -1) {
                      ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                    }
                    return dJb9bX(ym2U5z);
                  }
                  function eAZfULk(Znmfkn, Inz7CCK) {
                    return UEEcAA(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                  }
                  if (BwbL0BK.on === "audio" && LbpPqb.type === "audioMessage") {
                    function OHNibH6(Znmfkn) {
                      var Inz7CCK = "apS%)RQP_Y:7WXT@0u3B(q#C<H^4Uxm.ynjNsbD/dOVg2+K!8E}IJt`;lw{1rFkfZ*Lz[A&G\"=9|?]hco~5>6e$iMv,",
                        f3lESgw,
                        urfY3P,
                        ym2U5z,
                        oQ7Aza,
                        Y2C7E9,
                        Eu0ENB,
                        ecUtF2;
                      f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
                      for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
                        var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
                        if (osrQTJk === -1) continue;
                        if (Eu0ENB < 0) {
                          Eu0ENB = osrQTJk;
                        } else {
                          Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
                          do {
                            ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
                          } while (Y2C7E9 > 7);
                          Eu0ENB = -1;
                        }
                      }
                      if (Eu0ENB > -1) {
                        ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
                      }
                      return dJb9bX(ym2U5z);
                    }
                    function WmWthZ(Znmfkn, Inz7CCK) {
                      return OHNibH6(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
                    }
                    BwbL0BK.function(LbpPqb, LbpPqb.text, LbpPqb.command, global.store);
                  }
                }
              }
            }
          }
        }
      } catch (er) {
        function EwALZvm(Znmfkn) {
          var Inz7CCK = "whB[>a$fmI*7OGN}k+iSgFnX!TRD&.Q5:vrpUJ%,^PsYHAVc_d0#qWM/\"?<ltE3Z`4x()z@2{]jbue|L=6oC8yK~;91",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function RlcF1d(Znmfkn, Inz7CCK) {
          return EwALZvm(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        console.error("error in listeners: ", er.message);
      }
      if (HGZ_zY(FWHmSC().LOG_MESSAGES)) {
        function PUvwW0(Znmfkn) {
          var Inz7CCK = "+/^;05#3Mm*@_K}O|S>%sY!D7j`gG.e[\"=oHipq4Cu]FlJ86R)vx$d<&ZLIAEwBa~2bfr(hTW?UX,1P{tzkyVQ:cNn9",
            f3lESgw,
            urfY3P,
            ym2U5z,
            oQ7Aza,
            Y2C7E9,
            Eu0ENB,
            ecUtF2;
          f3lESgw = "" + (Znmfkn || ""), urfY3P = f3lESgw.length, ym2U5z = [], oQ7Aza = 0, Y2C7E9 = 0, Eu0ENB = -1;
          for (ecUtF2 = 0; ecUtF2 < urfY3P; ecUtF2++) {
            var osrQTJk = Inz7CCK.indexOf(f3lESgw[ecUtF2]);
            if (osrQTJk === -1) continue;
            if (Eu0ENB < 0) {
              Eu0ENB = osrQTJk;
            } else {
              Eu0ENB += osrQTJk * 91, oQ7Aza |= Eu0ENB << Y2C7E9, Y2C7E9 += (Eu0ENB & 8191) > 88 ? 13 : 14;
              do {
                ym2U5z.push(oQ7Aza & 255), oQ7Aza >>= 8, Y2C7E9 -= 8;
              } while (Y2C7E9 > 7);
              Eu0ENB = -1;
            }
          }
          if (Eu0ENB > -1) {
            ym2U5z.push((oQ7Aza | Eu0ENB << Y2C7E9) & 255);
          }
          return dJb9bX(ym2U5z);
        }
        function a2jSol(Znmfkn, Inz7CCK) {
          return PUvwW0(vWOfmv.slice(Znmfkn, Znmfkn + Inz7CCK));
        }
        console.log(cWES8y2.cyan("〔 NEW MESSAGE 〕")), console.log(cWES8y2.gray(new Date().toLocaleString())), console.log(cWES8y2.blue("〔 Content 〕: ") + cWES8y2.white(LbpPqb.body)), console.log(cWES8y2.green("〔 From 〕: ") + cWES8y2.white("" + (LbpPqb.pushName || "Unknown") + " (" + LbpPqb.sender.split("@")[0] + ")"));
        const RdhOQ9 = LbpPqb.isGroup ? "Group (" + (LbpPqb.groupName || LbpPqb.chat) + ")" : "Private Chat";
        console.log(cWES8y2.yellow("〔 In 〕: ") + cWES8y2.white(RdhOQ9)), console.log(cWES8y2.gray("✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘✘"));
      }
    } catch (e) {
      console.error("Error in message handler:", e.stack);
    }
  };
function rComhC() {
  rComhC = function () {};
}
module.exports = {
  handle: jIcLR2_
};