var NVXj4g, wFrMuf, P71TOu, LHNx9B, ed_dUT7, kMXnZDh, ckL0qjf, iTEZeL;
const WoWSbh = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0xf, 0xd, 0xe, 0xdf, 0x5b, 0x1fff, 0x58, "slice", 0x5, 0x1f, 0xf5, 0x12, null, "db", 0xa, 0x4, 0x906, 0xb, 0x15, ".", !0x1, 0x14, 0x98a, 0x91e, 0x9c7, 0x13, 0x9, 0x3e8, void 0x0, !0x0, 0xb46, 0xb5d, 0x2000000, 0x4000000, 0x2, 0x3, 0x2710, 0xc3f, 0xbe7, 0xc9a, 0xca0, "@", 0xdbc, 0xe27, 0xe37, 0xdf4, 0x107f, 0x1312, 0x17, 0x1712, 0x1719, 0x1394, 0x63, 0x22, 0x1388, 0xb34, 0x1b, 0x18, 0x3c, 0x18cf, 0x28, 0x24, 0x1a, 0x16a9, 0x27, 0x1e3f, 0x400, 0x1f99, 0x1cb3, 0x64, 0x1e, 0x10, 0x20e1, 0x20eb, 0x211b, 0x2169, "id", 0x2335, 0x235e, 0x23ad, 0x214b, 0x2481, 0x2100, 0x252b, 0x257b, 0x25a4, 0x25b4, 0x25c1, 0x20cf, 0x20b7, 0x20a3, 0x2677];
function w2ZNyqu(NVXj4g) {
  var wFrMuf = "+pTd<Ce7FAY`]H%zk:lay\"E;O?9cv8G^@Ni/$Bbm0IJVQ{jwr.f(s&!U~WRnDZ3=4L#Ku*)>|Mg}2P[6q5_ho1xX,St",
    P71TOu,
    LHNx9B,
    ed_dUT7,
    kMXnZDh,
    ckL0qjf,
    iTEZeL,
    w2ZNyqu;
  P71TOu = "" + (NVXj4g || ""), LHNx9B = P71TOu.length, ed_dUT7 = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
  for (w2ZNyqu = 0; w2ZNyqu < LHNx9B; w2ZNyqu++) {
    var XaVti8v = wFrMuf.indexOf(P71TOu[w2ZNyqu]);
    if (XaVti8v === -1) continue;
    if (iTEZeL < 0) {
      iTEZeL = XaVti8v;
    } else {
      iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
      do {
        ed_dUT7.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
      } while (ckL0qjf > 7);
      iTEZeL = -1;
    }
  }
  if (iTEZeL > -1) {
    ed_dUT7.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
  }
  return JxBkJ7(ed_dUT7);
}
function XaVti8v(wFrMuf, P71TOu) {
  return w2ZNyqu(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
}
NVXj4g = ")ULIgO`:CF6!5kc4M8V<4>thrqrnPlV/Dvma]i{DJ<SW:U]L;Ie&>*iFjtf+89G2zr<Y7IGBErqr<@|?D{)j>imK@v2=_,W2%QaI~[JU`6Mp_?F5k4oemQ$83.HwSyBAhgRJeg$89!B}<%8\"jo&cB;pv!$}BV(@wup&r#~%R.]J,mRU!s8IqoxBa~YO5Q|Gz4Av>)Rjl9|p6a$bb9HYO2)sMR}=I<x;#(b^P5AaJ:~sCk]Ld>RDeJvf8u.VG,,hDn?Ig8bV<4zU]n^j6qAv2e@fwtEsh>dSbd$whDn?Ig8bn3`3`O!cMc=EJNA?B0t!s+G:u1y{r*HQy)Hb=q^)Hb=q^)79ipRWr_<:/&+q%&Vy3.x86(x:t{kvZpBW^QDg+E5]>o50l4Hb=q^)Hb=q^)Hb=q^)Byp9TTF(_+!vv0,}Hb=q^)Hb=q^)Hb=q_7yAsN;[{JD}G+WI$^N1=q^)Hb=q^)Hb=q^)Hb^QDg+E5]e@?+y^3tRW^)Hb=q^)Hb=q^)Hb=qTT2ICYWad$wfVyt=)42p#v!vv0,}Hb=q^)Hb=q^)Hb=qpBdwdMazz,ppOWB_TpS@g:51z@g:51z@g:51z@tfba|<o[,*SQabk_&$`XYb,}Hb=q^)Hb=q^)Hb=qij8u,Nh%z,[sJV9q)4X&*Ie1z@g:51z@g:51z@g:510RDD_&/+}}D+9I#::>eIGqA$5K^V4lHy+tt:51z@g:51z@g:IDYb,}Hb=q^)Hb&0=y)Hb=q^)Hb=q^)79ipRWr_<:/&+q%&Vy3.x86(x:t{kvZpBW88xg<uTAazu$[}...q^)Hb=q^)Hb=q^)Hb=q;lzF7+t{z4$:L4*=EDA&uR4R]&(}Hb=q^)Hb=q^)Hb=q^),VgcE6JEiue@?+y^3tRW^)Hb=q^)Hb=q^)Hb=qw^&uNNeC2o6{^V=9Vas(Xt<_P4(}Hb=q^)Hb=q^)ByRW^)Hb=q^)Hb].3y)Hb=q^)Hb=q^)79ipRWr_<:^sbvy^Vy3.x86(x:t{kvZpBW6jTfjZIY]m/3T4[U9qy)Hb=q^)Hb=q^)*st=ij8u,Nh%u$[}..V9j/xE_RS.a&(}Hb=q^)HbO$ONy)Hb=q^)Hb=q^)79ipRWr_<:^sbvy^Vy3.x86(x:t{kvZpBW6jTfjZIY]m/3T4[UU`glqE4N*F!ov}c1+0,}Hb=q^)Hb=qncIaCYHod$MR(0w4_7yAsN;[{Jc$Q{&H.7dwUfj@50H&QH{4y)Hb=q^)HbOS6(y)Hb=q^)Hb=q^)Vv:pDWr_<:tC=3Oh?BRcy)Hb=q^)Hb=q^)79^.m)**ecgl:I0LksPe\"~rnZcMcNCVi?dd$$?t9m:\"4E2L|lsV0_]H]|`wOWET2@Su$`]Or+9/)<W`.s)0VRc&OgIY:WX++9}/9q;%)|2b.{)K{e*:7$MN#9d;3?UvO.^/v6ad&51z@g:51z@g:51B&Kt~_V0WhW|&HHl9EvA|@LvP}<+ul6pS@g:51z@g:51z@g:C(Xd9}QQ,8Q6KE>L!hST&=OW[C#4s([SimQ5/ulU(HMn>E4N4F,<e[Q{8adcIaCYHod$MR$vSl\"4E2MmyPB|(ebtpq$qRY_Y8NK5#2`*G^7{RZsN}DB|I}K{V9Zv/tt:51z@g:51bKbf>y)Hb=q^)Hb=q^)79ipRWr_<:^sbvy^Vy3.x86(x:t{kvZpBW6jTf9Ftfba|<o[,*SQ;6KEmu>o;3z<c=.q^)Hb=q^)Hb=q|Ps(fu>op39MoQHq%}RZNN,otJWh#Uv7TT2ICYWad$wf8{E.E>[tt:51z@g:51b2tfc`yG\"jK@x2sR2:|jNk!iw!hF,aNKbmu`h3am)$]$?or[R~zor[R~zor[+dr)RD.5fY\"X!A?R.n?or[R~zor[R~zor[+dr)RD.55kBl`y,1+z@GR%S,9gN/oD}r+5o/PQQ5l_(Y]5l_[Nh1oR\"hkxVKNeC/Ciix=d<_2eP]VD*F\"<uI5P4B~x1hNXZeA?KuK`?<^8fTIKNBtljF/Qa2m0P?RO>h\"Ati|E/Qa2fdx]N.z3XQ1ro/Qa2E~P*pzLF4gEc.@x5K=e>/].0OAzgn*rlLsp~%09d@RP?}}:x#7m\"0E#fj\"H@%DOa)Zj#*SCg>]}#J~o!1w_vb1YAn%;+6h}zo2E#!SNeWR2~o!1w_vb1|=s?32|*,YFv81&ts?RCwWCcnk|*!S_mg=ut^|1/._zf62W0DF<[D)yX2|*},C*BZxQ6.)`^}{!h3$jg|L,a#F>.)`^}(.X1V0}gWXrBakfAoer9L3d_FNSH0k(JaDDZOYx(OA@>}8cL<wMD]a{t.hO\"bKT{%.bzb80_lj+2!YA+w>9:{I0d`(VHGH!VXgS|uOHIdz`P89q$T5M{pWd]uv1P_.,DV]:la+HG3JFdwSsSqcsLl3qL{XeC`5$;Gqi1@B?Cb$TWNIQ$T$s6;;GGAt]vH*Z.bQ0FN^C05:AVXmS+(_&7!Fe}(KCloTX3W4gG1_~+iV;,~v{Il_MIp\"o?DW(YzQXe]`1$s<#a;XGOB1+4XL|$z8;kdfRz0LLa1rXz8;kWf0#%.}69i*PjH0{8r;GAt/d/]t=2Q\"&U/86Gdr(=JQb@6bP^Oq8m2(aeDt!f2l]D:~A,pnc*SM%UChz06c}tdOBlqxK9Wu*{_T{=!v8SR7<a@65sR2:{#rc.0U0dKXX$tJJ#S$QEfkEFDI!f,/4Sz#eC8~QbI*u%/bSVnYH{Iv2^mL`1U$=)+D=^vm0`0h):MRLBv8m!`!0h):MRl?PjQ0h):MRr%na,Ov_=7fHnVaTYb6M\"aR}l(H$L.+Jf4_7IxS?IEFz]mRK%JDXS~B=#5WmFkdB}zN#+d=QAd@{u3RjlfDR[HQA72BMtqY3Rspr&TBV{Y7u^r[Jtr_Vk5{yP,`Jq.5v?s4/]I}dPKhg~K7ZmluN+IY%`X\"Nhh>J*+xP$O>k[lhg~Nx*dXc98P,`Jc|?hyNf<v+:HmoqcP,`J)S(kOnWIN,X!ta!/Y?coU*bb0jDgCNNAN6Bj:l*#UTt.~fJbpD,yjCa43hbV>EG}#y>60jj=!@;s3(b^G>nH}:dTpk;iGzHY{p<qAo\"09rA@>jTvai9_ItLE2~Pd&eW,OhyVB_Suh|*nckmIo(fJd;.63$2Ln(6!TtX(T<`@t{p&]3ZseC{#pQ;&9ON?HBT#C%Z~KgQ$hb~K.094yJ:})IHOt;kD8*1Qmgd0%MPm0e^G>OsD3W~T1W[J&*Rq[o=Dlq?{hUDoTUdJ3p~OVcsK<L23?{<jI8.)vAeaaO[?2P3UJGK5Rz,iT<l]ND^zg8+fq0ccdx9~je1H],+iD5JV8T@U_Tr>krrU}._p&HFr99HsFf.$W!FBR6eWJ5/4f)0$@>x(=5pfH>\"DLb{!8t?knVJpgow<$;<[G`.#QkiTCW@_De\"_WL1a@$;D%5J8ALl&{3,&|!#ume5l`ivR?*o(,mxLjYkL{6!Vl_%l@w;SHzcj`Nue*/\"7o5kq0N;*amwOu{g#B0s(m$lzEUwurGe3*.t)%d&_p*?Jh#uJH+p2ih<K50CqlS~NWr\"WNK6{e~+Bmx>W[Cq{Aq_3?+A;bNTw=?c1FIsSxvJ#rstpn8s,PohI>}1ql[n)VXwcu37txP;a88ai012%vkd/goQT[_5jid1c0g#:z%R[B2w_6p_qR0IFOc96m78|P8s,PUE<QV{}%U0**:QSqY{d1yna:X3Vuu4_uMKPc!DbkNLN{ubepOLYO@gdCB%1>u03CcH`[tqp4XY5zzSBu.S?4}5/pOik1a<&X!mX$rI*,e$rI*,e$rI*,e$H@D7pxrW66\">}p9a?z5O[[~+A;YUBwk](]nG3r+UA;r>Bw5NN*b,e$rI*,e$rI*,e$rI*,2Fxf]tgVWg91K/zQX7{`_fgIvWjFCw%$|U},ssvkODDN~jigkvgUS$CINYS9s~UmJ*,e$rI*,e$rI*,e$rIKykXP~&5)]4=zssYAr2%c97;BUXgC/kvvS`h;s|ga$Eac:yOw56;K)yj2N|XtO}V[Y$2E$mJ*,e$rI*,e$rI*,e$rIKykX9hOm>m~:?hI:GQIr_!4mh\"!w7.rI*,e$rI*,e$rI*,e$TXh*~$p7;UPFu^nV^d@@oW~I*\"~Fodn!&CTq?5vBG,)m+~t*cJ{80yjJ{80yjJ{80yjJMfst~XwvtQ_aWrbOBk/]o8jvrWur5Ye$rI*,e$rI*,e$rI*,ke)Gqf9IL`?VrI*,e$rI*,e$rIexg#MSW$f&ZU4^8zZU4^8zZU4^8zZU4^8=r21se:LgYSR1Y?}kh8!GuG*&gn=Na9,K;s!Fn(zpfXM{4^NnLHr)*eIBG1qU4^8zZU4^8zZU4^8zZU4^8YX7O7%)40Vxt0&e^7<4I!waqpZzn4@>>s~!3yd]TWd=H0L@L}!Mog]UJRV(9O88G8B><j=0?1F|mfYdqU4^8zZU4^8zZU4^8zZi`wO.+WlvvD4kJ@E`K@N#&t2![MkZ>6^DknBzU|1s<u%%YdqU4^8zZU4^8zZU4^8k9QlXj>&ZU4^8zZU4^8zZU4^8zZU4^8zZU4^8:+x~O)c4T2>2/Ci^QH,bdo)NbgV+U4^8zZU4^8zZU4^8zZU4^8zZU4^8YX7O7%)4lXcVC90/&BR2,tX4Yl^RGZ(_oFWK2ziiX:Uq<FEdaM`/R8@_%s*C+rucqR8w+cqR8w+cqR8w+cqR8w+cqR*g}n7l(PmR<DEu8bns~(r(av*LAf/EdP{wGF?G@xRYH=$e<ZR8LB34bYQliSFL*gk2tl\"2~CWF\"2~CWF\"2~CWF\"2~CWF\"2KTW\"5gXR`ss,tl\"2~CWF\"2~CWF\"2~CWF\"2!g{:Ap}$kCt/MyDl6ibI;pj]>$0^V5PMT+YWW0{|^}!\"qJhb\"6l=>%{~30H@)KEY`d&Z09p5K$P2%F!d;q8Or2%,PUyv{+jrBn%@C:yy&VW4Z+H^R.C3:h^2Hv9gXJ2R.C3:&#~evi8Jr2r{TCsiU}L=gKhYaO3GU7qkSVo*vLu6H=g~IVpFFOj*(uhx}>~d\"6!;m2w}GO`yL}irAG*|J]tBpc`itBpc`itBpc`ithng9lAB7`74+}T!E4+}T!E4+}T!E4+}T!EgOM7e{Bpc`itBpc`itBpc`itBpc`~~)^G>d?H3YuIOO`itBpc`itBpc`itBpc`itBp&8t{UM0./;f=Rs7fOiajRdvurTmL6=abx0RB$P25DT2:e{Bpc`itBpc`itBpc`it&?5c6tCZs07<!^%5,~WC:{Bpc`itBpc`itBpc`%9c8?n2v|p:{Bpc`itBpc`it+)c[gU4nhE}nDH8#}>6f]Y}>6f]Y}>6f]Y}AoXPUD>9]9uC\"O1LuC\"O1LuC\"O1LuC\"O1LjZ}7ri&KV74(+hawkK#NUb#APIV)AJJLuC\"O1LuC\"O1LuC\"O1LuC\"O4o<6U)je(E`&@lcSk8Dybc\"xNsV74(+hW89w`siE$a~Fet2D]dN=5uFmFCo_NM>6f]Y}>6f]Y}>6f]Y}p[>?k7%rQiQ9{4@,wTTvJ)$?$j^rTRK3m)lYJHzSk8Dybc\"xuAAF?[|=JLuC\"O1LuC\"O1LuC\"O1L3#<E:M_a~F9t1?7w/C\"O1LuC\"O1LuC\"Oh929MK4T!JW;gB27\"B^7.x{EVVdS/8HU1u?ch_;ZX:1P]S7wsenyWig_avK6i9?){PuDw:{P/!8wI\"8m`,^TJ:i)ah?5C]zD<F66t=hJ|gIQ6tDB8wI\"8m`,^TJ:i)ah?5Ckcs:Aox9t2DK8Dy9r,gB%iQ5~&{2_PlMc;5~&{2gEK,Zt]h[>1lBA|+|nE,5=/3jVFp1SrXVt8H/V(Fm!AavL/UI<DGs)lz\"Y:HS%a8vwPpl49|8k@$Ypk(>U=pl49|8k@$(!N)6f)]:]j)LDkm^z<8~)PMZf@{i)pOZ?}FtJA1dR0Z<<sP^>+_Q8]OzDPru$Ge}+Yu(sPVq+8z}FP9x$(sPVqyu!4z(H|N$o$m2:5wI}:8}.CD$094Am!hIe7!A:ps*qmwDFpOIl5TDFs%_hl\"!EmF\"u+$2Fs%_hl\"!EuAjtiaty|yD0#nVquvF/i&n|nn}D4+:)W6DW*,D.&Er)2=R$(sPVqJirlE(H|N$o$m2:5wI}:+rGCL?5MpF!;(FXf:aQL1)GCJ,i>=jA&s~<UTSEynsDc_`TD,%81TSEynsDc_,>36ua6fpfm6=VD5*Q+sG6Uq^ac{je}H_,U<6C&da1K#4aHZ&mU}=;ES^O4wzAKs,)TK:O?3%n)h*b1$1FQ;;JvO?3%n;aQBb6#\"zv\";.G39uso+t6vf~gl)Wd%#Pib^0q;*n:477_&BO15duPBMJsr#f&C~Ap<FN*53G\"a*MeC}W[`Y<E^U__O^lZseCkm0]du,{z!9`@^[7?7jadyUGD4AeLqjf=<w(;M^!mpO3i|Aoh0#Bm2&_fTuYklbFi,xOFqivPVq+X_]tBpc`itBpc`itBpc`itBpc`itBpc`?9B74ErGcL<wMDs0vWvP&)K*}:3sZ]?8[E5+c`itBpc`itBpc`itBpc`itBpc`itBpc`M&FeKrS;=fa(I+nC:{Bpc`itBpc`itBpc`itBpc`itBpc`\":ugN!PM23N|<hn/Op5+c`itBpc`itBpc`itBpc`itBpc`itBpc`CL[v[WwpmL6=abx0RBqA9JA1|p:{Bpc`itBpc`itBpc`itBpc`itBpc`itbj)?z9B7$Qy+}T!E4+}T!E4+}T!E4+}T!E4+}T!EzWWC:{Bpc`itBpc`itBpc`itBpc`itbj@O_%h8=E|]XRm{CZs07<!^%5,~WC:{Bpc`itBpc`itBpc`itBpc`itkqm?$(Fe1MlT[]0{w/iO_%hCKEgO=C4?un@`OzDPru$GcLDMDh9/6ihF@>zWWC:{Bpc`itBpc`itBpc`itBp<!M6_iO!;s&K|Aa7vj_TAjU7qKv\"llQWT\"~JP$=K,FsVCw]y<T{)AW*6U\"8u2>o(jQ{}i>QXn490&jq;Fk3#8|E)K$Q/jj5KDhnhej,[!G%p(lReM`RR}!(8*Q%dQf0w1gI=;>!cKd*U4NjNs~u9;*w:J$uK)[YI<{F5U*w,BUJlR8W:WkpX</GWBTNro!6Hcb3aYg;op9o4RW]a|ub|?w;^2<lrol<{{m|cXBO_L8?;^h*E~iuQ,{Nlx2>Y.<xk(?k+1Yg;op9o4RPyPEDudn+/57YuhYifiWn6ki&z*gI5>_1xp6)3]t$I/ZwU+Y;GU\"G/5Vo{FAgD{?~}dh)b[f|>u:G4$F;~hPpYqC|eaHW;rz//CH|oJf\"`_F)dOV>|_}.ASz5xz&E5#C9sp|<[`*V6#W[mYYd4`<eUc@Gk`$zrAN[~Tv.Wr(dK@:*pa2:9#x.7Bw9ONP54xBaW&rz`bN]]Cssjl/VFAN6?)(b^RP+S$Stn;2c>BaT=r3pkb`Pib^0q#O=Cc9^tffJrA>ErGcL<wMDs0eX+X^D;2c>Ba7ZI7OzDPru$G9ybsTZo0N]dP=GWK@12,OcyjU[/qa2Ubzp^>B!?zDP<z=I>,$_aqfX)^:>^S,I_af`X?5*\"`1$+30eeRlzJFPeO.N~fYXlIj7i4%/8w.Ngsm&kq1WA>4_}Fp+b*5Xk?P\"R8N|fcXs9gL_op}PDe#e?ia{[|.1bG<@6D/CycX1Pj7@[l>Ty)#e3^{uqONlaCf70rS%a8vwPpRF6.ScG}rCw(;M^!mpQluMyhy0bW:[q*bGQ3&orv.0K@L|H&VLOQN<D/d@d_(dK@:*pa2:PW[.Z/)(OAb1&:N=>.L<h//9d@U)+WWx6T#1zaryIgL|9=0V*:+LEjHIu@TSAEvw@ir:|9=0V*:+LEjHIu9/S>uh_((*Vh[d^MIp0+C.((*Vh[z?.LGPHsB>5w\"*{U(bB2.~9hH<.o]RJ`q(Pz9htY}d$;.04$0l?\"]q)99U8kV^iw;;3F4}L]B>zD,!(Cr/|JQm4~d{(Z)uI!8|;;60RHQ]bxXx2([jI(Sb);,>mgO_10s[$,({E2p!agHpZ|5s}LConXDwfg;J_<Gs1Ln88M,ezRdIRb$94A?t=~dJV;28>fThIXn@<Lh`[6e7;X|74GF]j.WtI>q7=0P/yOnJ~,YuF]j.WtI>q7I3VJ(XpFva[$`w(Sn=jxWXLxWe8PivP^>+}R#Js7>+Yxwp_X>2IX8*v3T85^5.r+)OIXXA+;d8ZRl<LueGTwH*O3LC(r7^Mc#?ZR>W8!/WI@?b+$<*1TFoQEC(7)^/f6lQ[tr#oQEC(t?Ll~\">\"n#2wo6VFO%iDoXw$f}0/m6/Z)u|sVknTho+.xs[O{YYdXJj5TT6>/131<]NyYzCH/ZRh<iDdM8>ugHg;c[c>xFNx]t:9`H#I+.usP1.bUr{/dWO7KdOF6<7#U#;,a|XXwi<es|12TL}X.(I$9W6(vPc>BaGn3sbZ]Fd+@_U!7si[vGcLcR~h~v@z}@?9dBx(OA@>h8P33sp=xIykrDJ]>QdYy!sW4;4{o~b9l!eWL$:(6po{S`T7>shGeG28Z8s|D~|ooPfO_F^X5,|RZ@]99Tz]sq[;idGNwsT?+sQ=jg%R~`c<9T}Rh/5z4UhWp,?jKjMsN{&r6IxJZjIrndfX&O]+r4jM&hyeT)^aNf)w;}$<)w;}$<)w;}$<)8{*6u4wvI]g;rxvF)D<+?DCT_]>g[n1_tjIV+;Rm}$<)w;}$<)w;}$<)w;7Wwf|J+C1Ha(n!lWoVQ)E?!bvtN.F.(s#Xy!v#+<(Q|JZZG(1k>QT?]q1:!aRR3(&kJlZ\"xq/u^[3RlGH3yCk?#W2oLzN@~mHzN@~mHzN@~m[l,:g6kxS:&C#q4%CJu29m#Ex@|hO#YnPC:Wf)w;}$<)w;}$<)w;hf)w;}$<)w;}$<)w;}$<)8{*6u4wvI]g;GIC@]WIsi)8{y6R)3?Nbp9kp/[5(~ET:w;}$<)w;}$<)w;}$<)++TwZ<HzN|\"l{PzlT?]q7<v[RRFe{(9Q<?}Vd)bmIE3:w;}$<)w;}$<)w;*ed<me4y=:5$s:ilo$;*Rm}$<)w;}$<)w;}$$g&n@q?7#EP+qO>&hue>IrX(K,bywC51oOB7B]DHH3uQ%DttE7qLL!{~Y=7Ehg&b$v]iVpDMdeO~5a6qf>CR2yQk#h+Pb!og&x4pI>|!;XOkpP@0uuDs9}}Zh#*(sDm2*HM`KZ/]3C<o>dCm)wd:79=#b*(pF[!y[3kt;2aAS}6#4>;JhK%[6q@]wArAyFhg;U1YFXT]cOUUF@D~#JwXT]cO:lT]}t,&seoegxQ+Tdm|Rn8h]99TXYWm=D,cp?1)sEA4y\">gS`@Dn{/_v_2JF.z&NHrxFjR0nS(gTH&$C<s/8!v:qR$n:dNI=c*|5,Wn>O,U~9Df%kH$+E4/NRwwr`FO,U~UKJDvwLc{,<jG$*:iN\"XK*BdBpe5@`N\"XK*B\"%|;pr/9;S{+w>?7i{uR<ZImkzuo~0c|]C4*=1]_u<f\"~RU#c!9Jv]#vbP%*>?4W`:p{Fy#v0@EST&z3SgD=R[_%=]j<D=a6gQ_VAvAh3td6~$t+KsF*18Qv}*W*DCj5Z2h=sp~DYaWkK;8&hXXdf_OIm7hw<|sjh1JdS[v)vN%4#XM{![6rWAkF9e,ZaSh^;n1_jXdp6.C8zEUB1z7rlRsh9liLA3^%5+ju{,f1dOAG>IHA:6.PDs0#$@~;zyP[59Tz&,#DKMW6A8@.p&ZGV/wlUnnfvM\"D(Q13[tXZa/?&BiY131OK|qnCtdY(9y_ZNRjdP&iU?/x4S,nf7([0n^8]}Fc[h8P33spw/}FcjvDHY9.fq8]}Fj_.w|R}=J.Hm,nb^@>+KP^j&j$}5`176d^I42$UP^j&wg6Z:uCw59+P^j&j$}55m{lg6pLy$uL8bOPZXdXg{x{PFz5F}wT7RkP2XQ.3Z=18_I;Wu$PVqma7){!E![#e`@WPwI}:WtkBKUlTJApgjOjH0fNR0j44x0nwNLxBDRUib1ElTteRjRAGuuq6ZLXyJIIu4HS0izCpcG6UIt3IGxHKpeRXQLOkdM1IGncWx0VdYMqZVpyTAZG7orHDsYEtqbXUhN47o2l2UadSniWlw4kjgenstaSO0mCIjOz9scPtfzGCRQTqpzOBA3kVW6e";
function aQaqVPJ() {
  var NVXj4g = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    wFrMuf,
    P71TOu,
    LHNx9B;
  wFrMuf = void 0x0, P71TOu = [];
  try {
    wFrMuf = Object, P71TOu.push("".__proto__.constructor.name);
  } catch (e) {}
  H5Mqgy: for (LHNx9B = 0; LHNx9B < NVXj4g.length; LHNx9B++) try {
    var ed_dUT7;
    wFrMuf = NVXj4g[LHNx9B]();
    for (ed_dUT7 = 0; ed_dUT7 < P71TOu.length; ed_dUT7++) if (typeof wFrMuf[P71TOu[ed_dUT7]] === "undefined") continue H5Mqgy;
    return wFrMuf;
  } catch (e) {}
  return wFrMuf || this;
}
wFrMuf = aQaqVPJ() || {}, P71TOu = wFrMuf.TextDecoder, LHNx9B = wFrMuf.Uint8Array, ed_dUT7 = wFrMuf.Buffer, kMXnZDh = wFrMuf.String || String, ckL0qjf = wFrMuf.Array || Array, iTEZeL = function () {
  var NVXj4g = new ckL0qjf(0x80),
    wFrMuf,
    P71TOu;
  wFrMuf = kMXnZDh.fromCodePoint || kMXnZDh.fromCharCode, P71TOu = [];
  return function (LHNx9B) {
    var ed_dUT7, ckL0qjf, iTEZeL, w2ZNyqu;
    ckL0qjf = void 0x0, iTEZeL = LHNx9B.length, P71TOu.length = 0;
    for (w2ZNyqu = 0; w2ZNyqu < iTEZeL;) {
      ckL0qjf = LHNx9B[w2ZNyqu++], ckL0qjf <= 0x7f ? ed_dUT7 = ckL0qjf : ckL0qjf <= 223 ? ed_dUT7 = (ckL0qjf & 31) << 6 | LHNx9B[w2ZNyqu++] & 63 : ckL0qjf <= 0xef ? ed_dUT7 = (ckL0qjf & 15) << 12 | (LHNx9B[w2ZNyqu++] & 63) << 6 | LHNx9B[w2ZNyqu++] & 63 : kMXnZDh.fromCodePoint ? ed_dUT7 = (ckL0qjf & 7) << 18 | (LHNx9B[w2ZNyqu++] & 63) << 12 | (LHNx9B[w2ZNyqu++] & 63) << 6 | LHNx9B[w2ZNyqu++] & 63 : (ed_dUT7 = 63, w2ZNyqu += 3), P71TOu.push(NVXj4g[ed_dUT7] || (NVXj4g[ed_dUT7] = wFrMuf(ed_dUT7)));
    }
    return P71TOu.join("");
  };
}();
function JxBkJ7(NVXj4g) {
  return typeof P71TOu !== "undefined" && P71TOu ? new P71TOu().decode(new LHNx9B(NVXj4g)) : typeof ed_dUT7 !== "undefined" && ed_dUT7 ? ed_dUT7.from(NVXj4g).toString("utf-8") : iTEZeL(NVXj4g);
}
function M4nCwO(NVXj4g, wFrMuf, P71TOu) {
  switch (NVXj4g) {
    case "TzN1MgM":
      return wFrMuf * P71TOu;
  }
}
function DrPs81() {}
function rAdH8fN() {}
const b3r0Db = require("sqlite3"),
  {
    open: VUCWFo
  } = require("sqlite"),
  wZtCb2 = require("path"),
  AgKm9Kp = require("chalk"),
  {
    normalizeJid: XoAN3A,
    isPerson: J6dMFyr,
    senderJids: U0wei2,
    displayName: EGbEex
  } = require("./names");
class cjWjym {
  static async ["createSchema"](wFrMuf) {
    function P71TOu(wFrMuf) {
      var P71TOu = "1b@WO0(&F>wqyd47*,Joe!:n.al=p_CIE`^9jHQ8c%P/;}{htU|DRZgMTv[+BV$<53KxfX2Y]?SzuA#LsNkri~mG6\")",
        LHNx9B,
        NVXj4g,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), NVXj4g = LHNx9B.length, ed_dUT7 = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < NVXj4g; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            ed_dUT7.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        ed_dUT7.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(ed_dUT7);
    }
    function LHNx9B(wFrMuf, LHNx9B) {
      return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
    }
    await wFrMuf.exec("PRAGMA journal_mode = WAL"), await wFrMuf.exec("PRAGMA synchronous = NORMAL"), await wFrMuf.exec("\n            CREATE TABLE IF NOT EXISTS messages (\n                id TEXT,\n                remoteJid TEXT,\n                message TEXT,\n                timestamp INTEGER,\n                pushName TEXT,\n                participant TEXT,\n                messageType TEXT,\n                PRIMARY KEY (id, remoteJid)\n            )\n        "), await wFrMuf.exec("\n            CREATE TABLE IF NOT EXISTS push_names (\n                jid TEXT PRIMARY KEY,\n                push_name TEXT,\n                last_updated INTEGER\n            )\n        "), await wFrMuf.exec("\n            CREATE INDEX IF NOT EXISTS idx_remoteJid \n            ON messages (remoteJid)\n        "), await wFrMuf.exec("\n            CREATE INDEX IF NOT EXISTS idx_remoteJid_timestamp \n            ON messages (remoteJid, timestamp DESC)\n        "), await wFrMuf.exec("\n            UPDATE messages\n            SET participant = json_extract(CASE WHEN json_valid(message) THEN message ELSE '{}' END, '$.key.participant')\n            WHERE participant IS NULL\n              AND json_type(CASE WHEN json_valid(message) THEN message ELSE '{}' END, '$.key.participant') = 'text'\n        "), await wFrMuf.exec("\n            CREATE INDEX IF NOT EXISTS idx_participant_timestamp\n            ON messages (participant, timestamp DESC)\n        ");
  }
  static async ["optimizeDatabase"](wFrMuf) {
    function P71TOu(wFrMuf) {
      var P71TOu = "_[YETeBMk<&~?:/p6@}b)=5;aWqRdDxs%2znHrwhfjFt\"cGgQy*9I8]KJuPS1>.AlXU0`ZC{N#V(3,v!7$i4L^+|Omo",
        LHNx9B,
        NVXj4g,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), NVXj4g = LHNx9B.length, ed_dUT7 = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < NVXj4g; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            ed_dUT7.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        ed_dUT7.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(ed_dUT7);
    }
    function LHNx9B(wFrMuf, LHNx9B) {
      return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
    }
    await wFrMuf.exec("\n            PRAGMA optimize\n            PRAGMA wal_checkpoint(TRUNCATE)\n        ");
  }
}
class xdcSnnM {
  constructor(wFrMuf) {
    function P71TOu(wFrMuf) {
      var P71TOu = "UP/SQg4Wb[Hap]yYwu`?TB#5r%lZN=;_2R&kmA<I8n@xJ~C09s>hF*^V,v7odLzOD.3c!f$e+i6\"KXj1q{}MtG():|E",
        LHNx9B,
        NVXj4g,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), NVXj4g = LHNx9B.length, ed_dUT7 = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < NVXj4g; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            ed_dUT7.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        ed_dUT7.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(ed_dUT7);
    }
    function LHNx9B(wFrMuf, LHNx9B) {
      return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
    }
    this.logger = wFrMuf, this.db = null, this.queueProcessor = null, this.processedMessages = new Set(), this.nameCache = new Map(), this.nameVersion = 0, this.nameAliases = new Map(), this.socket = null;
  }
  async ["initialize"]() {
    try {
      function wFrMuf(wFrMuf) {
        var P71TOu = "C_e~%sIaDFy>Rmz6?1PvU7T.$EcfMn`*!\"{WB;|/K:80[]N9)+A2tu#g&Z}pk4GO=d3o5wXSijH^b,h(lYQJ@Lx<qVr",
          LHNx9B,
          ed_dUT7,
          NVXj4g,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, NVXj4g = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              NVXj4g.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
            } while (ckL0qjf > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          NVXj4g.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
        }
        return JxBkJ7(NVXj4g);
      }
      function P71TOu(P71TOu, LHNx9B) {
        return wFrMuf(NVXj4g.slice(P71TOu, P71TOu + LHNx9B));
      }
      this.db = await VUCWFo({
        filename: wZtCb2.join(__dirname, "..", "store", "database.db"),
        driver: b3r0Db.Database
      }), await cjWjym.createSchema(this.db), this.queueProcessor = new SzMiSy(this.db), console.log(AgKm9Kp.green("."));
    } catch (error) {
      function LHNx9B(wFrMuf) {
        var P71TOu = "{DZTz@cCL]WNQs9gMeiOt&G,PalrvjI(/ydF>$XR=:q^Kh?7Sn\".)okmwH3Ux_[+1V*f6<4JA0B|2`up}8;5bY~!E%#",
          LHNx9B,
          ed_dUT7,
          NVXj4g,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, NVXj4g = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              NVXj4g.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
            } while (ckL0qjf > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          NVXj4g.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
        }
        return JxBkJ7(NVXj4g);
      }
      function ed_dUT7(wFrMuf, P71TOu) {
        return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      console.error(AgKm9Kp.red("Error initializing SQLite store:", error));
      throw error;
    }
  }
  async ["writeMessage"](wFrMuf) {
    function P71TOu(wFrMuf) {
      var P71TOu = "t1iqDWZ,k&T~8$*b@G!Vur\"B.6%dIzCe]}?E^(XOSpUnj32vFwY{a#gs>y+5QKLA<[J4N|P`)=M;H0f:_lcRo7m9hx/",
        LHNx9B,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu,
        aQaqVPJ;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
      for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
        var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
        if (M4nCwO === -1) continue;
        if (w2ZNyqu < 0) {
          w2ZNyqu = M4nCwO;
        } else {
          w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
          do {
            kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
          } while (iTEZeL > 7);
          w2ZNyqu = -1;
        }
      }
      if (w2ZNyqu > -1) {
        kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
      }
      return JxBkJ7(kMXnZDh);
    }
    function LHNx9B(wFrMuf, LHNx9B) {
      return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
    }
    const ed_dUT7 = "" + wFrMuf.key.id + "_" + wFrMuf.key.remoteJid;
    if (this.processedMessages.has(ed_dUT7)) {
      function kMXnZDh(wFrMuf) {
        var P71TOu = "nuVM~0EQ=ryIWCx+gL9Y@#Di}/.k`GS;KoO|>c6!_:A[,j$qF{(\"PwpU<Z)?7*m3vs5N2THhf^&abtJX8]z4Bed1l%R",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function ckL0qjf(wFrMuf, P71TOu) {
        return kMXnZDh(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      function iTEZeL() {
        var wFrMuf = function (wFrMuf) {
            var LHNx9B = [];
            if (wFrMuf === 1 || wFrMuf >= 4) P71TOu(LHNx9B, [], wFrMuf, 0);
            return LHNx9B;
          },
          P71TOu,
          LHNx9B,
          ed_dUT7;
        P71TOu = function (wFrMuf, kMXnZDh, ckL0qjf, iTEZeL) {
          var w2ZNyqu;
          for (w2ZNyqu = iTEZeL; w2ZNyqu < ckL0qjf; w2ZNyqu++) {
            var aQaqVPJ;
            if (kMXnZDh.length !== w2ZNyqu) return;
            for (aQaqVPJ = 0; aQaqVPJ < ckL0qjf; aQaqVPJ++) if (ed_dUT7(kMXnZDh, [w2ZNyqu, aQaqVPJ])) {
              kMXnZDh.push([w2ZNyqu, aQaqVPJ]), P71TOu(wFrMuf, kMXnZDh, ckL0qjf, w2ZNyqu + 1);
              if (kMXnZDh.length === ckL0qjf) wFrMuf.push(LHNx9B(kMXnZDh));
              kMXnZDh.pop();
            }
          }
        }, LHNx9B = function (wFrMuf) {
          var P71TOu = [],
            LHNx9B,
            ed_dUT7;
          LHNx9B = wFrMuf.length;
          for (ed_dUT7 = 0; ed_dUT7 < LHNx9B; ed_dUT7++) {
            var kMXnZDh;
            P71TOu[ed_dUT7] = "";
            for (kMXnZDh = 0; kMXnZDh < LHNx9B; kMXnZDh++) P71TOu[ed_dUT7] += wFrMuf[ed_dUT7][1] === kMXnZDh ? "Q" : ".";
          }
          return P71TOu;
        }, ed_dUT7 = function (wFrMuf, P71TOu) {
          var LHNx9B = wFrMuf.length,
            ed_dUT7;
          for (ed_dUT7 = 0; ed_dUT7 < LHNx9B; ed_dUT7++) {
            if (wFrMuf[ed_dUT7][0] === P71TOu[0] || wFrMuf[ed_dUT7][1] === P71TOu[1]) return false;
            if (Math.abs((wFrMuf[ed_dUT7][0] - P71TOu[0]) / (wFrMuf[ed_dUT7][1] - P71TOu[1])) === 1) return false;
          }
          return true;
        }, console.log(wFrMuf);
      }
      return;
    }
    const w2ZNyqu = this.sanitizeForJson(wFrMuf),
      aQaqVPJ = this._rememberAliases(U0wei2(w2ZNyqu)),
      M4nCwO = EGbEex(wFrMuf.pushName),
      rAdH8fN = Number(wFrMuf.messageTimestamp?.low ?? wFrMuf.messageTimestamp);
    if (M4nCwO) {
      for (const b3r0Db of aQaqVPJ) {
        function VUCWFo(wFrMuf) {
          var P71TOu = "!1>&k9PCfKW)rbM/]_#Jzme.IHqs,@x[*UB\"noj$^aQ?(D`pdOL8G|Viw}g~AS4;t2YuN<6=ET{clvh%3RF:+Z07y5X",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function wZtCb2(wFrMuf, P71TOu) {
          return VUCWFo(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        this._cacheName(b3r0Db, M4nCwO, Number.isFinite(rAdH8fN) ? rAdH8fN : Date.now() / 1000);
      }
    }
    this.queueProcessor.addToQueue(w2ZNyqu), this.processedMessages.add(ed_dUT7);
    if (this.processedMessages.size > 10000) {
      function AgKm9Kp(wFrMuf) {
        var P71TOu = "@k)9Vo%Lwx*cKiN5Rd]t&ae`^!s;8#ZJhS(IfA=UQE$6l4zWmyD{Pg2,|1:FB<Mq}_Hnp\"YGvX?7/r.0bCOTj+[3u~>",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function XoAN3A(wFrMuf, P71TOu) {
        return AgKm9Kp(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      this.processedMessages.clear();
    }
    for (const b3r0Db of aQaqVPJ) if (M4nCwO) {
      function J6dMFyr(wFrMuf) {
        var P71TOu = "SdzG0LHs(h=6m:QTb4_O${J[#VMX;8yncB9?}|p~kv]Z\"Cat%DqU)RI<ijf,5&rlKY+^3w`*!NP2guo/x>e.FW@EA17",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function cjWjym(wFrMuf, P71TOu) {
        return J6dMFyr(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      this.queueProcessor.addPushNameToQueue(b3r0Db, this.nameCache.get(b3r0Db)?.name || M4nCwO);
    }
  }
  ["sanitizeForJson"](wFrMuf) {
    function P71TOu(wFrMuf) {
      var P71TOu = "Eeq(J\"HYly*:cTFuP_`ni|k)MGNO2wv$/XR<W]tV0B?g=~K[!9.,#65ahfb48ILC+xomA{}Qrpj>sSDd&7z%31;U^@Z",
        LHNx9B,
        ed_dUT7,
        NVXj4g,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, NVXj4g = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            NVXj4g.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        NVXj4g.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(NVXj4g);
    }
    function LHNx9B(wFrMuf, LHNx9B) {
      return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
    }
    const ed_dUT7 = new WeakSet();
    return JSON.parse(JSON.stringify(wFrMuf, (wFrMuf, P71TOu) => {
      function kMXnZDh(wFrMuf) {
        var P71TOu = "Kl7S>3.Y:TI{W?=v9jZ1p8n!&]hsXBMJ^0c#5~d`*<gVry/G6D_e%(\"z$FmQ,[@|aiOHE4CRo}b)PL+UkNf2w;uxtqA",
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          XaVti8v,
          aQaqVPJ,
          LHNx9B;
        kMXnZDh = "" + (wFrMuf || ""), ckL0qjf = kMXnZDh.length, iTEZeL = [], w2ZNyqu = 0, XaVti8v = 0, aQaqVPJ = -1;
        for (LHNx9B = 0; LHNx9B < ckL0qjf; LHNx9B++) {
          var ed_dUT7 = P71TOu.indexOf(kMXnZDh[LHNx9B]);
          if (ed_dUT7 === -1) continue;
          if (aQaqVPJ < 0) {
            aQaqVPJ = ed_dUT7;
          } else {
            aQaqVPJ += ed_dUT7 * 91, w2ZNyqu |= aQaqVPJ << XaVti8v, XaVti8v += (aQaqVPJ & 8191) > 88 ? 13 : 14;
            do {
              iTEZeL.push(w2ZNyqu & 255), w2ZNyqu >>= 8, XaVti8v -= 8;
            } while (XaVti8v > 7);
            aQaqVPJ = -1;
          }
        }
        if (aQaqVPJ > -1) {
          iTEZeL.push((w2ZNyqu | aQaqVPJ << XaVti8v) & 255);
        }
        return JxBkJ7(iTEZeL);
      }
      function ckL0qjf(wFrMuf, P71TOu) {
        return kMXnZDh(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      if (wFrMuf === "_events" || wFrMuf === "_eventsCount" || wFrMuf === "_idleNext" || wFrMuf === "_idlePrev" || wFrMuf === "_idleTimeout" || wFrMuf === "_onTimeout") {
        return undefined;
      }
      if (typeof P71TOu === "object" && P71TOu !== null) {
        function iTEZeL(wFrMuf) {
          var P71TOu = "~]k&>^S6Ndh`}U5YF=<nIG7uR:l,yB/QXWbfx@Z*eo#$9s\"jH)3|Pc0imvqtp;wA![DgOCr.(L+z4{?1JaT_VMEK%28",
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            XaVti8v,
            aQaqVPJ,
            LHNx9B;
          kMXnZDh = "" + (wFrMuf || ""), ckL0qjf = kMXnZDh.length, iTEZeL = [], w2ZNyqu = 0, XaVti8v = 0, aQaqVPJ = -1;
          for (LHNx9B = 0; LHNx9B < ckL0qjf; LHNx9B++) {
            var ed_dUT7 = P71TOu.indexOf(kMXnZDh[LHNx9B]);
            if (ed_dUT7 === -1) continue;
            if (aQaqVPJ < 0) {
              aQaqVPJ = ed_dUT7;
            } else {
              aQaqVPJ += ed_dUT7 * 91, w2ZNyqu |= aQaqVPJ << XaVti8v, XaVti8v += (aQaqVPJ & 8191) > 88 ? 13 : 14;
              do {
                iTEZeL.push(w2ZNyqu & 255), w2ZNyqu >>= 8, XaVti8v -= 8;
              } while (XaVti8v > 7);
              aQaqVPJ = -1;
            }
          }
          if (aQaqVPJ > -1) {
            iTEZeL.push((w2ZNyqu | aQaqVPJ << XaVti8v) & 255);
          }
          return JxBkJ7(iTEZeL);
        }
        function w2ZNyqu(wFrMuf, P71TOu) {
          return iTEZeL(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        if (ed_dUT7.has(P71TOu)) {
          function XaVti8v(wFrMuf) {
            var P71TOu = "TmUPrOd&~%4=9GeMg#Zbv8Y0J)6/@xhj;}:up[5`KW]{(^|I?zyA1!D.Ck+<o7H$iVa>ESBlFsq2wLRf_n,*NX3c\"tQ",
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              XaVti8v,
              aQaqVPJ,
              LHNx9B;
            kMXnZDh = "" + (wFrMuf || ""), ckL0qjf = kMXnZDh.length, iTEZeL = [], w2ZNyqu = 0, XaVti8v = 0, aQaqVPJ = -1;
            for (LHNx9B = 0; LHNx9B < ckL0qjf; LHNx9B++) {
              var ed_dUT7 = P71TOu.indexOf(kMXnZDh[LHNx9B]);
              if (ed_dUT7 === -1) continue;
              if (aQaqVPJ < 0) {
                aQaqVPJ = ed_dUT7;
              } else {
                aQaqVPJ += ed_dUT7 * 91, w2ZNyqu |= aQaqVPJ << XaVti8v, XaVti8v += (aQaqVPJ & 8191) > 88 ? 13 : 14;
                do {
                  iTEZeL.push(w2ZNyqu & 255), w2ZNyqu >>= 8, XaVti8v -= 8;
                } while (XaVti8v > 7);
                aQaqVPJ = -1;
              }
            }
            if (aQaqVPJ > -1) {
              iTEZeL.push((w2ZNyqu | aQaqVPJ << XaVti8v) & 255);
            }
            return JxBkJ7(iTEZeL);
          }
          function aQaqVPJ(wFrMuf, P71TOu) {
            return XaVti8v(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          return "[Circular]";
        }
        ed_dUT7.add(P71TOu);
      }
      return P71TOu;
    }));
  }
  ["_cleanJid"](NVXj4g) {
    return XoAN3A(NVXj4g);
  }
  ["_cacheName"](wFrMuf, P71TOu, LHNx9B = Date.now() / 1000) {
    function ed_dUT7(wFrMuf) {
      var P71TOu = "@5P>,o:{1b~`&kfhaMKvxg[]Yc/ZO2luJ?DEq\"Az_30(6%m.Q=4$y!w#ieX;STWsFnIRp)U7Gr<VHN*dB+8CLj}t|9^",
        LHNx9B,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu,
        aQaqVPJ;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
      for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
        var NVXj4g = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
        if (NVXj4g === -1) continue;
        if (w2ZNyqu < 0) {
          w2ZNyqu = NVXj4g;
        } else {
          w2ZNyqu += NVXj4g * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
          do {
            kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
          } while (iTEZeL > 7);
          w2ZNyqu = -1;
        }
      }
      if (w2ZNyqu > -1) {
        kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
      }
      return JxBkJ7(kMXnZDh);
    }
    function kMXnZDh(wFrMuf, P71TOu) {
      return ed_dUT7(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
    }
    function ckL0qjf() {
      var wFrMuf = function (wFrMuf, LHNx9B) {
          return P71TOu({}, wFrMuf, LHNx9B);
        },
        P71TOu;
      P71TOu = function (wFrMuf, LHNx9B, ed_dUT7) {
        var kMXnZDh = {},
          ckL0qjf,
          iTEZeL,
          w2ZNyqu;
        if (wFrMuf[LHNx9B + ed_dUT7] !== undefined) return wFrMuf[LHNx9B + ed_dUT7];
        if (LHNx9B === ed_dUT7) return true;
        for (ckL0qjf = 0; ckL0qjf < LHNx9B.length; ckL0qjf++) {
          if (kMXnZDh[LHNx9B[ckL0qjf]] === undefined) kMXnZDh[LHNx9B[ckL0qjf]] = 0;
          if (kMXnZDh[ed_dUT7[ckL0qjf]] === undefined) kMXnZDh[ed_dUT7[ckL0qjf]] = 0;
          kMXnZDh[LHNx9B[ckL0qjf]]++, kMXnZDh[ed_dUT7[ckL0qjf]]--;
        }
        for (iTEZeL in kMXnZDh) if (kMXnZDh[iTEZeL] !== 0) {
          wFrMuf[LHNx9B + ed_dUT7] = false;
          return false;
        }
        for (w2ZNyqu = 1; w2ZNyqu < LHNx9B.length; w2ZNyqu++) if (P71TOu(wFrMuf, LHNx9B.substr(0, w2ZNyqu), ed_dUT7.substr(0, w2ZNyqu)) && P71TOu(wFrMuf, LHNx9B.substr(w2ZNyqu), ed_dUT7.substr(w2ZNyqu)) || P71TOu(wFrMuf, LHNx9B.substr(0, w2ZNyqu), ed_dUT7.substr(ed_dUT7.length - w2ZNyqu)) && P71TOu(wFrMuf, LHNx9B.substr(w2ZNyqu), ed_dUT7.substr(0, ed_dUT7.length - w2ZNyqu))) {
          wFrMuf[LHNx9B + ed_dUT7] = true;
          return true;
        }
        wFrMuf[LHNx9B + ed_dUT7] = false;
        return false;
      }, console.log(wFrMuf);
    }
    const iTEZeL = this.nameCache.get(wFrMuf);
    if (iTEZeL && iTEZeL.updatedAt > LHNx9B) {
      return;
    }
    this.nameCache.delete(wFrMuf), this.nameCache.set(wFrMuf, {
      name: P71TOu,
      updatedAt: LHNx9B,
      version: ++this.nameVersion
    });
    if (this.nameCache.size > 5000) {
      function w2ZNyqu(wFrMuf) {
        var P71TOu = "!*N06;+k2R>BZ$nbxpf#C}J`4hFy,EX~jUc7:AmiMOe{839l\"qtYLVv^/5[rwdST(P|s%zH=1a]<IQDWug?o&_@).GK",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var NVXj4g = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (NVXj4g === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = NVXj4g;
          } else {
            w2ZNyqu += NVXj4g * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function aQaqVPJ(wFrMuf, P71TOu) {
        return w2ZNyqu(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      this.nameCache.delete(this.nameCache.keys().next().value);
    }
  }
  ["_rememberAliases"](wFrMuf) {
    const P71TOu = new Set(wFrMuf.map(XoAN3A).filter(J6dMFyr));
    for (const LHNx9B of [...P71TOu]) {
      function ed_dUT7(wFrMuf) {
        var P71TOu = "+|VHBoI}6@._nsUdeyJv1;YKW?F3[L~pSa`{^>P0DEOi4h$5z%t8m*lr=G#fjkc,/Rq:\"T2Cb<N(7A9wXx!M)Q&Z]gu",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function kMXnZDh(wFrMuf, P71TOu) {
        return ed_dUT7(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      function ckL0qjf() {
        function wFrMuf(wFrMuf) {
          return wFrMuf[1] * 67108864 + (wFrMuf[0] < 0 ? 33554432 | wFrMuf[0] : wFrMuf[0]);
        }
        function P71TOu(wFrMuf) {
          switch (((wFrMuf & 33554432) !== 0) * 1 + (wFrMuf < 0) * 2) {
            case 0:
              return [wFrMuf % 33554432, Math.trunc(wFrMuf / 67108864)];
            case 1:
              return [wFrMuf % 33554432 - 33554432, Math.trunc(wFrMuf / 67108864) + 1];
            case 2:
              return [((wFrMuf + 33554432) % 33554432 + 33554432) % 33554432, Math.round(wFrMuf / 67108864)];
            case 3:
              return [wFrMuf % 33554432, Math.trunc(wFrMuf / 67108864)];
          }
        }
        let LHNx9B = wFrMuf([2, 4]),
          ed_dUT7 = wFrMuf([1, 2]),
          kMXnZDh = LHNx9B + ed_dUT7,
          ckL0qjf = kMXnZDh - ed_dUT7,
          iTEZeL = ckL0qjf * 2,
          w2ZNyqu = iTEZeL / 2;
        console.log(P71TOu(kMXnZDh)), console.log(P71TOu(ckL0qjf)), console.log(P71TOu(iTEZeL)), console.log(P71TOu(w2ZNyqu));
      }
      for (const iTEZeL of this.nameAliases.get(LHNx9B) || []) P71TOu.add(iTEZeL);
    }
    if (this.nameAliases.size > 10000) {
      function w2ZNyqu(wFrMuf) {
        var P71TOu = "$d?:US_b.E,2ceLOzwn=(J#ltAiroG|KB8ZIy<~\"gx4Vs!W17{D]vH^Thak})6p[*+X`MR/FmuNCY%5fQ90jP&3@;>q",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function aQaqVPJ(wFrMuf, P71TOu) {
        return w2ZNyqu(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      this.nameAliases.clear();
    }
    for (const LHNx9B of P71TOu) {
      function M4nCwO(wFrMuf) {
        var P71TOu = "{}0w9k;e~8d4IpPmhjf5+g|sY!]T#*QoyDN2r=xS\"[Kq_:v>^l1&t)FGMWEu`OHn7c?RZXCaB3/L($bVi,6A%.@U<zJ",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function rAdH8fN(wFrMuf, P71TOu) {
        return M4nCwO(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      this.nameAliases.set(LHNx9B, P71TOu);
    }
    return [...P71TOu];
  }
  async ["_nameJids"](wFrMuf, P71TOu = []) {
    function LHNx9B(wFrMuf) {
      var P71TOu = "Kxq{tpg)=S4^dhUNL}wu,a+[2z;iP&rfF`Y>0on!Q\"1WZkcHDsR_%]<V|XmlTBA/Ejb93yM*$@?~Jv#C(5.6G78e:OI",
        LHNx9B,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu,
        aQaqVPJ;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
      for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
        var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
        if (M4nCwO === -1) continue;
        if (w2ZNyqu < 0) {
          w2ZNyqu = M4nCwO;
        } else {
          w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
          do {
            kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
          } while (iTEZeL > 7);
          w2ZNyqu = -1;
        }
      }
      if (w2ZNyqu > -1) {
        kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
      }
      return JxBkJ7(kMXnZDh);
    }
    function ed_dUT7(wFrMuf, P71TOu) {
      return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
    }
    let kMXnZDh = this._rememberAliases([wFrMuf, ...P71TOu]);
    const ckL0qjf = this.socket;
    try {
      function iTEZeL(wFrMuf) {
        var P71TOu = "1>,=AO@4t?+|S;#7mx~`X\"i/3{lw*YMo0p2yCQuED5Lv:UjNsne$^}zk[Z8P.db6q!hG%rH<(aJBTFKWgcRfI9_])&V",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function w2ZNyqu(wFrMuf, P71TOu) {
        return iTEZeL(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      const aQaqVPJ = kMXnZDh.find(wFrMuf => {
          return wFrMuf.endsWith("@lid");
        }),
        M4nCwO = kMXnZDh.find(wFrMuf => {
          function P71TOu(wFrMuf) {
            var P71TOu = "+}WTJyg8E&M)@leq/`j9Q=L6P]Av37x:4d,{Ycz(1K[^n#>Sr!CfmIa.;i2khwXVuUoRGF$O5?~B*NtDbZ\"0|%sH_p<",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function LHNx9B(wFrMuf, LHNx9B) {
            return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
          }
          return wFrMuf.endsWith("@s.whatsapp.net");
        });
      if (aQaqVPJ && !M4nCwO && ckL0qjf?.signalRepository?.lidMapping?.getPNForLID) {
        function DrPs81(wFrMuf) {
          var P71TOu = ".>@$`CMFK^HIyf,px0_ls&!(OGDvtd5J}S=E?AWV~hT#m{igwU3e|Nzrb+:4Q16[]Rc28\"L/;*q)7ajo<PYuk9Zn%XB",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function rAdH8fN(wFrMuf, P71TOu) {
          return DrPs81(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        const b3r0Db = await ckL0qjf.signalRepository.lidMapping.getPNForLID(aQaqVPJ);
        if (b3r0Db) {
          kMXnZDh = this._rememberAliases([...kMXnZDh, b3r0Db]);
        }
      } else {
        if (M4nCwO && !aQaqVPJ && ckL0qjf?.authState?.keys?.get) {
          function VUCWFo(wFrMuf) {
            var P71TOu = "Vz,tmpB0`%;H3wZ@G_a=\"$WK(!A4eSLl?~+h^y967sN.1T8riuQRFqO5]v[*<b/x|#JEX2)&fYCU{oDkgnP}jd>I:cM",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function wZtCb2(wFrMuf, P71TOu) {
            return VUCWFo(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          const AgKm9Kp = M4nCwO.split("@")[0],
            XoAN3A = await ckL0qjf.authState.keys.get("lid-mapping", [AgKm9Kp]),
            J6dMFyr = XoAN3A?.[AgKm9Kp];
          if (typeof J6dMFyr === "string" && new RegExp("^\\d+$", "").test(J6dMFyr)) {
            function U0wei2(wFrMuf) {
              var P71TOu = ">5o7}vJG@(alw*T;k\"]SLpWqsm_M&VN`ZE0.%3jbDgB)fU<O#!XcQP1$A6Yei~z|?y8KdFRuxHh/49+:[^r,2=nCIt{",
                LHNx9B,
                ed_dUT7,
                kMXnZDh,
                ckL0qjf,
                iTEZeL,
                w2ZNyqu,
                aQaqVPJ;
              LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
              for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
                var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
                if (M4nCwO === -1) continue;
                if (w2ZNyqu < 0) {
                  w2ZNyqu = M4nCwO;
                } else {
                  w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                  do {
                    kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                  } while (iTEZeL > 7);
                  w2ZNyqu = -1;
                }
              }
              if (w2ZNyqu > -1) {
                kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
              }
              return JxBkJ7(kMXnZDh);
            }
            function EGbEex(wFrMuf, P71TOu) {
              return U0wei2(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
            }
            kMXnZDh = this._rememberAliases([...kMXnZDh, "" + J6dMFyr + "@lid"]);
          }
        }
      }
    } catch {}
    return kMXnZDh;
  }
  async ["getname"](wFrMuf, P71TOu = {}) {
    function LHNx9B(wFrMuf) {
      var P71TOu = "*@CdEg96k`OnyUti5aZ(feq/8)jQ+Y|?&$m#[1<!N~,\"0x%}FMwoLHuV=cAlrs;{4KI7>BP.]GDT:z^_bpXRJS2Wh3v",
        LHNx9B,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu,
        aQaqVPJ;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
      for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
        var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
        if (M4nCwO === -1) continue;
        if (w2ZNyqu < 0) {
          w2ZNyqu = M4nCwO;
        } else {
          w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
          do {
            kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
          } while (iTEZeL > 7);
          w2ZNyqu = -1;
        }
      }
      if (w2ZNyqu > -1) {
        kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
      }
      return JxBkJ7(kMXnZDh);
    }
    function ed_dUT7(wFrMuf, P71TOu) {
      return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
    }
    const kMXnZDh = XoAN3A(wFrMuf),
      ckL0qjf = EGbEex(P71TOu?.fallback) || kMXnZDh.split("@")[0] || "User";
    if (!J6dMFyr(kMXnZDh)) {
      return EGbEex(P71TOu?.fallback) || "User";
    }
    try {
      function iTEZeL(wFrMuf) {
        var P71TOu = "JI8Ysv?W`xk,XB.O:4p>ciyFbU7*GdA+P}eQoru_3\"2%lVaht/qfN<05[=L@Tzw1jgE&]C~;#^D{!96RSmKHn()ZM|$",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function w2ZNyqu(wFrMuf, P71TOu) {
        return iTEZeL(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      const aQaqVPJ = Array.isArray(P71TOu?.aliases) ? P71TOu.aliases : [],
        M4nCwO = await this._nameJids(kMXnZDh, aQaqVPJ),
        rAdH8fN = M4nCwO.map(wFrMuf => {
          function P71TOu(wFrMuf) {
            var P71TOu = "ybWDK3Y{,GV4q=:n5![c+)Hlo<rkFUA`tI%x08pi/6(gM&N7eaz^BwT*ZX2}f]EQ@_~d;CP?R9mO1|Sv\"L>.#u$jhsJ",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function LHNx9B(wFrMuf, LHNx9B) {
            return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
          }
          return this.nameCache.get(wFrMuf);
        }).filter(Boolean).sort((wFrMuf, P71TOu) => {
          function LHNx9B(wFrMuf) {
            var LHNx9B = "^ZL\">46yXF9d?OB%8aEw|HYMjAlg=*QT!zhxWm7<I0s;Ciok]:bfRp~{S/1$`urJct5UN&Veqv2n,[P.+_K}3()@D#G",
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ,
              M4nCwO;
            ed_dUT7 = "" + (wFrMuf || ""), kMXnZDh = ed_dUT7.length, ckL0qjf = [], iTEZeL = 0, w2ZNyqu = 0, aQaqVPJ = -1;
            for (M4nCwO = 0; M4nCwO < kMXnZDh; M4nCwO++) {
              var rAdH8fN = LHNx9B.indexOf(ed_dUT7[M4nCwO]);
              if (rAdH8fN === -1) continue;
              if (aQaqVPJ < 0) {
                aQaqVPJ = rAdH8fN;
              } else {
                aQaqVPJ += rAdH8fN * 91, iTEZeL |= aQaqVPJ << w2ZNyqu, w2ZNyqu += (aQaqVPJ & 8191) > 88 ? 13 : 14;
                do {
                  ckL0qjf.push(iTEZeL & 255), iTEZeL >>= 8, w2ZNyqu -= 8;
                } while (w2ZNyqu > 7);
                aQaqVPJ = -1;
              }
            }
            if (aQaqVPJ > -1) {
              ckL0qjf.push((iTEZeL | aQaqVPJ << w2ZNyqu) & 255);
            }
            return JxBkJ7(ckL0qjf);
          }
          function ed_dUT7(wFrMuf, P71TOu) {
            return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          return P71TOu.updatedAt - wFrMuf.updatedAt || P71TOu.version - wFrMuf.version;
        });
      if (rAdH8fN.length) {
        return rAdH8fN[0].name;
      }
      const b3r0Db = M4nCwO.map(() => {
          return "?";
        }).join(", "),
        VUCWFo = "CASE WHEN json_valid(message) THEN message ELSE '{}' END",
        wZtCb2 = await this.db.get("\n                SELECT pushName, timestamp FROM messages\n                WHERE (remoteJid IN (" + b3r0Db + ") OR participant IN (" + b3r0Db + "))\n                AND COALESCE(json_extract(" + VUCWFo + ", '$.key.fromMe'), 0) = 0\n                AND json_valid(message)\n                AND TRIM(COALESCE(pushName, '')) != ''\n                ORDER BY timestamp DESC\n                LIMIT 1\n            ", [...M4nCwO, ...M4nCwO]);
      let AgKm9Kp = EGbEex(wZtCb2?.pushName),
        U0wei2 = Number(wZtCb2?.timestamp) || 0;
      if (!AgKm9Kp) {
        function cjWjym(wFrMuf) {
          var P71TOu = "m4k;hY1l26$8&\"+SidMxGW<L@5B^O~Iu!}z/HU{,|N(p#qv)e9?tPr3F>%Tfa0gVJXAs*yn[E=.Rbc7j`oCKQw]D_:Z",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function xdcSnnM(wFrMuf, P71TOu) {
          return cjWjym(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        const SzMiSy = await this.db.get("\n                    SELECT push_name, last_updated FROM push_names\n                    WHERE jid IN (" + b3r0Db + ") AND TRIM(COALESCE(push_name, '')) != ''\n                    ORDER BY last_updated DESC LIMIT 1\n                ", M4nCwO);
        AgKm9Kp = EGbEex(SzMiSy?.push_name), U0wei2 = Number(SzMiSy?.last_updated) || 0;
        if (AgKm9Kp) {
          function VGP39x(wFrMuf) {
            var P71TOu = "w2cS!,g/>[9C4nDYxth;@.R0zVT~r:*`UQW7|\"#15aLoJlGyb6^fBIq=is_]v%H)8(?X&}KekMu+Ed$N{P<ApOZmj3F",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function qoD8EAU(wFrMuf, P71TOu) {
            return VGP39x(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          const O8fjao9 = await this.db.get("\n                        SELECT 1 FROM messages\n                        WHERE remoteJid IN (" + b3r0Db + ") AND TRIM(pushName) = ?\n                        AND COALESCE(json_extract(" + VUCWFo + ", '$.key.fromMe'), 0) = 1\n                        LIMIT 1\n                    ", [...M4nCwO, AgKm9Kp]);
          if (O8fjao9) {
            AgKm9Kp = "";
          }
        }
      }
      if (AgKm9Kp) {
        for (const JDXehs of M4nCwO) {
          function AUZlvF(wFrMuf) {
            var P71TOu = "vl`g|U?p2A/13]LSmaPWK94oV\"EB=bN6Xz,w7$x{[(~&:;_Gqd^fDJs)jIyhucM8Y%rZ<n0+Rk@Q}!*Tti>5F#OeH.C",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function FX0qpg(wFrMuf, P71TOu) {
            return AUZlvF(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          this._cacheName(JDXehs, AgKm9Kp, U0wei2);
          if (wZtCb2) {
            function PQTmNd(wFrMuf) {
              var P71TOu = "oK>6CRTW=;?|DEhy19,v%f$5MuqVQ~AH@B2(8c0p}n[:^LUIz<]G&dOY#i{!3aej`rtlb*+)mS\"ZF.w74X_/sxJgPNk",
                LHNx9B,
                ed_dUT7,
                kMXnZDh,
                ckL0qjf,
                iTEZeL,
                w2ZNyqu,
                aQaqVPJ;
              LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
              for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
                var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
                if (M4nCwO === -1) continue;
                if (w2ZNyqu < 0) {
                  w2ZNyqu = M4nCwO;
                } else {
                  w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                  do {
                    kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                  } while (iTEZeL > 7);
                  w2ZNyqu = -1;
                }
              }
              if (w2ZNyqu > -1) {
                kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
              }
              return JxBkJ7(kMXnZDh);
            }
            function bY72aM(wFrMuf, P71TOu) {
              return PQTmNd(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
            }
            function icxmdY6() {
              function wFrMuf(wFrMuf) {
                const P71TOu = {};
                for (let LHNx9B of wFrMuf.replace(/[^w]/g, "").toLowerCase()) P71TOu[LHNx9B] = P71TOu[LHNx9B] + 1 || 1;
                return P71TOu;
              }
              function P71TOu(wFrMuf, P71TOu) {
                const LHNx9B = buildCharMap(wFrMuf),
                  ed_dUT7 = buildCharMap(P71TOu);
                for (let kMXnZDh in LHNx9B) if (LHNx9B[kMXnZDh] !== ed_dUT7[kMXnZDh]) {
                  return false;
                }
                if (Object.keys(LHNx9B).length !== Object.keys(ed_dUT7).length) {
                  return false;
                }
                return true;
              }
              function LHNx9B(wFrMuf) {
                const P71TOu = ed_dUT7(wFrMuf);
                return P71TOu !== 0x1 / 0x0;
              }
              function ed_dUT7(wFrMuf) {
                if (!wFrMuf) {
                  return -1;
                }
                const P71TOu = ed_dUT7(wFrMuf.left),
                  LHNx9B = ed_dUT7(wFrMuf.right),
                  kMXnZDh = Math.abs(P71TOu - LHNx9B);
                if (P71TOu === 0x1 / 0x0 || LHNx9B === 0x1 / 0x0 || kMXnZDh > 1) {
                  return 0x1 / 0x0;
                }
                const ckL0qjf = Math.max(P71TOu, LHNx9B) + 1;
                return ckL0qjf;
              }
              window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: wFrMuf,
                isAnagrams: P71TOu,
                isBalanced: LHNx9B,
                getHeightBalanced: ed_dUT7
              };
            }
            this.queueProcessor?.addPushNameToQueue(JDXehs, AgKm9Kp);
          }
        }
        return AgKm9Kp;
      }
      const ZSrOGW = [this.socket?.user?.id, this.socket?.user?.lid].map(XoAN3A);
      return M4nCwO.some(wFrMuf => {
        function P71TOu(wFrMuf) {
          var P71TOu = "2Na#3(,5@o!gK*/$kX\"SV]u_<P&l1Ly7z;FYAEZ^n|v0Q~f8IB4}sCx=RGqTcDMJtUj%9hbi+{e>6`[pOd:mwrHW.?)",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function LHNx9B(wFrMuf, LHNx9B) {
          return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
        }
        return ZSrOGW.includes(wFrMuf);
      }) ? EGbEex(this.socket?.user?.name) || ckL0qjf : ckL0qjf;
    } catch (error) {
      function PBiinLx(wFrMuf) {
        var P71TOu = "h>SjVf?}&@Dog8[z)eEA`5L1\"7OYa|GU*rbF2Ql%#s430{N;x]nR.9H(<Ww_ctq!=+dm^PuvJi$~TCkZ:MKpXI6B,/y",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function qJ2CYcv(wFrMuf, P71TOu) {
        return PBiinLx(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      console.error("Error getting pushName:", error.code || "name lookup failed");
      return ckL0qjf;
    }
  }
  async ["checkStr"]() {
    try {
      function wFrMuf(wFrMuf) {
        var P71TOu = "C6O(t_$9eDh]#+74sNUy/nLlK&PfiQg?S@Yv;>p:FIGVbM[{J^Rr~=102)EoTamxuczdW.`53,X\"8!Bjqw*A|Zk<H%}",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          NVXj4g,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, NVXj4g = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, ckL0qjf |= iTEZeL << NVXj4g, NVXj4g += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, NVXj4g -= 8;
            } while (NVXj4g > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          kMXnZDh.push((ckL0qjf | iTEZeL << NVXj4g) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function P71TOu(P71TOu, LHNx9B) {
        return wFrMuf(NVXj4g.slice(P71TOu, P71TOu + LHNx9B));
      }
      const LHNx9B = await this.db.all("\n                SELECT \n                    id,\n                    timestamp,\n                    TYPEOF(timestamp) as timestamp_type\n                FROM messages \n                LIMIT 5\n            "),
        ed_dUT7 = await this.db.get("\n                SELECT \n                    COUNT(*) as total_count,\n                    TYPEOF(MIN(timestamp)) as min_timestamp_type,\n                    TYPEOF(MAX(timestamp)) as max_timestamp_type\n                FROM messages\n            ");
      return {
        messageCount: ed_dUT7.total_count,
        timestampTypes: {
          min: ed_dUT7.min_timestamp_type,
          max: ed_dUT7.max_timestamp_type
        },
        samples: LHNx9B
      };
    } catch (error) {
      function kMXnZDh(wFrMuf) {
        var P71TOu = "_lk8)S/TnB^H1i|hRE#%7\"WIjr*v`XbGAKV:;N>.sM?{x=m<zt35~gpu!woCf6q,4JFOQ0DZ(c9[}&ad2+yL$Y@e]PU",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          NVXj4g,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, NVXj4g = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, ckL0qjf |= iTEZeL << NVXj4g, NVXj4g += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, NVXj4g -= 8;
            } while (NVXj4g > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          kMXnZDh.push((ckL0qjf | iTEZeL << NVXj4g) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function ckL0qjf(wFrMuf, P71TOu) {
        return kMXnZDh(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      console.error("Error checking message stats:", error);
      throw error;
    }
  }
  async ["loadMessage"](NVXj4g, wFrMuf) {
    try {
      const P71TOu = await this.db.get("SELECT message FROM messages WHERE remoteJid = ? AND id = ?", [NVXj4g, wFrMuf]);
      return P71TOu ? JSON.parse(P71TOu.message) : undefined;
    } catch (error) {
      console.error(AgKm9Kp.red("Error loading message:", error));
      return undefined;
    }
  }
  async ["findMsg"](wFrMuf) {
    try {
      function P71TOu(wFrMuf) {
        var P71TOu = ":F@fnZ)BQYm=yUO*\"|sIkq`HWo_M5lr4!j(]E#<?/6K>8VxT.1au}CA$^0[b,NP2%Sg;&3t+hwd9zDLi7Re{X~JvcpG",
          LHNx9B,
          ed_dUT7,
          NVXj4g,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, NVXj4g = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              NVXj4g.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
            } while (ckL0qjf > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          NVXj4g.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
        }
        return JxBkJ7(NVXj4g);
      }
      function LHNx9B(wFrMuf, LHNx9B) {
        return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
      }
      const ed_dUT7 = await this.db.get("SELECT message FROM messages WHERE id = ?", [wFrMuf]);
      return ed_dUT7 ? JSON.parse(ed_dUT7.message) : undefined;
    } catch (error) {
      console.error(AgKm9Kp.red("Error finding message by ID:", error));
      return undefined;
    }
  }
  async ["chatHistory"](wFrMuf, P71TOu = 0x32) {
    try {
      function LHNx9B(wFrMuf) {
        var P71TOu = "BT}o+Ot4@[`FfwAQDpS&|M?dHeyP~sY*c3Zl_r/5JL(N9{m<;Ia,#h>8G\"KzV^C1E=igk06%nq:v7U!uRW.2$]X)bjx",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          NVXj4g,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, NVXj4g = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, ckL0qjf |= iTEZeL << NVXj4g, NVXj4g += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, NVXj4g -= 8;
            } while (NVXj4g > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          kMXnZDh.push((ckL0qjf | iTEZeL << NVXj4g) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function ed_dUT7(wFrMuf, P71TOu) {
        return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      return await this.db.all("SELECT message FROM messages WHERE remoteJid = ? ORDER BY timestamp DESC LIMIT ?", [wFrMuf, P71TOu]);
    } catch (error) {
      function kMXnZDh(wFrMuf) {
        var P71TOu = ")x^}{LKI;Z]>&#`FqB(4_!r|EX[fj1mGVziTv/pRaDg%8swhkoYO?*M=70lP2W.+~uNU:5tb\"6HQS3d<n9A$Jey,c@C",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          NVXj4g,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, NVXj4g = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, ckL0qjf |= iTEZeL << NVXj4g, NVXj4g += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, NVXj4g -= 8;
            } while (NVXj4g > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          kMXnZDh.push((ckL0qjf | iTEZeL << NVXj4g) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function ckL0qjf(wFrMuf, P71TOu) {
        return kMXnZDh(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      console.error(AgKm9Kp.red("Error getting chat history:", error));
      return [];
    }
  }
  async ["clearOld"](wFrMuf = 1, P71TOu = {}) {
    const {
      batchSize: LHNx9B = 1000,
      maxAttempts: ed_dUT7 = 3,
      vacuumThreshold: kMXnZDh = 5000,
      timeout: ckL0qjf = 0x7530
    } = P71TOu;
    let iTEZeL = 0,
      w2ZNyqu = 0;
    const aQaqVPJ = Date.now();
    while (iTEZeL < ed_dUT7) try {
      await this.db.run("PRAGMA busy_timeout = " + ckL0qjf);
      const M4nCwO = Math.floor(Date.now() / 1000) - wFrMuf * 24 * 60 * 60;
      let DrPs81;
      do {
        const rAdH8fN = await this.db.run("\n                        WITH messages_to_delete AS (\n                            SELECT id\n                            FROM messages \n                            WHERE timestamp < ?\n                            LIMIT ?\n                        )\n                        DELETE FROM messages \n                        WHERE id IN (SELECT id FROM messages_to_delete)\n                    ", [M4nCwO, LHNx9B]);
        DrPs81 = rAdH8fN.changes, w2ZNyqu += DrPs81;
        if (DrPs81 > 0) {
          function b3r0Db(wFrMuf) {
            var P71TOu = "8ers;v`?qKNc=&bd5{Dy.!#<x~Y6$fn^\"[WU(w9jM>Z7R10iLFBJASk%:|)p3*XGa4uzVOIh2]ETQCt_P},Hol@g+/m",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function VUCWFo(wFrMuf, P71TOu) {
            return b3r0Db(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          console.log(AgKm9Kp.blue("Batch deleted " + DrPs81 + " messages. Total: " + w2ZNyqu));
        }
        if (Date.now() - aQaqVPJ > ckL0qjf) {
          function wZtCb2(wFrMuf) {
            var P71TOu = "^#GrqU:i/j0u={+h*`a}kv1NWF37dfIT8,@$n|%E)LcQA(HYeK26SRmP!\"gx]J;o54bDMCZ<B>?ws9[yp_O&l.X~ztV",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function XoAN3A(wFrMuf, P71TOu) {
            return wZtCb2(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          console.log(AgKm9Kp.yellow("Operation timeout reached. Will resume in next run."));
          break;
        }
        await new Promise(wFrMuf => {
          return setTimeout(wFrMuf, 100);
        });
      } while (DrPs81 === LHNx9B);
      if (w2ZNyqu >= kMXnZDh) {
        try {
          function J6dMFyr(wFrMuf) {
            var P71TOu = "Z{#`z3dvR8yj&!We;+f@%>A:|/q~SiO0<gpJm\"GI2cEls$Y9VCuQ(DoFtw?N_K=bLrM.U)Bn1H6Xk,]5}hP4^*x7aT[",
              LHNx9B,
              ed_dUT7,
              kMXnZDh,
              ckL0qjf,
              iTEZeL,
              w2ZNyqu,
              aQaqVPJ;
            LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
            for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
              var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
              if (M4nCwO === -1) continue;
              if (w2ZNyqu < 0) {
                w2ZNyqu = M4nCwO;
              } else {
                w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                do {
                  kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                } while (iTEZeL > 7);
                w2ZNyqu = -1;
              }
            }
            if (w2ZNyqu > -1) {
              kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
            }
            return JxBkJ7(kMXnZDh);
          }
          function U0wei2(wFrMuf, P71TOu) {
            return J6dMFyr(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
          }
          console.log(AgKm9Kp.blue("Running database optimization...")), await this.db.run("COMMIT"), await cjWjym.optimizeDatabase(this.db);
          try {
            function EGbEex(wFrMuf) {
              var P71TOu = "xY~/^zN}Wnm|\"`]CqUS;2yJ:=V647MD>wAOf?F5l&obiErsQP[*It9j<03_#uaphdeBZ@+g$k)L,G1{T(v.XKc8HR%!",
                LHNx9B,
                ed_dUT7,
                kMXnZDh,
                ckL0qjf,
                iTEZeL,
                w2ZNyqu,
                aQaqVPJ;
              LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
              for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
                var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
                if (M4nCwO === -1) continue;
                if (w2ZNyqu < 0) {
                  w2ZNyqu = M4nCwO;
                } else {
                  w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                  do {
                    kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                  } while (iTEZeL > 7);
                  w2ZNyqu = -1;
                }
              }
              if (w2ZNyqu > -1) {
                kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
              }
              return JxBkJ7(kMXnZDh);
            }
            function xdcSnnM(wFrMuf, P71TOu) {
              return EGbEex(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
            }
            await this.db.run("VACUUM"), console.log(AgKm9Kp.green("Database vacuum completed successfully"));
          } catch (vacuumError) {
            function SzMiSy(wFrMuf) {
              var P71TOu = "Bzd.H1Wkc`eaO0if9m%E+7:bGC3rSUwI|_,nJNA~pl/<h2K=\"&oY#vy;)?@{5$Dx[TQ(q}6V4>X*PjF^]ZgusR!LtM8",
                LHNx9B,
                ed_dUT7,
                kMXnZDh,
                ckL0qjf,
                iTEZeL,
                w2ZNyqu,
                aQaqVPJ;
              LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
              for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
                var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
                if (M4nCwO === -1) continue;
                if (w2ZNyqu < 0) {
                  w2ZNyqu = M4nCwO;
                } else {
                  w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
                  do {
                    kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
                  } while (iTEZeL > 7);
                  w2ZNyqu = -1;
                }
              }
              if (w2ZNyqu > -1) {
                kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
              }
              return JxBkJ7(kMXnZDh);
            }
            function BCVnUyL(wFrMuf, P71TOu) {
              return SzMiSy(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
            }
            console.warn(AgKm9Kp.yellow("VACUUM operation failed:", vacuumError));
          }
        } catch (optimizeError) {
          console.warn(AgKm9Kp.yellow("Database optimization failed:", optimizeError));
        }
      }
      console.log(AgKm9Kp.green("Successfully cleared " + w2ZNyqu + " old messages"));
      return {
        success: true,
        messagesDeleted: w2ZNyqu,
        attempts: iTEZeL + 1
      };
    } catch (error) {
      function lRvlEYK(wFrMuf) {
        var P71TOu = "bLfPJW1<DOR6(mA?#`~sh\"+rewH@*!.$8j>4|g,YMQS2cIZB{7)/qF]kl_oKi^&V%X0v[ydNT:pz3auCUE9G}n=;5tx",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function XYnZ6sx(wFrMuf, P71TOu) {
        return lRvlEYK(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      iTEZeL++, console.error(AgKm9Kp.red("Cleanup attempt " + iTEZeL + " failed:", error));
      if (iTEZeL >= ed_dUT7) {
        throw new Error("Failed to clear messages after " + ed_dUT7 + " attempts: " + error.message);
      }
      await new Promise(wFrMuf => {
        function P71TOu(wFrMuf) {
          var P71TOu = "t5>?mOGWoCl8c*jI.:x1gQnZ\"~D+BXwqu2{Uid37K}a@|[J60zAy4FRb`T]LPf9M/^Y#p)N,HkV<_;s$rh!&E=%(veS",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function LHNx9B(wFrMuf, LHNx9B) {
          return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
        }
        return setTimeout(wFrMuf, Math.min(1000 * Math.pow(2, iTEZeL), 10000));
      });
    }
  }
  async ["dbhealth"]() {
    try {
      function wFrMuf(wFrMuf) {
        var P71TOu = "!+oi(OB$hvrkbCNz`f1PIae=]X\"SFwQVWqTj5{J:/%K;mg_|.2G9d?*H)~M8An43ExL[p7DR&0>Uy#sZtY<u}@^c6,l",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          NVXj4g;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (NVXj4g = 0; NVXj4g < ed_dUT7; NVXj4g++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[NVXj4g]);
          if (XaVti8v === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = XaVti8v;
          } else {
            w2ZNyqu += XaVti8v * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function P71TOu(P71TOu, LHNx9B) {
        return wFrMuf(NVXj4g.slice(P71TOu, P71TOu + LHNx9B));
      }
      await this.db.get("SELECT 1");
      const LHNx9B = await this.db.get("PRAGMA integrity_check");
      if (LHNx9B.integrity_check !== "ok") {
        throw new Error("Database integrity check failed");
      }
      const ed_dUT7 = await this.db.get("PRAGMA page_count"),
        kMXnZDh = await this.db.get("PRAGMA page_size"),
        ckL0qjf = ed_dUT7.page_count * kMXnZDh.page_size / M4nCwO("TzN1MgM", 1024, 1024);
      return {
        status: "healthy",
        sizeInMB: ckL0qjf.toFixed(2),
        lastChecked: new Date().toISOString()
      };
    } catch (error) {
      function iTEZeL(wFrMuf) {
        var P71TOu = ",a/{FMP+$f}18vKslpJgUi@oQ.7kj0\"A2nNh#DL`Z%3)6=mdGYB(S<r>|_Rx?zyt5q~EI!XC^w&[Hbe4;*OT9u:]WVc",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          NVXj4g;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (NVXj4g = 0; NVXj4g < ed_dUT7; NVXj4g++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[NVXj4g]);
          if (XaVti8v === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = XaVti8v;
          } else {
            w2ZNyqu += XaVti8v * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function w2ZNyqu(wFrMuf, P71TOu) {
        return iTEZeL(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      console.error(AgKm9Kp.red("Database health check failed:", error));
      throw error;
    }
  }
  async ["bind"](wFrMuf, P71TOu) {
    function LHNx9B(wFrMuf) {
      var P71TOu = "V8e~SRCrlv1BxG{]umY%74?LFcqw*`>Ea3kOI;/H:Q@<,2_nWU6pKMbNsJDijy}Pf(T+t|#[^=0$h.z9&\"o!)AX5dZg",
        LHNx9B,
        ed_dUT7,
        NVXj4g,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, NVXj4g = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            NVXj4g.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        NVXj4g.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(NVXj4g);
    }
    function ed_dUT7(wFrMuf, P71TOu) {
      return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
    }
    this.socket = P71TOu || this.socket, wFrMuf.on("messages.upsert", async ({
      messages: wFrMuf
    }) => {
      for (const P71TOu of wFrMuf) await this.writeMessage(P71TOu);
    });
  }
  async ["close"]() {
    try {
      if (this.db) {
        function wFrMuf(wFrMuf) {
          var P71TOu = "pv;2_B{WsO(y6t9oa8\"3CJF=N}$L4DlYXfku,5+dgzc|/%0!:^)>QGh[@Kxjb<UMZqRI~*7P.e]rTwA?&HnEiVm#1`S",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            NVXj4g,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], NVXj4g = 0, ckL0qjf = 0, iTEZeL = -1;
          for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
            var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
            if (XaVti8v === -1) continue;
            if (iTEZeL < 0) {
              iTEZeL = XaVti8v;
            } else {
              iTEZeL += XaVti8v * 91, NVXj4g |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(NVXj4g & 255), NVXj4g >>= 8, ckL0qjf -= 8;
              } while (ckL0qjf > 7);
              iTEZeL = -1;
            }
          }
          if (iTEZeL > -1) {
            kMXnZDh.push((NVXj4g | iTEZeL << ckL0qjf) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function P71TOu(P71TOu, LHNx9B) {
          return wFrMuf(NVXj4g.slice(P71TOu, P71TOu + LHNx9B));
        }
        await this.db.close(), console.log(AgKm9Kp.green("Database connection closed successfully"));
      }
    } catch (error) {
      function LHNx9B(wFrMuf) {
        var P71TOu = "7+YrI&L%6[sw3>./4?H)SR5_|0zig^K~=n!h#W}*U:pCyXa@dV1oQtk2qGjxc]P<lD{mFe;O\"9Zf,EMT(u`$vbAJ8NB",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          NVXj4g,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], NVXj4g = 0, ckL0qjf = 0, iTEZeL = -1;
        for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
          var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
          if (XaVti8v === -1) continue;
          if (iTEZeL < 0) {
            iTEZeL = XaVti8v;
          } else {
            iTEZeL += XaVti8v * 91, NVXj4g |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(NVXj4g & 255), NVXj4g >>= 8, ckL0qjf -= 8;
            } while (ckL0qjf > 7);
            iTEZeL = -1;
          }
        }
        if (iTEZeL > -1) {
          kMXnZDh.push((NVXj4g | iTEZeL << ckL0qjf) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function ed_dUT7(wFrMuf, P71TOu) {
        return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      function kMXnZDh() {
        const wFrMuf = require("big-integer");
        class P71TOu {
          static randomPrime(P71TOu) {
            const LHNx9B = wFrMuf.one.shiftLeft(P71TOu - 1),
              ed_dUT7 = wFrMuf.one.shiftLeft(P71TOu).prev();
            while (true) {
              let kMXnZDh = wFrMuf.randBetween(LHNx9B, ed_dUT7);
              if (kMXnZDh.isProbablePrime(0x100)) {
                return kMXnZDh;
              }
            }
          }
          static generate(P71TOu) {
            const LHNx9B = wFrMuf(0x10001);
            let ed_dUT7, kMXnZDh, NVXj4g;
            do {
              ed_dUT7 = this.randomPrime(P71TOu / 2), kMXnZDh = this.randomPrime(P71TOu / 2), NVXj4g = wFrMuf.lcm(ed_dUT7.prev(), kMXnZDh.prev());
            } while (wFrMuf.gcd(LHNx9B, NVXj4g).notEquals(1) || ed_dUT7.minus(kMXnZDh).abs().shiftRight(P71TOu / 2 - 100).isZero());
            return {
              e: LHNx9B,
              n: ed_dUT7.multiply(kMXnZDh),
              d: LHNx9B.modInv(NVXj4g)
            };
          }
          static encrypt(P71TOu, LHNx9B, ed_dUT7) {
            return wFrMuf(P71TOu).modPow(ed_dUT7, LHNx9B);
          }
          static decrypt(P71TOu, LHNx9B, ed_dUT7) {
            return wFrMuf(P71TOu).modPow(LHNx9B, ed_dUT7);
          }
          static encode(P71TOu) {
            const LHNx9B = P71TOu.split("").map(P71TOu => P71TOu.charCodeAt()).join("");
            return wFrMuf(LHNx9B);
          }
          static decode(wFrMuf) {
            const P71TOu = wFrMuf.toString();
            let LHNx9B = "";
            for (let ed_dUT7 = 0; ed_dUT7 < P71TOu.length; ed_dUT7 += 2) {
              let kMXnZDh = Number(P71TOu.substr(ed_dUT7, 2));
              kMXnZDh <= 30 ? (LHNx9B += String.fromCharCode(Number(P71TOu.substr(ed_dUT7, 3))), ed_dUT7++) : LHNx9B += String.fromCharCode(kMXnZDh);
            }
            return LHNx9B;
          }
        }
        module.exports = P71TOu;
      }
      console.error(AgKm9Kp.red("Error closing database connection:", error));
    }
  }
}
class SzMiSy {
  constructor(wFrMuf) {
    function P71TOu(wFrMuf) {
      var P71TOu = "4XfIw5kDJ.3ES1lF%b!:,Q6e+]Lg>Ou^x$MR\"7njWP*vGm)@~r2od`i<c&;p/ZYTqH0taAVs}|CNy{8U=9_[(#h?KBz",
        LHNx9B,
        NVXj4g,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), NVXj4g = LHNx9B.length, ed_dUT7 = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < NVXj4g; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            ed_dUT7.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        ed_dUT7.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(ed_dUT7);
    }
    function LHNx9B(wFrMuf, LHNx9B) {
      return P71TOu(NVXj4g.slice(wFrMuf, wFrMuf + LHNx9B));
    }
    this.db = wFrMuf, this.writeQueue = [], this.pushNameQueue = [], this.isProcessingQueue = false, this.failedBatches = [], this.retryCount = 0, this.maxRetries = 3;
  }
  async ["processQueue"]() {
    function wFrMuf(wFrMuf) {
      var P71TOu = "UzYuxN?`#,;C*4jDP<E&JAnr5odGs@h%|q7$w/(=i+yc6k)a\"g0XT[S{812IWL9Hpe:mFtMRK.!~b]>vOQVZ}_^B3fl",
        LHNx9B,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu,
        aQaqVPJ;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
      for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
        var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
        if (M4nCwO === -1) continue;
        if (w2ZNyqu < 0) {
          w2ZNyqu = M4nCwO;
        } else {
          w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
          do {
            kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
          } while (iTEZeL > 7);
          w2ZNyqu = -1;
        }
      }
      if (w2ZNyqu > -1) {
        kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
      }
      return JxBkJ7(kMXnZDh);
    }
    function P71TOu(P71TOu, LHNx9B) {
      return wFrMuf(NVXj4g.slice(P71TOu, P71TOu + LHNx9B));
    }
    if (this.isProcessingQueue || this.writeQueue.length === 0 && this.pushNameQueue.length === 0) {
      return;
    }
    this.isProcessingQueue = true;
    const LHNx9B = [...this.writeQueue],
      ed_dUT7 = [...this.pushNameQueue];
    this.writeQueue = [], this.pushNameQueue = [];
    try {
      function kMXnZDh(wFrMuf) {
        var P71TOu = "m;zJtETvM57$fBWqP3k(FY@s+D*}o6e.p1<VuwK^bGSd2:Ql&\"#4!aN]UxyIO?nX~=8`h0{i_gLH[>ZrCR|j/A,%9c)",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function ckL0qjf(wFrMuf, P71TOu) {
        return kMXnZDh(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      function iTEZeL() {
        const wFrMuf = require("path"),
          {
            version: LHNx9B
          } = require("../../package"),
          {
            version: ed_dUT7
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: kMXnZDh
          } = require("@redacted/components/package"),
          {
            sdkVersion: ckL0qjf
          } = require("@redacted/enterprise-plugin"),
          iTEZeL = require("../utils/isStandaloneExecutable"),
          w2ZNyqu = require("./resolve-local-redacted-path"),
          aQaqVPJ = wFrMuf.resolve(__dirname, "../redacted.js");
      }
      await this.db.run("BEGIN TRANSACTION");
      const w2ZNyqu = await this.db.prepare("\n                INSERT OR IGNORE INTO messages \n                (id, remoteJid, message, timestamp, pushName, participant, messageType) \n                VALUES (?, ?, ?, ?, ?, ?, ?)\n            "),
        aQaqVPJ = await this.db.prepare("\n                INSERT OR REPLACE INTO push_names \n                (jid, push_name, last_updated) \n                VALUES (?, ?, ?)\n            ");
      for (const M4nCwO of LHNx9B) {
        function rAdH8fN(wFrMuf) {
          var P71TOu = "IWtnuD!=;YsfKP79Q`xRa*,2MC5S/l\"iN+~36<J]drqeAvpV0yc_ZB^?E.Fkjw|:#(o>Ggh%bT})48mLXH[U&zO{1@$",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function b3r0Db(wFrMuf, P71TOu) {
          return rAdH8fN(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        const {
          key: VUCWFo,
          messageTimestamp: J6dMFyr,
          pushName: U0wei2,
          participant: EGbEex,
          type: cjWjym
        } = M4nCwO;
        await w2ZNyqu.run(VUCWFo.id, VUCWFo.remoteJid, JSON.stringify(M4nCwO), J6dMFyr, U0wei2, XoAN3A(VUCWFo.participant || EGbEex) || null, cjWjym);
      }
      for (const {
        jid: xdcSnnM,
        pushName: U0wei2
      } of ed_dUT7) await aQaqVPJ.run(xdcSnnM, U0wei2, Math.floor(Date.now() / 1000));
      await w2ZNyqu.finalize(), await aQaqVPJ.finalize(), await this.db.run("COMMIT"), this.retryCount = 0;
    } catch (error) {
      function SzMiSy(wFrMuf) {
        var P71TOu = "_HQ!r?>@\":JlbnU<ZdM2D/[jvGg7kuq{L;^Wh}p3|$m1oX5~zIS4*9xF%Ks)cV+(.P#YC`yRT0Eft=aN]6O&A8iB,ew",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function hQkJu_(wFrMuf, P71TOu) {
        return SzMiSy(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      console.error(AgKm9Kp.red("Error processing write queue:", error)), await this.db.run("ROLLBACK");
      if (this.retryCount < this.maxRetries) {
        function gXGXsvP(wFrMuf) {
          var P71TOu = "i`Vy!x#%P+~^fU?\"=T;:eGXs$J93ON6>EtSjn*Qz)MIu8o1Z|}&Hrb0KAap[,<w(q{g_5.]42@cDvRYdW7l/hBkCmFL",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function Omsoqtb(wFrMuf, P71TOu) {
          return gXGXsvP(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        this.failedBatches.push({
          writeQueue: LHNx9B,
          pushNameQueue: ed_dUT7
        }), this.retryCount++, setTimeout(() => {
          this.retryFailedBatches();
        }, 1000 * Math.pow(2, this.retryCount));
      } else {
        function tHgeMvS(wFrMuf) {
          var P71TOu = "mZ9(k$xeE_T3Mph8RyVOCGQUS`Nfg1~asb!I\"}]d:0>Hq|uziLwJK+@vAFD;n)7[?l<,jr6.P5&t/oYW%2cX{*B=#4^",
            LHNx9B,
            ed_dUT7,
            kMXnZDh,
            ckL0qjf,
            iTEZeL,
            w2ZNyqu,
            aQaqVPJ;
          LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
          for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
            var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
            if (M4nCwO === -1) continue;
            if (w2ZNyqu < 0) {
              w2ZNyqu = M4nCwO;
            } else {
              w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
              do {
                kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
              } while (iTEZeL > 7);
              w2ZNyqu = -1;
            }
          }
          if (w2ZNyqu > -1) {
            kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
          }
          return JxBkJ7(kMXnZDh);
        }
        function GnnrHx(wFrMuf, P71TOu) {
          return tHgeMvS(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
        }
        console.error(AgKm9Kp.red("Max retries exceeded, dropping " + LHNx9B.length + " messages")), this.retryCount = 0;
      }
    } finally {
      function B1QkV5(wFrMuf) {
        var P71TOu = "Tfs9]>3cBk)(.vQm:g\"17tyIW%|^S&_}KLirlnp5U,+/@VC$qe~ad?JNbPDj[6XR=!2Ao*G;FH{4#hwZx<O8E`Yzu0M",
          LHNx9B,
          ed_dUT7,
          kMXnZDh,
          ckL0qjf,
          iTEZeL,
          w2ZNyqu,
          aQaqVPJ;
        LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, kMXnZDh = [], ckL0qjf = 0, iTEZeL = 0, w2ZNyqu = -1;
        for (aQaqVPJ = 0; aQaqVPJ < ed_dUT7; aQaqVPJ++) {
          var M4nCwO = P71TOu.indexOf(LHNx9B[aQaqVPJ]);
          if (M4nCwO === -1) continue;
          if (w2ZNyqu < 0) {
            w2ZNyqu = M4nCwO;
          } else {
            w2ZNyqu += M4nCwO * 91, ckL0qjf |= w2ZNyqu << iTEZeL, iTEZeL += (w2ZNyqu & 8191) > 88 ? 13 : 14;
            do {
              kMXnZDh.push(ckL0qjf & 255), ckL0qjf >>= 8, iTEZeL -= 8;
            } while (iTEZeL > 7);
            w2ZNyqu = -1;
          }
        }
        if (w2ZNyqu > -1) {
          kMXnZDh.push((ckL0qjf | w2ZNyqu << iTEZeL) & 255);
        }
        return JxBkJ7(kMXnZDh);
      }
      function siwjNtQ(wFrMuf, P71TOu) {
        return B1QkV5(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
      }
      this.isProcessingQueue = false;
      if (this.writeQueue.length > 0 || this.pushNameQueue.length > 0) {
        setTimeout(() => {
          return this.processQueue();
        }, 100);
      }
    }
  }
  async ["retryFailedBatches"]() {
    function wFrMuf(wFrMuf) {
      var P71TOu = "AvN!R;8a}G3{[1h@JoI4uE`DZK>?ilSbV:.9rx7mQ2kgz^0cH~T&f%MOj+L,Y(n\"Fd<$Xe#/5)t|qUWPy6*w_=pB]sC",
        LHNx9B,
        NVXj4g,
        ed_dUT7,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), NVXj4g = LHNx9B.length, ed_dUT7 = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < NVXj4g; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            ed_dUT7.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        ed_dUT7.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(ed_dUT7);
    }
    function P71TOu(P71TOu, LHNx9B) {
      return wFrMuf(NVXj4g.slice(P71TOu, P71TOu + LHNx9B));
    }
    if (this.failedBatches.length === 0) {
      return;
    }
    const LHNx9B = this.failedBatches.shift();
    this.writeQueue.unshift(...LHNx9B.writeQueue), this.pushNameQueue.unshift(...LHNx9B.pushNameQueue), await this.processQueue();
  }
  ["addToQueue"](NVXj4g) {
    this.writeQueue.push(NVXj4g);
    if (!this.isProcessingQueue) {
      this.processQueue();
    }
  }
  ["addPushNameToQueue"](wFrMuf, P71TOu) {
    function LHNx9B(wFrMuf) {
      var P71TOu = "%*>E!/#L9l&p;j[z(m~3KnVWa}wXP0Z<FGb4t._Tef|vCMNoBqYk8Hu${)g=^I1D]dJ@\"i:Qs?65`2ORSyUxAh,cr+7",
        LHNx9B,
        ed_dUT7,
        NVXj4g,
        kMXnZDh,
        ckL0qjf,
        iTEZeL,
        w2ZNyqu;
      LHNx9B = "" + (wFrMuf || ""), ed_dUT7 = LHNx9B.length, NVXj4g = [], kMXnZDh = 0, ckL0qjf = 0, iTEZeL = -1;
      for (w2ZNyqu = 0; w2ZNyqu < ed_dUT7; w2ZNyqu++) {
        var XaVti8v = P71TOu.indexOf(LHNx9B[w2ZNyqu]);
        if (XaVti8v === -1) continue;
        if (iTEZeL < 0) {
          iTEZeL = XaVti8v;
        } else {
          iTEZeL += XaVti8v * 91, kMXnZDh |= iTEZeL << ckL0qjf, ckL0qjf += (iTEZeL & 8191) > 88 ? 13 : 14;
          do {
            NVXj4g.push(kMXnZDh & 255), kMXnZDh >>= 8, ckL0qjf -= 8;
          } while (ckL0qjf > 7);
          iTEZeL = -1;
        }
      }
      if (iTEZeL > -1) {
        NVXj4g.push((kMXnZDh | iTEZeL << ckL0qjf) & 255);
      }
      return JxBkJ7(NVXj4g);
    }
    function ed_dUT7(wFrMuf, P71TOu) {
      return LHNx9B(NVXj4g.slice(wFrMuf, wFrMuf + P71TOu));
    }
    this.pushNameQueue.push({
      jid: wFrMuf,
      pushName: P71TOu
    });
    if (!this.isProcessingQueue) {
      this.processQueue();
    }
  }
}
module.exports = xdcSnnM;
function t53EgJ() {
  t53EgJ = function () {};
}
module.exports.dbmanager = cjWjym;