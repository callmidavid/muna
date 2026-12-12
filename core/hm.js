var pMIPxF, bYiXvZ9, cgCrA6k, Yn3iWBL, yvP9_xC, CusltMe, u2Hk8U, iU5Kqr;
const DnXGMon = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", null, 0x28, 0x5, 0x180, 0xa, 0x10, 0x16b, 0x4, 0xf, 0x14, 0x1b, 0x9, "ok", 0x1d, 0xb, 0x80, 0x51e, 0x472, 0x47e, 0x4a1, 0x4ae, 0x1e, 0x563, 0x56f, 0x12, 0x600, 0x17, 0x6d6, 0x6e1, 0x6ea, 0x6f8, 0x704, 0x715, 0x772, 0x760, 0x768, "id", 0x819, 0x2a, 0xacb, 0xb21, 0x1a, 0x34, 0x2e, 0x1f, !0x1, 0x15, 0x13, 0x27, 0x2, 0xd43];
function hoxXKIA(pMIPxF) {
  var bYiXvZ9 = "Ac0Cq*+\"lShK%bGpk9i=`go(~ZBN_XjV?zQR/wsn41Ped{!][:#vDt;HE2<I7WL,JO^Tya)@6&.f8um53|F$>xr}UYM",
    cgCrA6k,
    Yn3iWBL,
    yvP9_xC,
    CusltMe,
    u2Hk8U,
    iU5Kqr,
    hoxXKIA;
  cgCrA6k = "" + (pMIPxF || ""), Yn3iWBL = cgCrA6k.length, yvP9_xC = [], CusltMe = 0, u2Hk8U = 0, iU5Kqr = -1;
  for (hoxXKIA = 0; hoxXKIA < Yn3iWBL; hoxXKIA++) {
    var jOh1W8 = bYiXvZ9.indexOf(cgCrA6k[hoxXKIA]);
    if (jOh1W8 === -1) continue;
    if (iU5Kqr < 0) {
      iU5Kqr = jOh1W8;
    } else {
      iU5Kqr += jOh1W8 * 91, CusltMe |= iU5Kqr << u2Hk8U, u2Hk8U += (iU5Kqr & 8191) > 88 ? 13 : 14;
      do {
        yvP9_xC.push(CusltMe & 255), CusltMe >>= 8, u2Hk8U -= 8;
      } while (u2Hk8U > 7);
      iU5Kqr = -1;
    }
  }
  if (iU5Kqr > -1) {
    yvP9_xC.push((CusltMe | iU5Kqr << u2Hk8U) & 255);
  }
  return ceCzco(yvP9_xC);
}
function jOh1W8(bYiXvZ9, cgCrA6k) {
  return hoxXKIA(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
}
pMIPxF = "y?#3*W44vM};r^unM:pY}4<~GYw$qumKa<mRVhtJecasRQk:LB\"lf[YQ3;#a8]CG\"QSojvz|Lb0<PF_IYgAuL47\"Kz*3OVg`<,~S7Q(}_TCiq.5k?5&JiY)KYg?+b@A]ERB6Qx<tlrmTd~`~[H>dGvgt2n\"LFjl1ACn6SpYg?+b@A]ERB6Qx<tWs%Mg2zIpxGwf6W>C@a_{jvsZ@Yg?+b@A]ERB6Qx<tsQ({uXr~?T8&L@/D/M.A,W@*7r!Hh`Yg?+b@F2p}$zCZJtrr<A~d\"UZNl<OKf,!.n`*f^M(LWa$%\"sUd{ffJlF`aDO+?q=e/K.L`mWQSc6RjvpAv$[>xQRQSc[iUh>+]3tsv^[R/o5Gps>Z>6;CjvH;KZ+znRbqGxV$x#1qtxO%^R{9MY7]{=CgUx{|Q9*^23IT<fWc>;aLQAFo}rPPBbAc%szxMH%h/~Av\"{VQl|Y}t&m5^qFKZo^}arl<`<{&,|fkMb9S*|B<c8C9>ayxMHk*$58jn#|AZkU]xR>w{{lMxP]7fzVh;ffy0.10HBN;]IS3][$T9s)KivENkm%t5=ti4Yu<yhKpYZJ@htg`fzc(Hyw~3m)|`UOp/Du5U(EJ#)7t]bk<46F<0UqO@tcb(!]2t5}WT0r?x`5U(,*NpJ.8]zmpR&px:iv+f<sVS22F@)A/KPEH_7bkU3iK=KcyRb5!t*Vj,IWD5x:iv+f<sVS22F@)A/KPEH_7bkU|T%H#Pd#SBy1RL+^2{7Hdp@bw5)/H.%YyS7Uvme5?y?9:pECa&${M|MRq:xtTH%~pAIV&!2KC!(6<K]k]WZ5{2TawEG/Qo,~0d2dV<6n@4BE/H6l^4EMs=WZcgVAn\"P`10Un.E7{:o@ZRJ?dYvjr\"hZcu)pW9|6Zo#UiA.krIMaW|la5tO0ps1tc!f?a6KFJdONh{v{y[q94$?`8.~J#;^p#(1bp?ZF2WccAP8KMJ|RxlZ>g*@LvPZ^=Ye@BI_)G(hIi<{u(AzH/g*M~Uo8KMJ|RxlZ>mo^O1<+>o>Ys)fU)1{_N!rfqpY/%$j8Q^c}xt<5_qN+:0af)/$9uE@R49fB]!a},/8b`q;OFkjLzZY.bmMs8KMJ|Rxl\"jxKJQ>ng8mM]Kd:+9Sa#>:0^tT)aV.y3W^M5$LJ??UA5gouf|/{nG+fxAjEr\"T~5PD!+g9}Q,w+:IP/lU2qr%`z;Zt}=gouf|/{nG+fxAjEr\"T~5PD!+g9}Q;?8>bFDjVXv=}@2gouf|/{nE=l!C&$s787&m$|yG`2@S5X=_|N%#{vg0zk3qDW}j9#Vgxrlk^=zL|+;jU_5#RU{f{y2UEk7VLKri!wNE{mY6,l5*>nA\"(U^8oms5}F4;{c^K\"UL33fwEfu;<>DW/[z[|!\"Euf3M}*M)S7MS[DwA<=t#\"W<_3gouf|/{nG+6H3y;g/w\"M3WamMH8)}1$9w?S]TsMc;NwFKOjt~v,&r;_dG`2@S5X=k8a&A<VIqsh!ROm?xyYaypMQYTNvg|>m>Pr8oMYF1QO(\"f{r~fSBu{B|vJ6x`3/C*?>f,B]k~>U7uEhRio}UOBP>TbqM}OBZ#?Q=>l,IT_.FfX#;1ky`t;*oAC0rcTM*H|7}T%j(jC;.;z.R>8${fvF,U]>!UMW?KA^oAC0rcTM*H|7}T%j(jC;.;g\"+BwFOs53?H.vkqprn~G^_bJUQ8|;zsvH=O0`u}NA>%2JoAC0rcTM*H|7}T%j(jC;.;yqpr|@Fd&5&U5s:nds{s,hMJ>XDQPC0ZbI`7/@>UK>COVpK4PXs&#54>smm~aLUivik.pxaS$%AXZY2e<G[t_hR$f.?X%BOXz<UUU(vl2zI<29dX:J]6VEqH5BA*O4.V#t\"JUI<73X:l)>\"r#u&WggzJ)1z=HJqK^,UL6h3~3*fVkvt/;*#o4>L3wC0i#zE*+3Q<p$tL[)++,3]!V$?C0*S&DgF.VeBn)Z[}oAC0rcTM*H|7}T%j(jC;.;9/3OZ7%R/\"&$eZhVh(#T69FJid)/,B<KtXs]krH>QKUXZDn&+0r]pFJ%9Qhh*UfS/;^sYrAH%P1y8__NExZQ1{dY;yj%AXsSe%`S*UfS/;^stuou]gVoo5pF%)z)4%pofNmn80uYe67`oLRdj*<`z?+,y_rn>rA1|NT^U|`6X~3Pkii0!3j\"UqRZ^61G`F#/pZ!WJs%I36woAC0rcTM*HL7ix>oc!3#ibg(#7uEzB&<:4`/$B&#6>l!)~9Q%j_GO%v[_*UfS/;^stugVWJTFS:E_jV=bt%xd0|}#)QEH0gREnX^&A}4u~)E{wl[TIVSmV)*u%b/_.diIa&V_k8$>OY,imyMhK@49qjRr?m,J(`12T%H#+r<E6.`)CP6]HqKK?VOXw!M.4gvO^$hrXTblV!6S+g9qv5M)qyPK`0Q9Wocq]%N7b8,VX4jmH/8v1Z9qTg/}xor6@9}FXA2HvuS?!tfaC}|6|\"8ZW<xv?)5giFLsP(`12T%H#4Vppp!ryGV6]cbUo<xv?)5L3cE0lz:h(m@Z.iy8w*`oqQ0MR:}4L_xRmyE>?L]tTcE?_3HrnY+B?X]/gJyD|wlB;VG?J)RTIp{O_!ge~S$/r?VU82a75|FyIhl7RoCsH{Y/\"^S*B2CaRZ_&#XsB(OrVsFy\"WYDABpB4<q>?|^$4@(}FfVK8OLtopBx7332kvb\":4)LPQr@S?%4Et:`|YPiy<2pSF%*yL4gvO^$hr|>_b0!Mrj;(4gvO^$hr|>hRZfi%KAtopBx7332kW3Gbxdjzf1r/xgUlu0C6J>7_X~T#_%rz|^di~<CL)#Y)(AO#ckHnbe(J>$ZPMkHnh74xeZ|C_79TB_h`mXr!c!%Ly@_:xf|gDA,~?Q{<kSpY%cvia`Tl^dkSpY%cvia`vr]4.rn!^L@J+|]D7p)8fX,~_H98B@$|]?oXT7NvGL(`12T%H#+r<E6.`)CP6]HqKK?VOXw!M.to6])5u}4kblV!6S(js&1p?(`12T%H#+r<E6.`)CP6]HqKK3rKb|QkPoBDO%W+axA}oMaDK2}k^C4ML$^`nI$qm)N9Clq<f8d?&&\"%vomm1,CY5^akGc|`C2d=xL6i((54C|Jm@HSkI|cH<0ySK][*J[f.Q,iNvFv)X|xv!5i^!W9}5ldAkn?ZMQ</J*)7b1oNepS7:XOhCZ<,^\"q_bx.=uOXt>Ro.38W~vKKK/?nzvkyAj?XlEhCZ<,^OPALH]!U5tdc:W;#6>l9|HN+UV~OfC+dnL1<OyJ.AL<fP8?bri4<#yGCK1m3]4Bvz<@,+.uK=^?r/\"F2Q(G?<v%7o)chc&$1<CvohC_sr//ry<cGDOR*>~\"ZxY(5?p1fsH/1|\"JV~\"ZxY(5?p15+:*qK3yBl6M?1EEPXn]>yCPvG2=AGY:#[4,LsFEEc$WaV;Z@_0oaL9^cEP(0Ca=gP]0Z$eVjxDL9tVD8I|QANfT*R%dv2w^cfr6vNBq5ESa2r$LPEXb3P5m`()p].g%P[a@$+,IHx1kGNO>*]A?jlmbTeVD~5:xB+cqObu#LkXCN.&(B+k]@SLK2k`Vi_^dT{{qX]qa)jk:AtD^[J\"IWQj7>f<[tq3`O/fDowRl%E:&Zdav1F=`thV~BQbT2y/ue3n=\"b?2dHipyu?x,f)JZOi]vBRlkPdxZj5ZfinUrVhN7c7xw0HZ0Cms236Ik3h6IKGOFZ2wh557vGpwmKEUuMEkrJtnlcrE4UbaB5cncMsou26CCXW8qzxj6q3sPuhO2CaCAoUMnu8hzb3kBzfEGyVQh1u6OgEf1yvRH8GzM810aPcp0tKoiI6cIrEqbkSyqkRTDQhiuYbveYx2HWBHQTIKqI4UyDlG2jBW9uwYV2FuAB3gG0p8xPPpUzECZAwdrxDIwmsO3qPV";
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
function ceCzco(pMIPxF) {
  return typeof cgCrA6k !== "undefined" && cgCrA6k ? new cgCrA6k().decode(new Yn3iWBL(pMIPxF)) : typeof yvP9_xC !== "undefined" && yvP9_xC ? yvP9_xC.from(pMIPxF).toString("utf-8") : iU5Kqr(pMIPxF);
}
function eBnosMc() {}
function S64_xgj() {}
const UT5KthL = require("crypto");
function iDK5yE(bYiXvZ9, cgCrA6k, Yn3iWBL) {
  if (!Yn3iWBL) {
    Yn3iWBL = function (bYiXvZ9, Yn3iWBL) {
      return cgCrA6k(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + Yn3iWBL));
    };
  }
  if (!cgCrA6k) {
    cgCrA6k = function (bYiXvZ9) {
      var cgCrA6k = "*fZh,JUCT|+H[OQDRi8Il:E9pcAu7?]at_jvVn&z#>qgB<oGY6ym0s{bw(;5=x}%\"r)N!~3XF`1LM.Kk2S@eP$d4W/^",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        pMIPxF,
        iU5Kqr,
        hoxXKIA;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, pMIPxF = 0, iU5Kqr = -1;
      for (hoxXKIA = 0; hoxXKIA < yvP9_xC; hoxXKIA++) {
        var jOh1W8 = cgCrA6k.indexOf(Yn3iWBL[hoxXKIA]);
        if (jOh1W8 === -1) continue;
        if (iU5Kqr < 0) {
          iU5Kqr = jOh1W8;
        } else {
          iU5Kqr += jOh1W8 * 91, u2Hk8U |= iU5Kqr << pMIPxF, pMIPxF += (iU5Kqr & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, pMIPxF -= 8;
          } while (pMIPxF > 7);
          iU5Kqr = -1;
        }
      }
      if (iU5Kqr > -1) {
        CusltMe.push((u2Hk8U | iU5Kqr << pMIPxF) & 255);
      }
      return ceCzco(CusltMe);
    };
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
    Yn3iWBL = function (bYiXvZ9, Yn3iWBL) {
      return cgCrA6k(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + Yn3iWBL));
    };
  }
  if (!cgCrA6k) {
    cgCrA6k = function (bYiXvZ9) {
      var cgCrA6k = "]R*;{4(0t[}uqn$FB2NAkO:+hW|>LwyxZ<^QeYzm#Jgfb.a5`&Ssloc_@3vKVX~j6T%G9p?Pi7/8UM!=1HD)E\"dr,IC",
        Yn3iWBL,
        yvP9_xC,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        jOh1W8,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, u2Hk8U = [], iU5Kqr = 0, hoxXKIA = 0, jOh1W8 = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var pMIPxF = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (pMIPxF === -1) continue;
        if (jOh1W8 < 0) {
          jOh1W8 = pMIPxF;
        } else {
          jOh1W8 += pMIPxF * 91, iU5Kqr |= jOh1W8 << hoxXKIA, hoxXKIA += (jOh1W8 & 8191) > 88 ? 13 : 14;
          do {
            u2Hk8U.push(iU5Kqr & 255), iU5Kqr >>= 8, hoxXKIA -= 8;
          } while (hoxXKIA > 7);
          jOh1W8 = -1;
        }
      }
      if (jOh1W8 > -1) {
        u2Hk8U.push((iU5Kqr | jOh1W8 << hoxXKIA) & 255);
      }
      return ceCzco(u2Hk8U);
    };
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
    CusltMe = function (bYiXvZ9, cgCrA6k) {
      return yvP9_xC(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    };
  }
  if (!yvP9_xC) {
    yvP9_xC = function (bYiXvZ9) {
      var cgCrA6k = "%{mOwqotY(v84!jKQ+khniH*)euVZ=?yE/A@lxzgXR`5,6c19;3p$SdD0:IC|<WMU}TP^_[JF2]L.aN~bf&r#s>B\"G7",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        pMIPxF;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (pMIPxF = 0; pMIPxF < yvP9_xC; pMIPxF++) {
        var jOh1W8 = cgCrA6k.indexOf(Yn3iWBL[pMIPxF]);
        if (jOh1W8 === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = jOh1W8;
        } else {
          hoxXKIA += jOh1W8 * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    };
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
    function iU5Kqr(bYiXvZ9) {
      var cgCrA6k = "od]u{#lc(@jI`yDO$a+NrT|q,L\"9nFHh2i;e7VY.:x^p_X&~K)U!wR%6}CM*Amk?Q[>Z13t0JW8S/E=B5g<zvbPGsf4",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        pMIPxF;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (pMIPxF = 0; pMIPxF < yvP9_xC; pMIPxF++) {
        var jOh1W8 = cgCrA6k.indexOf(Yn3iWBL[pMIPxF]);
        if (jOh1W8 === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = jOh1W8;
        } else {
          hoxXKIA += jOh1W8 * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function hoxXKIA(bYiXvZ9, cgCrA6k) {
      return iU5Kqr(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
    throw new Error("HTTP " + u2Hk8U.status + " from " + bYiXvZ9);
  }
  return u2Hk8U.json();
}
async function hCtYsH8(bYiXvZ9, cgCrA6k = {}, Yn3iWBL, yvP9_xC) {
  if (!yvP9_xC) {
    yvP9_xC = function (bYiXvZ9, cgCrA6k) {
      return Yn3iWBL(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    };
  }
  if (!Yn3iWBL) {
    Yn3iWBL = function (bYiXvZ9) {
      var cgCrA6k = "|jAnck!M6=i%m3*/wdFE.$WP)2xyl8GZzpe4TIKtBJ0u<\"sR]QVH;o{}hr[>1C&LU(a7Ybq^NvO?9`~g+_Df:5X@S,#",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        pMIPxF,
        hoxXKIA;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, pMIPxF = -1;
      for (hoxXKIA = 0; hoxXKIA < yvP9_xC; hoxXKIA++) {
        var jOh1W8 = cgCrA6k.indexOf(Yn3iWBL[hoxXKIA]);
        if (jOh1W8 === -1) continue;
        if (pMIPxF < 0) {
          pMIPxF = jOh1W8;
        } else {
          pMIPxF += jOh1W8 * 91, u2Hk8U |= pMIPxF << iU5Kqr, iU5Kqr += (pMIPxF & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          pMIPxF = -1;
        }
      }
      if (pMIPxF > -1) {
        CusltMe.push((u2Hk8U | pMIPxF << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    };
  }
  const CusltMe = await fetch(bYiXvZ9, {
    headers: {
      accept: "*/*",
      ["user-agent"]: "Mozilla/5.0",
      ...cgCrA6k
    }
  });
  if (!CusltMe.ok) {
    function u2Hk8U(bYiXvZ9) {
      var cgCrA6k = "dYcD_k9gp^iSn@$*b?CBHf#j(,=UR<r8G/Ay>u+~QTN5\"zq{tw`0aZEshO|}IL!%J]2:3Xx)[WmPF67VlM1o.;&Kv4e",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        pMIPxF,
        hoxXKIA;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, pMIPxF = -1;
      for (hoxXKIA = 0; hoxXKIA < yvP9_xC; hoxXKIA++) {
        var jOh1W8 = cgCrA6k.indexOf(Yn3iWBL[hoxXKIA]);
        if (jOh1W8 === -1) continue;
        if (pMIPxF < 0) {
          pMIPxF = jOh1W8;
        } else {
          pMIPxF += jOh1W8 * 91, u2Hk8U |= pMIPxF << iU5Kqr, iU5Kqr += (pMIPxF & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          pMIPxF = -1;
        }
      }
      if (pMIPxF > -1) {
        CusltMe.push((u2Hk8U | pMIPxF << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function iU5Kqr(bYiXvZ9, cgCrA6k) {
      return u2Hk8U(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
    throw new Error("HTTP " + CusltMe.status + " from " + bYiXvZ9);
  }
  return CusltMe.json();
}
async function dYqL0n4(bYiXvZ9) {
  function cgCrA6k(bYiXvZ9) {
    var cgCrA6k = "ygVqb?}WjuJ`$[zON|~Q2Me1i:\"ZDUf/Y%<pw8Sr_;PE5a#]!dnCo>&vkKmF^x)(9{c=0@3sL7.6Ah*tIRGHXlT+,4B",
      Yn3iWBL,
      yvP9_xC,
      CusltMe,
      u2Hk8U,
      iU5Kqr,
      hoxXKIA,
      a7LgAMs;
    Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
    for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
      var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
      if (S64_xgj === -1) continue;
      if (hoxXKIA < 0) {
        hoxXKIA = S64_xgj;
      } else {
        hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
        do {
          CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
        } while (iU5Kqr > 7);
        hoxXKIA = -1;
      }
    }
    if (hoxXKIA > -1) {
      CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
    }
    return ceCzco(CusltMe);
  }
  function Yn3iWBL(bYiXvZ9, Yn3iWBL) {
    return cgCrA6k(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + Yn3iWBL));
  }
  const yvP9_xC = iDK5yE(bYiXvZ9);
  if (!yvP9_xC) {
    throw new Error("Invalid YouTube URL");
  }
  const CusltMe = "https://www.youtube.com/watch?v=" + yvP9_xC,
    u2Hk8U = [];
  try {
    function iU5Kqr(bYiXvZ9) {
      var cgCrA6k = "},?b<!X;=Tf$vzVUd|#9wuRSj6EGsl3qDZYC:gJ~.r1`PB2QtOy^h+\"@4oN_k{8i(H)FxA&MaKL[57Wc%/I>0nmp]e*",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (S64_xgj === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = S64_xgj;
        } else {
          hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function hoxXKIA(bYiXvZ9, cgCrA6k) {
      return iU5Kqr(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
    const a7LgAMs = await hCtYsH8("https://media.savetube.vip/api/random-cdn"),
      S64_xgj = a7LgAMs.cdn;
    if (!S64_xgj) {
      function UT5KthL(bYiXvZ9) {
        var cgCrA6k = "D&0Fs;4+e*YQh7}BAHTrdZNf^?]cK9wv({>~j)mgO8V@.pMoXE`3<2znk|U:!L_lbti5SyI%6/,WJaP#$\"xCu1=[RGq",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function dYqL0n4(bYiXvZ9, cgCrA6k) {
        return UT5KthL(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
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
    function DnVPZ_(bYiXvZ9) {
      var cgCrA6k = "oJK+T4~YSV?)tmDQ#PUL6i<y1*x!R:r%v@hj{;^Aa$/FM8k`\"bIqHE,Z2[esO0&]uC_nf5wzd}7>c(g93|XNlp.WG=B",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (S64_xgj === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = S64_xgj;
        } else {
          hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function l6sQcK(bYiXvZ9, cgCrA6k) {
      return DnVPZ_(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
    u2Hk8U.push("savetube: " + error.message);
  }
  try {
    function s1xPiu(bYiXvZ9) {
      var cgCrA6k = "zG`aJN^>sB01_]{PdrI4!C|/QLw*&KivZ8\"5+oyjqF}U@:fD%9xX<H3ShAlYtTu[O7E)nWV#g~kp;2b6,ceR?M(.$m=",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (S64_xgj === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = S64_xgj;
        } else {
          hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function wKaMeK3(bYiXvZ9, cgCrA6k) {
      return s1xPiu(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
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
      function obgwx3(bYiXvZ9) {
        var cgCrA6k = "u{q!&lo\"zTh:FZ6Ok;UW2%#d*b3M],X9.x}mE>cC@$Agpf`jJeN1<P[=R)I~Yw/BvDr4G^VLQ0(a|int+SH75_?8Kys",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function SP4SLL(bYiXvZ9, cgCrA6k) {
        return obgwx3(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
      throw new Error("meta failed: HTTP " + _hzoOk.status);
    }
    const oylQmtD = await _hzoOk.json();
    if (!oylQmtD.success || !oylQmtD.title) {
      function bVD4Rq(bYiXvZ9) {
        var cgCrA6k = "[_B|Z&Y1J9cF3+?vi74U#EoMK)!nD\"wls}5ejTOWH*{t`~/]mz.<pq=2adgGVy%SkR6bQx8hP0C:f$r(LI>N@^u;,XA",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function SX7EfhW(bYiXvZ9, cgCrA6k) {
        return bVD4Rq(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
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
      function RPfOkT(bYiXvZ9) {
        var cgCrA6k = "mX!_r<x1>)O,IiL^EuTq@VG2D}7#Ys[=w8SKFky]$jhfg~W6{Qa%p3.C/eZ\"`0U*vbzt4?P(+dRnAo59N|J:;lBH&cM",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function _Oifmlz(bYiXvZ9, cgCrA6k) {
        return RPfOkT(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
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
    function cclgURJ(bYiXvZ9) {
      var cgCrA6k = "l+U]2H}oBNjD`_/R$hJ%7bCvgkVy:fAL|3m)&w1{dP,xZiKTXzGYt.6FsQ8[E@~O<W?S^q(9e=u!*nc#4a>05r;\"pIM",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (S64_xgj === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = S64_xgj;
        } else {
          hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function bUIvvo(bYiXvZ9, cgCrA6k) {
      return cclgURJ(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
    u2Hk8U.push("cnvmp3: " + error.message);
  }
  try {
    function l0eoH1(bYiXvZ9) {
      var cgCrA6k = "/{aZ!&hFru2cjiDx.Ty}k1S^ew+46<3?q~d9s(mnP)\"gNCvJ*:foYVBOA`LX|H>M8E,lI0b@_p7R$]Wt5%zQ;#KG=[U",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (S64_xgj === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = S64_xgj;
        } else {
          hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function QrPUM3(bYiXvZ9, cgCrA6k) {
      return l0eoH1(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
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
      function nHuMJLz(bYiXvZ9) {
        var cgCrA6k = "ZcFNu*vCOlKSd9!,j)Hzk;Rph]\">=X^~5Dt[E28`I<Q%?b|JsyP(Y#GreB{:$iA.}1a6TwngqWU73xMofmV/&L@_40+",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function bypHKtw(bYiXvZ9, cgCrA6k) {
        return nHuMJLz(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
      throw new Error("init failed: HTTP " + Q9cmlp.status);
    }
    const kjmvftY = await Q9cmlp.json();
    if (!kjmvftY.success) {
      throw new Error("provider returned unsuccessful init");
    }
    if (kjmvftY.downloadUrl || kjmvftY.download_url) {
      function h0mI3s(bYiXvZ9) {
        var cgCrA6k = "X{!]dEvxiy>WQ.)[+$<u|J8%,n6k@s75zKb3Fet?O/*SIwp#~A4;GHCY2(fqaP`URhmgV^l_TD\"rc19:=Z&jNMBoL}0",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function uYhv9N(bYiXvZ9, cgCrA6k) {
        return h0mI3s(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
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
      function ttObUHl(bYiXvZ9) {
        var cgCrA6k = "O/p;?$2l!oSHG7[iv<*5TA@RcwFXWJ\"NxM>}rdP&_LaqUEZ)Bk]^8(n4:%.#uKfj0YyDIhe9sV+CQzmt6=1{|~,3`gb",
          Yn3iWBL,
          yvP9_xC,
          CusltMe,
          u2Hk8U,
          iU5Kqr,
          hoxXKIA,
          a7LgAMs;
        Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
        for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
          var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
          if (S64_xgj === -1) continue;
          if (hoxXKIA < 0) {
            hoxXKIA = S64_xgj;
          } else {
            hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
            do {
              CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
            } while (iU5Kqr > 7);
            hoxXKIA = -1;
          }
        }
        if (hoxXKIA > -1) {
          CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
        }
        return ceCzco(CusltMe);
      }
      function pdGVL_W(bYiXvZ9, cgCrA6k) {
        return ttObUHl(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
      }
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
            function yvP9_xC(cgCrA6k) {
              var Yn3iWBL = "yT,I#5wXJ\":DdLP}a<@H`]QRz)%?gr3>VZl*Cp[nt_MW&jk;/^+6~q8oK1AFbEu4s72x=vf|BmG0Ui.ShO(eN$Y{9c!",
                yvP9_xC,
                CusltMe,
                bYiXvZ9,
                u2Hk8U,
                iU5Kqr,
                hoxXKIA,
                a7LgAMs;
              yvP9_xC = "" + (cgCrA6k || ""), CusltMe = yvP9_xC.length, bYiXvZ9 = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
              for (a7LgAMs = 0; a7LgAMs < CusltMe; a7LgAMs++) {
                var S64_xgj = Yn3iWBL.indexOf(yvP9_xC[a7LgAMs]);
                if (S64_xgj === -1) continue;
                if (hoxXKIA < 0) {
                  hoxXKIA = S64_xgj;
                } else {
                  hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
                  do {
                    bYiXvZ9.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
                  } while (iU5Kqr > 7);
                  hoxXKIA = -1;
                }
              }
              if (hoxXKIA > -1) {
                bYiXvZ9.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
              }
              return ceCzco(bYiXvZ9);
            }
            function CusltMe(cgCrA6k, Yn3iWBL) {
              return yvP9_xC(pMIPxF.slice(cgCrA6k, cgCrA6k + Yn3iWBL));
            }
            if (cgCrA6k) return " (standalone)";
            if (Yn3iWBL === (await bYiXvZ9())) return " (local)";
            return "";
          })();
          return !0x0;
        };
      }
      for (let VJOupf = 0; VJOupf < 20; VJOupf++) {
        function wVZcr8(bYiXvZ9) {
          var cgCrA6k = "G=):/{5_?MoAEqTCe.nVXRQYFai~khP<92g0[tdb&,S\"IDZ@6U*lrv4xj>O#p81N7Lw]uHscfK$+(ymJ^3!|BW`z;}%",
            Yn3iWBL,
            yvP9_xC,
            CusltMe,
            u2Hk8U,
            iU5Kqr,
            hoxXKIA,
            a7LgAMs;
          Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
          for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
            var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
            if (S64_xgj === -1) continue;
            if (hoxXKIA < 0) {
              hoxXKIA = S64_xgj;
            } else {
              hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
              do {
                CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
              } while (iU5Kqr > 7);
              hoxXKIA = -1;
            }
          }
          if (hoxXKIA > -1) {
            CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
          }
          return ceCzco(CusltMe);
        }
        function QPvHVp(bYiXvZ9, cgCrA6k) {
          return wVZcr8(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
        }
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
          function YAsG8ba(bYiXvZ9) {
            var cgCrA6k = "(Gp/VW?ajgcJk{KsdfD}$^C]Hq9N%<EyZRz#Y2:1|oiOU!>QxIS4uBL*8w@tl6mn75`+)eTPb,F0A_X[~rh;Mv3=.&\"",
              Yn3iWBL,
              yvP9_xC,
              CusltMe,
              u2Hk8U,
              iU5Kqr,
              hoxXKIA,
              a7LgAMs;
            Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
            for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
              var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
              if (S64_xgj === -1) continue;
              if (hoxXKIA < 0) {
                hoxXKIA = S64_xgj;
              } else {
                hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
                do {
                  CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
                } while (iU5Kqr > 7);
                hoxXKIA = -1;
              }
            }
            if (hoxXKIA > -1) {
              CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
            }
            return ceCzco(CusltMe);
          }
          function zRDoF6(bYiXvZ9, cgCrA6k) {
            return YAsG8ba(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
          }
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
    function kKLwJh(bYiXvZ9) {
      var cgCrA6k = ";J{1Q+lWanqUBdmO3br4&%g6`tGXykRZ7N!iw_:,Y[T0p|A$D^*.ex5KIh>E/\"~}FM(Posc]z)?<@fL#9vVj28=uCSH",
        Yn3iWBL,
        yvP9_xC,
        CusltMe,
        u2Hk8U,
        iU5Kqr,
        hoxXKIA,
        a7LgAMs;
      Yn3iWBL = "" + (bYiXvZ9 || ""), yvP9_xC = Yn3iWBL.length, CusltMe = [], u2Hk8U = 0, iU5Kqr = 0, hoxXKIA = -1;
      for (a7LgAMs = 0; a7LgAMs < yvP9_xC; a7LgAMs++) {
        var S64_xgj = cgCrA6k.indexOf(Yn3iWBL[a7LgAMs]);
        if (S64_xgj === -1) continue;
        if (hoxXKIA < 0) {
          hoxXKIA = S64_xgj;
        } else {
          hoxXKIA += S64_xgj * 91, u2Hk8U |= hoxXKIA << iU5Kqr, iU5Kqr += (hoxXKIA & 8191) > 88 ? 13 : 14;
          do {
            CusltMe.push(u2Hk8U & 255), u2Hk8U >>= 8, iU5Kqr -= 8;
          } while (iU5Kqr > 7);
          hoxXKIA = -1;
        }
      }
      if (hoxXKIA > -1) {
        CusltMe.push((u2Hk8U | hoxXKIA << iU5Kqr) & 255);
      }
      return ceCzco(CusltMe);
    }
    function Ra_nm4v(bYiXvZ9, cgCrA6k) {
      return kKLwJh(pMIPxF.slice(bYiXvZ9, bYiXvZ9 + cgCrA6k));
    }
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