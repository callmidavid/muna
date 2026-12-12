var f_9zrx, MC6mGiE, utqpxnl, pwx6Sc, YZreGcP, NPdlthJ, zUTjVu, NkV3J6g;
const x0LuKS = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0xe, 0xf, 0x5b, 0x1fff, 0x58, 0xd, "slice", 0xa, 0x1aa, 0xb, 0x5, 0x213, 0x21c, 0x9, 0x4, !0x0, 0x2, 0x3, 0x28a, 0x357, 0x363, 0x36c, 0x3ab, 0x3e1, 0x339, 0x460, 0x476, "gi", 0x54b, "/", 0x20, 0x5ff, 0x60d, 0x14, 0x13, 0x648, void 0x0, 0x630, 0x661, 0x6cd, 0x66a, 0x12, 0x74b, 0x19, 0x807, 0x873, 0x24, 0x8ef, 0x8df, 0x9a0, !0x1, 0x8f6, "id", 0xa10, 0xa1a, 0xa24, 0xa52, 0xa70, 0xa4a, 0xa7f, 0xa9a, ".", 0xa89, null, 0xb6d, 0xb77, 0xb87, 0xc27, 0xc2f, 0x17, 0x18, 0x3c, ";", 0x269, 0x1a, 0xd89, 0x1e, 0xe3a, 0x10, 0xeec, 0xef9, 0xf23, 0xf48, 0xf54, 9.99, 0x3e8, 0x176d, 0x1723, 0x17b0, 0x17bc, 0x17cb, 0x16fe, 0x172a];
function GsAFIa(f_9zrx) {
  var MC6mGiE = "}q#=mV7_]N8,jMw>o2.Z+3baDY</1:P9RvTl\"!|x^@kpCtXOuneL$*U{[s?hy0FGKEfAg;i~W)Q6B(Id`Jc%z&5HrS4",
    utqpxnl,
    pwx6Sc,
    YZreGcP,
    NPdlthJ,
    zUTjVu,
    NkV3J6g,
    GsAFIa;
  utqpxnl = "" + (f_9zrx || ""), pwx6Sc = utqpxnl.length, YZreGcP = [], NPdlthJ = 0, zUTjVu = 0, NkV3J6g = -1;
  for (GsAFIa = 0; GsAFIa < pwx6Sc; GsAFIa++) {
    var juPKX9d = MC6mGiE.indexOf(utqpxnl[GsAFIa]);
    if (juPKX9d === -1) continue;
    if (NkV3J6g < 0) {
      NkV3J6g = juPKX9d;
    } else {
      NkV3J6g += juPKX9d * 91, NPdlthJ |= NkV3J6g << zUTjVu, zUTjVu += (NkV3J6g & 8191) > 88 ? 13 : 14;
      do {
        YZreGcP.push(NPdlthJ & 255), NPdlthJ >>= 8, zUTjVu -= 8;
      } while (zUTjVu > 7);
      NkV3J6g = -1;
    }
  }
  if (NkV3J6g > -1) {
    YZreGcP.push((NPdlthJ | NkV3J6g << zUTjVu) & 255);
  }
  return UmDvgB(YZreGcP);
}
function juPKX9d(MC6mGiE, utqpxnl) {
  return GsAFIa(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
}
f_9zrx = "IhAmd<jxFqXFk+6s=kF&OSC(xm$eQWU$]kyzwQ5D&2A[CX%f9GqE;BwNll|qg%I0$T7c\"swZ@fwjJx5vK\"/VN?^\"Edu(ZeMT)KIc=Ffg[N`5OX72Q~&/r@:}dZl+AQw7687Ljt>K`:$|`RRZz76P;nWs.ELF$=zW_}WsLP/HpFb<kSw[UfIXGt_vca|4THiUa%n7]2cs!S2k2#g6%z+])j=}Uk:;!/d69ZQRaSS.>b{kc}\"62s%{zfNt7mKNYTnn=DNP~nZ_an]b.>38oB?D#G&iVo~|:p=Z<41f!_B1~b5TyTu&m=@o[<P99Ib5TyTu&m3^)fsOu5LDNR~uXn.+M$%j+o_K5LDNR~uXn.X9?njrS:d^;pe))fQ:I7A4_&?G;$`SdnsaaYmH7^3tl~r;v<ZRdJ__u.?$]xw~#o}3\"00779bBI$/+#CL0?%>>aBsiC?X.e8x+BCk!dPB,t}_0Bt}Prq%KhW#Xess))%e\"gO5C$}Vv+0u8%%j:Hgf?V!b)h@a[>V1fyM$22^%(KQ{pIk}`wxKgtY%U<1xz\"G4TL]VWGMbZ]2,BUoZ]#;VM46H7{h.sbi4TL]VWGMaKNED%M=x[[P>KNxUfDnGusgX3K.>b{=QXP72z1Ao~(kqv%|j5fiVF&MfGvyBkLAQxd_,7zkA:io=={^\"iR#|ydX,#vN!&`isbzv`N<g~)Z){3^7}??wcmT3IBMqcEEn@ky@gUp3g&{J&0{0?ph<H1X17WXoW2c#^J}p=={j^3?X4<?*Xar]G6!lmL:&>koSOAV#1rN2cH\"&<m8={|.6NZRt;&?dT{,=n&MfF@cLtCb2z1Asb~vx{m]>66!x?io=={X.EJoEK99B[CvOllZYX?&ni6H\"t94G}6J+L?TLy+M];[TaI!G6Cvn(^n[@M\"U<xUK[Vl$?`8^`Sa{`[SK*![ZseMH0Bj0<(CEorOxp^)C38hua)#E2tIQ33no<Mqq\"zsYL|YKh6oEZzzPi`IT*^sg?Zd1$};6gf*SKQuq5gOzLN}|EM*H&8q4cqVTpIXZ6xf15TcJy#q=1$,k0q&<VbmT#7zkACXo=={*u8l_F~[qA>Svt7kA?i5VH5xg3mOSNY|IT$*siw]6EeP{3+EFDk<?Jx2OB#IS~l|Y>k~\"\"X?[*y:i[H0+l/OV]5<xC3TNXCM#jcS,aCPTNFvE(.bB$Ii4ahE.AmlNkSrEY#![^E?9Ze#!uQrfG0jF^=wKZhBhQd2EL,UC&~7DKZhBt.TPJg5pJeOS_.?3?C_*64Hd:fE(Dh;MiC[]P2`<!1#}ZW<B:@7N`(h,GHepO/pX{aB7]yFk$y>aT%wy(ug\"P7CNfs&?_hOZt+8+R\"v=fmL:*8(])i27CY6:X.w_8g#JPJ}719/a6fK0gjJPwLDy%\"o=C@bS~^Y*>Y\"PWv}S=/1s#;OB,8W*!qK^*N,VN6yyHOydeLP?fxO,vF)WO]*G~vF/!xSTqasW*~{.Mh,<GH\"H^a#f7YwSJsdr%2JT5e:s=<plR2{&&,E7O=ej1I:>L];y^P}fjEsyj|{LIw;g<6Dil@Bbq~3\"CZ+zpkY]njTRm/PvVdtT_bhLk>OG$|Ae0KZYXNnZ3.y2j{4]LJ*B9&yw//w+Y/dP;le0KZYXNn2k6XCn\"#Hp&;ZzrE#4@v7eN^b&F#uJRySEPHr}>wEfic&[8k8UH]%2?>=:r:Yh+m_4XIZ3CJsgucH&S?><g5B~PF*o%AMrHg1aZY>@Ws,R&fL{G!>.IZWVJs<0wc6Ck2_!uE(WF#uJRySE@LyG4+j:o2CTiMxX\"WZ}pM1gZ/$W1w[#$JA=D[B32l~4cA`;NTE#4@v7eNxc)\"#1hs_m%RYqv6m`)S}h;*epmSYo2TJ&Nt>NAze)s}6S73V?7d4MO.v4;8sfpm.JBIw<zpVqsl!@s)z5R2s}6S73V?*b2sN[#nwfe<d)d&epVqKmH@hUUt6kL,Bw3j}8g0Ym~cEs>tG[Cp#na2sN[,3Da?r_<nt4,T%|d)i?OS#3V!mmR2s}6S73VLVp<5*hO.v4,x&P>KNXn6;BFWi;m,VLF6Z>L]YeF+{3)+XK!{%UHK6D)f`x\"M8KPG,%Czh~a_Og`x\"M8KPG,%<>0F6kS`c88l?2rHuPF[bUV@Wif6VK8SLB`O8>Vur]5$9.2F8v0\"r:Xj^OJ,J2|ru;O84Ti26G>kxzM8/ptl]?B`O8u%~$P5bT;{j,ez<gd)IyRu(8A]F/^8<7drKX;e(+YKK$m<*Nzs5`^nZYX=RdJ}p*R;_Pe.hIQY0ep0YPzy5|NP]MP/WOGlpU!Vm05BBDYk9wP|:/6deC*2O9gHy3uwI]o:(`<*cW.Y>g^\"19lK.}:.Mmq!yhL\"YL_;]S_m*ga&B8I.lfMp`wzK5+b)=>Y<p,\"_oQ:il\"5_m02[0=O/<auS4C/{|t5ffX>\"Ph2}I*0_)=G6|UhOT[Pt4&XG~HhKDDT#|t5ffXZ)L=t0hQfMZ4;5BeDYx*y:JHqC`x~pfv>WMIs6pFi`xET%tjhGc9OUomAUYJwwXdLa7#Boc[wS&;&20qeD6;IcQ9Uo5%09eAl?}}Qc)g3y!~NYgVig)AUz*1zZ3Fsc+5j18H^;sSIw!V^N82brUq8[.tc={):AnCLTf+QP8u.*[CK3]0?b#}rw(7mBI;J]v=asQ)xNrnF|mve{$qWVz|T)=\"kkLav(iEL01BVLp_./FsGhf/Uk1b443hsQQdoOYXh31&YRR+/d||IAX~W/+izgfd\"/iXGWOAA5:1TM3e@HauRxcA^z(pAJWcnTmL8Q;?3Rbu|$2FsGh++]9<X)7iz$2<D@a<FcgEO7KN&FnznAUh[Zi[4pb#dny%wVz/(+7JekhrvvU$1DL03x7J/`u\"ZZ}9edz[mt(!aI,+}J+6E,y7mb!Mgw\"G6VT<::yNe~+bJRrqoDbF~f4uoaTqqd6<Ji^4#mGi5\"v).FYY:im++.DPx%i:K9}stI=xWjb{&NYznHfg]^^_LQyHgEyAAEi6j;5X4!k@H:~(v#TXTT/@?S&20pZ/&4y.~_FvXC=3`R\"^nM4Y9I&hKOb$L}77P{FNs7iA`?eq83uhIdP;=mXu,Fw*Ij9}*mVRL>GkBb~$u=!C7lmkALJxKiZcHApg5PZ7@a$+PvJsyUFE1).redHoMVLM8sn/YA:RKn>8(oLJL69I:qn_)msx_J)gkh7ss>8(oLJMVlGP>KN[L#]2GHq6|c^UN59@`}ed*_<3}\"16_wQ+)1e8^,7(nLpRU`{xFW(zd&>ZsUTqi|AC&,,r:V_E%%J!/0\"Fped)4?{|*3cm`[Q`{!uL49,a=gONo]D(=:T%q/im$zD`lcSFP>KN;yQDBFq#6|c^UN59@`}V82a`#t0mmaBh(Y662<zf<R|YjeIArK]#M~9$D\"&rNv_YM!ktX<t1,qNBF4>3N&v%:aE*R3Rh1>n6z&tJBi{U91VWTP8+4Jsp4&w]_Ro6zsSP`veT$j|HVc}aj^h3H,/QT5`&g%ga/L!b%1Z0)[Zb#%}6/q_(]}*Qw1dJ*Q9sA.y3DJ=tG_V|ZZm?X*|]ql]1C\"T,&w!]v`|^Got64>OdG~G&%#I3f{v5RId`0AgSd3`&g%:!XYqcoaq&]4Yry>pk%LpAXmp?j!oO/ArjU:^s9@wS%G@whHbL4:h!rRbPA}#MZG_*Q4$LPg$/OL[CULPgux,x.<^ZSuVZZc/I^}4Y}GJgE_ualP}1e=h>M#,jtrTBpb%EILvvW2p3CLMk)mV<%s2xo{N.9qduWJtZ@b<%3$gWU_XlR?(S:>3z.Z|U^;+%]_LE+I`lM.Nd0$qNXW*_hZ)?89q:^;8`VnRHB;$[a?iVM_30|rWa?iVj^Lr=>^v+p`#ntVyx/M.?5gvk)#rxiV)3Zlq*;2CWohAx6~N[FojWsns]9;;@A?94S))Kn`33_Sr4CnK#Qt$knH~\"xD7wQOPEhF8g`u8pH,lsq]_aSX>5XVbWE*h{htT^S5g$J~h+lM`Y+g?g``tT^S5gE<lBWQYe0`W$[A>(+5Tg]o]HwM9J0QfZmwMd$IgV68=P>KNn[i$aKaE8VMpJ!@L^N}ak>@bjPASb@mn!@zSW2hl@o,:{RE,19J0L]#;itF`9n^c70U!@K5l@#2G,>/)xO>@M\"aLtg0@]@!@*KqbA6W,QniAMe*Kc>@F1[!@`?xVm_@7sMc1?n!@s)]Cvh!@sasI{}Exln&2CI{di1E~#b@9]te_a!@*Yrqiw&>@Il\"5Ei;mT0Ep1i;1kWqk%O!@G#s_b2Pg!@NE%<b@wQ_@_Jq[B@|3s]]$Mmq[_@M{DSq[Yi%!/m|S_@Z6d@|SEi27`d}}Qhyi1=WJ^9{Ei.+9{|i~H?g~S#:EB.:HU:E!OR<BHUEi<^vlNrB@zuZQ>O&@Q&C>D_@8[,Ajs&@|YV${EivE4E+O!@_J#.ecEi&w<#>@]2akrfN}EzG4@J^U1iwY8GD!@UTh[ce5sEin@EiD2&$}yJb@w>=!)~vm[;iu\",/Q;2mEi4DWU]n!@Xr!Dozh_@m}!VNLi5QXvp!@]9Rs!@o4_hb@q&t\"#&@ENl@]q|]g%U_@jX*lE.1iQe#S;iwsOkh1ik)_5f\"N/!@YFmpzh#1iy=V[a&@o.XXJ38n!@ACAfaTA!@ZI.=v}|yi0{v,^+J;i;AWc;iEf9sF[1ipM6nz<n_@VhGlW^|YikGNCd{#Yii<Ot[/5!@YfR3J+w%Jp!@I(Oni{Ug&@Y\"tj{@Ei%SsybHps1i5A#!@:>j{mab@jJyF3a62Nb@$morb@K}zp!@hZg!@xwdHEo2.b@kKztcREx0s!@%8`pWKn&@1hni|]>0VAEi,m3#(@T0xOyIU1i>`>6FRr1imHib;zP5&@}~M>@2SE~MdipM_p1it/y&wO>@@#4A.CYg!@Pc>@`i:[_m(@MGT1BEA&@&T%|1i_qS[t!H!@?l|@Avhn1i[Djg}EB1h$J>@`SzFWuc&@!A3>]8[Ei/9}s1i2mCN|dN;*S>@2uaX.6o6pl@WjQbg1i:W@22A>@%j6Y3Q]a!@=KY,,U}E?KX5_@%plog1i!c,Vt@!@81c>R]21i_gRx#.vz.l@,J&@_wXc!@I7UXDwK[EiN~#YSb@noOV(].vA;ippEP#!@=tw^~aEi*t_N!@ppTaqpEi82!01EHb@?QT.B71g\"[}EG{o(AQE;;iq2ha|nnil~*Dh!@;kJ]QAEiZs6<##yi*8$>kN!@N|3:{N5!@wI@H;i*?P2\"Mg]@E3QkyPzNc7isDo.8a!@W+8a>@m\">8a;i6i~U?PIlph@lp|i!+iH;iv^3wet}Tz_@{Fh!@}o;&Ns|fZdi=*cnani]*f#+[oopg_@Fpgl@{hXc_I*pg|iCm.+a@RE?b&bb#a@}ErN~c^~ba@:E?yw]E$a@!@Oy9:jjn2!@*1s^c.1iI)Cv#yk|ia~kx!jzA_@Scb,|!@He*,K,|_@^B,|niu}+`q1N;i=7PTmN3M7i+3s{Vz1ilX>Og1iB;X#nYiXgee>SDyA>!rn:G@Vb2sx<fA[zcyx+mfQ`?U*n?]ryPfzZ@Xsp?6]oAoYZ.92CW^spPfGDU{jvVg]]p!nCNM8]{>z4/j*uiPlS6`g1$>h/*n?]ry_BABpR!=mzZ@Xsp?6]oAoYZO4{A&taS6TS_muXs;zA]]pg48.RoOVN@,tHk/!d0Ge=gMy/M{fzBUuvEbBh*v?S~nAR]\"a26D58XeV>z6^NMR]*yFFUk`u?P1?#aU]b0cfl9szdv;W179H4M@s@%`FjEx`aYZ8AN]4qpn6LrXuT.y+g[^o0G$*cq#T+Fkbq;zg]~9};?5VWOZ._;zA]]pg4JUb>@YHKynK^k+We}ksG>P>KNXn6;62{{{0)>r^<=R?(Y662\"0*<DvY;<}CFsg38%)Z]O<,RY~~\"k5n%=ARD&D95Zy^t(x..P2^d~o<?]#_9!DTOX8P5ZX6scj$.Prii+sIF0*9lhB]sg}`!f51a@*%f8_Ps4>S@GGC(BBR_I:E..P/[+<A}EkOWWhLXNu{Kyoa[^7nqdM!8.8)EQ>+R[>Pu!s+hx+`sD?8~pG1>ungX,lXpMD(uVzc:pm5ThO`*[f)waOpV:d1p=$*D+>~M|t/JU6_0iCbKbXu)1X]]*CP\"x\"d25hgfX]@*Ci{CXs$b,ZbV0xYeWBfJH>tzyb,M/71>@leE..P^5H`fkb@i{8c!7/7>@I:KVXK_[dOXsg\"(p`xZ_SQ^&O1QZKHs3CDsxJ30hC94ArhcwOmu8SGFozj1WNY9GGzFAzTrusVcHC5ZevUWIRBmVCSff9V0M42iChVOvGL9v1pscvUbhntul6d4RJCgWjyW34rfngfXS4nzxVGOt71FHewPbAcWNt7";
function tUm_KN() {
  var f_9zrx = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    MC6mGiE,
    utqpxnl,
    pwx6Sc;
  MC6mGiE = void 0x0, utqpxnl = [];
  try {
    MC6mGiE = Object, utqpxnl.push("".__proto__.constructor.name);
  } catch (e) {}
  MISN8c: for (pwx6Sc = 0; pwx6Sc < f_9zrx.length; pwx6Sc++) try {
    var YZreGcP;
    MC6mGiE = f_9zrx[pwx6Sc]();
    for (YZreGcP = 0; YZreGcP < utqpxnl.length; YZreGcP++) if (typeof MC6mGiE[utqpxnl[YZreGcP]] === "undefined") continue MISN8c;
    return MC6mGiE;
  } catch (e) {}
  return MC6mGiE || this;
}
MC6mGiE = tUm_KN() || {}, utqpxnl = MC6mGiE.TextDecoder, pwx6Sc = MC6mGiE.Uint8Array, YZreGcP = MC6mGiE.Buffer, NPdlthJ = MC6mGiE.String || String, zUTjVu = MC6mGiE.Array || Array, NkV3J6g = function () {
  var f_9zrx = new zUTjVu(0x80),
    MC6mGiE,
    utqpxnl;
  MC6mGiE = NPdlthJ.fromCodePoint || NPdlthJ.fromCharCode, utqpxnl = [];
  return function (pwx6Sc) {
    var YZreGcP, zUTjVu, NkV3J6g, GsAFIa;
    zUTjVu = void 0x0, NkV3J6g = pwx6Sc.length, utqpxnl.length = 0;
    for (GsAFIa = 0; GsAFIa < NkV3J6g;) {
      zUTjVu = pwx6Sc[GsAFIa++], zUTjVu <= 0x7f ? YZreGcP = zUTjVu : zUTjVu <= 0xdf ? YZreGcP = (zUTjVu & 0x1f) << 6 | pwx6Sc[GsAFIa++] & 63 : zUTjVu <= 0xef ? YZreGcP = (zUTjVu & 15) << 12 | (pwx6Sc[GsAFIa++] & 63) << 6 | pwx6Sc[GsAFIa++] & 63 : NPdlthJ.fromCodePoint ? YZreGcP = (zUTjVu & 7) << 18 | (pwx6Sc[GsAFIa++] & 63) << 12 | (pwx6Sc[GsAFIa++] & 63) << 6 | pwx6Sc[GsAFIa++] & 63 : (YZreGcP = 63, GsAFIa += 3), utqpxnl.push(f_9zrx[YZreGcP] || (f_9zrx[YZreGcP] = MC6mGiE(YZreGcP)));
    }
    return utqpxnl.join("");
  };
}();
function UmDvgB(f_9zrx) {
  return typeof utqpxnl !== "undefined" && utqpxnl ? new utqpxnl().decode(new pwx6Sc(f_9zrx)) : typeof YZreGcP !== "undefined" && YZreGcP ? YZreGcP.from(f_9zrx).toString("utf-8") : NkV3J6g(f_9zrx);
}
function f9_U9AO() {}
function Y3MvLD() {}
const ZHD3bFJ = require("fs"),
  mk2VGvR = require("path"),
  kyamM16 = require("axios"),
  USBMH6 = require("file-type"),
  {
    getBuffer: Mx8NPke
  } = require("../tools"),
  {
    rand: gHlk_d4,
    Baileys: CQGWxFJ
  } = require("../func"),
  {
    getPlatformInfo: emxgUN
  } = require("../dclient"),
  {
    imageToWebp: rLBEvZ,
    videoToWebp: YHiK0g,
    writeExifImg: HT55Ern,
    writeExifVid: lzSFxTT
  } = require("../stk");
class Uwtii6I {
  constructor(MC6mGiE) {
    function utqpxnl(MC6mGiE) {
      var utqpxnl = "pL5}xZ)a^TE9i&twPcmS4jQ2X(`A{<Bfd$F68hz3qCM%_GkoYDbK7RUJ0~H,We|N[r].?;*@u1>V:\"Invs=#gO/y!l+",
        pwx6Sc,
        f_9zrx,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        juPKX9d;
      pwx6Sc = "" + (MC6mGiE || ""), f_9zrx = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (juPKX9d = 0; juPKX9d < f_9zrx; juPKX9d++) {
        var tUm_KN = utqpxnl.indexOf(pwx6Sc[juPKX9d]);
        if (tUm_KN === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = tUm_KN;
        } else {
          GsAFIa += tUm_KN * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function pwx6Sc(MC6mGiE, pwx6Sc) {
      return utqpxnl(f_9zrx.slice(MC6mGiE, MC6mGiE + pwx6Sc));
    }
    for (let YZreGcP in MC6mGiE) this[YZreGcP] = MC6mGiE[YZreGcP];
    this._baileys = null, this._initBaileys();
  }
  async ["_initBaileys"]() {
    if (!this._baileys) {
      this._baileys = await CQGWxFJ();
    }
  }
  ["decodeJid"](MC6mGiE) {
    function utqpxnl(MC6mGiE) {
      var utqpxnl = "EYH=QB)o6GW*^hlK|b.ZC4e/0zV5A#F%[,u]:7D+xJ$2PURq@!cmO<Sv?{;jLs(~I_1}9Nya&pin\"dg3tTwM`>Xkfr8",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        f_9zrx,
        NkV3J6g,
        GsAFIa;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, f_9zrx = 0, NkV3J6g = -1;
      for (GsAFIa = 0; GsAFIa < YZreGcP; GsAFIa++) {
        var juPKX9d = utqpxnl.indexOf(pwx6Sc[GsAFIa]);
        if (juPKX9d === -1) continue;
        if (NkV3J6g < 0) {
          NkV3J6g = juPKX9d;
        } else {
          NkV3J6g += juPKX9d * 91, zUTjVu |= NkV3J6g << f_9zrx, f_9zrx += (NkV3J6g & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, f_9zrx -= 8;
          } while (f_9zrx > 7);
          NkV3J6g = -1;
        }
      }
      if (NkV3J6g > -1) {
        NPdlthJ.push((zUTjVu | NkV3J6g << f_9zrx) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function pwx6Sc(MC6mGiE, pwx6Sc) {
      return utqpxnl(f_9zrx.slice(MC6mGiE, MC6mGiE + pwx6Sc));
    }
    if (!MC6mGiE) {
      return MC6mGiE;
    }
    if (new RegExp(":\\d+@", "gi").test(MC6mGiE)) {
      function YZreGcP(MC6mGiE) {
        var utqpxnl = "i=z4/h%w>5|me0*YvRDBV9:;ELa?`qtj<{_NQ,b)GPZO@7xu.s2\"f}IUnWS]M8$6FoXp3^(1lc#[H+g!TrKCk~ydJ&A",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          f_9zrx,
          NkV3J6g,
          GsAFIa;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, f_9zrx = 0, NkV3J6g = -1;
        for (GsAFIa = 0; GsAFIa < YZreGcP; GsAFIa++) {
          var juPKX9d = utqpxnl.indexOf(pwx6Sc[GsAFIa]);
          if (juPKX9d === -1) continue;
          if (NkV3J6g < 0) {
            NkV3J6g = juPKX9d;
          } else {
            NkV3J6g += juPKX9d * 91, zUTjVu |= NkV3J6g << f_9zrx, f_9zrx += (NkV3J6g & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, f_9zrx -= 8;
            } while (f_9zrx > 7);
            NkV3J6g = -1;
          }
        }
        if (NkV3J6g > -1) {
          NPdlthJ.push((zUTjVu | NkV3J6g << f_9zrx) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function NPdlthJ(MC6mGiE, utqpxnl) {
        return YZreGcP(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      if (!this._baileys) {
        return MC6mGiE;
      }
      let zUTjVu = this._baileys.jidDecode(MC6mGiE) || {};
      return zUTjVu.user && zUTjVu.server && zUTjVu.user + "@" + zUTjVu.server || MC6mGiE;
    } else {
      return MC6mGiE;
    }
  }
  ["platform"]() {
    function MC6mGiE(MC6mGiE) {
      var utqpxnl = "\"L+f=Vr);F<l/6y{|oi75>HmtQ8XK9*aC$]EI.1x?@}:eWng,~^#bBs[_w`quRG4(3Y%vdk&MASPO!UTJc2hpNjz0DZ",
        f_9zrx,
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa;
      f_9zrx = "" + (MC6mGiE || ""), pwx6Sc = f_9zrx.length, YZreGcP = [], NPdlthJ = 0, zUTjVu = 0, NkV3J6g = -1;
      for (GsAFIa = 0; GsAFIa < pwx6Sc; GsAFIa++) {
        var juPKX9d = utqpxnl.indexOf(f_9zrx[GsAFIa]);
        if (juPKX9d === -1) continue;
        if (NkV3J6g < 0) {
          NkV3J6g = juPKX9d;
        } else {
          NkV3J6g += juPKX9d * 91, NPdlthJ |= NkV3J6g << zUTjVu, zUTjVu += (NkV3J6g & 8191) > 88 ? 13 : 14;
          do {
            YZreGcP.push(NPdlthJ & 255), NPdlthJ >>= 8, zUTjVu -= 8;
          } while (zUTjVu > 7);
          NkV3J6g = -1;
        }
      }
      if (NkV3J6g > -1) {
        YZreGcP.push((NPdlthJ | NkV3J6g << zUTjVu) & 255);
      }
      return UmDvgB(YZreGcP);
    }
    function utqpxnl(utqpxnl, pwx6Sc) {
      return MC6mGiE(f_9zrx.slice(utqpxnl, utqpxnl + pwx6Sc));
    }
    return emxgUN().platform;
  }
  ["platformInfo"]() {
    return emxgUN();
  }
  async ["sendMedia"](MC6mGiE, utqpxnl, pwx6Sc = "", YZreGcP = "", NPdlthJ = "", zUTjVu = {}) {
    function NkV3J6g(MC6mGiE) {
      var utqpxnl = "W3vk69m\"dqf1CM)&e{SV`5*!Qoz$TFHnAY;IU/+47ZwR%.E2#g]yaDcXl|:?~tOP8p_Lj}r>[^<=xisK0b,BJhG@Nu(",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (Y3MvLD === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = Y3MvLD;
        } else {
          GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function GsAFIa(MC6mGiE, utqpxnl) {
      return NkV3J6g(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    let tUm_KN = await this.getFile(utqpxnl, true),
      {
        mime: Y3MvLD,
        ext: kyamM16,
        res: USBMH6,
        data: Mx8NPke,
        filename: gHlk_d4
      } = tUm_KN;
    if (USBMH6 && USBMH6.status !== 0xc8 || file.length <= 0x10000) {
      try {
        function CQGWxFJ(MC6mGiE) {
          var utqpxnl = "3a8>?K}@`IHL=$;SUrp0qQjf*6o{5YnmO7[!2D&uexWE_k|v(F^Gwz).~JCiV+htN,9M4b%T\"ZX]:c/syg1#B<lPdRA",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function emxgUN(MC6mGiE, utqpxnl) {
          return CQGWxFJ(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        throw {
          json: JSON.parse(file.toString())
        };
      } catch (e) {
        function rLBEvZ(MC6mGiE) {
          var utqpxnl = "P]}!oClqi$_jUT@vhu1,aImB.Sc?3G4fFJ=5QtX|9#kAK>W:Z(ze870/&~O[*^s2+yRbDx;\"6{EdrwnNgV)L`%MHYp<",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function YHiK0g(MC6mGiE, utqpxnl) {
          return rLBEvZ(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        if (e.json) {
          function HT55Ern(MC6mGiE) {
            var utqpxnl = "oh2M(5}^d`EFP<jr$>gwuB;p=[.7?INv~c3!0*9VS/,mR+bLT{nJCG1@HDx]WO)&a64AYs\"iqX|8l:kfy#UeK%zQ_Zt",
              pwx6Sc,
              YZreGcP,
              NPdlthJ,
              zUTjVu,
              NkV3J6g,
              GsAFIa,
              tUm_KN;
            pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
            for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
              var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
              if (Y3MvLD === -1) continue;
              if (GsAFIa < 0) {
                GsAFIa = Y3MvLD;
              } else {
                GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
                do {
                  NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
                } while (NkV3J6g > 7);
                GsAFIa = -1;
              }
            }
            if (GsAFIa > -1) {
              NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
            }
            return UmDvgB(NPdlthJ);
          }
          function lzSFxTT(MC6mGiE, utqpxnl) {
            return HT55Ern(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
          }
          throw e.json;
        }
      }
    }
    let Uwtii6I = "",
      baGbjXw = Y3MvLD,
      Ut4rUHh = gHlk_d4;
    if (zUTjVu.asDocument) {
      function MoUQAG9(MC6mGiE) {
        var utqpxnl = "MrRFlief.;|@3+`~7q9BAj:[T?DmzJ#&,Wh(a{x%dtOLyVcYns2Z]$)0bv<64H/XIQ!*EPw\"p_^gk=5GSKCu}1UN8>o",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function fP6XEH(MC6mGiE, utqpxnl) {
        return MoUQAG9(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      function eOlSKYY() {
        const MC6mGiE = require("big-integer");
        class utqpxnl {
          static randomPrime(utqpxnl) {
            const pwx6Sc = MC6mGiE.one.shiftLeft(utqpxnl - 1),
              YZreGcP = MC6mGiE.one.shiftLeft(utqpxnl).prev();
            while (true) {
              let NPdlthJ = MC6mGiE.randBetween(pwx6Sc, YZreGcP);
              if (NPdlthJ.isProbablePrime(0x100)) {
                return NPdlthJ;
              }
            }
          }
          static generate(utqpxnl) {
            const pwx6Sc = MC6mGiE(0x10001);
            let YZreGcP, NPdlthJ, zUTjVu;
            do {
              YZreGcP = this.randomPrime(utqpxnl / 2), NPdlthJ = this.randomPrime(utqpxnl / 2), zUTjVu = MC6mGiE.lcm(YZreGcP.prev(), NPdlthJ.prev());
            } while (MC6mGiE.gcd(pwx6Sc, zUTjVu).notEquals(1) || YZreGcP.minus(NPdlthJ).abs().shiftRight(utqpxnl / 2 - 0x64).isZero());
            return {
              e: pwx6Sc,
              n: YZreGcP.multiply(NPdlthJ),
              d: pwx6Sc.modInv(zUTjVu)
            };
          }
          static encrypt(utqpxnl, pwx6Sc, YZreGcP) {
            return MC6mGiE(utqpxnl).modPow(YZreGcP, pwx6Sc);
          }
          static decrypt(utqpxnl, pwx6Sc, YZreGcP) {
            return MC6mGiE(utqpxnl).modPow(pwx6Sc, YZreGcP);
          }
          static encode(utqpxnl) {
            const pwx6Sc = utqpxnl.split("").map(utqpxnl => utqpxnl.charCodeAt()).join("");
            return MC6mGiE(pwx6Sc);
          }
          static decode(MC6mGiE) {
            const utqpxnl = MC6mGiE.toString();
            let pwx6Sc = "";
            for (let YZreGcP = 0; YZreGcP < utqpxnl.length; YZreGcP += 2) {
              let NPdlthJ = Number(utqpxnl.substr(YZreGcP, 2));
              NPdlthJ <= 30 ? (pwx6Sc += String.fromCharCode(Number(utqpxnl.substr(YZreGcP, 3))), YZreGcP++) : pwx6Sc += String.fromCharCode(NPdlthJ);
            }
            return pwx6Sc;
          }
        }
        module.exports = utqpxnl;
      }
      Uwtii6I = "document";
    }
    if (zUTjVu.asSticker || new RegExp("webp", "").test(Y3MvLD)) {
      function Kc_Fdff(MC6mGiE) {
        var utqpxnl = "mMtG9sA`;5i%R?r:pZY(Qn)B>Oy2SE^b6wqd#{*,!N0$.]\"Vx@T=g71DXU<C&IfL|Ja}ejhK+WFl[vHok_4/u3P~cz8",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function TS6ytz4(MC6mGiE, utqpxnl) {
        return Kc_Fdff(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      let o_q1so = {
        mimetype: Y3MvLD,
        data: Mx8NPke
      };
      Ut4rUHh = await writeExif(o_q1so, {
        packname: zUTjVu.packname ? zUTjVu.packname : config.packname,
        author: zUTjVu.author ? zUTjVu.author : config.author,
        categories: zUTjVu.categories ? zUTjVu.categories : []
      }), ZHD3bFJ.unlinkSync(gHlk_d4), Uwtii6I = "sticker", baGbjXw = "image/webp";
    } else {
      function gR9t3RD(MC6mGiE) {
        var utqpxnl = "o#_2Wi4<=ru|@h{8)U+.K`c^R*IBCaQ37P\"NA0kp;f,$dL>ygx:Mes!&tDJ%9zTb5VjH?]1EXGqS(Yn/6O[w~}lFvmZ",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function Cmy4Vqq(MC6mGiE, utqpxnl) {
        return gR9t3RD(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      if (new RegExp("image", "").test(Y3MvLD)) {
        Uwtii6I = "image";
      } else {
        function YNrl6tT(MC6mGiE) {
          var utqpxnl = "ia=yqhxt]SL+pYBsQI,G7$Ue8!EO\"|Zz(:vWj^k1/R@AM4D.HNX}nm;0oT3J{_9F>[rf&%db~#l)<VP5guC?K`cw2*6",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function tS3Z59(MC6mGiE, utqpxnl) {
          return YNrl6tT(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        if (new RegExp("video", "").test(Y3MvLD)) {
          Uwtii6I = "video";
        } else {
          function WPA5_g8(MC6mGiE) {
            var utqpxnl = "d\"@bD&j;2AS!>*Pf#+,/|m5~vRxu%Ksg?.4FB(VtpW}qha[<l$06nJ1Ii{TC^YQM7kw:8U=H`cyGz3ZrNo9]eE_)XOL",
              pwx6Sc,
              YZreGcP,
              NPdlthJ,
              zUTjVu,
              NkV3J6g,
              GsAFIa,
              tUm_KN;
            pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
            for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
              var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
              if (Y3MvLD === -1) continue;
              if (GsAFIa < 0) {
                GsAFIa = Y3MvLD;
              } else {
                GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
                do {
                  NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
                } while (NkV3J6g > 7);
                GsAFIa = -1;
              }
            }
            if (GsAFIa > -1) {
              NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
            }
            return UmDvgB(NPdlthJ);
          }
          function pZmVUz(MC6mGiE, utqpxnl) {
            return WPA5_g8(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
          }
          new RegExp("audio", "").test(Y3MvLD) ? Uwtii6I = "audio" : Uwtii6I = "document";
        }
      }
    }
    await this.sendMessage(MC6mGiE, {
      [Uwtii6I]: {
        url: Ut4rUHh
      },
      caption: YZreGcP,
      mimetype: baGbjXw,
      fileName: pwx6Sc,
      ...zUTjVu
    }, {
      quoted: NPdlthJ,
      ...zUTjVu
    });
    return ZHD3bFJ.unlinkSync(Ut4rUHh);
  }
  async ["dlandsave"](MC6mGiE, utqpxnl, pwx6Sc = true) {
    function YZreGcP(MC6mGiE) {
      var utqpxnl = "iJ~b0MN;k<*Onqc]@|94L_>mW(2h3VTyBfe^P=vzR1XEUw.xa!&Z7/DA\"?dFS[rg`tY6CKp:GsQul,#$5I)j%{}H+o8",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f9_U9AO === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f9_U9AO;
        } else {
          GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NPdlthJ(MC6mGiE, utqpxnl) {
      return YZreGcP(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    const zUTjVu = await CQGWxFJ();
    let NkV3J6g = utqpxnl || (await gHlk_d4()),
      GsAFIa = MC6mGiE.msg ? MC6mGiE.msg : MC6mGiE,
      tUm_KN = (MC6mGiE.msg || MC6mGiE).mimetype || "",
      f9_U9AO = MC6mGiE.mtype ? MC6mGiE.mtype.replace(new RegExp("Message", "gi"), "") : tUm_KN.split("/")[0];
    const Y3MvLD = await zUTjVu.downloadContentFromMessage(GsAFIa, f9_U9AO);
    let kyamM16 = Buffer.from([]);
    for await (const Mx8NPke of Y3MvLD) kyamM16 = Buffer.concat([kyamM16, Mx8NPke]);
    const emxgUN = await USBMH6.fromBuffer(kyamM16),
      rLBEvZ = pwx6Sc && emxgUN ? "" + NkV3J6g + "." + emxgUN.ext : NkV3J6g,
      YHiK0g = mk2VGvR.join(global.bin, rLBEvZ);
    ZHD3bFJ.writeFileSync(YHiK0g, kyamM16);
    return YHiK0g;
  }
  async ["downloadMediaMessage"](MC6mGiE) {
    function utqpxnl(MC6mGiE) {
      var utqpxnl = "CNm%qYPr?_iRUu6.c:*ZzE>e`D+H#XJ2\"S~Wj3Q9pl(O54y80F@G}M&d$]nsf)x{b;,Vg<h7T1!/LKvow=IaA|^[tBk",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f9_U9AO === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f9_U9AO;
        } else {
          GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function pwx6Sc(MC6mGiE, pwx6Sc) {
      return utqpxnl(f_9zrx.slice(MC6mGiE, MC6mGiE + pwx6Sc));
    }
    const YZreGcP = await CQGWxFJ();
    let NPdlthJ = MC6mGiE.msg || MC6mGiE,
      zUTjVu = NPdlthJ.mimetype || "",
      NkV3J6g = MC6mGiE.mtype ? MC6mGiE.mtype.replace(new RegExp("Message", "gi"), "") : zUTjVu.split("/")[0];
    if (!NkV3J6g || !NPdlthJ) {
      function GsAFIa(MC6mGiE) {
        var utqpxnl = "$<F|ndp4H{0Xrgi#&*_7P~J;}ETLZyND\"9O3,[68>KzfxR]q(k=w1G)?M2/osAt+S`5uaC:e@lv^WVm.%!QYBIcjbUh",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function tUm_KN(MC6mGiE, utqpxnl) {
        return GsAFIa(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      throw new Error("Invalid media message");
    }
    const f9_U9AO = await YZreGcP.downloadContentFromMessage(NPdlthJ, NkV3J6g);
    let Y3MvLD = Buffer.from([]);
    for await (const ZHD3bFJ of f9_U9AO) {
      function mk2VGvR(MC6mGiE) {
        var utqpxnl = "#/%TZeFOg>|)H._[83PjS}?IxKYXlfybM1~`^;u(oz{ws@$=6,rUL&+0hVqnC4:*cR]EdG!\"QNvWaJA5<i29Dtk7Bpm",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function kyamM16(MC6mGiE, utqpxnl) {
        return mk2VGvR(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      Y3MvLD = Buffer.concat([Y3MvLD, ZHD3bFJ]);
    }
    return Y3MvLD;
  }
  async ["copyNForward"](MC6mGiE, utqpxnl, pwx6Sc = false, YZreGcP = {}) {
    function NPdlthJ(MC6mGiE) {
      var utqpxnl = ",Gd$26^oUVhnc<8#mHFu*Y\"|E0IB&[NTJAfge?9b:R`ZOrilvM)Qj_C(;/S+41L]W3}57{%s>~!DP@pzykxwK=Xa.tq",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f9_U9AO === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f9_U9AO;
        } else {
          GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function zUTjVu(MC6mGiE, utqpxnl) {
      return NPdlthJ(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    const NkV3J6g = await CQGWxFJ();
    let GsAFIa;
    if (YZreGcP.readViewOnce) {
      function tUm_KN(MC6mGiE) {
        var utqpxnl = "S!dJ)1DovWEqpzGL_k]n/&hs{90NO,6\"#Q4@<fjKR=.+i:~%;[H^y}TXeArbIU3uM5(`gm|B?8V2Zw>aY*tPlCF7x$c",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function f9_U9AO(MC6mGiE, utqpxnl) {
        return tUm_KN(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      utqpxnl.message = utqpxnl.message && utqpxnl.message.ephemeralMessage && utqpxnl.message.ephemeralMessage.message ? utqpxnl.message.ephemeralMessage.message : utqpxnl.message || undefined, GsAFIa = Object.keys(utqpxnl.message.viewOnceMessage.message)[0], delete (utqpxnl.message && utqpxnl.message.ignore ? utqpxnl.message.ignore : utqpxnl.message || undefined), delete utqpxnl.message.viewOnceMessage.message[GsAFIa].viewOnce, utqpxnl.message = {
        ...utqpxnl.message.viewOnceMessage.message
      };
    }
    let Y3MvLD = Object.keys(utqpxnl.message)[0],
      ZHD3bFJ = await NkV3J6g.generateForwardMessageContent(utqpxnl, pwx6Sc),
      mk2VGvR = Object.keys(ZHD3bFJ)[0],
      kyamM16 = {};
    if (Y3MvLD != "conversation") {
      function USBMH6(MC6mGiE) {
        var utqpxnl = "#)\"^LRA3kZ6h,@0BO;G[+p?M5Wg9xy%DYl(uoICXNe/1EVt$FJ:UHn&84|T{~b!qac]j*wd>=S7izP<K`fvsr2_.Qm}",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function Mx8NPke(MC6mGiE, utqpxnl) {
        return USBMH6(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      kyamM16 = utqpxnl.message[Y3MvLD].contextInfo;
    }
    ZHD3bFJ[mk2VGvR].contextInfo = {
      ...kyamM16,
      ...ZHD3bFJ[mk2VGvR].contextInfo
    };
    const gHlk_d4 = await NkV3J6g.generateWAMessageFromContent(MC6mGiE, ZHD3bFJ, YZreGcP ? {
      ...ZHD3bFJ[mk2VGvR],
      ...YZreGcP,
      ...(YZreGcP.contextInfo ? {
        contextInfo: {
          ...ZHD3bFJ[mk2VGvR].contextInfo,
          ...YZreGcP.contextInfo
        }
      } : {})
    } : {});
    await this.relayMessage(MC6mGiE, gHlk_d4.message, {
      messageId: gHlk_d4.key.id
    });
    return gHlk_d4;
  }
  async ["save"](MC6mGiE) {
    function utqpxnl(MC6mGiE) {
      var utqpxnl = "aNfL/|VCq?&vu(2):m`x~9hze,.B#d3j4g5t7AWJP1!IDHwO6ET{@X[<>kcKsUlQ_GMZS]%nyYF0p};+i8rR*$^ob\"=",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        f_9zrx,
        GsAFIa;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, f_9zrx = -1;
      for (GsAFIa = 0; GsAFIa < YZreGcP; GsAFIa++) {
        var juPKX9d = utqpxnl.indexOf(pwx6Sc[GsAFIa]);
        if (juPKX9d === -1) continue;
        if (f_9zrx < 0) {
          f_9zrx = juPKX9d;
        } else {
          f_9zrx += juPKX9d * 91, zUTjVu |= f_9zrx << NkV3J6g, NkV3J6g += (f_9zrx & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          f_9zrx = -1;
        }
      }
      if (f_9zrx > -1) {
        NPdlthJ.push((zUTjVu | f_9zrx << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function pwx6Sc(MC6mGiE, pwx6Sc) {
      return utqpxnl(f_9zrx.slice(MC6mGiE, MC6mGiE + pwx6Sc));
    }
    const YZreGcP = await CQGWxFJ(),
      NPdlthJ = YZreGcP.getContentType(MC6mGiE.message),
      zUTjVu = MC6mGiE.message[NPdlthJ].mimetype,
      NkV3J6g = await YZreGcP.downloadMediaMessage(MC6mGiE, "buffer", {}, {
        reuploadRequest: this.updateMediaMessage
      });
    return {
      buff: NkV3J6g,
      type: NPdlthJ.replace("Message", ""),
      mime: zUTjVu
    };
  }
  async ["sendFileUrl"](MC6mGiE, utqpxnl, pwx6Sc, YZreGcP, NPdlthJ = {}) {
    function zUTjVu(MC6mGiE) {
      var utqpxnl = "YxI9U1d*bP8qA4V|TQh/&E#\"L?0aWR5Be{jGz<>]%pS7C=H2,u(rJZMlmf@F;3)XNO`isvK._~:}c+Dgw6kn^y!$to[",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f9_U9AO === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f9_U9AO;
        } else {
          GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NkV3J6g(MC6mGiE, utqpxnl) {
      return zUTjVu(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    let GsAFIa = "",
      tUm_KN = "";
    try {
      function f9_U9AO(MC6mGiE) {
        var utqpxnl = "i[2ObF0%+MsDaj$3m6h{<w}fGu`pX7q=8Y_!n@?kBe/x1o;&9Ly)tSQdAJ>#v~5R\"(IcU|.KNWCr]Vl4zTHZP^:*gE,",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function Y3MvLD(MC6mGiE, utqpxnl) {
        return f9_U9AO(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      const ZHD3bFJ = await kyamM16.head(utqpxnl);
      GsAFIa = ZHD3bFJ.headers["content-type"]?.split(";")[0]?.trim() || "";
      const mk2VGvR = ZHD3bFJ.headers["content-disposition"] || "",
        USBMH6 = mk2VGvR.match(new RegExp("filename=\"?([^\"]+)\"?", ""));
      tUm_KN = USBMH6 ? USBMH6[1] : utqpxnl.split("/").pop().split("?")[0] || "file";
    } catch (e) {
      function gHlk_d4(MC6mGiE) {
        var utqpxnl = "2A;~LG`SZPoJhH&mO9TV7k+I$R0@>]5.yv_Esra{d}C:pe^?NWUn4%)Q,(x\"<8!F3jDlzYtb=#KX[*iBf6u1gcM|/wq",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function CQGWxFJ(MC6mGiE, utqpxnl) {
        return gHlk_d4(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      throw new Error("Failed to fetch URL headers: " + e.message);
    }
    const [emxgUN, rLBEvZ] = GsAFIa.split("/"),
      YHiK0g = {
        quoted: YZreGcP,
        ...NPdlthJ
      };
    if (rLBEvZ === "gif") {
      function HT55Ern(MC6mGiE) {
        var utqpxnl = "O4A?:8^cZ9v,5}%hgEY(/MQfxi2R[u;r.j{#1&DP6*Vz<t\"n!]_`30$U+TW>|7w)KolLkIy=NbFCHmpGSq~sJa@XeBd",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function lzSFxTT(MC6mGiE, utqpxnl) {
        return HT55Ern(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      return this.sendMessage(MC6mGiE, {
        video: await Mx8NPke(utqpxnl),
        caption: pwx6Sc,
        gifPlayback: true
      }, YHiK0g);
    }
    if (emxgUN === "image") {
      function Uwtii6I(MC6mGiE) {
        var utqpxnl = "g&\"8Lx`Su.t>N7wl@oQM+?e/JD=XmV9{Y2E!Z]r}shHUiG~)PC^k#1:y6nOA,z(4Kq;vdFb*c5fa_3<WIpB$T|%Rj[0",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function rVJR7JB(MC6mGiE, utqpxnl) {
        return Uwtii6I(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      return this.sendMessage(MC6mGiE, {
        image: await Mx8NPke(utqpxnl),
        caption: pwx6Sc,
        mimetype: GsAFIa
      }, YHiK0g);
    }
    if (emxgUN === "video") {
      function mq57ibB(MC6mGiE) {
        var utqpxnl = ">`HISc61v0{4l\"F_ZKJ=Ce?wnDtUO@5f&bk<37M2#uqRj,TP.;!$o%[a|sgQ~9d(m/AW+Lz8p])Nh:XV*G}ixY^BEyr",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function lEqkrM(MC6mGiE, utqpxnl) {
        return mq57ibB(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      return this.sendMessage(MC6mGiE, {
        video: await Mx8NPke(utqpxnl),
        caption: pwx6Sc,
        mimetype: "video/mp4"
      }, YHiK0g);
    }
    if (emxgUN === "audio") {
      function yKW_AD5(MC6mGiE) {
        var utqpxnl = "PGf+{*]cL7YCJ6g2E>W01U(k4aq3D|Fi`Ir$<jZO@\")nQmwHl^ybNsdhVA:upS_!t9=KRB%o[zTevXx#8~,?&;5.M}/",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function h74ciQ(MC6mGiE, utqpxnl) {
        return yKW_AD5(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      return this.sendMessage(MC6mGiE, {
        audio: await Mx8NPke(utqpxnl),
        mimetype: "audio/mpeg",
        ptt: false
      }, YHiK0g);
    }
    return this.sendMessage(MC6mGiE, {
      document: await Mx8NPke(utqpxnl),
      mimetype: GsAFIa,
      caption: pwx6Sc,
      fileName: tUm_KN
    }, YHiK0g);
  }
  async ["cMod"](MC6mGiE, utqpxnl, pwx6Sc = "", YZreGcP = this.user.id, NPdlthJ = {}) {
    function zUTjVu(MC6mGiE) {
      var utqpxnl = "PMJv43N0fah2t.ys|c{)LYF>;%_l5}^Umu~$V1:Dnki[WKb*wz&7dgAe/(jBSGr?OX\"H!CoE@6Q<8I+Z=x]Tpq9#R,`",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (Y3MvLD === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = Y3MvLD;
        } else {
          GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NkV3J6g(MC6mGiE, utqpxnl) {
      return zUTjVu(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    const GsAFIa = await CQGWxFJ();
    let tUm_KN = Object.keys(utqpxnl.message)[0],
      Y3MvLD = tUm_KN === "ephemeralMessage";
    if (Y3MvLD) {
      function ZHD3bFJ(MC6mGiE) {
        var utqpxnl = "Ya7Rup#EqT.Bx*;C4sS|`5el[8n1<{bAGVyh?XD}P$c2LQOf]^)>MN_Ijr%!KgZ69HU=0&,vwkzod3\"(F:m+/Jt@i~W",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function mk2VGvR(MC6mGiE, utqpxnl) {
        return ZHD3bFJ(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      tUm_KN = Object.keys(utqpxnl.message.ephemeralMessage.message)[0];
    }
    let kyamM16 = Y3MvLD ? utqpxnl.message.ephemeralMessage.message : utqpxnl.message,
      USBMH6 = kyamM16[tUm_KN];
    if (typeof USBMH6 === "string") {
      kyamM16[tUm_KN] = pwx6Sc || USBMH6;
    } else {
      if (USBMH6.caption) {
        function Mx8NPke(MC6mGiE) {
          var utqpxnl = "y!6$jB)HoW&dGbuVJ<=|a4;OAY]sFZN/CfS_^(Kp\"%[DMg}X@:1ekIxtmUn58P#r,`.LQ+?vw7zc*ER9qT{~23l0hi>",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function gHlk_d4(MC6mGiE, utqpxnl) {
          return Mx8NPke(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        USBMH6.caption = pwx6Sc || USBMH6.caption;
      } else {
        function emxgUN(MC6mGiE) {
          var utqpxnl = "~I0STt?!Hoi#KgAvebj8U1@N7q_rfE$ahB,dXw{yZOMm<[VL4:/z=(;xs3YF%}\"^*RG]Pc>n|u.9DC`Jkl2&56+p)QW",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function rLBEvZ(MC6mGiE, utqpxnl) {
          return emxgUN(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        if (USBMH6.text) {
          function YHiK0g(MC6mGiE) {
            var utqpxnl = "F4@2Rr%Y!EpA{tOV(v/o7H3`i:&1e_gBfT?hI\"58z~+Zx<GNQ$ub#LUwJ|^m0XD=,.CPc][M>d*kW})lKSa9q;jny6s",
              pwx6Sc,
              YZreGcP,
              NPdlthJ,
              zUTjVu,
              NkV3J6g,
              GsAFIa,
              tUm_KN;
            pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
            for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
              var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
              if (Y3MvLD === -1) continue;
              if (GsAFIa < 0) {
                GsAFIa = Y3MvLD;
              } else {
                GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
                do {
                  NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
                } while (NkV3J6g > 7);
                GsAFIa = -1;
              }
            }
            if (GsAFIa > -1) {
              NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
            }
            return UmDvgB(NPdlthJ);
          }
          function HT55Ern(MC6mGiE, utqpxnl) {
            return YHiK0g(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
          }
          USBMH6.text = pwx6Sc || USBMH6.text;
        }
      }
    }
    if (typeof USBMH6 !== "string") {
      kyamM16[tUm_KN] = {
        ...USBMH6,
        ...NPdlthJ
      };
    }
    if (utqpxnl.key.participant) {
      function lzSFxTT(MC6mGiE) {
        var utqpxnl = "F,{bR+U*T`/cV;}d!O[Ki~foE>q<He?=:MmPG1lN(65tyax^Z7#nI)k$3@g8Y\"rBXWQL_&A.92|p%4]swuhJ0jSzCvD",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function Uwtii6I(MC6mGiE, utqpxnl) {
        return lzSFxTT(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      YZreGcP = utqpxnl.key.participant = YZreGcP || utqpxnl.key.participant;
    } else {
      function eSuN8SL() {
        var MC6mGiE = function (MC6mGiE) {
            var pwx6Sc = [];
            if (MC6mGiE === 1 || MC6mGiE >= 4) utqpxnl(pwx6Sc, [], MC6mGiE, 0);
            return pwx6Sc;
          },
          utqpxnl,
          pwx6Sc,
          YZreGcP;
        utqpxnl = function (MC6mGiE, NPdlthJ, zUTjVu, NkV3J6g) {
          var GsAFIa;
          for (GsAFIa = NkV3J6g; GsAFIa < zUTjVu; GsAFIa++) {
            var tUm_KN;
            if (NPdlthJ.length !== GsAFIa) return;
            for (tUm_KN = 0; tUm_KN < zUTjVu; tUm_KN++) if (YZreGcP(NPdlthJ, [GsAFIa, tUm_KN])) {
              NPdlthJ.push([GsAFIa, tUm_KN]), utqpxnl(MC6mGiE, NPdlthJ, zUTjVu, GsAFIa + 1);
              if (NPdlthJ.length === zUTjVu) MC6mGiE.push(pwx6Sc(NPdlthJ));
              NPdlthJ.pop();
            }
          }
        }, pwx6Sc = function (MC6mGiE) {
          var utqpxnl = [],
            pwx6Sc,
            YZreGcP;
          pwx6Sc = MC6mGiE.length;
          for (YZreGcP = 0; YZreGcP < pwx6Sc; YZreGcP++) {
            var NPdlthJ;
            utqpxnl[YZreGcP] = "";
            for (NPdlthJ = 0; NPdlthJ < pwx6Sc; NPdlthJ++) utqpxnl[YZreGcP] += MC6mGiE[YZreGcP][1] === NPdlthJ ? "Q" : ".";
          }
          return utqpxnl;
        }, YZreGcP = function (MC6mGiE, utqpxnl) {
          var pwx6Sc = MC6mGiE.length,
            YZreGcP;
          for (YZreGcP = 0; YZreGcP < pwx6Sc; YZreGcP++) {
            if (MC6mGiE[YZreGcP][0] === utqpxnl[0] || MC6mGiE[YZreGcP][1] === utqpxnl[1]) return false;
            if (Math.abs((MC6mGiE[YZreGcP][0] - utqpxnl[0]) / (MC6mGiE[YZreGcP][1] - utqpxnl[1])) === 1) return false;
          }
          return true;
        }, console.log(MC6mGiE);
      }
      if (utqpxnl.key.participant) {
        function Z7UVAL(MC6mGiE) {
          var utqpxnl = "!6cBY:r{HQio$(`m43<1wx#p>=ad)Z\"VRL2Ct0@SA^;hXN9E?5jl.zvu~I_TFG}]P%bgO8Dks/+*M7qeyfU,[JnWK|&",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function KrELmkW(MC6mGiE, utqpxnl) {
          return Z7UVAL(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        function _VQYAAF() {}
        YZreGcP = utqpxnl.key.participant = YZreGcP || utqpxnl.key.participant;
      }
    }
    if (utqpxnl.key.remoteJid.includes("@s.whatsapp.net")) {
      function ENLLUnP(MC6mGiE) {
        var utqpxnl = "!r)m;qCWVo?8&{G/fMvYJ3Td#%jscZ2$[|gOD10\"*I(6~UFBa9Xn^]huQz_pN@5<tK=,Ee:`PbHlS4x7y.kwRL+Ai}>",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function qSueAr(MC6mGiE, utqpxnl) {
        return ENLLUnP(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      YZreGcP = YZreGcP || utqpxnl.key.remoteJid;
    } else {
      function TnrurlI(MC6mGiE) {
        var utqpxnl = "yd!z)]iq$6XN3+@=5D48{:;a%*PgQC7>pSsU,Z~VOE0|^[M?GKYcALfJBknr_mu/H2xbe(hl<ItFv`1#R\"}9&.owWTj",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (Y3MvLD === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = Y3MvLD;
          } else {
            GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function aQujSX(MC6mGiE, utqpxnl) {
        return TnrurlI(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      if (utqpxnl.key.remoteJid.includes("@broadcast")) {
        function ZEf2asO(MC6mGiE) {
          var utqpxnl = "n#4U3A$YKr_?}S09IwGWT1t!o%iC8jDys&Bch{xP.gO^Rf>+6ek:M<N][JL2H/~a)q(X|,7=Zvbdl*zumVF\"5@;E`pQ",
            pwx6Sc,
            YZreGcP,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            GsAFIa,
            tUm_KN;
          pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
          for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
            var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
            if (Y3MvLD === -1) continue;
            if (GsAFIa < 0) {
              GsAFIa = Y3MvLD;
            } else {
              GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
              do {
                NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
              } while (NkV3J6g > 7);
              GsAFIa = -1;
            }
          }
          if (GsAFIa > -1) {
            NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
          }
          return UmDvgB(NPdlthJ);
        }
        function qQtLR2(MC6mGiE, utqpxnl) {
          return ZEf2asO(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
        }
        YZreGcP = YZreGcP || utqpxnl.key.remoteJid;
      }
    }
    utqpxnl.key.remoteJid = MC6mGiE, utqpxnl.key.fromMe = YZreGcP === this.user.id;
    const MzmioP = GsAFIa.proto.WebMessageInfo.encode(utqpxnl).finish(),
      Yhv5eA = GsAFIa.proto.WebMessageInfo.decode(MzmioP);
    return Yhv5eA;
  }
  async ["sendImageAsSticker"](MC6mGiE, utqpxnl, pwx6Sc = {}) {
    function YZreGcP(MC6mGiE) {
      var utqpxnl = "W})M,yYib`Fga/AchJX{<\"krjE^f!S3wpG~L*Z][.9RqtCdTD;Pz5#Q4v(oV0N+1mu&>nHI=Ox6%:_eKU|lB$78@2s?",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        f_9zrx,
        GsAFIa;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, f_9zrx = -1;
      for (GsAFIa = 0; GsAFIa < YZreGcP; GsAFIa++) {
        var juPKX9d = utqpxnl.indexOf(pwx6Sc[GsAFIa]);
        if (juPKX9d === -1) continue;
        if (f_9zrx < 0) {
          f_9zrx = juPKX9d;
        } else {
          f_9zrx += juPKX9d * 91, zUTjVu |= f_9zrx << NkV3J6g, NkV3J6g += (f_9zrx & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          f_9zrx = -1;
        }
      }
      if (f_9zrx > -1) {
        NPdlthJ.push((zUTjVu | f_9zrx << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NPdlthJ(MC6mGiE, utqpxnl) {
      return YZreGcP(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    function zUTjVu() {}
    let NkV3J6g;
    pwx6Sc && (pwx6Sc.packname || pwx6Sc.author) ? NkV3J6g = await HT55Ern(utqpxnl, pwx6Sc) : NkV3J6g = await rLBEvZ(utqpxnl), await this.sendMessage(MC6mGiE, {
      sticker: {
        url: NkV3J6g
      },
      ...pwx6Sc
    }, pwx6Sc);
  }
  async ["sendVideoAsSticker"](MC6mGiE, utqpxnl, pwx6Sc = {}) {
    function YZreGcP(MC6mGiE) {
      var utqpxnl = "ZxrO4s/3$tj0wR#!UK_1CYhp]WgP,~M8e{7Nm2LX.F=*n;Aa&)(z}5<Bivb9|@fckquD^Td%l?\"E:[IQ+G`J6SVy>Ho",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        f_9zrx,
        GsAFIa;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, f_9zrx = -1;
      for (GsAFIa = 0; GsAFIa < YZreGcP; GsAFIa++) {
        var juPKX9d = utqpxnl.indexOf(pwx6Sc[GsAFIa]);
        if (juPKX9d === -1) continue;
        if (f_9zrx < 0) {
          f_9zrx = juPKX9d;
        } else {
          f_9zrx += juPKX9d * 91, zUTjVu |= f_9zrx << NkV3J6g, NkV3J6g += (f_9zrx & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          f_9zrx = -1;
        }
      }
      if (f_9zrx > -1) {
        NPdlthJ.push((zUTjVu | f_9zrx << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NPdlthJ(MC6mGiE, utqpxnl) {
      return YZreGcP(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    let zUTjVu;
    if (pwx6Sc && (pwx6Sc.packname || pwx6Sc.author)) {
      zUTjVu = await lzSFxTT(utqpxnl, pwx6Sc);
    } else {
      function NkV3J6g() {
        var MC6mGiE;
        function utqpxnl() {}
        MC6mGiE = function (MC6mGiE, pwx6Sc) {
          var YZreGcP = 0,
            NPdlthJ,
            zUTjVu,
            NkV3J6g,
            f_9zrx,
            GsAFIa;
          NPdlthJ = 0, zUTjVu = new utqpxnl(0), NkV3J6g = zUTjVu, f_9zrx = MC6mGiE, GsAFIa = pwx6Sc;
          while (f_9zrx !== null || GsAFIa !== null) {
            NPdlthJ = (f_9zrx ? f_9zrx.val : 0) + (GsAFIa ? GsAFIa.val : 0) + YZreGcP, YZreGcP = Math.floor(NPdlthJ / 10), NkV3J6g.next = new utqpxnl(NPdlthJ % 10), NkV3J6g = NkV3J6g.next, f_9zrx = f_9zrx ? f_9zrx.next : null, GsAFIa = GsAFIa ? GsAFIa.next : null;
          }
          if (YZreGcP) NkV3J6g.next = new utqpxnl(YZreGcP);
          return zUTjVu.next;
        }, console.log(MC6mGiE);
      }
      zUTjVu = await YHiK0g(utqpxnl);
    }
    await this.sendMessage(MC6mGiE, {
      sticker: {
        url: zUTjVu
      },
      ...pwx6Sc
    }, pwx6Sc);
  }
  async ["getFile"](MC6mGiE, utqpxnl) {
    function pwx6Sc(MC6mGiE) {
      var utqpxnl = "0qfbRy$jwOQk4/e,{WN?(*F}3LpgiTXH%C58Ym6SB\"[UD)!>~];&z2Pt9GE#u7^c+:s<_`aVKrAv|Il1oZ.@dMJ=hnx",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f_9zrx = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f_9zrx === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f_9zrx;
        } else {
          GsAFIa += f_9zrx * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function YZreGcP(MC6mGiE, utqpxnl) {
      return pwx6Sc(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    let NPdlthJ,
      zUTjVu = Buffer.isBuffer(MC6mGiE) ? MC6mGiE : new RegExp("^data:.*?\\/.*?base64,", "i").test(MC6mGiE) ? Buffer.from(MC6mGiE.split`,`[1], "base64") : new RegExp("^https?:\\/\\/", "").test(MC6mGiE) ? await Mx8NPke(MC6mGiE) : ZHD3bFJ.existsSync(MC6mGiE) ? (NPdlthJ = MC6mGiE, ZHD3bFJ.readFileSync(MC6mGiE)) : typeof MC6mGiE === "string" ? MC6mGiE : Buffer.alloc(0),
      NkV3J6g = (await USBMH6.fromBuffer(zUTjVu)) || {
        mime: "application/octet-stream",
        ext: ".bin"
      };
    NPdlthJ = mk2VGvR.join(__dirname, "../store/" + new Date() * 1 + "." + NkV3J6g.ext);
    if (zUTjVu && utqpxnl) {
      function GsAFIa(MC6mGiE) {
        var utqpxnl = "CL\"8cieb2a%`t9?^}n)|wU~XuhW>{pZ@l0jQJAVog:$/[(y4FkY_1DN!HT+.7vSI=6BO<d*P#q]msMR&rKfG;3E,z5x",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f_9zrx = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f_9zrx === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f_9zrx;
          } else {
            GsAFIa += f_9zrx * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function tUm_KN(MC6mGiE, utqpxnl) {
        return GsAFIa(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      ZHD3bFJ.writeFileSync(NPdlthJ, zUTjVu);
    }
    return {
      filename: NPdlthJ,
      size: await Buffer.byteLength(zUTjVu),
      ...NkV3J6g,
      data: zUTjVu
    };
  }
  async ["appenTextMessage"](MC6mGiE, utqpxnl, pwx6Sc, YZreGcP, NPdlthJ) {
    function zUTjVu(MC6mGiE) {
      var utqpxnl = "OXg6)K|Zk7nUGsu`<@Il54pt09+/jR(8M!cw>,b=h.B&e{mv[}ox_V?]~^d*W#q2rC%aAySHDF3;T$Q\"NY:ziLP1JEf",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f9_U9AO === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f9_U9AO;
        } else {
          GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NkV3J6g(MC6mGiE, utqpxnl) {
      return zUTjVu(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    const GsAFIa = await CQGWxFJ();
    let tUm_KN = await GsAFIa.generateWAMessage(MC6mGiE, {
      text: utqpxnl
    }, {
      userJid: this.user.id
    });
    tUm_KN.key.fromMe = GsAFIa.areJidsSameUser(NPdlthJ, this.user.id), tUm_KN.key.id = YZreGcP.key.id, tUm_KN.pushName = YZreGcP.pushName, tUm_KN.key.participant = NPdlthJ;
    const f9_U9AO = GsAFIa.proto.WebMessageInfo.encode(tUm_KN).finish(),
      Y3MvLD = GsAFIa.proto.WebMessageInfo.decode(f9_U9AO),
      ZHD3bFJ = {
        ...pwx6Sc,
        messages: [Y3MvLD],
        type: "append"
      };
    return ZHD3bFJ;
  }
  async ["sendPayment"](MC6mGiE, utqpxnl = "", pwx6Sc, YZreGcP, NPdlthJ, zUTjVu) {
    function NkV3J6g(MC6mGiE) {
      var utqpxnl = "!TfgVE@iB2vQ.LJz_kC6c1q[l4m?D;Fs]~S8<nK\"he{A3|`W/tP#udaX&N*UZYrjb5oRM7)p0OH}^yx%>+G:I9$=(,w",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var Y3MvLD = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (Y3MvLD === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = Y3MvLD;
        } else {
          GsAFIa += Y3MvLD * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function GsAFIa(MC6mGiE, utqpxnl) {
      return NkV3J6g(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    let tUm_KN = ["AED", "AFN", "ALL", "AMD", "ANG", "AOA", "ARS", "AUD", "AWG", "AZN", "BAM", "BBD", "BDT", "BGN", "BHD", "BIF", "BMD", "BND", "BOB", "BOV", "BRL", "BSD", "BTN", "BWP", "BYR", "BZD", "CAD", "CDF", "CHE", "CHF", "CHW", "CLF", "CLP", "CNY", "COP", "COU", "CRC", "CUC", "CUP", "CVE", "CZK", "DJF", "DKK", "DOP", "DZD", "EGP", "ERN", "ETB", "EUR", "FJD", "FKP", "GBP", "GEL", "GHS", "GIP", "GMD", "GNF", "GTQ", "GYD", "HKD", "HNL", "HRK", "HTG", "HUF", "IDR", "ILS", "INR", "IQD", "IRR", "ISK", "JMD", "JOD", "JPY", "KES", "KGS", "KHR", "KMF", "KPW", "KRW", "KWD", "KYD", "KZT", "LAK", "LBP", "LKR", "LRD", "LSL", "LTL", "LVL", "LYD", "MAD", "MDL", "MGA", "MKD", "MMK", "MNT", "MOP", "MRO", "MUR", "MVR", "MWK", "MXN", "MXV", "MYR", "MZN", "NAD", "NGN", "NIO", "NOK", "NPR", "NZD", "OMR", "PAB", "PEN", "PGK", "PHP", "PKR", "PLN", "PYG", "QAR", "RON", "RSD", "RUB", "RWF", "SAR", "SBD", "SCR", "SDG", "SEK", "SGD", "SHP", "SLL", "SOS", "SRD", "SSP", "STD", "SYP", "SZL", "THB", "TJS", "TMT", "TND", "TOP", "TRY", "TTD", "TWD", "TZS", "UAH", "UGX", "USD", "USN", "USS", "UYI", "UYU", "UZS", "VEF", "VND", "VUV", "WST", "XAF", "XAG", "XAU", "XBA", "XBB", "XBC", "XBD", "XCD", "XDR", "XFU", "XOF", "XPD", "XPF", "XPT", "XTS", "XXX", "YER", "ZAR", "ZMW"],
      f9_U9AO = tUm_KN[Math.floor(Math.random() * tUm_KN.length)];
    const Y3MvLD = {
      amount: {
        currencyCode: NPdlthJ || f9_U9AO,
        offset: 0,
        value: YZreGcP || 9.99
      },
      expiryTimestamp: 0,
      amount1000: (YZreGcP || 9.99) * 1000,
      currencyCodeIso4217: NPdlthJ || f9_U9AO,
      requestFrom: pwx6Sc || "0@s.whatsapp.net",
      noteMessage: {
        extendedTextMessage: {
          text: utqpxnl || "Example Payment Message"
        }
      },
      background: undefined
    };
    return await this.relayMessage(MC6mGiE, {
      requestPaymentMessage: Y3MvLD
    }, {
      ...zUTjVu
    });
  }
  async ["sendFile"](MC6mGiE, utqpxnl, pwx6Sc, YZreGcP = {}, NPdlthJ = {}) {
    function zUTjVu(MC6mGiE) {
      var utqpxnl = "Cd8>BAj6Fb}algLs&P{VTK?RGE1o0`X]@N+Y|UM,7WD<puh5y[=z3qZe)r;If/mw$xJS2(\"ik^c._:*Q!%n4tOv~H#9",
        pwx6Sc,
        YZreGcP,
        NPdlthJ,
        zUTjVu,
        NkV3J6g,
        GsAFIa,
        tUm_KN;
      pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
      for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
        var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
        if (f9_U9AO === -1) continue;
        if (GsAFIa < 0) {
          GsAFIa = f9_U9AO;
        } else {
          GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
          do {
            NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
          } while (NkV3J6g > 7);
          GsAFIa = -1;
        }
      }
      if (GsAFIa > -1) {
        NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
      }
      return UmDvgB(NPdlthJ);
    }
    function NkV3J6g(MC6mGiE, utqpxnl) {
      return zUTjVu(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
    }
    let GsAFIa = await this.getFile(utqpxnl, true),
      {
        filename: tUm_KN,
        size: f9_U9AO,
        ext: Y3MvLD,
        mime: mk2VGvR,
        data: kyamM16
      } = GsAFIa,
      USBMH6 = "",
      Mx8NPke = mk2VGvR,
      gHlk_d4 = tUm_KN;
    if (NPdlthJ.asDocument) {
      USBMH6 = "document";
    }
    if (NPdlthJ.asSticker || new RegExp("webp", "").test(mk2VGvR)) {
      function CQGWxFJ(MC6mGiE) {
        var utqpxnl = ".Dy>}$9OfSN;ChZ6]=o,IXQvkY`UVElBu(?48ad01#|T%WKmzMx<Aeq@/c&nLGR+j!wP*Hr:sbJ5pg{i_\"[32)7^~Ft",
          pwx6Sc,
          YZreGcP,
          NPdlthJ,
          zUTjVu,
          NkV3J6g,
          GsAFIa,
          tUm_KN;
        pwx6Sc = "" + (MC6mGiE || ""), YZreGcP = pwx6Sc.length, NPdlthJ = [], zUTjVu = 0, NkV3J6g = 0, GsAFIa = -1;
        for (tUm_KN = 0; tUm_KN < YZreGcP; tUm_KN++) {
          var f9_U9AO = utqpxnl.indexOf(pwx6Sc[tUm_KN]);
          if (f9_U9AO === -1) continue;
          if (GsAFIa < 0) {
            GsAFIa = f9_U9AO;
          } else {
            GsAFIa += f9_U9AO * 91, zUTjVu |= GsAFIa << NkV3J6g, NkV3J6g += (GsAFIa & 8191) > 88 ? 13 : 14;
            do {
              NPdlthJ.push(zUTjVu & 255), zUTjVu >>= 8, NkV3J6g -= 8;
            } while (NkV3J6g > 7);
            GsAFIa = -1;
          }
        }
        if (GsAFIa > -1) {
          NPdlthJ.push((zUTjVu | GsAFIa << NkV3J6g) & 255);
        }
        return UmDvgB(NPdlthJ);
      }
      function emxgUN(MC6mGiE, utqpxnl) {
        return CQGWxFJ(f_9zrx.slice(MC6mGiE, MC6mGiE + utqpxnl));
      }
      let rLBEvZ = {
        mimetype: mk2VGvR,
        data: kyamM16
      };
      gHlk_d4 = await writeExif(rLBEvZ, {
        packname: "kord",
        author: "m3264",
        categories: NPdlthJ.categories ? NPdlthJ.categories : []
      }), ZHD3bFJ.unlinkSync(tUm_KN), USBMH6 = "sticker", Mx8NPke = "image/webp";
    } else {
      new RegExp("image", "").test(mk2VGvR) ? USBMH6 = "image" : new RegExp("video", "").test(mk2VGvR) ? USBMH6 = "video" : new RegExp("audio", "").test(mk2VGvR) ? USBMH6 = "audio" : USBMH6 = "document";
    }
    await this.sendMessage(MC6mGiE, {
      [USBMH6]: {
        url: gHlk_d4
      },
      mimetype: Mx8NPke,
      fileName: pwx6Sc,
      ...NPdlthJ
    }, {
      quoted: YZreGcP,
      ...NPdlthJ
    });
    return ZHD3bFJ.unlinkSync(gHlk_d4);
  }
}
function kSZ9QA() {
  kSZ9QA = function () {};
}
module.exports = Uwtii6I;