var FPP9Ot, Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY, YJ92ez, AUvpd8, d7QHAGT;
const zZIdIU2 = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x1b7740, 0x3a98, 0xe, 0x89, 0x5, 0x9a, 0xa7, 0xd, 0x18, 0x10, 0xb, 0x1d5, 0x1e4, 0x1f2, 0xa, 0x1f4, 0x1388, 0x5b, 0x1fff, 0x58, "slice", 0x3e8, 0x374, 0x3c, 0x4, 0x9, 0x489, 0x494, 0xf, 0x49e, 0x15, 0x28, 0x57f, 0x1f, 0x5e4, 0x5ee, 0x59e, 0x2f, 0x4b, 0xb7, 0x637, 0x63e, 0x2, 0x7aa, 0x4fe, !0x0, 0x851, 0x81b, 0x894, null, 0x8d5, "cd", 0x8e8, 0x951, 0.3, 0x64, 0x9b4, 0x9c2, 0x99d, 0x991, 0xc8, 0x977, !0x1, 0xa1b, 0xa59, 0xa24, 0xa7a, 0xa6d, 0xad7, 0.5, 0xb4b, 0xa51, 0xc350, 0xb85, 0xbe3, 0xbec, 0xba8, 0xbf3, 0x803, 0xc66, 0xcb3, 0xcb8, 0xcee, 0x8f0, 0x3, "\uD83D\uDC8E", 0xd1a, 0xd3f, 0xd79, 0xdf6, 0xe30, 0xe56, 0xe61, 0xe17, 0xe25, 0xebc, 0xec2, 0xede, 0xe7e, 0xf3e, 0xf79, 0.6, 0xf9e, 0xf72, 0xfe5, 0x106d, 0.4, 0x1112, 0x903, 0x320, 0x1134, 0x12c, 0x1170, 0x1179, 0x258, 0x11ea, 0x11c7, 0x1209, 0x12d7, 0x12b6, 0x12f4, 0x12ce, 0x136a, 0x1374, 0x1391, 0x1321, 0x1336, 0x13c3, 0x13e3, 0xdc8, 0x1410, 0x1419, 0x1425, 0x142b, 0x1436, 0x144b, 0x111d, 0x147f, 0x1487];
function plb9zR(FPP9Ot) {
  var Iyou6bw = "&~lP=M\"0w7t]K$ygvX<HN/TFW(Z!ap,9deUOQuJLfnqx4co_}YC.%8|^#@V>kRrjB`6m;sD{[b*AIzi35h:1E?GS)+2",
    HkmnMsK,
    kKs2F9,
    wXZAZnY,
    YJ92ez,
    AUvpd8,
    d7QHAGT,
    plb9zR;
  HkmnMsK = "" + (FPP9Ot || ""), kKs2F9 = HkmnMsK.length, wXZAZnY = [], YJ92ez = 0, AUvpd8 = 0, d7QHAGT = -1;
  for (plb9zR = 0; plb9zR < kKs2F9; plb9zR++) {
    var kspvq7U = Iyou6bw.indexOf(HkmnMsK[plb9zR]);
    if (kspvq7U === -1) continue;
    if (d7QHAGT < 0) {
      d7QHAGT = kspvq7U;
    } else {
      d7QHAGT += kspvq7U * 91, YJ92ez |= d7QHAGT << AUvpd8, AUvpd8 += (d7QHAGT & 8191) > 88 ? 13 : 14;
      do {
        wXZAZnY.push(YJ92ez & 255), YJ92ez >>= 8, AUvpd8 -= 8;
      } while (AUvpd8 > 7);
      d7QHAGT = -1;
    }
  }
  if (d7QHAGT > -1) {
    wXZAZnY.push((YJ92ez | d7QHAGT << AUvpd8) & 255);
  }
  return f71KrZo(wXZAZnY);
}
function kspvq7U(Iyou6bw, HkmnMsK) {
  return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
}
FPP9Ot = "0+;hq,=GPnq.XVeEeKA0y,X9C3)j;WR0mGj_MrNs?r*!qvW:KP}/FQPbr*vWxUzaF]~+1DlkS$O1/8k15:(L5fwAV7.[e59^z+mcEqTNq+;jGk402hyf/r<4+&RjQ]=`KsM/J8e0wl=]d(|m?]OFb|,{&K3.{I!{&:;]Q6Qggkzf5al4`r6z=.>hI$1%>PmdyhClF`~_PCYL9xHd(w.Z:>P57Oiqlmv8R:K=a|P]d>zWllB=;51}LP2mMl./DP;zub&+LTeY4u%8hhwfKX3Y8=AA.Liy.w=3rGJBZ[~a\"&f(Z.d/I7H!Nf#Bg!OmFb|,{}lo[#nJ{CP]dn5Kla/(s_.b|a{uHCja`ZYQ]:P]dn5KlZ@{T9]@2=ZG9(pBg>{{~G=x,^5hD%uH&}OJkOT.hCPMtMV81>wec5klfriD~eg2qIz9{&rO.J9EI`c|BU[n=CZFIM3pHhjjb~Fnq>]}s_Z`|F{TwtNC#Yv+~=|^F{TwtNC:hX9kFI!{uHo>Rbn=8X:HDF[7WI\"QqNiyN8`.J9_A9.uH>\"LkHg{Ihh&?BN&u\"r7u9)(KKe)2TT3\"0&TaJXg_;,)NaM6gtH]+i(3{4RP;f/!EoC,06vv\"d@ksMZtW;(b5GmWmyR*hL;Mh+~)Z~hXGa\"g[]wU$kp?9xl^omz$auQ6/j`Wxn|1{vr`Sz@/rw5na\"SYegASGk[mp#.[z3|;etqx@E?[BA+/l^d,(s!HUy]j0U*vQ}5J!sSSUy$k>my&]h1*:myo:)rp7QRay7!7+m?,nK/g}@c/zv`T]SFWxMD[9Awf#D6!NreF[Nck)Wb\"DGL,!BO:_MZ`3Uc/zvyvCi2u#TZ`@Ug\"%8)bD~2usDE`N}2\"DG}g5r2dV6$kpHr)eh9z|%Zmgz%FSm+Ze(k|:<sJr3MS6%Ae6!ndkR(Ne9d5=<I|>%DVJm#OH(\"$2Gn0Q1Wy5xE~rcj)adY/}\"[x4Gp.E48.npm9$l6K[ED~]a;.I*h;foxGL=/uf?eP]qJ@;Qzx5LH0jrnZx`|,{rW0utR:%U9n1c_CGqP[{fickjQARq.*N^YKg(mG_wsb*A48.^XV(#!Ly}h(YNfD.bXMHpWPAGnL=KhPPd@za,\"7w#[WASdPXr@>k2b#%,i}zJEh|b(V^DEkZOW|J=WVfv+]r`R66]wfNnpq?a@.>0T9Z(A>hrU0T9Z`u$a+He!FG_@vq9rnZ1d(&V/e[gZkzy*bnBCiDbk4Jcf;za#Zu!drzCl<BU[tMoUt~YwiipHY<aVqRO]Zk@|!{oll|z!]=}7,{Cl]fKMnh%?o=wPF/Tk#O?6qIeLC&A>gg,9GsClRTy#fnH~BW15K>Bf,dlmrnX8AGTq$}c$`[U,v\"?|Z[MA7dh/>7hp@yjjKP@M3FXBHOU{Ikv8>[)4f/m>j4^?Sa^Qj|Rd7.0Q~^BF&Pzr:t]hF+Od7<x@VUJ9$hNlwym6nvaOt~YwlCH8MH.cN}wl6jo,FVsqwDv%S=|sz%^|(79hzmyd|2`E!T^\"8)K(Bs0UN3P@RC~kFf6/32UdYUgJ5Eg@8^<gmdNIo,Z`5D\"M0b\"L%fZB7(q8BHkW7@DtW=C..kp1PW7Q?&,:ZeScMy*b~@O`GmLb,+IG|}Uo2SJJ2Od]3lkB_j(^|2YbB\"`(:<MGgEd&p9r|q4wuOi23`TT]?WD0\"coj+fE,s5NLNo9UK!|\"KG8Y/8Kj5B](.MFmzDx*@>S}ON7zBcy`4hIL>Xv+&T$If7W4$FsXB]fn~(Cf5Px[Z.7dv|~:P>Wu*.%CG4S}?2E0w<moMh3mUTyts_w0ffmozD1NolMK+UeNoOeY$xVy9BoVwVGN*2X#4(tWR47TIkMfAL>\"=.@CFq[=`wb$~A.bRDYL,]=5!2w%Je^\"/IdmR47ToTig{c[k/IWm(]Q)Y,=8{c0=uIbt{]=5t(s${?H`zDx<$Y~K@2,)Fr`J&({P8o?XEh,tZU*<+}E5]AiN~@O`GmxO!Z^lZ64I?{_arS{Ly8mnv8oK6W`xQks`:846~>h)]e2>[rks$=#@IGTUW$p>c)>sE;B7+A:ggQzvh*W0qAU}7>9xi%<5?|Un_%K4e/$JVNuSdPfC$d^~*nvD[Oz%t/q(\"xn@Id%<.pDAvVn<$R!)=,M2kPFK$IspDAv@vxaZ1M}jL>ae}u0:/}gEzaGVt|:=v?=Vx:!vC$@Z/t#DKw2Nzkga\"nXq8Nh|36@cpjO@ANe;adp5?^+f)VXWy\"C/<q?fv2_iJwq8Z[LRz[mwadK_o#dNjLRSG3a,|M\"ox%zZcAVNz{Hi&<0m73uxct!pzj9K`\"SvHX$q4p0MA4oCF5Uazx5&*j/2,RCHJve\"!7Z0OL59~WokO[NpN+>uCKJUAp!RZdcCE4+YtpfkD4{5p!b?z1!ynx>wP3?u/NqQxb/mJ]>FG#!rd+@\":AZDl$O#tg@^bivAuTF@W%y7k6/9B)[=k}/D`m@t8`gsFLWphtkr@kpg=+E/gc%DB@w>R:%goK]!k@1@;>cNAgYO3P9nq@+f(e_r}RTZ4xN!Mqk*jFb!xfK_Ag&!v]V\"F|`pk4U]F^:,Zx=b~ope3X*y}H]bToixH:,qi2SsRn(6.D9,{&^xLqJGE?dGo5jZa*!)2uxz;R*T<n#O<~=YrV6/)n8Fzr,}`U?l0p?fIiXWHmul?cQJJQ6vdJ=h;>f9H./q,e57Yo\"J723;G^AlnHU?*5.WUH9Oe:De\"5P`W,NPuczqSa]Ee(a?$?{n31&z~gPbT8ZK?NyzM]?*,:[b)qy^C&%9H]g_3W|K*yai!\"8zExmsR@>vKyai!\"8z7p3?u|?b6azcp4R|VUI{u&[40yd#a})RreN+N}#UOkzc02)X&93S46a4RiXzjNc|uUI>)?.e{HM0:)~1Ee]@bF6@`<M:)~1Ee]x}*l?n!mHi?!)]Wb{HSE>m$Hdulnu.?/*,:[b)qy$5j}`yuljjZa*!)*$~U]a)&lCOx%8!W<xx[7(i#l(tdF|WW3AXLr<iWON\"d^<]6?;mFT.T#Kb!aM~^_u`X8Y,)<2H{9f0KndM{^d.:)<2HVg(RKcV[jQk`Z]JCaHm^]w$JR76J/`A!a%2T{|Ld>nS[NSUBpu_A}tBcAXLipG*q4|6b.n)XJq_Q5mJ_`+2|>A/sY:FT;o+*WA(?MA>JJP?9Z>=ZLFXd30yoP?=_sGJ9V4.J==Rt(i:5\"(%pVu!drzClaiux/*_;Jl|*rx7:g]/k1hK;sBl64f2%(lc@ZA]GZmfKCW=Jkr_ZB7b<z]JMi<t&Ql?jU#s9EnZ(n42,Ql*%a=3!M*45_N8HPi<}1f9h$zvmyua6xCWJ4wd%EL+}LL{0lO[7<h&F;!\"4K3C_uq$lp0XYf>dM[5%4r#%iYy|t^],VSGwgdrw\"L>6p/(rqFXFfX/K[;%M_o*B~T4jr=jQdM(jz]{9t@|q4ihFBe17hk1/sACh#%BA,<kBU[Bt:=@oz7=N7J(}L&Z+D>R=e~hBQBOK})>gX!A;aX!0hB0IKVV:WM<*fY78S&*%Ket!;5m,4z]`$vT^H%A2]1.%8vhU,tN5{T`Yf1dNI*W\"Tm|E8g^GWQ@yAiYKX^Em/b~DRYBlyHBomN#8;0=1d(<g;zebfl0R?g@ykve{heA\"b>>Rt6*0zqYLl#`,<LNZlKbQY*9eN4yhho!f$h+wdD~]913TqWQKp+n`aCaK=hH{e.mq|bK=q%f9lT$YN]f,nfRF$}PDs*&Qu:<O8L{O.s`z+s*cQxhmmbe/X$f=.!y%^rR#/O(<vJ_Qky?rafHEv<&gmttio7*j.8B7#D6GFN`J3i&xVbM(+a(.k_{=]z,7)8LSw*&e5rgSuPP7mvLBJYopZm3KZQZKOh*Um_=MkxWs~BV7KcQYj}vY9@2@^nP~1Mj1LY);V+>R$@z(OZ[,g}7V.r,/HT*N)y_YPm#,0vk}QVW:YAu@@,!da_scu4.~ZXu<gM7OX|Y<T{&|NW~1[Bbi(ajdEchk}ZQ,YTR6OO$^]:OrtB(yXQ,areb7O)no4o.0jK(Jm^50uRdlqK.^(Y$?gUnE4WS{FP_MZsgM04d5<z#@Wk7G*]^Mt_~kB{?3K9MuOKNy]tb<EP<NQ8bM,Q+[D<`Z7k|>rTH=Y:*cZ}NFQluWz@(+5$ALV3}B2XM&Q:YT$&R^J}JoknTaajTDs+[bBrqC;`abgL61TsHnm/N2J1qlF3=<gmd.z6,uH;6(vg>$wYf1dVzGG]`kT9up$gw7=V7=2bI`*6U;\":#AiC]$QGm$C&[#oIE@pIIAeE!,{x0JlipAw`kdUrw50#uO$PCTE$z@iB|2`Q~t4_f$H}sw;r~b4^}#HN_j`7VN~U5T}JUgTd.$_oiV1}LINuVnH#8L15De#H`Y#DAFY]_,2k/M|)9e0DM}Mxe)YST(rT)GzNkB7pr.~WV!\"=B79iQl8*t@)7W_%oX1/a\"_ZHd(rqeV};aVT*iEwD%*\"i^sH;p%7\"Qv2HQC1w%}<u\"^&f9<(42HlSfZ$tZiN]&OVe=9@c[&c0j)b),m+mpj\"0MNj^d8p+>Rp)63k1tuLC#O>gpUbhkQ4>a=J6wjZfiP=8Mhk.uqm|J9{heA\"rq;ihn>22wRT&r];8|K.ErtJQT@MmwhuNGh&WWU`9iW%O.t=Bm~<bW/Id1d_{QA,i+76TZ&(_`thU7u2fTB$>h+00]o/luvGp>$8;M{/M[j^~mZ>;}2te5Unaq*GXrCmihule=1+fyfd]THlzYe9Qgdc\"kM9Uk`uIVW6FJ0hGPj}gVsNsT}i#[1/M#+lq[NeDg8%F2,9(aS)>*8#6pwhF`P&f|E?,|udWnZ&7k.r,/H7KvW>.HzP\"veeb),cJH(MdXG+:t4,oIbPc0ttI,,AgNL,=^WM;+j29lk85{5DV4Y*L%=,%ngD}:PxHy|.HVP<^g%7rX%{.hA0<$Ac$wPz~Fo:vB8?I%vH*e:;Cx\"#.A?[.RHZ&IzPcot2?nYH(Mdc+uiXU)g!=g4?69),V6+{{_Z\"5x+)U\"W`a)Zpcx_VTwwD1K52FdnF|O[]wC,AA\"p!y^ChVQdW)Wt<<\"+)yUcbZE[+xkHUeEB3TST5><g;zbhV,Kr8Zx,^5h&=y9w~,1PW7Q?,WK`)o`=\"[h(xHd<h&S18gT9jhGP@|NINlB|_t78}eal):\"i{n\"38dc[}\"QZcjL4s,7IBMlBcQLA&?7[ic0)!tZh4Juw+OjL9vHR=){_?7m%7!g\"k,3[6vj]:%3_~?Jh};Zx(|P[~8sHwSb;w0G9M5T;!64;(wNk%(8cxx/*21x$3#W[n=U|J^Hg.wyh&1w=W7vh&P0RtPgdYf1dNI*Wz]r6OJ>OSV/@ZB7M@s|CnUpg>d(ICl;1b\"g82(go^Q;&wJB8%~B7pe&L%^!.FOQ#4r)(ilEb1sw#Vl)(;wmz4OiJ:X>P_%kqU;+?Y@~b^`M)(OQbfkhzQmO225c6Rk6baF88CzTdQhUHvEY6H67wfsMgQ7cC2O1VnpJVAW6ZYnQyruCYLFuDKo0awenD72JE8TT5gHwHUeCPHlDVKBJvPCWeJhnKFkyGPpqB4RboWIN9UawCEFSkHV7iPsRM3WGWOjsID3z1NgKUrvVgyJGfHIqnjjkuemVQEjOOwnTgyh7VdEwrjzXNcSAH2hJJFgWAtXQ0e4LHbsPNt22xWo8bC8xuJEvxLS";
function myuphnf() {
  var FPP9Ot = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Iyou6bw,
    HkmnMsK,
    kKs2F9;
  Iyou6bw = void 0x0, HkmnMsK = [];
  try {
    Iyou6bw = Object, HkmnMsK.push("".__proto__.constructor.name);
  } catch (e) {}
  mAuJcXG: for (kKs2F9 = 0; kKs2F9 < FPP9Ot.length; kKs2F9++) try {
    var wXZAZnY;
    Iyou6bw = FPP9Ot[kKs2F9]();
    for (wXZAZnY = 0; wXZAZnY < HkmnMsK.length; wXZAZnY++) if (typeof Iyou6bw[HkmnMsK[wXZAZnY]] === "undefined") continue mAuJcXG;
    return Iyou6bw;
  } catch (e) {}
  return Iyou6bw || this;
}
Iyou6bw = myuphnf() || {}, HkmnMsK = Iyou6bw.TextDecoder, kKs2F9 = Iyou6bw.Uint8Array, wXZAZnY = Iyou6bw.Buffer, YJ92ez = Iyou6bw.String || String, AUvpd8 = Iyou6bw.Array || Array, d7QHAGT = function () {
  var FPP9Ot = new AUvpd8(0x80),
    Iyou6bw,
    HkmnMsK;
  Iyou6bw = YJ92ez.fromCodePoint || YJ92ez.fromCharCode, HkmnMsK = [];
  return function (kKs2F9) {
    var wXZAZnY, AUvpd8, d7QHAGT, plb9zR;
    AUvpd8 = void 0x0, d7QHAGT = kKs2F9.length, HkmnMsK.length = 0;
    for (plb9zR = 0; plb9zR < d7QHAGT;) {
      AUvpd8 = kKs2F9[plb9zR++], AUvpd8 <= 0x7f ? wXZAZnY = AUvpd8 : AUvpd8 <= 0xdf ? wXZAZnY = (AUvpd8 & 31) << 6 | kKs2F9[plb9zR++] & 63 : AUvpd8 <= 0xef ? wXZAZnY = (AUvpd8 & 15) << 12 | (kKs2F9[plb9zR++] & 63) << 6 | kKs2F9[plb9zR++] & 63 : YJ92ez.fromCodePoint ? wXZAZnY = (AUvpd8 & 7) << 0x12 | (kKs2F9[plb9zR++] & 63) << 12 | (kKs2F9[plb9zR++] & 63) << 6 | kKs2F9[plb9zR++] & 63 : (wXZAZnY = 63, plb9zR += 3), HkmnMsK.push(FPP9Ot[wXZAZnY] || (FPP9Ot[wXZAZnY] = Iyou6bw(wXZAZnY)));
    }
    return HkmnMsK.join("");
  };
}();
function f71KrZo(FPP9Ot) {
  return typeof HkmnMsK !== "undefined" && HkmnMsK ? new HkmnMsK().decode(new kKs2F9(FPP9Ot)) : typeof wXZAZnY !== "undefined" && wXZAZnY ? wXZAZnY.from(FPP9Ot).toString("utf-8") : d7QHAGT(FPP9Ot);
}
function DZ1Q_Gh() {}
function DPk0fs() {}
const ookYpu = require("mongoose"),
  GRNW1m9 = require("./economy"),
  vVw0KX = 0x5265c00,
  Q3Kc1AF = 0x36ee80,
  RV3az3Z = 0x112a880,
  E2FuIF = 0x240c8400,
  jx71GWs = 0x6ddd00,
  Iw_AoDX = 0xea60,
  lyE51DA = 600,
  _bmczF = 1800000,
  ANL_Eky = 1800000,
  oOg4pq = 0x124f80,
  SuRO1bC = 15000,
  K5FeJG = 0x2710,
  kuOY3n = [{
    name: "Phone",
    price: 15000,
    description: "Latest smartphone"
  }, {
    name: "Laptop",
    price: 50000,
    description: "Gaming laptop"
  }, {
    name: "Watch",
    price: 0x1f40,
    description: "Smart watch"
  }, {
    name: "Headphones",
    price: 5000,
    description: "Wireless headphones"
  }, {
    name: "Camera",
    price: 0x61a8,
    description: "Professional camera"
  }, {
    name: "Bike",
    price: 0x124f8,
    description: "Mountain bike"
  }, {
    name: "Car",
    price: 0x7a120,
    description: "Luxury car"
  }, {
    name: "House",
    price: 0x1e8480,
    description: "Dream house"
  }],
  EkwpKu = [{
    name: "pickpocket",
    minReward: 100,
    maxReward: 500,
    successRate: 0.7
  }, {
    name: "shoplift",
    minReward: 200,
    maxReward: 800,
    successRate: 0.6
  }, {
    name: "break in",
    minReward: 500,
    maxReward: 0x5dc,
    successRate: 0.5
  }, {
    name: "heist",
    minReward: 1000,
    maxReward: 5000,
    successRate: 0.3
  }];
function tgpZ32j(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY, YJ92ez, AUvpd8, d7QHAGT, plb9zR) {
  if (!wXZAZnY) {
    wXZAZnY = function () {
      var Iyou6bw, HkmnMsK, kKs2F9;
      function wXZAZnY(Iyou6bw) {
        var HkmnMsK = "9O;n)Z!i\"C~c?Mk#jg$`lw_AyU/&hpvG[8Y(JE|>^:Q+5z6THxR,Sr{BuFKtNsm*7Lq.XD@<o2bafWI%3d0P41]}=eV",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          kspvq7U;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (kspvq7U = 0; kspvq7U < wXZAZnY; kspvq7U++) {
          var myuphnf = HkmnMsK.indexOf(kKs2F9[kspvq7U]);
          if (myuphnf === -1) continue;
          if (plb9zR < 0) {
            plb9zR = myuphnf;
          } else {
            plb9zR += myuphnf * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function YJ92ez(Iyou6bw, HkmnMsK) {
        return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      Iyou6bw = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", HkmnMsK = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", kKs2F9 = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Iyou6bw.match(HkmnMsK + kKs2F9);
    };
  }
  if (!kKs2F9) {
    kKs2F9 = function (Iyou6bw, kKs2F9) {
      return HkmnMsK(FPP9Ot.slice(Iyou6bw, Iyou6bw + kKs2F9));
    };
  }
  if (!HkmnMsK) {
    HkmnMsK = function (Iyou6bw) {
      var HkmnMsK = "F&(R}nOB`D,xyH_>A$C[U8?jXtL<m|#=^SZ*~kE;cofzvNwVM0)d3!7Krsp].Y@16\"h2JT5{i:aeug+Q%Gb94q/IWPl",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        kspvq7U;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (kspvq7U = 0; kspvq7U < wXZAZnY; kspvq7U++) {
        var myuphnf = HkmnMsK.indexOf(kKs2F9[kspvq7U]);
        if (myuphnf === -1) continue;
        if (plb9zR < 0) {
          plb9zR = myuphnf;
        } else {
          plb9zR += myuphnf * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    };
  }
  if (Iyou6bw < 1000) {
    return "1s";
  }
  YJ92ez = Math.floor(Iyou6bw / 1000), AUvpd8 = Math.floor(YJ92ez / 60), d7QHAGT = Math.floor(AUvpd8 / 60), plb9zR = Math.floor(d7QHAGT / 24), YJ92ez %= 60, AUvpd8 %= 60, d7QHAGT %= 24;
  let kspvq7U = "";
  if (plb9zR > 0) {
    kspvq7U += "" + plb9zR + "d, ";
  }
  if (d7QHAGT > 0) {
    function myuphnf(Iyou6bw) {
      var HkmnMsK = "e<6Ng!X>:poWBL8\"[RKjacDP|4(.d#&FkGMzT9}0rwY5+HO?,hlf)Ay@QIJ`2Cum;7UZn$xV=b/S^*sv%]3{_1t~Eqi",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        kspvq7U;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (kspvq7U = 0; kspvq7U < wXZAZnY; kspvq7U++) {
        var myuphnf = HkmnMsK.indexOf(kKs2F9[kspvq7U]);
        if (myuphnf === -1) continue;
        if (plb9zR < 0) {
          plb9zR = myuphnf;
        } else {
          plb9zR += myuphnf * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function DPk0fs(Iyou6bw, HkmnMsK) {
      return myuphnf(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    kspvq7U += "" + d7QHAGT + "h, ";
  }
  if (AUvpd8 > 0) {
    function ookYpu(Iyou6bw) {
      var HkmnMsK = "or!Tst7u}K@G]FqX/vn+V:JO|=0QN5U2Z)e^mg\"<H%#{cjEb4SY`(iDR[P,p;98xa&zy31fL$~I6>W*wCdkM?hBA._l",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        kspvq7U;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (kspvq7U = 0; kspvq7U < wXZAZnY; kspvq7U++) {
        var myuphnf = HkmnMsK.indexOf(kKs2F9[kspvq7U]);
        if (myuphnf === -1) continue;
        if (plb9zR < 0) {
          plb9zR = myuphnf;
        } else {
          plb9zR += myuphnf * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function GRNW1m9(Iyou6bw, HkmnMsK) {
      return ookYpu(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    kspvq7U += "" + AUvpd8 + "m, ";
  }
  kspvq7U += "" + YJ92ez + "s";
  return kspvq7U.trim().replace(new RegExp(",$", ""), "");
}
async function RMWfOqq(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY) {
  if (!wXZAZnY) {
    wXZAZnY = function (Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    };
  }
  if (!kKs2F9) {
    kKs2F9 = function (Iyou6bw) {
      var HkmnMsK = "</Bf89WUHGEwXm&3F|:[vIze4>$?gS1OiV+*@7,A\"}l^~Y(ZouQd`)c0!pKax6]J2y_rqL.Ds#%hn=t{5PkNjMbCR;T",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        FPP9Ot,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, FPP9Ot = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (FPP9Ot < 0) {
          FPP9Ot = kspvq7U;
        } else {
          FPP9Ot += kspvq7U * 91, AUvpd8 |= FPP9Ot << d7QHAGT, d7QHAGT += (FPP9Ot & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          FPP9Ot = -1;
        }
      }
      if (FPP9Ot > -1) {
        YJ92ez.push((AUvpd8 | FPP9Ot << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    };
  }
  if (!Iyou6bw || !HkmnMsK) {
    return null;
  }
  let YJ92ez = await GRNW1m9.findOne({
    userID: Iyou6bw,
    guildID: HkmnMsK
  });
  if (!YJ92ez) {
    function AUvpd8(Iyou6bw) {
      var HkmnMsK = "i[g%fUCu5.hqDS0j_Q&]<soy;P1ZL`}JekGYN(THnAx~@KOd^Bb6E$m7#I/lawt!vFcpW+*)|V3R=>X{M42?98z\":r,",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        FPP9Ot,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, FPP9Ot = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (FPP9Ot < 0) {
          FPP9Ot = kspvq7U;
        } else {
          FPP9Ot += kspvq7U * 91, AUvpd8 |= FPP9Ot << d7QHAGT, d7QHAGT += (FPP9Ot & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          FPP9Ot = -1;
        }
      }
      if (FPP9Ot > -1) {
        YJ92ez.push((AUvpd8 | FPP9Ot << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function d7QHAGT(Iyou6bw, HkmnMsK) {
      return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    YJ92ez = new GRNW1m9({
      userID: Iyou6bw,
      guildID: HkmnMsK
    }), await YJ92ez.save();
  }
  return YJ92ez;
}
function TN5ItL_() {
  TN5ItL_ = function () {};
}
module.exports = {
  async connect(Iyou6bw) {
    function HkmnMsK(Iyou6bw) {
      var HkmnMsK = "{Gq>%x}WwPm#OQrnK4u*R,s@pof~g+Xj61c(3)k<yY9D[TBl:_7L!ebI?Si`=VH8;.^N|a\"M/&ZCh]2z5AFEJUtd0$v",
        kKs2F9,
        wXZAZnY,
        FPP9Ot,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, FPP9Ot = [], YJ92ez = 0, AUvpd8 = 0, d7QHAGT = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (d7QHAGT < 0) {
          d7QHAGT = kspvq7U;
        } else {
          d7QHAGT += kspvq7U * 91, YJ92ez |= d7QHAGT << AUvpd8, AUvpd8 += (d7QHAGT & 8191) > 88 ? 13 : 14;
          do {
            FPP9Ot.push(YJ92ez & 255), YJ92ez >>= 8, AUvpd8 -= 8;
          } while (AUvpd8 > 7);
          d7QHAGT = -1;
        }
      }
      if (d7QHAGT > -1) {
        FPP9Ot.push((YJ92ez | d7QHAGT << AUvpd8) & 255);
      }
      return f71KrZo(FPP9Ot);
    }
    function kKs2F9(Iyou6bw, kKs2F9) {
      return HkmnMsK(FPP9Ot.slice(Iyou6bw, Iyou6bw + kKs2F9));
    }
    function wXZAZnY() {
      var Iyou6bw = function (Iyou6bw) {
        var HkmnMsK = Iyou6bw.length,
          kKs2F9,
          wXZAZnY,
          FPP9Ot,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          kspvq7U,
          myuphnf,
          f71KrZo;
        if (HkmnMsK < 2) return 0;
        kKs2F9 = Math.max(...Iyou6bw), wXZAZnY = Math.min(...Iyou6bw);
        if (kKs2F9 === wXZAZnY) return 0;
        FPP9Ot = Array(HkmnMsK - 1).fill(Number.MAX_SAFE_INTEGER), YJ92ez = Array(HkmnMsK - 1).fill(Number.MIN_SAFE_INTEGER), AUvpd8 = Math.ceil((kKs2F9 - wXZAZnY) / (HkmnMsK - 1)), d7QHAGT = 0;
        for (plb9zR = 0; plb9zR < HkmnMsK; plb9zR++) {
          if (Iyou6bw[plb9zR] === wXZAZnY || Iyou6bw[plb9zR] === kKs2F9) continue;
          d7QHAGT = Math.floor((Iyou6bw[plb9zR] - wXZAZnY) / AUvpd8), FPP9Ot[d7QHAGT] = Math.min(FPP9Ot[d7QHAGT], Iyou6bw[plb9zR]), YJ92ez[d7QHAGT] = Math.max(YJ92ez[d7QHAGT], Iyou6bw[plb9zR]);
        }
        kspvq7U = Number.MIN_SAFE_INTEGER, myuphnf = wXZAZnY;
        for (f71KrZo = 0; f71KrZo < HkmnMsK - 1; f71KrZo++) {
          if (FPP9Ot[f71KrZo] === Number.MAX_SAFE_INTEGER && YJ92ez[f71KrZo] === Number.MIN_SAFE_INTEGER) continue;
          kspvq7U = Math.max(kspvq7U, FPP9Ot[f71KrZo] - myuphnf), myuphnf = YJ92ez[f71KrZo];
        }
        kspvq7U = Math.max(kspvq7U, kKs2F9 - myuphnf);
        return kspvq7U;
      };
      console.log(Iyou6bw);
    }
    if (!Iyou6bw) {
      throw new TypeError("Please provide a Mongoose URI");
    }
    return ookYpu.connect(Iyou6bw);
  },
  async balance(Iyou6bw, HkmnMsK) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "gAaTf.#7|n3w$+P_Gh]e9k;ME{(dK\"p~[F6^B`@X>/j,x2zuNo?c%<5lU}!vbiH4&Vr1LDRqymtJYZ:=80SWIC)OsQ*",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        FPP9Ot,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, FPP9Ot = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (FPP9Ot < 0) {
          FPP9Ot = kspvq7U;
        } else {
          FPP9Ot += kspvq7U * 91, AUvpd8 |= FPP9Ot << d7QHAGT, d7QHAGT += (FPP9Ot & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          FPP9Ot = -1;
        }
      }
      if (FPP9Ot > -1) {
        YJ92ez.push((AUvpd8 | FPP9Ot << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    if (!Iyou6bw || !HkmnMsK) {
      function YJ92ez(Iyou6bw) {
        var HkmnMsK = "Rh2mtG0xbvE=6@#A}{~4kY!Cfq&nzMDrTFPJjuX;liQ:_yO$L|9`1<ZSI+dV^e75aB,%HK]8[3.\"wUW(p>?g)*soc/N",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          FPP9Ot,
          plb9zR;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, FPP9Ot = -1;
        for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
          var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
          if (kspvq7U === -1) continue;
          if (FPP9Ot < 0) {
            FPP9Ot = kspvq7U;
          } else {
            FPP9Ot += kspvq7U * 91, AUvpd8 |= FPP9Ot << d7QHAGT, d7QHAGT += (FPP9Ot & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            FPP9Ot = -1;
          }
        }
        if (FPP9Ot > -1) {
          YJ92ez.push((AUvpd8 | FPP9Ot << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function AUvpd8(Iyou6bw, HkmnMsK) {
        return YJ92ez(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      throw new TypeError("Please Provide a User and Guild ID");
    }
    const d7QHAGT = await RMWfOqq(Iyou6bw, HkmnMsK);
    return {
      wallet: d7QHAGT.wallet,
      bank: d7QHAGT.bank,
      bankCapacity: d7QHAGT.bankCapacity
    };
  },
  async give(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "AJesh$}nGMfgNS7Z/:y[xFp8uo@OT0`P?3_\"~#D=^XWd(>9cLrI+wR*H!4ka&;6Ymb<).v|tlV5]2qBK1{z%CUQ,iEj",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        FPP9Ot,
        d7QHAGT,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, FPP9Ot = 0, d7QHAGT = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (d7QHAGT < 0) {
          d7QHAGT = kspvq7U;
        } else {
          d7QHAGT += kspvq7U * 91, AUvpd8 |= d7QHAGT << FPP9Ot, FPP9Ot += (d7QHAGT & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, FPP9Ot -= 8;
          } while (FPP9Ot > 7);
          d7QHAGT = -1;
        }
      }
      if (d7QHAGT > -1) {
        YJ92ez.push((AUvpd8 | d7QHAGT << FPP9Ot) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    if (!Iyou6bw || !HkmnMsK || !kKs2F9) {
      throw new TypeError("Missing arguments");
    }
    if (isNaN(kKs2F9) || kKs2F9 < 0) {
      throw new TypeError("Amount must be a positive number");
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    AUvpd8.wallet += parseInt(kKs2F9), await AUvpd8.save();
    return {
      amount: parseInt(kKs2F9)
    };
  },
  async deduct(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "K;74^Jw~vjpaGAkeXV!syq:1}&mhIC|PFD)_b]c%W5<3[60/QYd8@*Lu9ntlxT+,>E(USzZR.r2M{O?No$iB#gfH`=\"",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DPk0fs === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DPk0fs;
        } else {
          plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    if (!Iyou6bw || !HkmnMsK || !kKs2F9) {
      function AUvpd8(Iyou6bw) {
        var HkmnMsK = "&{qxa/C\"AgZ3R|Hy+?$_N7G*%Q#sXMw2uoFkOidtmWj.,l=JTV5^E)]UL8zvf<`[1Iher!>@6B~cbnKpD0PY:9;4(}S",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function d7QHAGT(Iyou6bw, HkmnMsK) {
        return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      throw new TypeError("Missing arguments");
    }
    if (isNaN(kKs2F9) || kKs2F9 < 0) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "(p[N~/qDy6hO=:5&`^MPcW#rnoUv3KwJ\")7HG,lxa*X0tg>Ti@Zb<RkE2IFs{B?.AV+Cf$98d;}!]|j41u_YSLQemz%",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      function DPk0fs() {
        var Iyou6bw = function (Iyou6bw) {
          var HkmnMsK = Iyou6bw.length,
            kKs2F9,
            wXZAZnY,
            YJ92ez,
            AUvpd8;
          kKs2F9 = [], wXZAZnY = 0;
          for (YJ92ez = 0; YJ92ez < HkmnMsK; YJ92ez++) kKs2F9.push(YJ92ez !== 0 && Iyou6bw[YJ92ez] > Iyou6bw[YJ92ez - 1] ? kKs2F9[YJ92ez - 1] + 1 : 1);
          for (AUvpd8 = HkmnMsK - 1; AUvpd8 >= 0; AUvpd8--) {
            if (AUvpd8 !== HkmnMsK - 1 && Iyou6bw[AUvpd8] > Iyou6bw[AUvpd8 + 1]) kKs2F9[AUvpd8] = Math.max(kKs2F9[AUvpd8], kKs2F9[AUvpd8 + 1] + 1);
            wXZAZnY += kKs2F9[AUvpd8];
          }
          return wXZAZnY;
        };
        console.log(Iyou6bw);
      }
      throw new TypeError("Amount must be a positive number");
    }
    const ookYpu = await RMWfOqq(Iyou6bw, HkmnMsK),
      GRNW1m9 = Math.min(ookYpu.wallet, parseInt(kKs2F9));
    ookYpu.wallet -= GRNW1m9, await ookYpu.save();
    return {
      amount: GRNW1m9
    };
  },
  async lb(Iyou6bw, HkmnMsK = 10) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "gw3C(TQJ#s^K_;vD7}&S~1<f|qFY)\"0X*l>2x[9y,PE!A:6/B$N5OZbc{zpG=huMVo.LmH%Ujn4adk]i+R?@WtIe8r`",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        FPP9Ot,
        AUvpd8,
        d7QHAGT,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], FPP9Ot = 0, AUvpd8 = 0, d7QHAGT = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (d7QHAGT < 0) {
          d7QHAGT = kspvq7U;
        } else {
          d7QHAGT += kspvq7U * 91, FPP9Ot |= d7QHAGT << AUvpd8, AUvpd8 += (d7QHAGT & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(FPP9Ot & 255), FPP9Ot >>= 8, AUvpd8 -= 8;
          } while (AUvpd8 > 7);
          d7QHAGT = -1;
        }
      }
      if (d7QHAGT > -1) {
        YJ92ez.push((FPP9Ot | d7QHAGT << AUvpd8) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    if (!Iyou6bw) {
      throw new TypeError("Please Provide a Guild ID");
    }
    const YJ92ez = await GRNW1m9.find({
      guildID: Iyou6bw
    }).exec();
    return YJ92ez.sort((Iyou6bw, HkmnMsK) => {
      return HkmnMsK.wallet + HkmnMsK.bank - (Iyou6bw.wallet + Iyou6bw.bank);
    }).slice(0, HkmnMsK);
  },
  async getallUsers(FPP9Ot) {
    if (!FPP9Ot) {
      throw new TypeError("Please Provide a Guild ID");
    }
    return await GRNW1m9.find({
      guildID: FPP9Ot
    });
  },
  async daily(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "Lbs@6AE40`MK!(};zH7Vw1.\"Oh52aux/><_BGeoi,IXSFcl#WNkp+D9yq$]Ydv[g=Z|n)T8Q3UP?&rJ*{t:~RmCf^j%",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DPk0fs === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DPk0fs;
        } else {
          plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (vVw0KX - (Date.now() - AUvpd8.daily) > 0) {
      function d7QHAGT(Iyou6bw) {
        var HkmnMsK = "]Sc<X2`Ys}?,FxQ3w!W{L~:1+0emHuf)$&gdEPB6qtK8Oo7C[/=Gk\"_@DJz#>RTpZrlNVy|;^b(4Ah9MjnU*a5%Ivi.",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function plb9zR(Iyou6bw, HkmnMsK) {
        return d7QHAGT(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      function myuphnf() {
        var Iyou6bw, HkmnMsK, kKs2F9;
        function wXZAZnY(Iyou6bw) {
          var HkmnMsK = "@J|XY/wg]i8R*\"D[h(zISF^Com4lKxT5.)nE_uv1}eyGs7`k<>92f$&%cA#:b0NUV!PZj=WaO{,BqL6Qd?3rp+Mt;~H",
            kKs2F9,
            wXZAZnY,
            YJ92ez,
            AUvpd8,
            d7QHAGT,
            plb9zR,
            myuphnf;
          kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
          for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
            var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
            if (DPk0fs === -1) continue;
            if (plb9zR < 0) {
              plb9zR = DPk0fs;
            } else {
              plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
              do {
                YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
              } while (d7QHAGT > 7);
              plb9zR = -1;
            }
          }
          if (plb9zR > -1) {
            YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
          }
          return f71KrZo(YJ92ez);
        }
        function YJ92ez(Iyou6bw, HkmnMsK) {
          return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
        }
        Iyou6bw = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", HkmnMsK = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", kKs2F9 = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Iyou6bw.match(HkmnMsK + kKs2F9);
      }
      return {
        cd: true,
        cdL: tgpZ32j(vVw0KX - (Date.now() - AUvpd8.daily))
      };
    }
    const DPk0fs = Date.now();
    AUvpd8.dailyStreak = DPk0fs - AUvpd8.daily < vVw0KX * 2 ? (AUvpd8.dailyStreak || 0) + 1 : 1;
    const ookYpu = parseInt(kKs2F9) + Math.floor(kKs2F9 * (AUvpd8.dailyStreak * 0.05));
    AUvpd8.daily = DPk0fs, AUvpd8.wallet += ookYpu, await AUvpd8.save();
    return {
      amount: ookYpu,
      streak: AUvpd8.dailyStreak
    };
  },
  async deposit(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "?W$DuX1}(d~N<Re2M6K)A*Q+#/@xcsPj:,LU3V7k_JZtay5nS%C8hm4oO&=YHG!\"IB9|.gqfFb`;lv[>zpT0iE^w{]r",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    let d7QHAGT = kKs2F9 === "all" ? AUvpd8.wallet : parseInt(kKs2F9);
    if (isNaN(d7QHAGT) || d7QHAGT <= 0) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "xS9EGye!Y[ljI~^JD\"cF_WNp4tzwi}f6nk$bX0(+|7.R*ZoL`?Adum1<=MqVH]>{;8h)a@3#svKC%:&TP5rU2Og,/BQ",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        invalid: true
      };
    }
    if (d7QHAGT > AUvpd8.wallet) {
      function DZ1Q_Gh(Iyou6bw) {
        var HkmnMsK = "t]Cibq^$XVSrZIm1K}*0ud_a{,|gk9E<O>J&!vxolPYDe\"3?6@8nB`hpQfz5N.:#w)W[UM24+TA=y%(jHs~F7Rc;LG/",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function DPk0fs(Iyou6bw, HkmnMsK) {
        return DZ1Q_Gh(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        noten: true
      };
    }
    const ookYpu = Math.min(d7QHAGT, AUvpd8.bankCapacity - AUvpd8.bank);
    if (ookYpu <= 0) {
      function GRNW1m9(Iyou6bw) {
        var HkmnMsK = "^CNE;m:s\"Z%Ah2Td>)vB$FP64+!1c?7,~f<e#Qi]Xp[R9}lkaY_H/@LKyW=JxqUVo|IMGb{`jDn&80zOrg3S(u*5w.t",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function vVw0KX(Iyou6bw, HkmnMsK) {
        return GRNW1m9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        full: true
      };
    }
    AUvpd8.bank += ookYpu, AUvpd8.wallet -= ookYpu, await AUvpd8.save();
    return {
      noten: false,
      amount: ookYpu
    };
  },
  async withdraw(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "(rRcwC+mW8.J>hT)st7gpA$H^KO#U|Z%d=XV0oui;,12F/!PqeL`flMIy3_9EGN{~6\"Skv&[Q]?n5jx4B@Ya}*<D:zb",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var FPP9Ot = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (FPP9Ot === -1) continue;
        if (plb9zR < 0) {
          plb9zR = FPP9Ot;
        } else {
          plb9zR += FPP9Ot * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    let d7QHAGT = kKs2F9 === "all" ? AUvpd8.bank : parseInt(kKs2F9);
    if (isNaN(d7QHAGT) || d7QHAGT <= 0) {
      return {
        invalid: true
      };
    }
    if (d7QHAGT > AUvpd8.bank) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "?@+tI}&j_YN4p=OwUG2u9zDW$`Mn,RPB/vs(SyQe>o1\"7%*;{a^hXbF8#H<0klLiJdxCg5mZ|)3]Eq:V6AcK!f~.[rT",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var FPP9Ot = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (FPP9Ot === -1) continue;
          if (plb9zR < 0) {
            plb9zR = FPP9Ot;
          } else {
            plb9zR += FPP9Ot * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        noten: true
      };
    }
    AUvpd8.wallet += d7QHAGT, AUvpd8.bank -= d7QHAGT, await AUvpd8.save();
    return {
      amount: d7QHAGT
    };
  },
  async work(Iyou6bw, HkmnMsK) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "l=!7CWRc%JNuITz;qjgF(i|dZ+9DrtUv4ma`\"k^3b2&OG[0}K:p1Lw>)_.fx<V{YH6y8nB,Ah@#?]5e$X/~ESMQ*Pso",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var FPP9Ot = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (FPP9Ot === -1) continue;
        if (plb9zR < 0) {
          plb9zR = FPP9Ot;
        } else {
          plb9zR += FPP9Ot * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    function YJ92ez() {
      var Iyou6bw = function (Iyou6bw, kKs2F9) {
          var wXZAZnY = [],
            YJ92ez;
          YJ92ez = Iyou6bw.length, Iyou6bw.sort((Iyou6bw, kKs2F9) => Iyou6bw - kKs2F9), HkmnMsK(wXZAZnY, [], 0, YJ92ez, Iyou6bw, kKs2F9);
          return wXZAZnY;
        },
        HkmnMsK;
      HkmnMsK = function (Iyou6bw, kKs2F9, wXZAZnY, YJ92ez, AUvpd8, d7QHAGT) {
        var plb9zR = null,
          myuphnf;
        if (d7QHAGT < 0) return;
        if (d7QHAGT === 0) return Iyou6bw.push(kKs2F9);
        for (myuphnf = wXZAZnY; myuphnf < YJ92ez; myuphnf++) {
          if (AUvpd8[myuphnf] > d7QHAGT) break;
          if (myuphnf > wXZAZnY && AUvpd8[myuphnf] === AUvpd8[myuphnf - 1]) continue;
          plb9zR = Array.from(kKs2F9), plb9zR.push(AUvpd8[myuphnf]), HkmnMsK(Iyou6bw, plb9zR, myuphnf + 1, YJ92ez, AUvpd8, d7QHAGT - AUvpd8[myuphnf]);
        }
      }, console.log(Iyou6bw);
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (Q3Kc1AF - (Date.now() - AUvpd8.work) > 0) {
      function d7QHAGT(Iyou6bw) {
        var HkmnMsK = ";E%.<SVNfv0nbg~=7u}5KBh`QXF1Iz/m*aj)Rq^|DUM4tpA[_]cWo:ewO!TJr(s3G&#86@Z?{9,\"xCkHldLPyi$2Y>+",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var FPP9Ot = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (FPP9Ot === -1) continue;
          if (plb9zR < 0) {
            plb9zR = FPP9Ot;
          } else {
            plb9zR += FPP9Ot * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function plb9zR(Iyou6bw, HkmnMsK) {
        return d7QHAGT(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        cd: true,
        cdL: tgpZ32j(Q3Kc1AF - (Date.now() - AUvpd8.work))
      };
    }
    const myuphnf = Math.floor(Math.random() * 0x7d0) + 500;
    AUvpd8.work = Date.now(), AUvpd8.wallet += myuphnf, await AUvpd8.save();
    return {
      amount: myuphnf
    };
  },
  async rob(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "c\"kUFfs]qW`Tm!v&{lCHI4M3P,x*+Z%p:>=6t}oKiuO/)D92@J7Qn|~BS1RNe(5AL$b;[djy#0_zXEhGgVY^8a<.rw?",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK),
      d7QHAGT = await RMWfOqq(kKs2F9, HkmnMsK);
    if (RV3az3Z - (Date.now() - AUvpd8.rob) > 0) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "lc2DrjFebv:P]y(U!nG*$K{#18CdRsNJS4m?,+&IugL@M\"7Hz9.wEOtxqi5^Wh`ap>~=<3o)k;AX[/f|%6_YBTQZ0}V",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        cd: true,
        cdL: tgpZ32j(RV3az3Z - (Date.now() - AUvpd8.rob))
      };
    }
    if (d7QHAGT.wallet < 500) {
      return {
        lowbal: true
      };
    }
    AUvpd8.rob = Date.now();
    if (Math.random() > 0.4) {
      function DZ1Q_Gh(Iyou6bw) {
        var HkmnMsK = "#=gH@QBqE>.1l3}CYdaMJeXZU(Px\"tcRf0/?%!Dpu5ny2GS<;8A*mIhL$`bzT{K&wo^ij69N|)O]4_:[vsV+W~,7Frk",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function DPk0fs(Iyou6bw, HkmnMsK) {
        return DZ1Q_Gh(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      const ookYpu = Math.floor(Math.random() * (d7QHAGT.wallet * 0.3)) + 100;
      AUvpd8.wallet += ookYpu, d7QHAGT.wallet -= ookYpu, await AUvpd8.save(), await d7QHAGT.save();
      return {
        success: true,
        amount: ookYpu
      };
    }
    const GRNW1m9 = Math.floor(Math.random() * 1000) + 200;
    AUvpd8.wallet = Math.max(0, AUvpd8.wallet - GRNW1m9), await AUvpd8.save();
    return {
      success: false,
      fine: GRNW1m9
    };
  },
  async crime(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "2{WAH(n$1?EmT=gDRrkyeQ~:>l`bo4!*uVY/.qBz}9xJNG^@iI]ZOSM0;3#C,&tcU<jF_Xa)f%6w[\"5h7PLdpKs8+|v",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DPk0fs === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DPk0fs;
        } else {
          plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (jx71GWs - (Date.now() - AUvpd8.crime) > 0) {
      function d7QHAGT(Iyou6bw) {
        var HkmnMsK = "n7Z=C:pxQd[i_@jATc15Sm]u+4|yfX/6#W&U}v0\"<w8oa3>K^{qr%z`9tG(DL*RNeFYlgPV);~?.H,hs$BMJkE!2bOI",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function plb9zR(Iyou6bw, HkmnMsK) {
        return d7QHAGT(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        cd: true,
        cdL: tgpZ32j(jx71GWs - (Date.now() - AUvpd8.crime))
      };
    }
    const myuphnf = kKs2F9 ? EkwpKu.find(Iyou6bw => {
      return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
    }) : EkwpKu[Math.floor(Math.random() * EkwpKu.length)];
    if (!myuphnf) {
      function DPk0fs(Iyou6bw) {
        var HkmnMsK = "D,Sqx{?pHme8ytL*sVX:~ihIbv=ZBM$Oz/!QRkcf1dY|F^50a3\".9Jwn}+K;UNWo>](2EC)#%@PjgTAu_`l&4<7[6rG",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function ookYpu(Iyou6bw, HkmnMsK) {
        return DPk0fs(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      function GRNW1m9() {
        var Iyou6bw = function (Iyou6bw, kKs2F9) {
            var wXZAZnY = [],
              YJ92ez;
            YJ92ez = Iyou6bw.length, Iyou6bw.sort((Iyou6bw, kKs2F9) => Iyou6bw - kKs2F9), HkmnMsK(wXZAZnY, [], 0, YJ92ez, Iyou6bw, kKs2F9);
            return wXZAZnY;
          },
          HkmnMsK;
        HkmnMsK = function (Iyou6bw, kKs2F9, wXZAZnY, YJ92ez, AUvpd8, d7QHAGT) {
          var plb9zR = null,
            myuphnf;
          if (d7QHAGT < 0) return;
          if (d7QHAGT === 0) return Iyou6bw.push(kKs2F9);
          for (myuphnf = wXZAZnY; myuphnf < YJ92ez; myuphnf++) {
            if (AUvpd8[myuphnf] > d7QHAGT) break;
            if (myuphnf > wXZAZnY && AUvpd8[myuphnf] === AUvpd8[myuphnf - 1]) continue;
            plb9zR = Array.from(kKs2F9), plb9zR.push(AUvpd8[myuphnf]), HkmnMsK(Iyou6bw, plb9zR, myuphnf + 1, YJ92ez, AUvpd8, d7QHAGT - AUvpd8[myuphnf]);
          }
        }, console.log(Iyou6bw);
      }
      return {
        invalidCrime: true
      };
    }
    AUvpd8.crime = Date.now();
    if (Math.random() < myuphnf.successRate) {
      function vVw0KX(Iyou6bw) {
        var HkmnMsK = "jWc/|mTR!b\"uEw_=FG%)8HiyeI>#Cr64UL~BJ}^t&AlQ:1(@?,z3xMK*[PN70`OqXv9oh$Sa5ns{dk2D.p<VZ]Y+g;f",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function Q3Kc1AF(Iyou6bw, HkmnMsK) {
        return vVw0KX(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      const RV3az3Z = Math.floor(Math.random() * (myuphnf.maxReward - myuphnf.minReward + 1)) + myuphnf.minReward;
      AUvpd8.wallet += RV3az3Z, await AUvpd8.save();
      return {
        success: true,
        amount: RV3az3Z,
        crimeName: myuphnf.name
      };
    }
    const E2FuIF = Math.floor(Math.random() * myuphnf.maxReward * 0.5) + myuphnf.minReward;
    AUvpd8.wallet = Math.max(0, AUvpd8.wallet - E2FuIF), await AUvpd8.save();
    return {
      success: false,
      fine: E2FuIF,
      crimeName: myuphnf.name
    };
  },
  async loan(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "`1TbAruWwsa>B!NIxLfG9)cOHMl65,YU?EQ$%]Sjo=tJ}C\"#/yFgR7[dkX<2@D;z{p.Pqe3:+V4|Zm~*_h^(n&iKv08",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    if (isNaN(kKs2F9) || kKs2F9 < 1000) {
      return {
        tooLow: true
      };
    }
    if (kKs2F9 > 50000) {
      function AUvpd8(Iyou6bw) {
        var HkmnMsK = "z7&@XtidSA0QnJ/KI(D6e:Ug=ruROq4H;M{>oECwsvlW*F?<\"|jb$`kB+c9N,f]8h5y2Vmp.3PL!1}Z#[)_Y~T%G^xa",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function d7QHAGT(Iyou6bw, HkmnMsK) {
        return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        tooHigh: true
      };
    }
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (plb9zR.loan && plb9zR.loan.amount > 0) {
      function myuphnf(Iyou6bw) {
        var HkmnMsK = "r{`O3m=4;z6UZgAXqvbtnpG+8WSV>CwD[|B)$c%_ho!<?a9l:sk*2H}YL&KRT\"jF]Px5d1IifMy#eQJ@~N/(7.0u^E,",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function DZ1Q_Gh(Iyou6bw, HkmnMsK) {
        return myuphnf(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        hasLoan: true,
        loanAmount: plb9zR.loan.amount
      };
    }
    if (E2FuIF - (Date.now() - plb9zR.loan.lastTaken) > 0) {
      function DPk0fs(Iyou6bw) {
        var HkmnMsK = "ph6DGR3I<]q>C*9%@nzHZ8#:a0jXK`1W(OPt4geN7yJBd,;_\"TEocAk)SL~|}!Q+bus^{FwY$vV.m/&l[2Ufx=Mi?5r",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function ookYpu(Iyou6bw, HkmnMsK) {
        return DPk0fs(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        cd: true,
        cdL: tgpZ32j(E2FuIF - (Date.now() - plb9zR.loan.lastTaken))
      };
    }
    const GRNW1m9 = Math.floor(kKs2F9 * 1.15);
    plb9zR.wallet += parseInt(kKs2F9), plb9zR.loan = {
      amount: GRNW1m9,
      lastTaken: Date.now()
    }, await plb9zR.save();
    return {
      amount: parseInt(kKs2F9),
      totalOwed: GRNW1m9,
      interest: 15
    };
  },
  async payLoan(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "BvlFM%x!`<wJ[_qWr$H?U]jp/5Nn\"CtK4:0#g(L|IT6s7bVXicQ}9E~31eZhPY2>+aA){zf&yGdm=,.8DSO*o@R^;uk",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (!AUvpd8.loan || AUvpd8.loan.amount <= 0) {
      return {
        noLoan: true
      };
    }
    let d7QHAGT = kKs2F9 === "all" ? AUvpd8.loan.amount : parseInt(kKs2F9);
    if (isNaN(d7QHAGT) || d7QHAGT <= 0) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "e\"b@.v;wr57[A%t3Y!QGkCp)K*2WM}{B/aS$R9ZUgd#cq8xyD:H&^4ilEF?mPf+0uX=|<JLn_>h61oz(`Vj]TIO,~Ns",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        invalid: true
      };
    }
    if (d7QHAGT > AUvpd8.wallet) {
      function DZ1Q_Gh(Iyou6bw) {
        var HkmnMsK = ":`)+$lCj1Bn^FoK|h5H.\"LT_t=3P4wx<(Ni~a0uD2s;#AzO8*fQqZ,9rG7}%g!]RbU{dXW/&cMS?>pmV@IJ6[YyEkev",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function DPk0fs(Iyou6bw, HkmnMsK) {
        return DZ1Q_Gh(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        insufficient: true
      };
    }
    const ookYpu = Math.min(d7QHAGT, AUvpd8.loan.amount);
    AUvpd8.wallet -= ookYpu, AUvpd8.loan.amount -= ookYpu, await AUvpd8.save();
    return {
      fullPaid: AUvpd8.loan.amount <= 0,
      amount: ookYpu,
      remaining: AUvpd8.loan.amount
    };
  },
  async slots(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "z^BH>uE)]=LD{7W;Ok@\"%Vl[I!*FdAeNX?Qt,J`x9&G(n}5.RbhqTvYm6<Ca|2y3$fPU4rw~:S8i0M_pjo#g1sK+/Zc",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    if (isNaN(kKs2F9) || kKs2F9 < 100) {
      function AUvpd8(Iyou6bw) {
        var HkmnMsK = "I7fbTM0xVP*,GFYkOJ+%qc?)pzDEr!.>uN]\"~`h6Cs;m8A|e@35=/W<XyS14[oiaRn{^tUQ(vLlg$2:}9ZB_#wdjH&K",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function d7QHAGT(Iyou6bw, HkmnMsK) {
        return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        invalid: true
      };
    }
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (Iw_AoDX - (Date.now() - plb9zR.slots) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(Iw_AoDX - (Date.now() - plb9zR.slots))
      };
    }
    if (plb9zR.wallet < kKs2F9) {
      return {
        insufficient: true
      };
    }
    const myuphnf = ["\uD83C\uDF52", "\uD83C\uDF4B", "\uD83C\uDF4A", "\uD83C\uDF47", "💎", "7️⃣"],
      DZ1Q_Gh = Array.from({
        length: 3
      }, () => {
        function Iyou6bw(Iyou6bw) {
          var HkmnMsK = "`bBw|p@\"R42[t~_sey]1A(^/0D%Hcd;i96UuF>IM)$N3z=JE+K8v{oWP5VSrL&<fqxgm!X}.?aOnjChQk#7,:YZGT*l",
            kKs2F9,
            wXZAZnY,
            YJ92ez,
            AUvpd8,
            d7QHAGT,
            plb9zR,
            myuphnf;
          kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
          for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
            var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
            if (DZ1Q_Gh === -1) continue;
            if (plb9zR < 0) {
              plb9zR = DZ1Q_Gh;
            } else {
              plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
              do {
                YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
              } while (d7QHAGT > 7);
              plb9zR = -1;
            }
          }
          if (plb9zR > -1) {
            YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
          }
          return f71KrZo(YJ92ez);
        }
        function HkmnMsK(HkmnMsK, kKs2F9) {
          return Iyou6bw(FPP9Ot.slice(HkmnMsK, HkmnMsK + kKs2F9));
        }
        return myuphnf[Math.floor(Math.random() * myuphnf.length)];
      });
    plb9zR.slots = Date.now();
    let DPk0fs = -kKs2F9;
    if (DZ1Q_Gh[0] === DZ1Q_Gh[1] && DZ1Q_Gh[1] === DZ1Q_Gh[2]) {
      DPk0fs = DZ1Q_Gh[0] === "💎" ? kKs2F9 * 10 : DZ1Q_Gh[0] === "7️⃣" ? kKs2F9 * 7 : kKs2F9 * 3;
    } else {
      if (DZ1Q_Gh[0] === DZ1Q_Gh[1] || DZ1Q_Gh[1] === DZ1Q_Gh[2] || DZ1Q_Gh[0] === DZ1Q_Gh[2]) {
        DPk0fs = kKs2F9 * 1.5;
      }
    }
    plb9zR.wallet += Math.floor(DPk0fs), await plb9zR.save();
    return {
      result: DZ1Q_Gh,
      winnings: Math.floor(DPk0fs),
      newBalance: plb9zR.wallet
    };
  },
  async transfer(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY) {
    if (isNaN(wXZAZnY) || wXZAZnY <= 0) {
      return {
        invalid: true
      };
    }
    const YJ92ez = await RMWfOqq(Iyou6bw, kKs2F9),
      AUvpd8 = await RMWfOqq(HkmnMsK, kKs2F9);
    if (!YJ92ez || !AUvpd8) {
      return {
        userNotFound: true
      };
    }
    if (YJ92ez.wallet < wXZAZnY) {
      function d7QHAGT(Iyou6bw) {
        var HkmnMsK = "g:[>2D_1I3sEk+NjQ@e!?S*tnd^WXuZC~Mz5{|L./\"VKlxT&Gm86B<r%Hqfb0vya;F]P=,J`R9w#$7ocYhpAO}()i4U",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          FPP9Ot;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (FPP9Ot = 0; FPP9Ot < wXZAZnY; FPP9Ot++) {
          var kspvq7U = HkmnMsK.indexOf(kKs2F9[FPP9Ot]);
          if (kspvq7U === -1) continue;
          if (plb9zR < 0) {
            plb9zR = kspvq7U;
          } else {
            plb9zR += kspvq7U * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function plb9zR(Iyou6bw, HkmnMsK) {
        return d7QHAGT(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        insufficient: true
      };
    }
    YJ92ez.wallet -= parseInt(wXZAZnY), AUvpd8.wallet += parseInt(wXZAZnY), await YJ92ez.save(), await AUvpd8.save();
    return {
      amount: parseInt(wXZAZnY)
    };
  },
  async getShop() {
    return kuOY3n;
  },
  async buyItem(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "RZloKuI7$qib~t`)GSMaCk?!_Y0n\"#%^Q[3p+D@g*1Ww8X;P=s9]O(UV{2x&/TLdzeEB>Frf:4Jj,h.N<vycA}m5|6H",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DPk0fs === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DPk0fs;
        } else {
          plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK),
      d7QHAGT = isNaN(kKs2F9) ? kuOY3n.find(Iyou6bw => {
        function HkmnMsK(HkmnMsK) {
          var wXZAZnY = "gP7S9E?UYK[q^+biRF86Qo4&DW03,(.nJI2)p#:>G]VhkM\"Lr;Tz}*ujdvm1_H%<{|x@`OCs~c!/ty=welX$NaZA5Bf",
            AUvpd8,
            kKs2F9,
            YJ92ez,
            d7QHAGT,
            plb9zR,
            myuphnf,
            DPk0fs;
          AUvpd8 = "" + (HkmnMsK || ""), kKs2F9 = AUvpd8.length, YJ92ez = [], d7QHAGT = 0, plb9zR = 0, myuphnf = -1;
          for (DPk0fs = 0; DPk0fs < kKs2F9; DPk0fs++) {
            var ookYpu = wXZAZnY.indexOf(AUvpd8[DPk0fs]);
            if (ookYpu === -1) continue;
            if (myuphnf < 0) {
              myuphnf = ookYpu;
            } else {
              myuphnf += ookYpu * 91, d7QHAGT |= myuphnf << plb9zR, plb9zR += (myuphnf & 8191) > 88 ? 13 : 14;
              do {
                YJ92ez.push(d7QHAGT & 255), d7QHAGT >>= 8, plb9zR -= 8;
              } while (plb9zR > 7);
              myuphnf = -1;
            }
          }
          if (myuphnf > -1) {
            YJ92ez.push((d7QHAGT | myuphnf << plb9zR) & 255);
          }
          return f71KrZo(YJ92ez);
        }
        function wXZAZnY(Iyou6bw, wXZAZnY) {
          return HkmnMsK(FPP9Ot.slice(Iyou6bw, Iyou6bw + wXZAZnY));
        }
        function AUvpd8() {}
        return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
      }) : kuOY3n[parseInt(kKs2F9) - 1];
    if (!d7QHAGT) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "*t;wv?/b68)|x_<,DhfEZ\"nj{$9.VNTa#5Jzepi(IlW+Qmd]7}O>MR:`~yo=s@SL%c&4uq1H^XFPA[CYUKgrk!23G0B",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        notfound: true
      };
    }
    if (AUvpd8.wallet < d7QHAGT.price) {
      return {
        insufficient: true
      };
    }
    AUvpd8.wallet -= d7QHAGT.price;
    const DPk0fs = AUvpd8.inventory.find(Iyou6bw => {
      function HkmnMsK(HkmnMsK) {
        var kKs2F9 = "BA$tfZO{3(;=DbG/KhJ01E<u[!N_STM9.>@Pc#^`aW&id4~?|C%q5jz}]7grF:eU+R6nIvY,HQwsyo\"8)x2kl*mXpLV",
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf,
          DPk0fs;
        wXZAZnY = "" + (HkmnMsK || ""), YJ92ez = wXZAZnY.length, AUvpd8 = [], d7QHAGT = 0, plb9zR = 0, myuphnf = -1;
        for (DPk0fs = 0; DPk0fs < YJ92ez; DPk0fs++) {
          var ookYpu = kKs2F9.indexOf(wXZAZnY[DPk0fs]);
          if (ookYpu === -1) continue;
          if (myuphnf < 0) {
            myuphnf = ookYpu;
          } else {
            myuphnf += ookYpu * 91, d7QHAGT |= myuphnf << plb9zR, plb9zR += (myuphnf & 8191) > 88 ? 13 : 14;
            do {
              AUvpd8.push(d7QHAGT & 255), d7QHAGT >>= 8, plb9zR -= 8;
            } while (plb9zR > 7);
            myuphnf = -1;
          }
        }
        if (myuphnf > -1) {
          AUvpd8.push((d7QHAGT | myuphnf << plb9zR) & 255);
        }
        return f71KrZo(AUvpd8);
      }
      function kKs2F9(Iyou6bw, kKs2F9) {
        return HkmnMsK(FPP9Ot.slice(Iyou6bw, Iyou6bw + kKs2F9));
      }
      return Iyou6bw.name === d7QHAGT.name;
    });
    if (DPk0fs) {
      DPk0fs.quantity += 1;
    } else {
      function ookYpu(Iyou6bw) {
        var HkmnMsK = ".lJN3|Tfn4Dik#KP5GCO^eAu*x6aB,rc&y:\"qWdRv~;!Y_UH`E%M)8j?}/gF79p1@oZh>XV($Iw0+mQbLS[<{=t]sz2",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function GRNW1m9(Iyou6bw, HkmnMsK) {
        return ookYpu(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      AUvpd8.inventory.push({
        name: d7QHAGT.name,
        price: d7QHAGT.price,
        quantity: 1,
        description: d7QHAGT.description
      });
    }
    AUvpd8.markModified("inventory"), await AUvpd8.save();
    return {
      item: d7QHAGT,
      newBalance: AUvpd8.wallet
    };
  },
  async sellItem(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY = 1) {
    function YJ92ez(Iyou6bw) {
      var HkmnMsK = "NFZ=Q#|&2[w,3rksvj5{c$)_(T~PMRDoYg9?m7JUWXLOCGH8+V`blqznB}A0d\";>1!pI/*x<yh^aEu4tK.f:ie@6%S]",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DPk0fs === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DPk0fs;
        } else {
          plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function AUvpd8(Iyou6bw, HkmnMsK) {
      return YJ92ez(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    function d7QHAGT() {
      var Iyou6bw = function (Iyou6bw) {
        var HkmnMsK = Iyou6bw.length,
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8;
        kKs2F9 = [], wXZAZnY = 0;
        for (YJ92ez = 0; YJ92ez < HkmnMsK; YJ92ez++) kKs2F9.push(YJ92ez !== 0 && Iyou6bw[YJ92ez] > Iyou6bw[YJ92ez - 1] ? kKs2F9[YJ92ez - 1] + 1 : 1);
        for (AUvpd8 = HkmnMsK - 1; AUvpd8 >= 0; AUvpd8--) {
          if (AUvpd8 !== HkmnMsK - 1 && Iyou6bw[AUvpd8] > Iyou6bw[AUvpd8 + 1]) kKs2F9[AUvpd8] = Math.max(kKs2F9[AUvpd8], kKs2F9[AUvpd8 + 1] + 1);
          wXZAZnY += kKs2F9[AUvpd8];
        }
        return wXZAZnY;
      };
      console.log(Iyou6bw);
    }
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (!plb9zR.inventory || plb9zR.inventory.length === 0) {
      return {
        noItems: true
      };
    }
    const myuphnf = plb9zR.inventory.findIndex(Iyou6bw => {
      return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
    });
    if (myuphnf === -1) {
      return {
        notfound: true
      };
    }
    const DPk0fs = plb9zR.inventory[myuphnf];
    if (DPk0fs.quantity < wXZAZnY) {
      function ookYpu(Iyou6bw) {
        var HkmnMsK = "y%/<=Fa(p\"#*!zdmQ,$`&?J@Bv2|[]1R{bKoCu:nWA6iZVO8l4G+MtTXgLcS^Hsx>YU3wD.eP9kfIh0}_~jrE7)5;Nq",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function GRNW1m9(Iyou6bw, HkmnMsK) {
        return ookYpu(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        insufficient: true,
        has: DPk0fs.quantity
      };
    }
    const vVw0KX = Math.floor(DPk0fs.price * 0.6 * wXZAZnY);
    plb9zR.wallet += vVw0KX, DPk0fs.quantity -= wXZAZnY;
    if (DPk0fs.quantity <= 0) {
      plb9zR.inventory.splice(myuphnf, 1);
    }
    plb9zR.markModified("inventory"), await plb9zR.save();
    return {
      itemName: DPk0fs.name,
      quantity: wXZAZnY,
      sellPrice: vVw0KX,
      newBalance: plb9zR.wallet
    };
  },
  async getInventory(FPP9Ot, Iyou6bw) {
    const HkmnMsK = await RMWfOqq(FPP9Ot, Iyou6bw);
    return HkmnMsK.inventory || [];
  },
  async beg(Iyou6bw, HkmnMsK) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "zWrmA1pDI`,{q2ybX_;0+cHM}]g)CtVkY?P8Ue<R5ZoEu!n.li(OGjLva*x&/3Shw~=^JfK9Q4N>|Td@$B\"F6:[#s%7",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (lyE51DA - (Date.now() - YJ92ez.beg) > 0) {
      function AUvpd8(Iyou6bw) {
        var HkmnMsK = "JK4(WaAhE@$D:oRIxU,jP}VqMH`vgF9\"0Sy1!QpXsd?Grm<i/^=);{]bktC%67l[5#&2N+_u>Y|fLwz3.Zne~8cB*OT",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function d7QHAGT(Iyou6bw, HkmnMsK) {
        return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        cd: true,
        cdL: tgpZ32j(lyE51DA - (Date.now() - YJ92ez.beg))
      };
    }
    YJ92ez.beg = Date.now();
    if (Math.random() > 0.4) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = "/ZH6~CQNM43rnP]z(KEI>FqicT!1Y:^_5kA0$LluB?=psmy`b+#.{%@j\"X8WowDgtRv[*Ox}G<&7Vef;9S,UJhad)|2",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      const DZ1Q_Gh = Math.floor(Math.random() * 300) + 0x32;
      YJ92ez.wallet += DZ1Q_Gh, await YJ92ez.save();
      return {
        success: true,
        amount: DZ1Q_Gh
      };
    }
    await YJ92ez.save();
    return {
      success: false,
      amount: 0
    };
  },
  async hunt(Iyou6bw, HkmnMsK) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "<ZXN#F[m:$R4P~fd0nTQq+jBM5?7C/ixW;JAk).|}3t9u(K^hSowb{\"gaO@Ezc_YHUeDI=,l2*Gs!%]6y`r1vL>&8pV",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        FPP9Ot,
        d7QHAGT,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, FPP9Ot = 0, d7QHAGT = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (d7QHAGT < 0) {
          d7QHAGT = kspvq7U;
        } else {
          d7QHAGT += kspvq7U * 91, AUvpd8 |= d7QHAGT << FPP9Ot, FPP9Ot += (d7QHAGT & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, FPP9Ot -= 8;
          } while (FPP9Ot > 7);
          d7QHAGT = -1;
        }
      }
      if (d7QHAGT > -1) {
        YJ92ez.push((AUvpd8 | d7QHAGT << FPP9Ot) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (_bmczF - (Date.now() - YJ92ez.hunt) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(_bmczF - (Date.now() - YJ92ez.hunt))
      };
    }
    YJ92ez.hunt = Date.now();
    const AUvpd8 = Math.floor(Math.random() * 800) + 200;
    YJ92ez.wallet += AUvpd8, await YJ92ez.save();
    return {
      amount: AUvpd8
    };
  },
  async mine(Iyou6bw, HkmnMsK) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "K1H)%FDwe\"bpkZjI];RqWrlBLuz9O>Qi<.6@sfAo~tC/J_x$7,25:m0dVG&!EM(N*Xa|YS{vyUh#c4^3g+=}n8TP`[?",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        FPP9Ot;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (FPP9Ot = 0; FPP9Ot < wXZAZnY; FPP9Ot++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[FPP9Ot]);
        if (kspvq7U === -1) continue;
        if (plb9zR < 0) {
          plb9zR = kspvq7U;
        } else {
          plb9zR += kspvq7U * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (ANL_Eky - (Date.now() - YJ92ez.mine) > 0) {
      function AUvpd8(Iyou6bw) {
        var HkmnMsK = "LH=o]9ms5AYf}Mgwu[|TGF><?iVXE3,d*!&Z1bj0.c@l7n(aQ^;WS`O8CrI{x:Jh$U_zKP+~\"%eRqp6/2Dyk#BNt4v)",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          FPP9Ot;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (FPP9Ot = 0; FPP9Ot < wXZAZnY; FPP9Ot++) {
          var kspvq7U = HkmnMsK.indexOf(kKs2F9[FPP9Ot]);
          if (kspvq7U === -1) continue;
          if (plb9zR < 0) {
            plb9zR = kspvq7U;
          } else {
            plb9zR += kspvq7U * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function d7QHAGT(Iyou6bw, HkmnMsK) {
        return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        cd: true,
        cdL: tgpZ32j(ANL_Eky - (Date.now() - YJ92ez.mine))
      };
    }
    YJ92ez.mine = Date.now();
    const plb9zR = Math.floor(Math.random() * 0x4b0) + 300;
    YJ92ez.wallet += plb9zR, await YJ92ez.save();
    return {
      amount: plb9zR
    };
  },
  async fish(Iyou6bw, HkmnMsK) {
    function kKs2F9(Iyou6bw) {
      var HkmnMsK = "^tks>X+4Ep&O,[`B7eu5AWr{ZJcP01U)=.\"l3i_(@$dN!]n9gxhSy%DzICf|Gw8VRm*H}~/bTo#Y<M6:jK;a?qvQF2L",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        FPP9Ot,
        d7QHAGT,
        plb9zR;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, FPP9Ot = 0, d7QHAGT = -1;
      for (plb9zR = 0; plb9zR < wXZAZnY; plb9zR++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[plb9zR]);
        if (kspvq7U === -1) continue;
        if (d7QHAGT < 0) {
          d7QHAGT = kspvq7U;
        } else {
          d7QHAGT += kspvq7U * 91, AUvpd8 |= d7QHAGT << FPP9Ot, FPP9Ot += (d7QHAGT & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, FPP9Ot -= 8;
          } while (FPP9Ot > 7);
          d7QHAGT = -1;
        }
      }
      if (d7QHAGT > -1) {
        YJ92ez.push((AUvpd8 | d7QHAGT << FPP9Ot) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function wXZAZnY(Iyou6bw, HkmnMsK) {
      return kKs2F9(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (oOg4pq - (Date.now() - YJ92ez.fish) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(oOg4pq - (Date.now() - YJ92ez.fish))
      };
    }
    YJ92ez.fish = Date.now();
    const AUvpd8 = Math.floor(Math.random() * 600) + 100;
    YJ92ez.wallet += AUvpd8, await YJ92ez.save();
    return {
      amount: AUvpd8
    };
  },
  async useItem(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "H~M7mPoC#KFw*%[pVQ5jSU/)tu8]z6Gdh@:s?bfD;BaW^xgveqkEZ&}I.yn{TN+4|RL!Y\"l0=$`J,>1O(_cir32A<X9",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK),
      d7QHAGT = AUvpd8.inventory.findIndex(Iyou6bw => {
        return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
      });
    if (d7QHAGT === -1) {
      return {
        notfound: true
      };
    }
    const plb9zR = AUvpd8.inventory[d7QHAGT];
    plb9zR.quantity -= 1;
    if (plb9zR.quantity <= 0) {
      function myuphnf(Iyou6bw) {
        var HkmnMsK = "EwMpf}~XASy]e\".Z)a4@;=7Vmv<YKbU[>dPWC1g{B_rcj:GRuTsLF3^N,Ohn/#Q?IotHi8z|(`9l2+D6&xq$k50*!J%",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function DZ1Q_Gh(Iyou6bw, HkmnMsK) {
        return myuphnf(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      AUvpd8.inventory.splice(d7QHAGT, 1);
    }
    AUvpd8.markModified("inventory"), await AUvpd8.save();
    return {
      item: plb9zR,
      effect: "You feel a sense of accomplishment.",
      remaining: plb9zR.quantity
    };
  },
  async giftItem(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY, YJ92ez = 1) {
    function AUvpd8(Iyou6bw) {
      var HkmnMsK = "a?owI<!&Kd@bAWhQp4C3FxkN:c(>2=y5POu0]9TsHU#l71$q;.JG%n*8XS\"V,mrBM)6Y_~|E^L}tiv{[gDRz+Ze/j`f",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DPk0fs === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DPk0fs;
        } else {
          plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function d7QHAGT(Iyou6bw, HkmnMsK) {
      return AUvpd8(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK),
      myuphnf = await RMWfOqq(kKs2F9, HkmnMsK),
      DPk0fs = plb9zR.inventory.findIndex(Iyou6bw => {
        function HkmnMsK(HkmnMsK) {
          var kKs2F9 = ">5!~jeDIvlSY)=C|x3{]%AdQM2}9mGfu/[4zrEnR.+h,#U`o_c?(PVqkW<Xb1TB8w*@Hy6p:;7gaZK0^t\"$LFJ&OisN",
            wXZAZnY,
            YJ92ez,
            AUvpd8,
            d7QHAGT,
            plb9zR,
            myuphnf,
            DPk0fs;
          wXZAZnY = "" + (HkmnMsK || ""), YJ92ez = wXZAZnY.length, AUvpd8 = [], d7QHAGT = 0, plb9zR = 0, myuphnf = -1;
          for (DPk0fs = 0; DPk0fs < YJ92ez; DPk0fs++) {
            var ookYpu = kKs2F9.indexOf(wXZAZnY[DPk0fs]);
            if (ookYpu === -1) continue;
            if (myuphnf < 0) {
              myuphnf = ookYpu;
            } else {
              myuphnf += ookYpu * 91, d7QHAGT |= myuphnf << plb9zR, plb9zR += (myuphnf & 8191) > 88 ? 13 : 14;
              do {
                AUvpd8.push(d7QHAGT & 255), d7QHAGT >>= 8, plb9zR -= 8;
              } while (plb9zR > 7);
              myuphnf = -1;
            }
          }
          if (myuphnf > -1) {
            AUvpd8.push((d7QHAGT | myuphnf << plb9zR) & 255);
          }
          return f71KrZo(AUvpd8);
        }
        function kKs2F9(Iyou6bw, kKs2F9) {
          return HkmnMsK(FPP9Ot.slice(Iyou6bw, Iyou6bw + kKs2F9));
        }
        return Iyou6bw.name.toLowerCase() === wXZAZnY.toLowerCase();
      });
    if (DPk0fs === -1) {
      return {
        notfound: true
      };
    }
    const ookYpu = plb9zR.inventory[DPk0fs];
    if (ookYpu.quantity < YJ92ez) {
      return {
        insufficient: true
      };
    }
    ookYpu.quantity -= YJ92ez;
    if (ookYpu.quantity <= 0) {
      plb9zR.inventory.splice(DPk0fs, 1);
    }
    plb9zR.markModified("inventory"), await plb9zR.save();
    const GRNW1m9 = myuphnf.inventory.find(Iyou6bw => {
      function HkmnMsK() {}
      return Iyou6bw.name === ookYpu.name;
    });
    if (GRNW1m9) {
      GRNW1m9.quantity += YJ92ez;
    } else {
      function vVw0KX(Iyou6bw) {
        var HkmnMsK = "|fcSx@G]M;`_lWq<8J=03Q(>hTanUAoHVPk$e&?D)uBKbvw:.9i2p!XOt%6g\"#E~RZ[41/IF}*Cmd+s5y^L,NY{7zrj",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DPk0fs = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DPk0fs === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DPk0fs;
          } else {
            plb9zR += DPk0fs * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function Q3Kc1AF(Iyou6bw, HkmnMsK) {
        return vVw0KX(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      myuphnf.inventory.push({
        name: ookYpu.name,
        price: ookYpu.price,
        quantity: YJ92ez,
        description: ookYpu.description
      });
    }
    myuphnf.markModified("inventory"), await myuphnf.save();
    return {
      item: ookYpu,
      quantity: YJ92ez
    };
  },
  async getStreak(FPP9Ot, Iyou6bw) {
    const HkmnMsK = await RMWfOqq(FPP9Ot, Iyou6bw);
    return {
      count: HkmnMsK.dailyStreak || 0,
      bonus: Math.floor((HkmnMsK.dailyStreak || 0) * 5)
    };
  },
  async gamble(Iyou6bw, HkmnMsK, kKs2F9) {
    function wXZAZnY(Iyou6bw) {
      var HkmnMsK = "[%7xcCZi6LXBz.`gVGPTmqM@Y!O=wnA4)ypF,Rvte;~$lo\"NQ9?2:]fk5+HdSu{*j<#/3bK&ra^}h_sJIW80D(U|E>1",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        FPP9Ot;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (FPP9Ot = 0; FPP9Ot < wXZAZnY; FPP9Ot++) {
        var kspvq7U = HkmnMsK.indexOf(kKs2F9[FPP9Ot]);
        if (kspvq7U === -1) continue;
        if (plb9zR < 0) {
          plb9zR = kspvq7U;
        } else {
          plb9zR += kspvq7U * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function YJ92ez(Iyou6bw, HkmnMsK) {
      return wXZAZnY(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (SuRO1bC - (Date.now() - AUvpd8.gamble) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(SuRO1bC - (Date.now() - AUvpd8.gamble))
      };
    }
    if (isNaN(kKs2F9) || kKs2F9 <= 0) {
      return {
        invalid: true
      };
    }
    if (AUvpd8.wallet < kKs2F9) {
      function d7QHAGT(Iyou6bw) {
        var HkmnMsK = "sZ!K@l`L6G^P7bd#DUE$IrCm>Jy[pgHFax5~ko9A}<O4i(Y1B8cw\"0h.nf&e_*{qW;=]uX2%)Mj|Tt3V:,/vN?zSR+Q",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          FPP9Ot;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (FPP9Ot = 0; FPP9Ot < wXZAZnY; FPP9Ot++) {
          var kspvq7U = HkmnMsK.indexOf(kKs2F9[FPP9Ot]);
          if (kspvq7U === -1) continue;
          if (plb9zR < 0) {
            plb9zR = kspvq7U;
          } else {
            plb9zR += kspvq7U * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function plb9zR(Iyou6bw, HkmnMsK) {
        return d7QHAGT(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        insufficient: true
      };
    }
    AUvpd8.gamble = Date.now();
    if (Math.random() > 0.55) {
      AUvpd8.wallet += parseInt(kKs2F9), await AUvpd8.save();
      return {
        win: true,
        amount: parseInt(kKs2F9),
        newBalance: AUvpd8.wallet
      };
    }
    AUvpd8.wallet -= parseInt(kKs2F9), await AUvpd8.save();
    return {
      win: false,
      amount: parseInt(kKs2F9),
      newBalance: AUvpd8.wallet
    };
  },
  async coinflip(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY) {
    function YJ92ez(Iyou6bw) {
      var HkmnMsK = ">U(7~\"AmP^2@cZIOe}5!E3*Sh4Lw8F`a#T{9:s_+GxdRY|iub6)nqk,J.&1Q]HVp%/zgX<vMNoCKrl[yjt0W$f;?BD=",
        kKs2F9,
        wXZAZnY,
        YJ92ez,
        AUvpd8,
        d7QHAGT,
        plb9zR,
        myuphnf;
      kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
      for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
        var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
        if (DZ1Q_Gh === -1) continue;
        if (plb9zR < 0) {
          plb9zR = DZ1Q_Gh;
        } else {
          plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
          do {
            YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
          } while (d7QHAGT > 7);
          plb9zR = -1;
        }
      }
      if (plb9zR > -1) {
        YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
      }
      return f71KrZo(YJ92ez);
    }
    function AUvpd8(Iyou6bw, HkmnMsK) {
      return YJ92ez(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
    }
    const d7QHAGT = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (K5FeJG - (Date.now() - d7QHAGT.coinflip) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(K5FeJG - (Date.now() - d7QHAGT.coinflip))
      };
    }
    if (isNaN(wXZAZnY) || wXZAZnY <= 0) {
      return {
        invalid: true
      };
    }
    if (d7QHAGT.wallet < wXZAZnY) {
      function plb9zR(Iyou6bw) {
        var HkmnMsK = ",s?j|Mkil_@J\"CNmz7^B83U=Ax~Qocqp9hrV+Pg20#`d!uEWfw)S;FnY4ORGy<6L*.a$tvHD51e][}(&TKb:>Z%X{I/",
          kKs2F9,
          wXZAZnY,
          YJ92ez,
          AUvpd8,
          d7QHAGT,
          plb9zR,
          myuphnf;
        kKs2F9 = "" + (Iyou6bw || ""), wXZAZnY = kKs2F9.length, YJ92ez = [], AUvpd8 = 0, d7QHAGT = 0, plb9zR = -1;
        for (myuphnf = 0; myuphnf < wXZAZnY; myuphnf++) {
          var DZ1Q_Gh = HkmnMsK.indexOf(kKs2F9[myuphnf]);
          if (DZ1Q_Gh === -1) continue;
          if (plb9zR < 0) {
            plb9zR = DZ1Q_Gh;
          } else {
            plb9zR += DZ1Q_Gh * 91, AUvpd8 |= plb9zR << d7QHAGT, d7QHAGT += (plb9zR & 8191) > 88 ? 13 : 14;
            do {
              YJ92ez.push(AUvpd8 & 255), AUvpd8 >>= 8, d7QHAGT -= 8;
            } while (d7QHAGT > 7);
            plb9zR = -1;
          }
        }
        if (plb9zR > -1) {
          YJ92ez.push((AUvpd8 | plb9zR << d7QHAGT) & 255);
        }
        return f71KrZo(YJ92ez);
      }
      function myuphnf(Iyou6bw, HkmnMsK) {
        return plb9zR(FPP9Ot.slice(Iyou6bw, Iyou6bw + HkmnMsK));
      }
      return {
        insufficient: true
      };
    }
    const DZ1Q_Gh = kKs2F9.toLowerCase();
    if (DZ1Q_Gh !== "heads" && DZ1Q_Gh !== "tails") {
      return {
        invalidChoice: true
      };
    }
    d7QHAGT.coinflip = Date.now();
    const DPk0fs = Math.random() < 0.5 ? "heads" : "tails";
    if (DPk0fs === DZ1Q_Gh) {
      d7QHAGT.wallet += parseInt(wXZAZnY), await d7QHAGT.save();
      return {
        win: true,
        result: DPk0fs,
        amount: parseInt(wXZAZnY),
        newBalance: d7QHAGT.wallet
      };
    }
    d7QHAGT.wallet -= parseInt(wXZAZnY), await d7QHAGT.save();
    return {
      win: false,
      result: DPk0fs,
      amount: parseInt(wXZAZnY),
      newBalance: d7QHAGT.wallet
    };
  }
};