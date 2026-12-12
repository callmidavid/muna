var SxCMOZE, m9A1z1, _XhrFh, CFuwUzf, RQ11Qb, LncIRC, eZplzjJ, CAO7uPK, BB9Oyiy;
const Mss3S0B = [0x0, 0x1, 0x8, 0xff, "length", "undefined", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", 0x5b, 0x1fff, 0x58, 0xd, 0xe, 0x77, "..", 0x78, 0x7f, 0x80, "\\\\", "g", "/", 0xad, !0x0, 0xb5, 0xaf, 0xb2, 0xb1, 0xc3, 0xc5, !0x1, 0xca, 0xbd, 0xd5, "ok", 0xdf, 0xdd, 0xd7, 0xda, 0xd9, 0xee, 0xef, 0xf4, 0xfc, 0x104, 0x10b, 0x10e, 0x110, 0x10f, 0xdb, 0x114, 0xe5, 0x11e, "] ", 0xa, 0x14c, "\n\n", 0x13e, 0x13f, "\n", 0x15b];
function Lvwcby_(SxCMOZE) {
  var m9A1z1 = "Uwfx]q;baiB/hK,@&D*0NHO~{:CEv=\"+T^>#A%FZP(9QlSY}m6!I?Mz8|7G[RrkJ5`41dpy$_nuXct2oj3.)VWL<esg",
    _XhrFh,
    CFuwUzf,
    RQ11Qb,
    LncIRC,
    eZplzjJ,
    CAO7uPK,
    BB9Oyiy;
  _XhrFh = "" + (SxCMOZE || ""), CFuwUzf = _XhrFh.length, RQ11Qb = [], LncIRC = 0, eZplzjJ = 0, CAO7uPK = -1;
  for (BB9Oyiy = 0; BB9Oyiy < CFuwUzf; BB9Oyiy++) {
    var Lvwcby_ = m9A1z1.indexOf(_XhrFh[BB9Oyiy]);
    if (Lvwcby_ === -1) continue;
    if (CAO7uPK < 0) {
      CAO7uPK = Lvwcby_;
    } else {
      CAO7uPK += Lvwcby_ * 91, LncIRC |= CAO7uPK << eZplzjJ, eZplzjJ += (CAO7uPK & 8191) > 88 ? 13 : 14;
      do {
        RQ11Qb.push(LncIRC & 255), LncIRC >>= 8, eZplzjJ -= 8;
      } while (eZplzjJ > 7);
      CAO7uPK = -1;
    }
  }
  if (CAO7uPK > -1) {
    RQ11Qb.push((LncIRC | CAO7uPK << eZplzjJ) & 255);
  }
  return CVLlza(RQ11Qb);
}
function MPEQIw(_XhrFh) {
  if (typeof SxCMOZE[_XhrFh] === "undefined") {
    return SxCMOZE[_XhrFh] = Lvwcby_(m9A1z1[_XhrFh]);
  }
  return SxCMOZE[_XhrFh];
}
SxCMOZE = {}, m9A1z1 = ["3maz/k60K[];1FUQyNzb\"", "3,1TWptIl[nyU$+~kxdMC[PjX[3|j)<=pU", "Jx^;d8Kwtk{", "DQJi*p`=!he5h}0>/7%]<Fw3c|M*pm[~{Ra^^Ptb:NlBh}i", "pmLn~7*?B[K`(&JA&J%]GyqM(`P", ".+}i@79f.7Q#ZFbF+x_i?tAhu/k65)==bC0to)_{9[B.G6PCh6#th8mfU7A", ",hq!b8Z#*ReTM&M>4SBtwAPGf@", "H@:IcAAfQN3JY69F@7:znm@}bG8:N)s=nm2bN)YP3z6HB3Nv6+rBUuU", "b*Pn8y[X2|WtW6B:a7c=~2)beDC{g:fDa=~iuFZKeGEo*Fh", "|Sr+Sth*>0M+iA!>$i*Tj!Y*pK@8]@`*07F?tpTAoMI*=m]{h%quK!TA`*", "m`PnWc==x5=>KRi:uS\"]6VPPb8:;|@DPtDbi{?dGzK.tGG=#<;f", "IIc+bk#}!zEoo,;", "$9CXe}x(PK\"KZFv~o%CX}.F{]", "HPD223\"hB,u17moCxzZ]/Ly?|N4j66t0f@y](j(}EDhIQCME", "iYDEs^x(J*{x~!*>IN\"87Mh5#7|/0fmCTY*=AzNA{NYBc[uC:T_;", "~@|n:c.{mh(", "]$MuaRx:r/@%$F$%$IGIzYzfh[^cU", ";#ycDpJ(Qa9?C38=\"``T5Y?u4z#", ";~;??%{52aa}V$NPMCxtQ.N{2|0XKVx+", "Dz9EB7#K@4[?S]e9\"@{nA}U", "{Np+|Z(7AzTxe$|9+w", "{d,+q_HKy0K\"d@n*!>U\"fYo(jh^>5EzE9dd+jAzf", "rkS?lJKb}J!plx", "v@86=$bKeK[b{)yFtN\"bbodGGND{7]", "Rx8?3?aym4X@qVw+,6eibL{f", "bh\"vE7bbwhe3t]B0dm3av#LPs`qrK&@CLU", "tkSvztW=;", "1I$c<!d{3RQk26p%ZQdt>nG*=HM{V)h", "eay84>y{}J1j4p:(Ai(IW^$(Ai>{WjC=\"7}z;M9*]5/&.pAFW:FbH$Ff", "n`H+lIPP9[mccx", "QQoct7&Yw*RJV}%%", ":~%uZd%pCkQ{sRO>I`x", "HT5ikGK:hk{B0CM#$;}6bR%}lM{_+!g(JzW+wYU", "!Pa2JV5;5hI#G:4D>~P6BkG*!JiI\"%x\"vYf", "Y+Mu28kjnD`4RE+~k`L$C", "a*kbz.]aikNc2Fh0F76;6IXbbGJn8.oCuIp+Y.\"AqGnj/CT*OCH+,kt=+hF", "ZCEt!G1#3*l", "2`xTg[Qw", "pv_zZzNa2Ml8&$7#snx", ")[%8Um5{)0ZD1.#Dpk,?38IwmJZ,#C]*!N?BrZr#JalBiAHE1IVbdY(b[a", ">>e6z|%0>J5n>f", "Xd+?]MT\"S,G6!r`~_STX`Y[}3@n:IG~>!$7ahpTf?0Pcj@&P", "{@Y+wAH0>z1nI@i*A%2+nm;{S/", "`zx!*7#06R!#DmCv~PybUAy{RD]&/!B:^RjIe^5\"R[m", "Hdych8H3%K%p_Re#H~HbPXYj9,[]w", "nd*EhunKWK`n)#tEo>a\"GGD}3@", "VyC=v)7JMKd/u3`~Wxm;fkeh2abN&xL#t;wX5Vobji:Nl[B", "Qdb;58fG~52MnA7#l`_z=[CA}h6pM&f+_D:EDcUaka\">j)w{?+1tY.~Mq", "N=<cY%tb}Ho|^&wAg>Ji)F{{*zL16:v(", "[$yn*3IK[|P{xF)EO@<cwAdGt|qdV@#%LU", "RP8?npA5U*^m~FZFAx_i", "l%>T28\"h)z!#Hm;F`>!_GMgLzGq}IF@C^P8]GVnb1RDIl[`%K$f", "gkV+w_D:Y/*_*ff%RzL]e7;?.0!,bC.E($Y8uRQbJR/mj#VPxQ|n.ks([N", "KC+cj$aAH5tM),C#uS[MYr9P=[8cU$1+:Q@^0[`#b5YcU", "{Ip?*k~3eNABwVi", ";zRbPXbJN5OIhE[=j|ZvUY0(,4_#1yLP<ya^s)1J]", "Z7Hcz>G\"*JKDX,R\"\"hAt$RU", "xi=uFr\"5/[&`>6J~#%I_xm\"\"whCDw", "/JZ6{7(0c`t@)CB", "b6+v<$*Y&RP?vEi:@h[Mi8NL]", "<y9TKmk;T7v_ejp0r>7zTPGu%K`|GrhCK72nf_/(OGpj6]I>3m#t8V00l,i\"w", "<>3zj7faB8lpW{9+`P;bQ%J7IR3*kp@C9`=ch)1w", "1zrbSr]*OKl?d)+\"4~2+hu|j^i)tXx", "sI^Xa8I~j*$Y~,L(p%3z:$|\"\"H*_w", "I$MB|y8=5J?p\"%:~[z%ccu7=)0F", "<yJ;$3J}!@J*a)Z0kzgT/!X(v``:;q>+mU", "+Q<nUZ@3!z0X/,vAJ~>XVSDMZG,kFK/CnN6IKmm\"O5=_^6DZ*w", "@RMvno:=X/", "IN@cyMppIi@E>K|#*hfE@3}7&*.ta).vc;Qt#r)K<G33nmaFk[x_!YF\"x", "5>!_jkUa3@#{V}[D>dhu[Go7k/Emw", "hhlB;p@(A0pjL3]Q6U", "/Yw2<!6}w*#ok3(:ld3aroB5Az<y9,(:O;$][_z*q", "_|v+imU", "<x)=,pA?q0s1Gpi+_U", "k~e;:nM~RkF,YK;%|Id=GV;5aNZcoE(:A7dtQ|IbYMqzu6Hv>ukvK", "7kLbvjEbJ*8#L6X0Xd6TYd8X)i]fhEX0~7oiko9?ximkQG0(fJxB<SJKS|8Jw", "Y>K8Yr/pw7GTJ.XC~CR=03oo?zB`o,)>QuMB43[#mHoyQyYC", "@TS+au%KS/m6W{W#)yna", "{zr+N$9P0zEDE.^{I7n;:$8W*hBXTx>A7`0t:c0(C,7", "6Q:\"8.W7I0hX%ri:)>Zi+2uY*7|[k%rA", "NIR+]o+(T@O%7Rzvp9}nfutKyGJvD&r\"?NO8EPL{t*P", "DRoi{}f\"9`BB\"qzv0JBT`R_?{KfX5A`{aw", "~@^\"4V|?)7$jr%a", "K$^E;!$b;", "m7=v%[>\"}hqGI,1\"vdwXhp~}67,%Cq", "Pm}c`Ya5^JxE`_E9j|ua8t_LQD>`f%HEwioc@F<oI0NGY6g9ykhBE#U", "]R|IC7F\"Q`Q", "m7J;q>n(b85j_A)E4Den$AjY4Rvch@#+,*rB6d%K#z7jnA3P", "]JDTw8EM^z\"p.pZ*`n5i*FRG,H=Bwm_+$U", "7$_iac0=~KcMj)`{Bdrb*2}beG;d/x", "%ik?C)vfpG98]@3>|U", "F7C_5oz*S4l+},8v&Jo]F.2Yl/7t]@3Z$dNB0)VP*z3RNx", "]Tk8V$>j37*o}flZGd~cboR*X,Ud~!d\"N;K8D", "O=q!>Wa*6*xKK_R\"OTnI3^}0^RbGw", "8z+z?%9?T@_j2y(0E`m6eFkGTJZ", "]42ni3KKjigyh}hZC$4qT?2>DhQ", "{~0tL2jPq0>m^]LEY%|i3FuhLK}]=&;{*JW!qoOYX/A_r6r=4Df", ";C_;)[k\"~Ga&r{F+*Rc!*pbMv`J*H_v~4ki;2S`I;Gqi(mI>8`8cVpNf", "[zWCZ#cY!@=mTEBC2v}vFz]*v,Uz(mfA%ux", "DRsIOW+b?7(k3m`+w4T;!%e?hk%4w", "mN2c8Vsw{K#mUxE97D4IlriMiB", "l7pcV)@bO0^oY64\"KY.M;3_{+@Wqw", "_[h==#UG@4IJ+,.v$d]ty>so`Jz4w", "?I=B{$##x08J%_`%jIdt28T\"*0#H0FT*.:l=\"Wk;gNQb#G,", "::&`ht)R+5$~%gL9Ha", "@:)tA4gR", "+BY>>#^", "g!5*$d[HD5>MR,D", "oIETKuR\"CN", ":YbcktU", "7dZc{", "oIVM/uGf", "*@HB&cG{fJWyq&$F=Qx", "EzF6`AU", "fQqBV+;?;", "w]KBT$Yf", "G~Atw>s7]zcT$,3><9f", "PNJ6.!*jdz]iy:,", "5[P6[I:#wzT_m}a+", "=@Rt~c4\";", "^Q:zE", "AkVMD35L%0", "%Q\"+a1_LRkmk0F,", "CQ`z/ux3$DIcw", "CQ`z/ux3rJ7", "?,`z=", "\"@Rt,u03;", "3ZR$\"2G\"+Mr?XFb%8Px", "te$b?}yti", "UcI#7q0gBZC/2LFH", "Uo;gG}s==", "m[Kr8", "oS,G>\"T=", "iskS09/i[!%Z.LT(JDr}_9$:VW,!|H+e.r/r8", "yrvgMG9nF+P/<", "=[w#X6?=", "Z6nz_}N0rttld<", "1(G<I^1B", "aCT5R(}jH", "/J{rU6VpE\"F", "zB~gU6NiX", "SJkrc", "+^l`cU>wCEa", "3IHAcUB{D", "Cr(w//9_cLKN>", "5G:TwK{{kV", "f,B\"O?pn20Z|H!", "$0*1", "f=qEMJ4", "j<|.TC2vOW])!}IFN<P\"YZLn<", "Py6EmfIY|", "~+\"?", "ns~@^855<{#^#<vP4N!z41Xf9OR)CWgIsSF80c\"K:{F", "uS!~//B5|=Y<T*o\"#9ypC/[g3T3pv", "r?{i", "];+>oRiP4L/p~=`rrt)CWp7vV(MVk]%=1Qk>4f{>=~D", "uSGi7R^{~u6", "Ttd7OqK", ");pP9Q>J=hn`Re@Wl`VgXqohPlxv+5Aj%5=I!", "k5H7{TNcL", "[TkgG", "8[\"%", "+2Q:f!%HNM#l,9NCL%6wobD^On|", "YiO+,3mf", "/o)`#Cw", "R6r`zC6p(}n", "+=DKP5SxSQ", "Y1PZPy2", "7D/Zs", "U?j`o}s$T9abQh2N8?Kl!B}oV;;@2s6CsVIa", ".RT~.yd3rk%t.p]FaaVl*iM<", "mV=VT", "GI,Z%}p:", "vG]R", "\"]3M~e*H_;P", "@tvC[1|+YPV}E?,{st_7Im1[paaf,|2o|pLV", "i$YGi9U.JTA", "4plpY", "&Ay$", "4El6}Lc/wr", "=]Be<", "^]=w,,Ma2Y7", "0AFbK,OP", "_I73", "U&3~", ")m}bM6OP", "/=]>LZ?:B", "i$YGd:XE]_A", "1onV", "N~qGEUo5D", "uV;F", "1oik2", "WIet", "O@#%HHi8Q(e", "$3tT", "2EPMiuwc", "y#@qb~ZrF", "AosMj", "i@RkMXYc", "EERuJ^$^L}lYBG,,Aej3sla", "YR+UqWb.9[", "Ljd%J", "7jL911EPsay", "^V`G!1wB", "~~`GH9:+Ia.b:s!", "ALH]g1NB", "!`Ud+@XfX)", "49+=+[G", ",UT=J", "%7HBD3rWEM]dK_:AF7k+Op3Dz554:r}Zrz@]", "<aET<cu{v`21<CI^]]z+&Qiw", "d)o)E", ";<`IX4Oh", "n;C7", "|C6APl#.GVD", "m$[s~_&JS,HtlaE1z$:U=4_~LNN#E&jw&L^H", "YXS9Y!GhK0v", "cL>LS", "`vIX", "SiJGd<3h!~", "=BYgO", "#B=Qhh!RDeC", "<F+,[hnc", "N{C7", ")w7|", "v4G,!]nc", "M=BU_~ZyY", "YXS9r2ely:v", "_wDH", "q8d9lGw*B", "AHCW", "(dPkB", "f<!p", "$cNRvvP@31!", "_+pr", "BEiJP;*Y", "VNcK=Q.6A", "]qP9g_\"", "<5#^;X~zzm", "rr*):JW1fBPyNyc", "i`?B.$i(", "PO2X5pG>d", "XwG@%E@q", "h/dns", "w6G@ZEd==3", "?]aO6", "5k1|~", "djyHo@$6", "d!$S3", "z3]Po_8@@`", "HSckZ20~vrPs6]t@NS}xn6oa{Z*!H]~b=bnJ^6E1>r", "5d9r", "bvFXg\"t11Z", "?99XR~EQBpJ&WY", "RTtLO", "NvIJs^`>I", "z9fAX4M&I?l", "69OXO", "D;Kkv", "H!cC5", "v^uy}_qf", "j&sZ]*H[M.P", "Fk&h", "q#LQp^N", "{OC)Hr.!wW<P@U{ZK92)cfHHXVsW]%3\"dDw|)TN", "C7%Q2q/H>", "R8d9E", "qz64_I\"\"V7", "54&/aXEw", "o,E`sC:Xh;L", "V)j`\"[x", "V)j`G2x", "o$9_XX}Ki|I&w", "qz\"m?Y*$V7", "kkL<^{+\"a40CnCr", "^ZrVK", "UZ^!__l,zNI", "\"H+9g_6f", "SiMUy_#hr", "x^oyq7#hr", "JPhWMF)f", "E^7X@$W*{0}`sD", "88+9u!\"", ":C^|_MW=ib", "ZV?5I/4w", "24e<{Y>src", ".9|5", "l.ER~_Jdf+w*y\"=W\"m[:>", "/Ofv", ">J6V,zom2KM)m.Z/h=uviR+<", ";auv6#Mm", "BNo,Uz_m", "xwdpkU/5I", "Hjt\"af$woOFWH~d.\"VT|l;ubzOhMGM[uHCA`", "h9{&=<Kb7", "Z9^&p)cP1", "dJ?c", "DeOy", "(!,Sn", "2\"?c", "[V}|Hm5bzg8n`_", "lv=`~)x[~D+RqkVKdo1~{", "dI?tQjU", "_[dtL+?frkrn(]I#3Inzi(U", "{@RtmdA\";", "t>y+Gt!f", "%?2sL6@O1D", "NtEC;,>Y", "Z<Qw(LbSp*%&E[~G+<Uf?yL(!kk0~b4=b!_%", "WXpOWYMC\"3@", "P!,!p", "vrZw", "hcVo3`.sl<`\"sZ6p+ZroQ", "a@mX", "l/)^K", "4(q>\"_k~z#`9+hF1hvT.K", "B_kn~", "p#Bf{LDLI.WkT", "72&)^", "ztECe", "1$~P3yHoJqai<^!m^>z)AoCDts/EQ", "^>0hmu*FPT", "!qFf#", "jN>C5OI%um^*lYtdY(GaJ),", "=psfeZ{Bg", "H5J*tJT", "0jIA", "JaMW", "XHkjh", "!{K~", "BH9P6", "hpWSt", "pp#fL*3n)/^G3;K", ">{b2%)\"I+la", "V@~S?JvlS/!iG2SC", "q>8?6!AB]4|*Nks;ibEf|gLT", "sp#fL**|mBy<}wUC&zT", "yK)?G64HSLd[=2w5m|T", "5SPD%rT", "t<8?6!LH}/y6R0*CL0tcGmG^*l", "8k/AW", "[[vh%7[OW#F69j", "![Ub", "|d0[LV3VO<7B55", "bzmT>EX(ap", "#`^ul", "=|hg2+jG3o[I*<!C<SKpl", "0{B9F", "!SY3:a<I]A@(I|zXr0%^$on4", "?j%^Yh@I", "v[<:Ca6I", "J}~_8CXbD", "6e>=:TZ.3", "2^%9", "Eg1^", "wOUmb", "]:KY", "veF/b", "|d0[LV$5*JjQ|NGD[{x#_%8.kJ6q`qF8|UJ&]3Z2C.(XRND>6e>=:TZ.F}]", "F{c#|)9.kl!C}]", "_Y:}Nr2FN<R&fs{ZG*4N>", "TR7+kPhFEG{&rX=|UR1Ma1SqPTfdQ", "^>z)AokY0H<jAXg?JIGi4Sy.mT~59jT9=V2s+,6*Q", "^>z)AokY?E\"A5a;mgUz)AokY?E\"AI", "kD~UPNL", "=19!U(|68,W+dT[|", "93Z$e", "=19!U(|6a\"Gf6ET/n*L", "g3nU`kd9{", "7dAtQjZ0b", "EY\"+t3QKI0G", "z~Zc}XN{w@~IC6r#"];
function kEP6yq2() {
  var SxCMOZE = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    m9A1z1,
    _XhrFh,
    CFuwUzf;
  m9A1z1 = void 0x0, _XhrFh = [];
  try {
    m9A1z1 = Object, _XhrFh.push("".__proto__.constructor.name);
  } catch (RQ11Qb) {}
  fKHGA0E: for (CFuwUzf = 0; CFuwUzf < SxCMOZE.length; CFuwUzf++) try {
    var LncIRC;
    m9A1z1 = SxCMOZE[CFuwUzf]();
    for (LncIRC = 0; LncIRC < _XhrFh.length; LncIRC++) if (typeof m9A1z1[_XhrFh[LncIRC]] === "undefined") continue fKHGA0E;
    return m9A1z1;
  } catch (RQ11Qb) {}
  return m9A1z1 || this;
}
_XhrFh = kEP6yq2() || {}, CFuwUzf = _XhrFh.TextDecoder, RQ11Qb = _XhrFh.Uint8Array, LncIRC = _XhrFh.Buffer, eZplzjJ = _XhrFh.String || String, CAO7uPK = _XhrFh.Array || Array, BB9Oyiy = function () {
  var SxCMOZE = new CAO7uPK(128),
    m9A1z1,
    _XhrFh;
  m9A1z1 = eZplzjJ.fromCodePoint || eZplzjJ.fromCharCode, _XhrFh = [];
  return function (CFuwUzf) {
    var RQ11Qb, LncIRC, CAO7uPK, BB9Oyiy;
    LncIRC = void 0x0, CAO7uPK = CFuwUzf.length, _XhrFh.length = 0;
    for (BB9Oyiy = 0; BB9Oyiy < CAO7uPK;) {
      LncIRC = CFuwUzf[BB9Oyiy++], LncIRC <= 127 ? RQ11Qb = LncIRC : LncIRC <= 223 ? RQ11Qb = (LncIRC & 0x1f) << 6 | CFuwUzf[BB9Oyiy++] & 63 : LncIRC <= 239 ? RQ11Qb = (LncIRC & 0xf) << 12 | (CFuwUzf[BB9Oyiy++] & 63) << 6 | CFuwUzf[BB9Oyiy++] & 63 : eZplzjJ.fromCodePoint ? RQ11Qb = (LncIRC & 7) << 0x12 | (CFuwUzf[BB9Oyiy++] & 63) << 12 | (CFuwUzf[BB9Oyiy++] & 63) << 6 | CFuwUzf[BB9Oyiy++] & 63 : (RQ11Qb = 63, BB9Oyiy += 0x3), _XhrFh.push(SxCMOZE[RQ11Qb] || (SxCMOZE[RQ11Qb] = m9A1z1(RQ11Qb)));
    }
    return _XhrFh.join("");
  };
}();
function CVLlza(SxCMOZE) {
  return typeof CFuwUzf !== "undefined" && CFuwUzf ? new CFuwUzf().decode(new RQ11Qb(SxCMOZE)) : typeof LncIRC !== "undefined" && LncIRC ? LncIRC.from(SxCMOZE).toString("utf-8") : BB9Oyiy(SxCMOZE);
}
function rNAMTKC() {}
function wc3mCYk(_XhrFh, CFuwUzf = 1) {
  function RQ11Qb(_XhrFh) {
    var CFuwUzf = "^aRYBkZuvw+$DxW:/327)|0@JegfpOH`>Q;G[(lC9Vi!qs&bMUNPn?*XmryhE,._I5\"c~F=#o8dK1tA{}4]6jTL%<zS",
      RQ11Qb,
      LncIRC,
      SxCMOZE,
      m9A1z1,
      eZplzjJ,
      CAO7uPK,
      BB9Oyiy;
    RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, SxCMOZE = [], m9A1z1 = 0, eZplzjJ = 0, CAO7uPK = -1;
    for (BB9Oyiy = 0; BB9Oyiy < LncIRC; BB9Oyiy++) {
      var Lvwcby_ = CFuwUzf.indexOf(RQ11Qb[BB9Oyiy]);
      if (Lvwcby_ === -1) continue;
      if (CAO7uPK < 0) {
        CAO7uPK = Lvwcby_;
      } else {
        CAO7uPK += Lvwcby_ * 91, m9A1z1 |= CAO7uPK << eZplzjJ, eZplzjJ += (CAO7uPK & 8191) > 88 ? 13 : 14;
        do {
          SxCMOZE.push(m9A1z1 & 255), m9A1z1 >>= 8, eZplzjJ -= 8;
        } while (eZplzjJ > 7);
        CAO7uPK = -1;
      }
    }
    if (CAO7uPK > -1) {
      SxCMOZE.push((m9A1z1 | CAO7uPK << eZplzjJ) & 255);
    }
    return CVLlza(SxCMOZE);
  }
  function LncIRC(_XhrFh) {
    if (typeof SxCMOZE[_XhrFh] === "undefined") {
      return SxCMOZE[_XhrFh] = RQ11Qb(m9A1z1[_XhrFh]);
    }
    return SxCMOZE[_XhrFh];
  }
  Object.defineProperty(_XhrFh, "length", {
    value: CFuwUzf,
    configurable: false
  });
  return _XhrFh;
}
const joQMno = require("fs").promises,
  WbEDtm = require("path"),
  {
    spawn: u59UzEw,
    exec: ikAvlJ
  } = require("child_process"),
  ASTRbAk = require("node-fetch"),
  {
    prefix: XzpSzK
  } = require("./func"),
  {
    getPlatformInfo: GhDfmo
  } = require("./dclient");
let fhFoBF = "callmidavid",
  sQaNuNw = "muna",
  ippPCs = "main",
  MeV597g = WbEDtm.resolve(__dirname, ".."),
  I7KKdb = WbEDtm.join(WbEDtm.resolve(__dirname, ".."), ".version"),
  g8cpn6 = ["node_modules", "config.env", "config.js", ".env", "session", WbEDtm.join("..", "../core/session")];
async function KYBsF9(_XhrFh, CFuwUzf, RQ11Qb) {
  if (!RQ11Qb) {
    RQ11Qb = function (_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    };
  }
  if (!CFuwUzf) {
    CFuwUzf = function (_XhrFh) {
      var CFuwUzf = ")<=u>wzibS#_D0oej+htWI,1@KR8?5pG7m^y2dH3n(J[Q6s:B{T$;gr&.*VcYC%EA!Z4PNf}U/9F]xq\"kOlLva|M`~X",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        SxCMOZE,
        m9A1z1,
        BB9Oyiy;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, SxCMOZE = 0, m9A1z1 = -1;
      for (BB9Oyiy = 0; BB9Oyiy < LncIRC; BB9Oyiy++) {
        var Lvwcby_ = CFuwUzf.indexOf(RQ11Qb[BB9Oyiy]);
        if (Lvwcby_ === -1) continue;
        if (m9A1z1 < 0) {
          m9A1z1 = Lvwcby_;
        } else {
          m9A1z1 += Lvwcby_ * 91, CAO7uPK |= m9A1z1 << SxCMOZE, SxCMOZE += (m9A1z1 & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, SxCMOZE -= 8;
          } while (SxCMOZE > 7);
          m9A1z1 = -1;
        }
      }
      if (m9A1z1 > -1) {
        eZplzjJ.push((CAO7uPK | m9A1z1 << SxCMOZE) & 255);
      }
      return CVLlza(eZplzjJ);
    };
  }
  const LncIRC = await ASTRbAk(_XhrFh, {
    headers: {
      ...(process.env.GITHUB_TOKEN ? {
        Authorization: "Bearer " + process.env.GITHUB_TOKEN
      } : {}),
      Accept: "application/vnd.github.v3+json",
      ["User-Agent"]: "Muna"
    }
  });
  if (!LncIRC.ok) {
    function eZplzjJ(_XhrFh) {
      var CFuwUzf = "DPBoVsf/<jCZ[T~?,yg$:nu`Xzlvk9ha{7dA83#bY%>J}K\"p1*HGSLEIr(N]FiWw=eMUxt4qcR2Om)&0|!^;@+56._Q",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        SxCMOZE,
        m9A1z1,
        BB9Oyiy;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, SxCMOZE = 0, m9A1z1 = -1;
      for (BB9Oyiy = 0; BB9Oyiy < LncIRC; BB9Oyiy++) {
        var Lvwcby_ = CFuwUzf.indexOf(RQ11Qb[BB9Oyiy]);
        if (Lvwcby_ === -1) continue;
        if (m9A1z1 < 0) {
          m9A1z1 = Lvwcby_;
        } else {
          m9A1z1 += Lvwcby_ * 91, CAO7uPK |= m9A1z1 << SxCMOZE, SxCMOZE += (m9A1z1 & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, SxCMOZE -= 8;
          } while (SxCMOZE > 7);
          m9A1z1 = -1;
        }
      }
      if (m9A1z1 > -1) {
        eZplzjJ.push((CAO7uPK | m9A1z1 << SxCMOZE) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function CAO7uPK(_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = eZplzjJ(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    }
    throw new Error("API error: " + LncIRC.status);
  }
  return LncIRC;
}
function ttApPa_(_XhrFh, CFuwUzf, RQ11Qb, LncIRC) {
  if (!LncIRC) {
    LncIRC = function () {
      var _XhrFh = function (_XhrFh) {
        var CFuwUzf = _XhrFh.length,
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          SxCMOZE,
          m9A1z1,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          MPEQIw,
          kEP6yq2;
        if (CFuwUzf < 0x2) return 0;
        RQ11Qb = Math.max(..._XhrFh), LncIRC = Math.min(..._XhrFh);
        if (RQ11Qb === LncIRC) return 0;
        eZplzjJ = Array(CFuwUzf - 1).fill(Number.MAX_SAFE_INTEGER), SxCMOZE = Array(CFuwUzf - 1).fill(Number.MIN_SAFE_INTEGER), m9A1z1 = Math.ceil((RQ11Qb - LncIRC) / (CFuwUzf - 1)), CAO7uPK = 0;
        for (BB9Oyiy = 0; BB9Oyiy < CFuwUzf; BB9Oyiy++) {
          if (_XhrFh[BB9Oyiy] === LncIRC || _XhrFh[BB9Oyiy] === RQ11Qb) continue;
          CAO7uPK = Math.floor((_XhrFh[BB9Oyiy] - LncIRC) / m9A1z1), eZplzjJ[CAO7uPK] = Math.min(eZplzjJ[CAO7uPK], _XhrFh[BB9Oyiy]), SxCMOZE[CAO7uPK] = Math.max(SxCMOZE[CAO7uPK], _XhrFh[BB9Oyiy]);
        }
        Lvwcby_ = Number.MIN_SAFE_INTEGER, MPEQIw = LncIRC;
        for (kEP6yq2 = 0; kEP6yq2 < CFuwUzf - 1; kEP6yq2++) {
          if (eZplzjJ[kEP6yq2] === Number.MAX_SAFE_INTEGER && SxCMOZE[kEP6yq2] === Number.MIN_SAFE_INTEGER) continue;
          Lvwcby_ = Math.max(Lvwcby_, eZplzjJ[kEP6yq2] - MPEQIw), MPEQIw = SxCMOZE[kEP6yq2];
        }
        Lvwcby_ = Math.max(Lvwcby_, RQ11Qb - MPEQIw);
        return Lvwcby_;
      };
      console.log(_XhrFh);
    };
  }
  if (!RQ11Qb) {
    RQ11Qb = function (_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    };
  }
  if (!CFuwUzf) {
    CFuwUzf = function (CFuwUzf) {
      var RQ11Qb = "aVloHsXOfgAkReKBZqCmtPITjcQyNzixrD[7:/Lnw|SJY2bUE5F{vpW,Gh90M3]&+>\"@6(})?*4;u<`$~=%d8^_!#1.",
        LncIRC,
        eZplzjJ,
        SxCMOZE,
        m9A1z1,
        CAO7uPK,
        BB9Oyiy,
        Lvwcby_;
      LncIRC = "" + (CFuwUzf || ""), eZplzjJ = LncIRC.length, SxCMOZE = [], m9A1z1 = 0, CAO7uPK = 0, BB9Oyiy = -1;
      for (Lvwcby_ = 0; Lvwcby_ < eZplzjJ; Lvwcby_++) {
        var MPEQIw = RQ11Qb.indexOf(LncIRC[Lvwcby_]);
        if (MPEQIw === -1) continue;
        if (BB9Oyiy < 0) {
          BB9Oyiy = MPEQIw;
        } else {
          BB9Oyiy += MPEQIw * 91, m9A1z1 |= BB9Oyiy << CAO7uPK, CAO7uPK += (BB9Oyiy & 8191) > 88 ? 13 : 14;
          do {
            SxCMOZE.push(m9A1z1 & 255), m9A1z1 >>= 8, CAO7uPK -= 8;
          } while (CAO7uPK > 7);
          BB9Oyiy = -1;
        }
      }
      if (BB9Oyiy > -1) {
        SxCMOZE.push((m9A1z1 | BB9Oyiy << CAO7uPK) & 255);
      }
      return CVLlza(SxCMOZE);
    };
  }
  const eZplzjJ = WbEDtm.normalize(_XhrFh).replace(new RegExp("\\\\", "g"), "/");
  return g8cpn6.some(CFuwUzf => {
    function RQ11Qb(CFuwUzf) {
      var RQ11Qb = "Y>fgReDWTAX?2\"[IJdL8V}Suptk!B3{0`%),M+vhG_s^Q4OcC5al(w@iNr;1y&z7n=E:UPZ<.x6]F#~qH/K9$mjob*|",
        LncIRC,
        CAO7uPK,
        eZplzjJ,
        SxCMOZE,
        m9A1z1,
        BB9Oyiy,
        Lvwcby_;
      LncIRC = "" + (CFuwUzf || ""), CAO7uPK = LncIRC.length, eZplzjJ = [], SxCMOZE = 0, m9A1z1 = 0, BB9Oyiy = -1;
      for (Lvwcby_ = 0; Lvwcby_ < CAO7uPK; Lvwcby_++) {
        var MPEQIw = RQ11Qb.indexOf(LncIRC[Lvwcby_]);
        if (MPEQIw === -1) continue;
        if (BB9Oyiy < 0) {
          BB9Oyiy = MPEQIw;
        } else {
          BB9Oyiy += MPEQIw * 91, SxCMOZE |= BB9Oyiy << m9A1z1, m9A1z1 += (BB9Oyiy & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(SxCMOZE & 255), SxCMOZE >>= 8, m9A1z1 -= 8;
          } while (m9A1z1 > 7);
          BB9Oyiy = -1;
        }
      }
      if (BB9Oyiy > -1) {
        eZplzjJ.push((SxCMOZE | BB9Oyiy << m9A1z1) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function LncIRC(CFuwUzf) {
      if (typeof SxCMOZE[CFuwUzf] === "undefined") {
        return SxCMOZE[CFuwUzf] = RQ11Qb(m9A1z1[CFuwUzf]);
      }
      return SxCMOZE[CFuwUzf];
    }
    const CAO7uPK = WbEDtm.normalize(CFuwUzf).replace(new RegExp("\\\\", "g"), "/");
    return eZplzjJ === CAO7uPK || eZplzjJ.startsWith(CAO7uPK + "/") || eZplzjJ.includes("/" + CAO7uPK + "/");
  });
}
async function faqoFWV() {
  return new Promise((_XhrFh, CFuwUzf) => {
    function RQ11Qb(_XhrFh) {
      var CFuwUzf = "G3(4!6#z1\"d]koE7RMWnfj/D>q<p5=LFQieK%aZc^SXI2~,}b@)Chul.B+;VgU|980mx`Hst$?Y*&TJPAwrN_Ov:{y[",
        RQ11Qb,
        LncIRC,
        SxCMOZE,
        m9A1z1,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, SxCMOZE = [], m9A1z1 = 0, eZplzjJ = 0, CAO7uPK = -1;
      for (BB9Oyiy = 0; BB9Oyiy < LncIRC; BB9Oyiy++) {
        var Lvwcby_ = CFuwUzf.indexOf(RQ11Qb[BB9Oyiy]);
        if (Lvwcby_ === -1) continue;
        if (CAO7uPK < 0) {
          CAO7uPK = Lvwcby_;
        } else {
          CAO7uPK += Lvwcby_ * 91, m9A1z1 |= CAO7uPK << eZplzjJ, eZplzjJ += (CAO7uPK & 8191) > 88 ? 13 : 14;
          do {
            SxCMOZE.push(m9A1z1 & 255), m9A1z1 >>= 8, eZplzjJ -= 8;
          } while (eZplzjJ > 7);
          CAO7uPK = -1;
        }
      }
      if (CAO7uPK > -1) {
        SxCMOZE.push((m9A1z1 | CAO7uPK << eZplzjJ) & 255);
      }
      return CVLlza(SxCMOZE);
    }
    function LncIRC(_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = RQ11Qb(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    }
    ikAvlJ("npm install", {
      cwd: MeV597g
    }, (RQ11Qb, LncIRC, eZplzjJ) => {
      if (RQ11Qb) {
        function CAO7uPK(RQ11Qb) {
          var LncIRC = "4>@<l]|27\"AF/UgyRoGsWBC_P5ODKeY$b,h{I(?VQ8LM1c+)m}k=q3;.9Xn06*z:^w%xf`!ZjTdHiEraJvpS&N[~#ut",
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            MPEQIw,
            _XhrFh,
            CFuwUzf;
          eZplzjJ = "" + (RQ11Qb || ""), CAO7uPK = eZplzjJ.length, BB9Oyiy = [], Lvwcby_ = 0, MPEQIw = 0, _XhrFh = -1;
          for (CFuwUzf = 0; CFuwUzf < CAO7uPK; CFuwUzf++) {
            var SxCMOZE = LncIRC.indexOf(eZplzjJ[CFuwUzf]);
            if (SxCMOZE === -1) continue;
            if (_XhrFh < 0) {
              _XhrFh = SxCMOZE;
            } else {
              _XhrFh += SxCMOZE * 91, Lvwcby_ |= _XhrFh << MPEQIw, MPEQIw += (_XhrFh & 8191) > 88 ? 13 : 14;
              do {
                BB9Oyiy.push(Lvwcby_ & 255), Lvwcby_ >>= 8, MPEQIw -= 8;
              } while (MPEQIw > 7);
              _XhrFh = -1;
            }
          }
          if (_XhrFh > -1) {
            BB9Oyiy.push((Lvwcby_ | _XhrFh << MPEQIw) & 255);
          }
          return CVLlza(BB9Oyiy);
        }
        function BB9Oyiy(RQ11Qb) {
          if (typeof SxCMOZE[RQ11Qb] === "undefined") {
            return SxCMOZE[RQ11Qb] = CAO7uPK(m9A1z1[RQ11Qb]);
          }
          return SxCMOZE[RQ11Qb];
        }
        console.error("Yarn install failed:", RQ11Qb.message), CFuwUzf(RQ11Qb);
      } else {
        function Lvwcby_(RQ11Qb) {
          var LncIRC = "DxHy0|:E\"?zPw!sS/O;#Q*e]q=,`[C5&@mI~}v<GN$_+o)%u>4(Rl2Y3.Z^kFWBT{rb71fKJc6n9M8ipVXhULtAdgaj",
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            MPEQIw,
            _XhrFh,
            CFuwUzf;
          eZplzjJ = "" + (RQ11Qb || ""), CAO7uPK = eZplzjJ.length, BB9Oyiy = [], Lvwcby_ = 0, MPEQIw = 0, _XhrFh = -1;
          for (CFuwUzf = 0; CFuwUzf < CAO7uPK; CFuwUzf++) {
            var SxCMOZE = LncIRC.indexOf(eZplzjJ[CFuwUzf]);
            if (SxCMOZE === -1) continue;
            if (_XhrFh < 0) {
              _XhrFh = SxCMOZE;
            } else {
              _XhrFh += SxCMOZE * 91, Lvwcby_ |= _XhrFh << MPEQIw, MPEQIw += (_XhrFh & 8191) > 88 ? 13 : 14;
              do {
                BB9Oyiy.push(Lvwcby_ & 255), Lvwcby_ >>= 8, MPEQIw -= 8;
              } while (MPEQIw > 7);
              _XhrFh = -1;
            }
          }
          if (_XhrFh > -1) {
            BB9Oyiy.push((Lvwcby_ | _XhrFh << MPEQIw) & 255);
          }
          return CVLlza(BB9Oyiy);
        }
        function MPEQIw(RQ11Qb) {
          if (typeof SxCMOZE[RQ11Qb] === "undefined") {
            return SxCMOZE[RQ11Qb] = Lvwcby_(m9A1z1[RQ11Qb]);
          }
          return SxCMOZE[RQ11Qb];
        }
        console.log("Dependencies installed successfully"), _XhrFh();
      }
    });
  });
}
function ILVtibc() {
  return new Promise(_XhrFh => {
<<<<<<< HEAD
    function CFuwUzf(_XhrFh) {
      var CFuwUzf = "v[.)>=_T{i~1I5ME^0jPuXqwogtUNDnzCy\"rc;+2f]H?4hS#}F*x<!$WG96B|YO%eL&aQ@pZAkVJm(/KRds`:8,l73b",
        RQ11Qb,
        SxCMOZE,
        m9A1z1,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy;
      RQ11Qb = "" + (_XhrFh || ""), SxCMOZE = RQ11Qb.length, m9A1z1 = [], LncIRC = 0, eZplzjJ = 0, CAO7uPK = -1;
      for (BB9Oyiy = 0; BB9Oyiy < SxCMOZE; BB9Oyiy++) {
        var Lvwcby_ = CFuwUzf.indexOf(RQ11Qb[BB9Oyiy]);
        if (Lvwcby_ === -1) continue;
        if (CAO7uPK < 0) {
          CAO7uPK = Lvwcby_;
        } else {
          CAO7uPK += Lvwcby_ * 91, LncIRC |= CAO7uPK << eZplzjJ, eZplzjJ += (CAO7uPK & 8191) > 88 ? 13 : 14;
          do {
            m9A1z1.push(LncIRC & 255), LncIRC >>= 8, eZplzjJ -= 8;
          } while (eZplzjJ > 7);
          CAO7uPK = -1;
        }
      }
      if (CAO7uPK > -1) {
        m9A1z1.push((LncIRC | CAO7uPK << eZplzjJ) & 255);
      }
      return CVLlza(m9A1z1);
    }
    function RQ11Qb(_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    }
    ikAvlJ("npx pm2 restart kord-v2", (CFuwUzf, LncIRC, eZplzjJ) => {
=======
    ikAvlJ("npx pm2 restart muna", (CFuwUzf, LncIRC, eZplzjJ) => {
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
      if (CFuwUzf) {
        console.log("PM2 restart failed, using npm start"), ikAvlJ("npm start", CFuwUzf => {
          if (CFuwUzf) {
            function LncIRC(CFuwUzf) {
              var LncIRC = "K(asbALBhgPW|r!5o3~FlpQ%kwm&0Gcyz/Y@NjC^<];O:v`i{e6tdInEV[SxH\"U*82,+TZ#D9uJ.=7R?qM>$)1f_X4}",
                eZplzjJ,
                CAO7uPK,
                BB9Oyiy,
                _XhrFh,
                RQ11Qb,
                SxCMOZE,
                m9A1z1;
              eZplzjJ = "" + (CFuwUzf || ""), CAO7uPK = eZplzjJ.length, BB9Oyiy = [], _XhrFh = 0, RQ11Qb = 0, SxCMOZE = -1;
              for (m9A1z1 = 0; m9A1z1 < CAO7uPK; m9A1z1++) {
                var Lvwcby_ = LncIRC.indexOf(eZplzjJ[m9A1z1]);
                if (Lvwcby_ === -1) continue;
                if (SxCMOZE < 0) {
                  SxCMOZE = Lvwcby_;
                } else {
                  SxCMOZE += Lvwcby_ * 91, _XhrFh |= SxCMOZE << RQ11Qb, RQ11Qb += (SxCMOZE & 8191) > 88 ? 13 : 14;
                  do {
                    BB9Oyiy.push(_XhrFh & 255), _XhrFh >>= 8, RQ11Qb -= 8;
                  } while (RQ11Qb > 7);
                  SxCMOZE = -1;
                }
              }
              if (SxCMOZE > -1) {
                BB9Oyiy.push((_XhrFh | SxCMOZE << RQ11Qb) & 255);
              }
              return CVLlza(BB9Oyiy);
            }
            function eZplzjJ(CFuwUzf) {
              if (typeof SxCMOZE[CFuwUzf] === "undefined") {
                return SxCMOZE[CFuwUzf] = LncIRC(m9A1z1[CFuwUzf]);
              }
              return SxCMOZE[CFuwUzf];
            }
            console.error("Both PM2 and npm start failed:", CFuwUzf.message), process.exit(1);
          }
          _XhrFh();
        });
      } else {
        function CAO7uPK(CFuwUzf) {
          var LncIRC = "3=;&:9]_\"%,.VBo*>0tHnR6$f~DqumAwcis8^2QrC+<[NTF/K4Ev){|yp(OeW`kYgML5?jlJXxG@7}#1!bPSzaIUZhd",
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            _XhrFh,
            RQ11Qb,
            SxCMOZE,
            m9A1z1;
          eZplzjJ = "" + (CFuwUzf || ""), CAO7uPK = eZplzjJ.length, BB9Oyiy = [], _XhrFh = 0, RQ11Qb = 0, SxCMOZE = -1;
          for (m9A1z1 = 0; m9A1z1 < CAO7uPK; m9A1z1++) {
            var Lvwcby_ = LncIRC.indexOf(eZplzjJ[m9A1z1]);
            if (Lvwcby_ === -1) continue;
            if (SxCMOZE < 0) {
              SxCMOZE = Lvwcby_;
            } else {
              SxCMOZE += Lvwcby_ * 91, _XhrFh |= SxCMOZE << RQ11Qb, RQ11Qb += (SxCMOZE & 8191) > 88 ? 13 : 14;
              do {
                BB9Oyiy.push(_XhrFh & 255), _XhrFh >>= 8, RQ11Qb -= 8;
              } while (RQ11Qb > 7);
              SxCMOZE = -1;
            }
          }
          if (SxCMOZE > -1) {
            BB9Oyiy.push((_XhrFh | SxCMOZE << RQ11Qb) & 255);
          }
          return CVLlza(BB9Oyiy);
        }
        function BB9Oyiy(CFuwUzf) {
          if (typeof SxCMOZE[CFuwUzf] === "undefined") {
            return SxCMOZE[CFuwUzf] = CAO7uPK(m9A1z1[CFuwUzf]);
          }
          return SxCMOZE[CFuwUzf];
        }
        console.log("PM2 restart successful"), _XhrFh();
      }
    });
  });
}
async function eO7Kxx(_XhrFh) {
  try {
    await joQMno.access(_XhrFh);
  } catch {
    function CFuwUzf(_XhrFh) {
      var CFuwUzf = "wUZjcKhWLOkHM/,6]E2l~4r^mvT@&R)`o9eA57i_;\"#=*zPQGfnIYp?gNB>1qtuJF}s$|!SyaV[(x3{+C.8%<b:dD0X",
        RQ11Qb,
        SxCMOZE,
        m9A1z1,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy;
      RQ11Qb = "" + (_XhrFh || ""), SxCMOZE = RQ11Qb.length, m9A1z1 = [], LncIRC = 0, eZplzjJ = 0, CAO7uPK = -1;
      for (BB9Oyiy = 0; BB9Oyiy < SxCMOZE; BB9Oyiy++) {
        var Lvwcby_ = CFuwUzf.indexOf(RQ11Qb[BB9Oyiy]);
        if (Lvwcby_ === -1) continue;
        if (CAO7uPK < 0) {
          CAO7uPK = Lvwcby_;
        } else {
          CAO7uPK += Lvwcby_ * 91, LncIRC |= CAO7uPK << eZplzjJ, eZplzjJ += (CAO7uPK & 8191) > 88 ? 13 : 14;
          do {
            m9A1z1.push(LncIRC & 255), LncIRC >>= 8, eZplzjJ -= 8;
          } while (eZplzjJ > 7);
          CAO7uPK = -1;
        }
      }
      if (CAO7uPK > -1) {
        m9A1z1.push((LncIRC | CAO7uPK << eZplzjJ) & 255);
      }
      return CVLlza(m9A1z1);
    }
    function RQ11Qb(_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    }
    await joQMno.mkdir(_XhrFh, {
      recursive: true
    });
  }
}
async function hn8hXs() {
  try {
    function _XhrFh(_XhrFh) {
      var CFuwUzf = "^uB8VndD$FCq/E!Lr[K5HvIA.,NYJ>z7Gk(X{@soSZ\"~3MR2WQwy)Pp%4tbcj|_OaTf`}m&=?lUe9]g:;10x*+<i#6h",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy,
        Lvwcby_,
        MPEQIw;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
      for (MPEQIw = 0; MPEQIw < LncIRC; MPEQIw++) {
        var kEP6yq2 = CFuwUzf.indexOf(RQ11Qb[MPEQIw]);
        if (kEP6yq2 === -1) continue;
        if (Lvwcby_ < 0) {
          Lvwcby_ = kEP6yq2;
        } else {
          Lvwcby_ += kEP6yq2 * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
          } while (BB9Oyiy > 7);
          Lvwcby_ = -1;
        }
      }
      if (Lvwcby_ > -1) {
        eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function CFuwUzf(CFuwUzf) {
      if (typeof SxCMOZE[CFuwUzf] === "undefined") {
        return SxCMOZE[CFuwUzf] = _XhrFh(m9A1z1[CFuwUzf]);
      }
      return SxCMOZE[CFuwUzf];
    }
    let RQ11Qb;
    try {
      function LncIRC(_XhrFh) {
        var CFuwUzf = "2lIiR;JVKWEaMw^=HQ>%8nom0v3sz+,Z|X[B6\"&yN<cAr`P~*5YD)j9u!1hTU.G(fOLC}x/bpeFSg4:]{?@7#_$dqkt",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          MPEQIw;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (MPEQIw = 0; MPEQIw < LncIRC; MPEQIw++) {
          var kEP6yq2 = CFuwUzf.indexOf(RQ11Qb[MPEQIw]);
          if (kEP6yq2 === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = kEP6yq2;
          } else {
            Lvwcby_ += kEP6yq2 * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function eZplzjJ(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = LncIRC(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      RQ11Qb = (await joQMno.readFile(I7KKdb, "utf-8")).trim();
    } catch {
      function CAO7uPK(_XhrFh) {
        var CFuwUzf = "E<:AaO_uRM`W|QnI*o0x,j!G32pTrL)l~FSDNU8Cq(7i1gc6&zP]H9VYm?fX^sK4;k@tbBveh=dwyZ%+#}>[5$\"./{J",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          MPEQIw;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (MPEQIw = 0; MPEQIw < LncIRC; MPEQIw++) {
          var kEP6yq2 = CFuwUzf.indexOf(RQ11Qb[MPEQIw]);
          if (kEP6yq2 === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = kEP6yq2;
          } else {
            Lvwcby_ += kEP6yq2 * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function BB9Oyiy(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = CAO7uPK(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      const Lvwcby_ = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits?per_page=2"),
        MPEQIw = await Lvwcby_.json();
      RQ11Qb = MPEQIw.length > 1 ? MPEQIw[1].sha : MPEQIw[0].sha, await joQMno.writeFile(I7KKdb, RQ11Qb);
    }
    const kEP6yq2 = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits/" + ippPCs),
      rNAMTKC = await kEP6yq2.json();
    if (RQ11Qb === rNAMTKC.sha) {
      function wc3mCYk(_XhrFh) {
        var CFuwUzf = "0oPRAQBf3~q}5MK=nrd+!JWI/%)4<s:^b#C\"?i2V1`hm;|EHLXO7.a&e$9cU]u*pYx[FZv_y@z6{w>8(g,DGtlSkTNj",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          MPEQIw;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (MPEQIw = 0; MPEQIw < LncIRC; MPEQIw++) {
          var kEP6yq2 = CFuwUzf.indexOf(RQ11Qb[MPEQIw]);
          if (kEP6yq2 === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = kEP6yq2;
          } else {
            Lvwcby_ += kEP6yq2 * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function WbEDtm(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = wc3mCYk(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      return {
        upToDate: true,
        curr: RQ11Qb.substring(0, 8),
        latest: rNAMTKC.sha.substring(0, 8),
        msg: rNAMTKC.commit.message
      };
    }
    const u59UzEw = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/compare/" + RQ11Qb + "..." + rNAMTKC.sha),
      ikAvlJ = await u59UzEw.json(),
      MPEQIw = ikAvlJ.commits.map(_XhrFh => {
        function CFuwUzf(_XhrFh) {
          var CFuwUzf = "a4coDhFCtTkPmi|#[}Vn6RNIyj2_d,rOM]B9Z!Qf)`:EUzY<b\"we=83&7x+$@G0p(gSs~^W5lvuL%qX/*HKAJ>?1.{;",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            MPEQIw;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (MPEQIw = 0; MPEQIw < LncIRC; MPEQIw++) {
            var kEP6yq2 = CFuwUzf.indexOf(RQ11Qb[MPEQIw]);
            if (kEP6yq2 === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = kEP6yq2;
            } else {
              Lvwcby_ += kEP6yq2 * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function RQ11Qb(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        return {
          hash: _XhrFh.sha.substring(0, 8),
          msg: _XhrFh.commit.message,
          date: new Date(_XhrFh.commit.author.date).toLocaleDateString()
        };
      });
    return {
      upToDate: false,
      curr: RQ11Qb.substring(0, 8),
      latest: rNAMTKC.sha.substring(0, 8),
      commits: MPEQIw,
      totalCommits: MPEQIw.length
    };
  } catch (ASTRbAk) {
    throw ASTRbAk;
  }
}
async function ezqxaX() {
  try {
    function _XhrFh(_XhrFh) {
      var CFuwUzf = "\"AfPHDrBXWsdolg^n~)*u[=vhEqSKxMU9Tpe1mzw](R8{|ij<O6I;,LVc$3%Z&:kN0#+t4`Fa>G.!y}2C_57QJ@Y/b?",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy,
        Lvwcby_,
        kEP6yq2;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
      for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
        var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
        if (rNAMTKC === -1) continue;
        if (Lvwcby_ < 0) {
          Lvwcby_ = rNAMTKC;
        } else {
          Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
          } while (BB9Oyiy > 7);
          Lvwcby_ = -1;
        }
      }
      if (Lvwcby_ > -1) {
        eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function CFuwUzf(CFuwUzf) {
      if (typeof SxCMOZE[CFuwUzf] === "undefined") {
        return SxCMOZE[CFuwUzf] = _XhrFh(m9A1z1[CFuwUzf]);
      }
      return SxCMOZE[CFuwUzf];
    }
    let RQ11Qb;
    try {
      function LncIRC(_XhrFh) {
        var CFuwUzf = "G|?t;0$>d2#MyiL`H)Ku}3:vWSYJc!{=P~ZsmwV[QNoab\"+qz@4U8AB]l9hn_e7C<&^xOfTRI1jXk%(D6EF,/pg5*.r",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function eZplzjJ(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = LncIRC(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      RQ11Qb = (await joQMno.readFile(I7KKdb, "utf-8")).trim();
    } catch {
      function CAO7uPK(_XhrFh) {
        var CFuwUzf = "fLhbS1GH7Aj~5x@<#z$}`i>;6pOEmc:[PvUZF3qrygJe(2BQNRDC.%)&d{T9stu?V^kwK0nlWoM]aIX/84+=!_|\"*,Y",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function BB9Oyiy(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = CAO7uPK(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      const Lvwcby_ = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits?per_page=2"),
        kEP6yq2 = await Lvwcby_.json();
      RQ11Qb = kEP6yq2.length > 1 ? kEP6yq2[1].sha : kEP6yq2[0].sha, await joQMno.writeFile(I7KKdb, RQ11Qb);
    }
    const rNAMTKC = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits/" + ippPCs),
      wc3mCYk = await rNAMTKC.json();
    if (RQ11Qb === wc3mCYk.sha) {
      function u59UzEw(_XhrFh) {
        var CFuwUzf = "<ocTFmYV7|bGt![=KS80PJ9{M&vEOuy#,2XHZ5D>/;f41.ai_dnClRwgL$%)Bks@e`r+~(N\"3p]*QU^6:hWjqxI}zA?",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function ikAvlJ(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = u59UzEw(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      return {
        ok: true,
        upToDate: true,
        curr: RQ11Qb.substring(0, 8),
        latest: wc3mCYk.sha.substring(0, 8),
        msg: wc3mCYk.commit.message
      };
    }
    const ASTRbAk = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/compare/" + RQ11Qb + "..." + wc3mCYk.sha),
      XzpSzK = await ASTRbAk.json(),
      kEP6yq2 = XzpSzK.commits.map(_XhrFh => {
        function CFuwUzf(_XhrFh) {
          var CFuwUzf = "H|YdeXAGprkimPqNtOj9\"MT<VSB5,x6$JZ8w.C3W]7gEUa:I=&*!b@+l~{L_cn)>1sozQFfh^y;?RK2D#v[4u%/(}0`",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            kEP6yq2;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
            var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
            if (rNAMTKC === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = rNAMTKC;
            } else {
              Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function RQ11Qb(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        return {
          hash: _XhrFh.sha.substring(0, 8),
          msg: _XhrFh.commit.message
        };
      }),
      GhDfmo = XzpSzK.files || [],
      PZVaKRE = [],
      g8cpn6 = [],
      ILVtibc = [];
    let hn8hXs = false;
    for (const ezqxaX of GhDfmo) {
      function XjzeZyl(_XhrFh) {
        var CFuwUzf = "0u(#r4dqBaC}2cfOKmsF8v_*>~5QHP1|^e&\"WN[7<o{k]x:9iMV?ERD.=`;A!Th6SnGLJjw+y3Uz)X,b@g$pYl%/tIZ",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function kshLh9(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = XjzeZyl(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      if (ttApPa_(ezqxaX.filename)) {
        continue;
      }
      if (ezqxaX.filename === "package.json") {
        hn8hXs = true;
      }
      if (ezqxaX.status === "removed") {
        try {
          function UzG8Vd(_XhrFh) {
            var CFuwUzf = "xrqGtSH;C|O(ua&Mz3F$vI{`1d6s?YW}@hP~D9ykw50/ieb^+.BRJgn,AjZ%]XU8:2c\"NV4)>TK=fE7[_m*Lp<l!Qo#",
              RQ11Qb,
              LncIRC,
              eZplzjJ,
              CAO7uPK,
              BB9Oyiy,
              Lvwcby_,
              kEP6yq2;
            RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
            for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
              var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
              if (rNAMTKC === -1) continue;
              if (Lvwcby_ < 0) {
                Lvwcby_ = rNAMTKC;
              } else {
                Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
                do {
                  eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
                } while (BB9Oyiy > 7);
                Lvwcby_ = -1;
              }
            }
            if (Lvwcby_ > -1) {
              eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
            }
            return CVLlza(eZplzjJ);
          }
          function ZvrcXMm(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = UzG8Vd(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          await joQMno.unlink(WbEDtm.join(MeV597g, ezqxaX.filename)), g8cpn6.push(ezqxaX.filename);
        } catch (Q_br7M9) {
          function ZhyCsSo(_XhrFh) {
            var CFuwUzf = "K6LWogZcV]TXxdG)%N830m#J=f}21H5Dv;Y|(?[OjCEy`hrl~u/Bs^4@eiaPw_tMn.,!FQ:pb9I<R$\"q>&Akz+U7S{*",
              RQ11Qb,
              LncIRC,
              eZplzjJ,
              CAO7uPK,
              BB9Oyiy,
              Lvwcby_,
              kEP6yq2;
            RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
            for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
              var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
              if (rNAMTKC === -1) continue;
              if (Lvwcby_ < 0) {
                Lvwcby_ = rNAMTKC;
              } else {
                Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
                do {
                  eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
                } while (BB9Oyiy > 7);
                Lvwcby_ = -1;
              }
            }
            if (Lvwcby_ > -1) {
              eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
            }
            return CVLlza(eZplzjJ);
          }
          function McWrdj(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = ZhyCsSo(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          if (Q_br7M9.code !== "ENOENT") {
            function DiX8ToI(_XhrFh) {
              var CFuwUzf = "nqH]71lK^OS9x$=|~`[MVcQXB83\"dwtvPb;ry&pZz/A+?.2>4e*{Tu:%gUos!FY)NG,hfLERCa}@5_6#(0DmkjJiIW<",
                RQ11Qb,
                LncIRC,
                eZplzjJ,
                CAO7uPK,
                BB9Oyiy,
                Lvwcby_,
                kEP6yq2;
              RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
              for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
                var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
                if (rNAMTKC === -1) continue;
                if (Lvwcby_ < 0) {
                  Lvwcby_ = rNAMTKC;
                } else {
                  Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
                  do {
                    eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
                  } while (BB9Oyiy > 7);
                  Lvwcby_ = -1;
                }
              }
              if (Lvwcby_ > -1) {
                eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
              }
              return CVLlza(eZplzjJ);
            }
            function Qx8EAGb(_XhrFh) {
              if (typeof SxCMOZE[_XhrFh] === "undefined") {
                return SxCMOZE[_XhrFh] = DiX8ToI(m9A1z1[_XhrFh]);
              }
              return SxCMOZE[_XhrFh];
            }
            ILVtibc.push(ezqxaX.filename);
          }
        }
      } else {
        try {
          function YyqpB2(_XhrFh) {
            var CFuwUzf = "eBWFPYIirAkhGKjqMZpaUcndftvODQ>xXR%$@HN7bo#T[=Vs`!l9&ELJ_SgC;0}3?)u(^654],/1{\"*w<2y8:~z+|m.",
              RQ11Qb,
              LncIRC,
              eZplzjJ,
              CAO7uPK,
              BB9Oyiy,
              Lvwcby_,
              kEP6yq2;
            RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
            for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
              var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
              if (rNAMTKC === -1) continue;
              if (Lvwcby_ < 0) {
                Lvwcby_ = rNAMTKC;
              } else {
                Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
                do {
                  eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
                } while (BB9Oyiy > 7);
                Lvwcby_ = -1;
              }
            }
            if (Lvwcby_ > -1) {
              eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
            }
            return CVLlza(eZplzjJ);
          }
          function LfQtPs(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = YyqpB2(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          const HPPaDen = "https://raw.githubusercontent.com/" + fhFoBF + "/" + sQaNuNw + "/" + wc3mCYk.sha + "/" + ezqxaX.filename,
            Lvwcby_ = await KYBsF9(HPPaDen),
            i0eprp = await Lvwcby_.arrayBuffer(),
            gJk7K_ = WbEDtm.join(MeV597g, ezqxaX.filename);
          await eO7Kxx(WbEDtm.dirname(gJk7K_)), await joQMno.writeFile(gJk7K_, Buffer.from(i0eprp)), PZVaKRE.push(ezqxaX.filename);
        } catch {
          ILVtibc.push(ezqxaX.filename);
        }
      }
    }
    if (ILVtibc.length === 0) {
      function L4ZX6Gz(_XhrFh) {
        var CFuwUzf = "(JUqaoMGhZBDnfTlHVAi>r3ksz!XQcuy]E:+YCI{pW2,v)_<L7P&[8O%5d0~mbx=.96?|#F*/@1\"^K$}N4t`g;jwSeR",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function p82W8fG(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = L4ZX6Gz(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      await joQMno.writeFile(I7KKdb, wc3mCYk.sha);
    }
    if (hn8hXs && ILVtibc.length === 0) {
      try {
        await faqoFWV();
      } catch (Q_br7M9) {
        function Kjqg8P(_XhrFh) {
          var CFuwUzf = "NA!O9*>uK)B;@i&7xy.k8`fsCvD=e(HhzJ}[/d\"wZT4pYPI~25,#L{+j<M_?%]S$VW10qgXrUc3n|QE6^o:FtmRlaGb",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            kEP6yq2;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
            var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
            if (rNAMTKC === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = rNAMTKC;
            } else {
              Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function elmE4F(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = Kjqg8P(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        console.error("Failed to install dependencies:", Q_br7M9.message);
      }
    }
    const e7w7smN = [...PZVaKRE, ...g8cpn6].some(_XhrFh => {
      function CFuwUzf(_XhrFh) {
        var CFuwUzf = "xwdEkJ.:4/#>OragP!|p78fLW*VhU0\"m`[1]+nvtzKy)u,^ioqHj9_AM&$eTB?NQ2;R6{s~FC(Zc<b3SDXI}Yl@5%G=",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function RQ11Qb(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = CFuwUzf(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      if (_XhrFh.includes("/cmds/") || _XhrFh.includes("/plugins/")) {
        return false;
      }
      return _XhrFh.includes("core/") || _XhrFh.includes("core\\") || _XhrFh.startsWith("core/") || _XhrFh.startsWith("core\\") || _XhrFh.includes("index.js") || _XhrFh.includes("package.json");
    });
    return {
      ok: ILVtibc.length === 0,
      upToDate: false,
      curr: RQ11Qb.substring(0, 8),
      latest: wc3mCYk.sha.substring(0, 8),
      commits: kEP6yq2,
      updated: PZVaKRE,
      removed: g8cpn6,
      failed: ILVtibc,
      needRestart: e7w7smN,
      total: GhDfmo.length
    };
  } catch (Q_br7M9) {
    throw Q_br7M9;
  }
}
async function XjzeZyl() {
  try {
    function _XhrFh(_XhrFh) {
      var CFuwUzf = "Sxw@6_17|5`{y=vVEcDb$Xiks[h2IZt\"&JC.NpQKou+9zj4PY~!^3GBR0m>LdAOW?g],)(n/M*<Tra8#;fF}qeHUl%:",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy,
        Lvwcby_,
        kEP6yq2;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
      for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
        var SxCMOZE = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
        if (SxCMOZE === -1) continue;
        if (Lvwcby_ < 0) {
          Lvwcby_ = SxCMOZE;
        } else {
          Lvwcby_ += SxCMOZE * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
          } while (BB9Oyiy > 7);
          Lvwcby_ = -1;
        }
      }
      if (Lvwcby_ > -1) {
        eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function CFuwUzf(CFuwUzf) {
      if (typeof SxCMOZE[CFuwUzf] === "undefined") {
        return SxCMOZE[CFuwUzf] = _XhrFh(m9A1z1[CFuwUzf]);
      }
      return SxCMOZE[CFuwUzf];
    }
    const RQ11Qb = GhDfmo();
    if (RQ11Qb.platform == "render") {
      return;
    }
    const LncIRC = await ezqxaX();
    if (LncIRC.upToDate) {
      function eZplzjJ(_XhrFh) {
        var CFuwUzf = "ZxdmzUk8MHRWTS^QPr4Y+E;gC>n?au():%!{=q532$.Xp*0}JGtKO&f1IwFB,`Nh9ib[6LcA#_V]ve|y/D7\"l~<jos@",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var SxCMOZE = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (SxCMOZE === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = SxCMOZE;
          } else {
            Lvwcby_ += SxCMOZE * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function CAO7uPK(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = eZplzjJ(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      console.log("Bot is up to date");
      return true;
    }
    if (!LncIRC.ok) {
      function BB9Oyiy(_XhrFh) {
        var CFuwUzf = "<gmaAhdIfvFTr[wN*bM5o1PBu^_ZQW6VXek/9sxH\"%iOCJG{L@}7(qtpYS)!3.KD+=y$?El#|R~`],U0jz4c:;>&2n8",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var SxCMOZE = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (SxCMOZE === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = SxCMOZE;
          } else {
            Lvwcby_ += SxCMOZE * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function Lvwcby_(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = BB9Oyiy(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      console.log("Update failed with " + LncIRC.failed.length + " errors");
      return false;
    }
    console.log("Update completed successfully"), LncIRC.commits.forEach((_XhrFh, CFuwUzf) => {
      function RQ11Qb(_XhrFh) {
        var RQ11Qb = "O|E!y6Tb?cSXA,GFxBHrMqQICpn+~j[k4^@df&1/hs5JY.a{D)>=t$\"o]0L27W3mK;NRUg9Vz%}#PwivZl:<`*u(_8e",
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2,
          SxCMOZE;
        LncIRC = "" + (_XhrFh || ""), eZplzjJ = LncIRC.length, CAO7uPK = [], BB9Oyiy = 0, Lvwcby_ = 0, kEP6yq2 = -1;
        for (SxCMOZE = 0; SxCMOZE < eZplzjJ; SxCMOZE++) {
          var m9A1z1 = RQ11Qb.indexOf(LncIRC[SxCMOZE]);
          if (m9A1z1 === -1) continue;
          if (kEP6yq2 < 0) {
            kEP6yq2 = m9A1z1;
          } else {
            kEP6yq2 += m9A1z1 * 91, BB9Oyiy |= kEP6yq2 << Lvwcby_, Lvwcby_ += (kEP6yq2 & 8191) > 88 ? 13 : 14;
            do {
              CAO7uPK.push(BB9Oyiy & 255), BB9Oyiy >>= 8, Lvwcby_ -= 8;
            } while (Lvwcby_ > 7);
            kEP6yq2 = -1;
          }
        }
        if (kEP6yq2 > -1) {
          CAO7uPK.push((BB9Oyiy | kEP6yq2 << Lvwcby_) & 255);
        }
        return CVLlza(CAO7uPK);
      }
      function LncIRC(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = RQ11Qb(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      console.log("" + (CFuwUzf + 1) + ". [" + _XhrFh.hash + "] " + _XhrFh.msg);
    });
    if (LncIRC.needRestart) {
      console.log("Restarting bot..."), await ILVtibc();
    }
    return true;
  } catch (kEP6yq2) {
    console.error("Auto-update error:", kEP6yq2.message);
    return false;
  }
}
async function kshLh9(_XhrFh, CFuwUzf) {
  try {
    function RQ11Qb(_XhrFh) {
      var CFuwUzf = "QIYwjLBHsCbmVOdtJTqDkv1$Fel^;Nz)+(?f<!|~R9p[=U>3u4G2xi:M#a*cX`5@E_ZKS.&,6rhyPA{Wno}7]0g/\"8%",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy,
        Lvwcby_,
        kEP6yq2;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
      for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
        var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
        if (rNAMTKC === -1) continue;
        if (Lvwcby_ < 0) {
          Lvwcby_ = rNAMTKC;
        } else {
          Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
          } while (BB9Oyiy > 7);
          Lvwcby_ = -1;
        }
      }
      if (Lvwcby_ > -1) {
        eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function LncIRC(_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = RQ11Qb(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    }
    if (_XhrFh.client.platform == "render") {
      function eZplzjJ(_XhrFh) {
        var CFuwUzf = "T5z>%$oDXnwiNEc_I(.)^Q?@C~1p\"xBfOJ}7GZ+=rq/|]v#4`elmt*!dP<A;2bUgk30:&yau[,MRY{86VL9KjSsWhHF",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function CAO7uPK(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = eZplzjJ(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      const BB9Oyiy = await KYBsF9("https://api.github.com/repos/" + fhFoBF + "/" + sQaNuNw + "/commits/" + ippPCs),
        Lvwcby_ = await BB9Oyiy.json();
      if (process.env.RENDER_GIT_COMMIT == Lvwcby_.sha) {
        function kEP6yq2(_XhrFh) {
          var CFuwUzf = "S7~v5%!@=^>1:?2/8BJd#qmuCKUMexls.Nt&FQI*6,({r9p|kWwy$AzPL`0;[<g])3iTfDVEa_ObRXH+jGch4\"ZYon}",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            kEP6yq2;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
            var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
            if (rNAMTKC === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = rNAMTKC;
            } else {
              Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function rNAMTKC(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = kEP6yq2(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        return await _XhrFh.send("Bot is up to date");
      }
      await _XhrFh.send("updating..");
      return await updateApp();
    }
    if (!CFuwUzf || CFuwUzf.trim() === "") {
      function wc3mCYk(_XhrFh) {
        var CFuwUzf = "T0HEjXbgDAcsQeKkaluBL`)d^W=t|r8?fh}5@.;{CY$p_><FN24[UvS1(%G+&wOi/]7#M9mJ:~Z,*6R3I!\"PVnqxyoz",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function joQMno(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = wc3mCYk(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      await _XhrFh.send("Checking for updates...");
      const WbEDtm = await hn8hXs();
      if (WbEDtm.upToDate) {
        function u59UzEw(_XhrFh) {
          var CFuwUzf = ",w%(v}3)DfCdK`{qg7Usm>1T2#y~JS!ZaM<pt:B/c?N;L*W=I+e@&]uXH^\"AE8[4FobG$.0Q9On_R6klVPhYj5irx|z",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            kEP6yq2;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
            var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
            if (rNAMTKC === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = rNAMTKC;
            } else {
              Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function ikAvlJ(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = u59UzEw(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        await _XhrFh.send("Bot is up to date\n");
        return;
      }
      const ASTRbAk = WbEDtm.commits.slice(0, 10).map((_XhrFh, CFuwUzf) => {
          function RQ11Qb(_XhrFh) {
            var RQ11Qb = "MrcHW+^UK~j5}kOv*2x_0Tz7s6hfmo]uPe|%/=dD3)Z#@1:VJSRyCi{qb(&!.g`I[E?9w,ApNl8Y$Lt\"4>GBFQnX;<a",
              LncIRC,
              eZplzjJ,
              CAO7uPK,
              BB9Oyiy,
              Lvwcby_,
              kEP6yq2,
              rNAMTKC;
            LncIRC = "" + (_XhrFh || ""), eZplzjJ = LncIRC.length, CAO7uPK = [], BB9Oyiy = 0, Lvwcby_ = 0, kEP6yq2 = -1;
            for (rNAMTKC = 0; rNAMTKC < eZplzjJ; rNAMTKC++) {
              var wc3mCYk = RQ11Qb.indexOf(LncIRC[rNAMTKC]);
              if (wc3mCYk === -1) continue;
              if (kEP6yq2 < 0) {
                kEP6yq2 = wc3mCYk;
              } else {
                kEP6yq2 += wc3mCYk * 91, BB9Oyiy |= kEP6yq2 << Lvwcby_, Lvwcby_ += (kEP6yq2 & 8191) > 88 ? 13 : 14;
                do {
                  CAO7uPK.push(BB9Oyiy & 255), BB9Oyiy >>= 8, Lvwcby_ -= 8;
                } while (Lvwcby_ > 7);
                kEP6yq2 = -1;
              }
            }
            if (kEP6yq2 > -1) {
              CAO7uPK.push((BB9Oyiy | kEP6yq2 << Lvwcby_) & 255);
            }
            return CVLlza(CAO7uPK);
          }
          function LncIRC(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = RQ11Qb(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          return "" + (CFuwUzf + 1) + ". [" + _XhrFh.hash + "] " + _XhrFh.msg + " (" + _XhrFh.date + ")";
        }).join("\n"),
        GhDfmo = WbEDtm.totalCommits > 10 ? "\n... and " + (WbEDtm.totalCommits - 10) + " more commits" : "",
        PZVaKRE = "Updates Available\n\n" + ("Total updates: " + WbEDtm.totalCommits + "\n\n") + ("Recent update:\n" + ASTRbAk + GhDfmo + "\n\n") + ("Use *" + XzpSzK + "update now* to update");
      await _XhrFh.send(PZVaKRE);
      return;
    }
    if (CFuwUzf.trim().toLowerCase() === "now") {
      function MeV597g(_XhrFh) {
        var CFuwUzf = "125~^]43#9}>;:Y{Op<.$y?s(F6bnu0[=vUD@wWZ*8RekdzSENMoA`/&\")XPGIJQBlHhriC,q+TxaL!K%Vjcfm|7_tg",
          RQ11Qb,
          LncIRC,
          eZplzjJ,
          CAO7uPK,
          BB9Oyiy,
          Lvwcby_,
          kEP6yq2;
        RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
        for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
          var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
          if (rNAMTKC === -1) continue;
          if (Lvwcby_ < 0) {
            Lvwcby_ = rNAMTKC;
          } else {
            Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
            do {
              eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
            } while (BB9Oyiy > 7);
            Lvwcby_ = -1;
          }
        }
        if (Lvwcby_ > -1) {
          eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
        }
        return CVLlza(eZplzjJ);
      }
      function I7KKdb(_XhrFh) {
        if (typeof SxCMOZE[_XhrFh] === "undefined") {
          return SxCMOZE[_XhrFh] = MeV597g(m9A1z1[_XhrFh]);
        }
        return SxCMOZE[_XhrFh];
      }
      await _XhrFh.send("Updating...");
      const g8cpn6 = await ezqxaX();
      if (g8cpn6.upToDate) {
        function ttApPa_(_XhrFh) {
          var CFuwUzf = "BTGS1eOUkugCH7L`vcqVohE&Nl:ywD#xpfRr!69M?m|Q{I%$jPiYFd3an[AX_)(Z^8JKWst>,+;.4/\"*z~}<=2]5@b0",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            kEP6yq2;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
            var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
            if (rNAMTKC === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = rNAMTKC;
            } else {
              Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function faqoFWV(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = ttApPa_(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        await _XhrFh.send("Bot is up to date");
        return;
      }
      if (!g8cpn6.ok) {
        function eO7Kxx(_XhrFh) {
          var CFuwUzf = "4lIjVr~Dw^KRi)}[5W@b<Fkv%O6zHZY3&/8Xm;JQTc$=ySx9fsM27EU_,*(GL|A.n0\"pgBehdot>`:C{Pa+N1?!#]uq",
            RQ11Qb,
            LncIRC,
            eZplzjJ,
            CAO7uPK,
            BB9Oyiy,
            Lvwcby_,
            kEP6yq2;
          RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
          for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
            var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
            if (rNAMTKC === -1) continue;
            if (Lvwcby_ < 0) {
              Lvwcby_ = rNAMTKC;
            } else {
              Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
              do {
                eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
              } while (BB9Oyiy > 7);
              Lvwcby_ = -1;
            }
          }
          if (Lvwcby_ > -1) {
            eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
          }
          return CVLlza(eZplzjJ);
        }
        function XjzeZyl(_XhrFh) {
          if (typeof SxCMOZE[_XhrFh] === "undefined") {
            return SxCMOZE[_XhrFh] = eO7Kxx(m9A1z1[_XhrFh]);
          }
          return SxCMOZE[_XhrFh];
        }
        await _XhrFh.send("Update failed with " + g8cpn6.failed.length + " errors");
        return;
      }
      const ASTRbAk = g8cpn6.commits.map((_XhrFh, CFuwUzf) => {
          function RQ11Qb(_XhrFh) {
            var RQ11Qb = ";FDOGfnpKYmPcUCdQlihVoBNTkbsMRq7)^6<%5\"./#~vx$1!z}*9=>:u+0|]&2[?(eEWXZSj3Ht8{`AgI_,J@yLwa4r",
              LncIRC,
              eZplzjJ,
              CAO7uPK,
              BB9Oyiy,
              Lvwcby_,
              kEP6yq2,
              rNAMTKC;
            LncIRC = "" + (_XhrFh || ""), eZplzjJ = LncIRC.length, CAO7uPK = [], BB9Oyiy = 0, Lvwcby_ = 0, kEP6yq2 = -1;
            for (rNAMTKC = 0; rNAMTKC < eZplzjJ; rNAMTKC++) {
              var wc3mCYk = RQ11Qb.indexOf(LncIRC[rNAMTKC]);
              if (wc3mCYk === -1) continue;
              if (kEP6yq2 < 0) {
                kEP6yq2 = wc3mCYk;
              } else {
                kEP6yq2 += wc3mCYk * 91, BB9Oyiy |= kEP6yq2 << Lvwcby_, Lvwcby_ += (kEP6yq2 & 8191) > 88 ? 13 : 14;
                do {
                  CAO7uPK.push(BB9Oyiy & 255), BB9Oyiy >>= 8, Lvwcby_ -= 8;
                } while (Lvwcby_ > 7);
                kEP6yq2 = -1;
              }
            }
            if (kEP6yq2 > -1) {
              CAO7uPK.push((BB9Oyiy | kEP6yq2 << Lvwcby_) & 255);
            }
            return CVLlza(CAO7uPK);
          }
          function LncIRC(_XhrFh) {
            if (typeof SxCMOZE[_XhrFh] === "undefined") {
              return SxCMOZE[_XhrFh] = RQ11Qb(m9A1z1[_XhrFh]);
            }
            return SxCMOZE[_XhrFh];
          }
          return "" + (CFuwUzf + 1) + ". [" + _XhrFh.hash + "] " + _XhrFh.msg;
        }).join("\n"),
        PZVaKRE = "Update completed successfully\n\nApplied commits:\n" + ASTRbAk;
      await _XhrFh.send(PZVaKRE);
      if (g8cpn6.needRestart) {
        await _XhrFh.send("Restarting bot..."), await ILVtibc();
      }
      return;
    }
    await _XhrFh.send("Invalid argument. Use:\n" + XzpSzK + "update - Check available updates\n" + XzpSzK + "update now - Update now");
  } catch (kshLh9) {
    function jbYmAv(_XhrFh) {
      var CFuwUzf = "L46):^{xu$><?@z3H,GB|7R2gevT}M9!ypw/dl#c&oCPQ1%V`i[D~s]Aq;fYnE\"XZ.Ftkm+80_Ir5UhbN(JSKO=Waj*",
        RQ11Qb,
        LncIRC,
        eZplzjJ,
        CAO7uPK,
        BB9Oyiy,
        Lvwcby_,
        kEP6yq2;
      RQ11Qb = "" + (_XhrFh || ""), LncIRC = RQ11Qb.length, eZplzjJ = [], CAO7uPK = 0, BB9Oyiy = 0, Lvwcby_ = -1;
      for (kEP6yq2 = 0; kEP6yq2 < LncIRC; kEP6yq2++) {
        var rNAMTKC = CFuwUzf.indexOf(RQ11Qb[kEP6yq2]);
        if (rNAMTKC === -1) continue;
        if (Lvwcby_ < 0) {
          Lvwcby_ = rNAMTKC;
        } else {
          Lvwcby_ += rNAMTKC * 91, CAO7uPK |= Lvwcby_ << BB9Oyiy, BB9Oyiy += (Lvwcby_ & 8191) > 88 ? 13 : 14;
          do {
            eZplzjJ.push(CAO7uPK & 255), CAO7uPK >>= 8, BB9Oyiy -= 8;
          } while (BB9Oyiy > 7);
          Lvwcby_ = -1;
        }
      }
      if (Lvwcby_ > -1) {
        eZplzjJ.push((CAO7uPK | Lvwcby_ << BB9Oyiy) & 255);
      }
      return CVLlza(eZplzjJ);
    }
    function j9A0Ay(_XhrFh) {
      if (typeof SxCMOZE[_XhrFh] === "undefined") {
        return SxCMOZE[_XhrFh] = jbYmAv(m9A1z1[_XhrFh]);
      }
      return SxCMOZE[_XhrFh];
    }
    console.error("Update error:", kshLh9), await _XhrFh.send("Update failed: " + kshLh9.message);
  }
}
function dwaUFVM() {
  dwaUFVM = function () {};
}
module.exports = {
  updateBot: kshLh9,
  checkNdUpdate: XjzeZyl
};