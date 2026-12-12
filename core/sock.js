var wNry6ty, sbzi0WS, qMDpo0, sVlagno, E5KfACE, dxvWvjX, Aaad76, aTii1Y, pys2VSU;
const qHcqUCJ = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5, 0xd, 0xe, 0x9, 0xb, 0xf, 0x13, 0xa, 0x212, 0x23d, null, !0x1, 0x5b, 0x1fff, 0x58, "slice", 0x10, !0x0, 0x12, 0x17, 0x7f, 0x2, 0x4, 0x5c0, 0x18, 0x66f, 0x6d3, 0x3, 0x770, 0x19, 0x1f, 0x15, 0x1e, 0x44, 0x8bf, 0x59, 0x100, 0x10001, 0x64, "\u2717", 0x1a, "\u2713", "ws", 0xd69, 0xbb8, 0x14, 0xf95, 0xfa0, 0xff5, 0xfff, 0xfbf, 0xea60, 0xf89, 0x11b0, "ev", 0x1453, 0x1489, 0x14a1, "\n[", 0x1d, 0x29, 0x1400, 0x16b7, 0x167c, 0x180d, 0x1853, "id", 0x18c4, 0x18ee, 0x22, 0x193b, 0x198e, 0x19cf, "on", 0x1b, 0x7d0, 0x1c38, 0x4b, 0x1ba1];
function xTKyIW5(wNry6ty) {
  var sbzi0WS = "P1/DjoY#Aa.?CEWSTO|vn!gM;w%{7~BQ,4[c(rZ]:)mN_>632G\"z<HU=@Ix}`qlX0F^e5f+hypt$LK9*Rsudk&JibV8",
    qMDpo0,
    sVlagno,
    E5KfACE,
    dxvWvjX,
    Aaad76,
    aTii1Y,
    pys2VSU;
  qMDpo0 = "" + (wNry6ty || ""), sVlagno = qMDpo0.length, E5KfACE = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
  for (pys2VSU = 0; pys2VSU < sVlagno; pys2VSU++) {
    var xTKyIW5 = sbzi0WS.indexOf(qMDpo0[pys2VSU]);
    if (xTKyIW5 === -1) continue;
    if (aTii1Y < 0) {
      aTii1Y = xTKyIW5;
    } else {
      aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
      do {
        E5KfACE.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
      } while (Aaad76 > 7);
      aTii1Y = -1;
    }
  }
  if (aTii1Y > -1) {
    E5KfACE.push((dxvWvjX | aTii1Y << Aaad76) & 255);
  }
  return MCPECn(E5KfACE);
}
function E_YnkDF(sbzi0WS, qMDpo0) {
  return xTKyIW5(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
}
wNry6ty = ")Bz0KIoT_/vESBRjh52R<mysXKGsEV(E94QXYN{[Q(fRwc*lIRvHj_SSfr^`4A!@:#3Paw$.dmVX7tn|^dEJpJfU\"WW9i^IGB:+y\"_P195L}8ioz4^TO0>>W>up%]ks(m=VbX{w]a#D7[kl\"Xs5f`dr96df>Cox#X&7zX&1=|B_km{,{rFI5]L;GfNN,p496B?O=9|c@*zkH?tx/qY8@%`uDeA~hPWhV{9[#<ey2/5}|~SE.c9xB@xhpmGDr;S<K7,Nk$=GD;aBhGv#S;\"/~Nz,35ow2Xx<18X|%N?,35k;%nTECZ$G:;a~`s9EZ!GCG:;aSt}f2|F<q2O]~SD/eg#WiD0a!LK#cv7x1T$ZgS~Q*sPAn$.):e,@+ef$Ol<1srI=qmBS0a}xTANF[y1>$$@j]2I<HssB;COO$Yo(wkJ7K2IyalxTANF[y1UM]L3$n;1SMz%Gqc|S!.r5TAY89Tf.2IpUQh?#NF2>cLki4<Fc~9I9RP`!D\"w.^&v:Qb;WUUhmpx;7Fj5)yeZ[ID,WN5tw}i1OCPyQ`NN!t8dNE*@;y)jkM<2=dz+Q{{L<*>7`}AEtT/W|~*zwUG5lBYPVC4NwU{eKBS`KWtvsYW;eKwL8E:OkXofBU(>mz(h#]7PjE.:3vsZ0Wy\"GDr;SDEPjE.Xxav7Fl^aT;c9egL9Qr$T({BvN|%HBtSm9e4;k})UiwPY:>4Fkt,t?y3d.FX@`>>%^CH`(?HL2MI5hLssrvB!LG1jh?Did}E,BQmRm<]0GeHO~SgQ>RSH$F\"IQ(z5tRIPJT$^HLwUUOQ,htgG{o{F:Gvdv<$i6bHB4fXHtM\"RETC@F$glz9STit_Psv_|eq~fmL>jB)N*cAJP~+tjB}vVsB2s5A|:4rzSKa\"(~<wfWZSr[b4X\"u@]Wb(ULcBB8W*@qQouEda8A4$^3x{q&JbxIKnV5(&<tr7vH[\"h$9M+RUNSr}s]9p78Zzp3x/R_U.wchGEE%SP<p*R_U.wchGEE%SP<p*R_Uhr\",,LUomR;o6!z9t>HBb$$Q:4u?G8O4GJq[;js%9&j;@%7J|96I8)j5(J`*&=AA.o$_BZ2:9QVsAw80o?=sDpW\"C5db@K8[UE&A~9U\"`qXi|a,g1E0yq3[:A,_[so{p7E1{<I0,n`y2_7W0FK}Mc2O,|wf!L6w$BSnmOXFNrPH)1H2EsKD2Q6<_Ps=FoW+6(SZID#o,?`yDDR=<%7s+YIKM<FRRyc8|pG6X4@Ps=Fz:Ocg=k0!\"ED;!#9*|v%v}I*9k`jW@.W%,wU\"E\"+^2{qa5|nV9KWL$MF|\"l#YSgncY7{<E96v6OJn#uYbE/v909>=mv#nDZvs+CINIE}a8&qUxLVAvJn(Cm$sb5N;Bd1)sKfAg{,Hvj`8D/zs?TW2U(qW=#t3qIB5~p$;al<W!*z`Q9R5~(gKf09\"?R{Z7JCgChHT;P?Kl=W{qpCXmAs>om<hWo#!Le^Wq+F1osHMT@VCK0n{r|pBm\"8$6#kE9%%k7_?4|R8v_\"w5}gme9}6n9zD}.IZhZ~K%8Rje8xi7OJYlU&!aB{|W35LZgFX9P?m^&`W+&N,1e8EGd>?#PkySToN9$uMQ%[kxEZQ!kPfY.oSsPky&(>NFnD@PzW8&iUSA_Bw{+$QuCyS>l.l!u0Pjy4EbS?H/t,vLloG=Db9^\"sT98|;z`\">T.3gX5!*lz{JBr$SUkZ~iKc;mywRwm2SN1@%RmsV/*g:*NO^nPXTel5FNz^hc2Uomlp&63*5GxY)jb$N5)gK/2u:IhJ;R?9|Z&3Di}JFzy\"mu+%i[H2_r$hnOW?P=g20_f6w0kj8yu}r)i1CUg2qUOBZRv2!_8s\"t%3;Nd@jqs%f=;X:I;Hscpqx5Mj:yE!|@R_ZV`8N~_%7Eh5h_eH!cAg!uN~8v+rbr#s4kwtcw#_jYBC/{IK%a[PSwMP!*m9VfDVnCy7E?B7gw]6L[f@TP$/PE~l0o;T`Gv]n,L7E?B7gw]6L[f@TP$/PE~l0o6GT%AO(qo@=^OJe|Qo3U,\"YCf5J<#54kKp)_>f1U|h*4[QqGNovKt>ia_tJLUm.s*E/!FUYzTq79uxq*&YW!FaY15,5CHyLqcz)aZuQ3d+goU|\"f!~ruD*s~@A!\"mLg#oOH#qV6oNc31Y}HbbG`f4>EQ!~mYj*j<RkGv7:`{Ka(v~>o@8yNcME1t7:%Q@6gE6[/FM)I,~*F:r6l69!qqfRs73xu09*\"ikWuwS`N{t)<8?GLU:FsgP?)e={?dZ!UL2IDz(FGjkh**{*Miu_CCQ[~{X[g=p!cr|&x{N|)Ymsx@s8cH3/!W;\"B#T+<|Sr@J:CS%hG,&Q=}x`E!r3>vB~.GxF2GENjR.69lqtEfC5!o,^J;ZU|0;xH9T$mtcRz?9Baw58bM]5t[B7z?|B6G#G~uLH5Xa>|KMCPdsO6F6:,9lv$8BVpGPf+%Cb:r@6Dg0*$@yNKrh,6F*6wU>Qt]PFKaUShjGjQX=R982W5{Bq9f\"@+E_yN3ArZ8$O%z||MM{we;JK?P$}:1e8z3|0/UgPIsRBj1TB5!N%6*26&0_CWf|Cb1Ga?R*K`Bp/BWYJ4^.`>Q$G&t?CWf|Cb1Ga?R*K`Bp/BWYJ4^aQ`}\"l<z~0;<7T!\"@hSTox^8Uzn~[P|ZE0*%d6lr7i~lMAb1lm=j.cB5I21n&6DX?h4Wu\"U7q1maZ(>FS3pI<>0qe7>Kzs5?[).[Vdp47I2^ZKIhm)J)H\".<|:=tsvKDE!S\"[0Oma)n.EP9Atw}q$KF>;jKFU[%Ve>;/a:7X#e,szroOZ#G%`2r&f9FuXNR4*a}|4tr47U87oAUmm=uQgQl.j8)[DR(aKT#Q&{a8]rj8Sj\"X/E!g:}Sfm[m0mG7uq&(aKT#Q&{U{B)}8f:)q6({Q.ZtX1oD^ynLE[9:q+__Nrlurnd)^8=Ss:c>(aKT#Q&{x<I~(R^8s.b_g!a(aKT#Q&{,}Y)(R3:b86({Q.rX_m\"u{QL:Z]V=ud6A@(aKT#Q&{{8#7&}:ZQYvX9@CO>I[mwh:dOtI7>DvC>4rK*b]Z)9(aKT#Q&{c<#oS*JZt*|Z$<CO>ItV49:X8L?Z.tNF]?.N>*1P(aKT#Q&{O}:jS*JZt*|Z$<CO>IX>gY+*aN.tNF]?.N>*<.E(aKT#Q&{h?mXJ0sF38|Z+ZR7Ekx$N&<(aKT#Q&{h?mX]}.F~O+0>Q.[P|Z7tEFu62TC!QX/f]<xEkWG\"{:^8yQJga#!<Xw]eKobPzBYj^n8a%zZB?|_p`~%jp@;z^Y0ui\"R1BXz^\"c=NB[Q9b1F?6H$5>chPzsJKeO}IB,gIqPK2>k2,<FXBSAh!#9!;Yk;,3upWPYrEvdu\"rNW!(<ToW?XkVZqq@S*!H=>w:9Mh]rN>.$nedz2?IyaITe.NUqDd+lK*oNr28`Ry2~j72(`S;R2#2zM(n(xF$L!gP]#nj4<LQ||2&6io7E%xhRF2NtX5P#guJ28<)0CnTsBOn2nOfdZo..@NN.p!sG@5u7(GqrX1q{[R_XTmHmP*kXEtDMfgzOOl@bIo7ZnBjUIE~f4Fx@%smbi>.&U3|XzS>\"{/_g_&K4/K*{DPFlaO68>peqWM/=!xFl2=?(.yq4MGYP0J:zxIa^mM@L/vpL/5UM~r%2IyalxO3$Oa$/qn:V#9dG3Xh/L1Cf1leLTOEXKGU6H|FNHbr}iAhlWi[U+3E5.it_xv|q<s$EkEhtw>/wAfC~I42FP[\"cNAa&V>~R_Qu@fxa1\"c{$`gg/gc1)YqU:kg*A;b1~YYE.y8WZ/pV4H]J6&;.G8WZM1,L2Pojy{e_0gLZ_#TtBzi_`f!)u]#ZLLPUkk&X`B1TYY9@I7^^AQ$A9IrBT1gw+U[|Bo?L#Y<T(0U/wDiamU1QnQ;.bg2s]DUL(a+11/;j,4iVTs!#g_CC0W)jQFwRdSNs#]?P/nG|1z]ljRpIZX^0%J]l,Y=radk!^hiiAHl.qJAbIe?EsMVkSid&J<ZRhCkUWnSN>AO{0&.p^idaF0%Yn@S_^gmsA`i9@LTy2qBO{r~@p^@/Hn@qJLsVC{2WIY$Tvhbg4_#pFK&[:Tgdbw[C5=de=kwK_BpE2iUq:kex#+VS>i#N1_|rn~vg^Bb(jY#!BgpQEsfu;1Yb@5WLZ_#4LMH{BdH9@=gc}E1~P9iPkmi*_:f:I)&d&%p0+I|w|Pa7N<r*Bgt;s4UE.\"7&p[TGM~},b4L/y#*`p9qDrBT1gw+/7ZT%0h2w,>f|g_=Rj%$T\"_[2gjT4hLtX*jMWI^5}%U@f_/bsS_M*v`Nwwr@z&dbBDkK5H7<a@AH$TTK7tO1)$^pR%KNb@8ty25V$h?wQcs}C[ll+B#6}IZ}78jYn~2EA`uDb+!MPk+er~5&O2{[&\"iwD&spCZ!)=e[ni5T(3>yz3xn/a*YYE.y8WZs)C$fcR:|(*_`8euZ[qCX?oOwWrX:l_mlL[LdWC(ZdWKkg13e$!M&NoQ4|(ljQNir@mr,`wDoh\"i/(r&9AH~I~gJ+h#?}~*]*PNS>CdZm1T:YjK(77:lRC$/y4Z=Q4.z&O2=aI;(1Y6@jp(b+CK$A?r!/U7{A]>EpX_S<agy9N,Jmca}h9%.(|OepMAC5,z3$ibjJ_h::XY@Wu}1OaXeB2Qq)q0CwF;,}F|6m^6FyQaX94(Zx8W~\"]GRrbqP8aflh3d+)Gkn/M:v+UP@3vZ2kaXU7D9HUQS)Q3lE~sE4Ppn,D%KG@i\"4tH|3RrYJeu$.x0(d_xw:l[2g$uUUx08W?q0S(F/woq0bomv~`lCa0`$`|q\"Jk!39[@L3P:+<(U{)G}=4]HZzs=h$cvD{4cLWm)BX=Q;J$t>oN}^+pxL3P:0:jOVfs<^+@x9X&ImB=6Vfu=i+c[VX=Q[92vVYTh8W~.vmDF]Bxd;BMqiRdfs{j>kw~dWH3[C6\"}r;.LT^=k&f&6a~Nz]3_AlY$3Iwf&Uz]BqM#zEoQ;Wis{*_ggfA25_mAO=rBTUp(b/ZhFn|lob%0th7zRaXQ5V;GK`wU$Dk[x=`?IW*ls_~VSa+eC>fJ=O6S1x>P{Ro@L!_:Yc@qeC>fJ=O6S1x>z6!@5cS,ZNkjkbU%dOx>j\"rM:zS)nEaMxa;=Z3EY%|C<|vBABW_~CXyx=frY${o#<(B}kI2XX]h2H)^(|Hy53f;Tn~Bc*}oM||Xq3HB.lJ7JR!]4oZf]j(GC7LU\"|]gGG_:<c4q7{;+2_kp2EK5d?Op1tEh_w=GXiW(|QDzKQ!wz4byMp<wZpc~w+!OAY^GOPdW0E?sn{(8u4fQC$q%{G9d!xbdD]jT@.Xm>y+j/~kSIC[<I80.Dp3e&,y]A^{?OQHEd@8TNO}u>~]omgnK4HgeD*?,tgOC#B|N{?>yLz:02JSR}ufk#U@_)qCHt4zssIe3ps&+F8KdS?v1XAyUz)=9eRC=gOMrptGZ:Ji|r[=dnpeE,MQOMrpGSp@Vm!L?=dn2eSM3eN5J4}U:0LwjR*Vz)iDa2UL~.l$(meN5`,C|F8gHl;;~da0E<,C|F8gHl;;~da0E<,C|H?eO3]|7f,Eb)u=tBj$Gy//q!L{vl_eSZ9>A(p~t}(Ac~hUmt)Q_^2=d?VD5`DR+|\"26#tIk!lD&/lBu|JfB3/.iw5JXL{vBbzQXu|JfB3/.iw5JvA[(z*7fLK/B1$p&Lcd#bI24T.H7r/$[Fg+Tx~O#YzhxfW:Du}rh!Ro\"03{xb/:fV:f1G>d3x?_FW~i@=u?1`oksAGE%a~jk}MK)6CZG$xSOG+!6hu}KeuqLY$w6q[~N/D#`[1a(LG4cH3Pt~C]s)2{3nvdO6!),|eR$(gKcE+}V>/GZ2B},|f/B@?&pogps^PIem,18rCXTQpbo!\"IybVHv2?FUfYrsP0m&s$P5X0+t>7[TyK3]?F@3z;>RuM>PG&rxD)O]uQ9GUD#rj]dNf@t*+@?FXX!tu|mn=,jT1xTs9Qq7cJL_$r\"GzFflt/ccm.9~.#%X:9voeP&}bH*k|>]f[@5,Ug%x3*sU).V1wxoGdO6[p*yUOPoV&{Dg)IDg1NU2]r_|+Bx[vy^<kbu`MZgmAW6oo6SvMD4np(M|sqr[:FeC>fJ=O6R)uXzkmnTTeEM)AyoM[F<>VqN,@W[>\"=O,V?W<FjnF#[(b.XqGP3+[Vu#L,COkv,#+6@UGBdpx<Xy4.s.0+o{Ie4ZE$6p,.%}ilg7])17a~Ie4ZE$6p,.RlLf$Q:Zv5xmD%@&~BT2MSc5z.:4eF~l+o/@Cj[1+$8*z2_rM0H)WmlE|6zbIe4ZE$6po4=:/E)%<Gux6~uWv0>8hxuX$0#1vQ/u7TAf[N`VZnhvBT*|4*Wo|UkBTdPB+yX?{~H5dnuH\"1J_wp>h6tjN&kv,#+6@UGBdpYW/agvspnBh{>\"L?s.ASY)zT,xb2!BxYj_HApzVIX>nqSB+p8d^y]o|~hQX%;0w2_ftY\"~mh8R.1yb[n<D)~8ztxB6y:w~$a_eA=&~3Z^Qyrm5i[y!BxYj_HA@nwOp9h|?~o1A:Q8hdy<}cffOEZ%0th7zRaXQAQ`I/v8!=U.eW5_o;LUUGBu:mt_cvvs~!%B>OOwpI#qsOEjFB>++Ls+E?H8.zbst=4/Y#&j8~s%mc%+.|oSL+>:vEZRgMH:LI%$Stv!gLP*7E83DCMS1ze<ybyPd?1rUAY5RT:zT;iFNr!AcBn=5U9L8:=:7%`QLi,/C?D&cX3vyr{4bexC}I~UN5S5cx22jc01hAH;9I~yx/WLC_:,EIgi[U|I!0h`m([LIB=s:Q\"`cx22jc01hAH;9I~yx/xY_Y~1a\"N>(+)e@{UI@|NXgl&9i+)ezRukgA`WsI;9Lx?mzRpkO.|Q+pW`/z$4qRbFM@gX[@2Tm/kCg;},W.gX2lL9%EnCg;MRC/bk@\"zNse)dw:{4%z<f+p(DP`T`cx22jc01hAH;9I~yx/WLvibkA\"zNse)dw:{4%z<f+p(DP`T`cx22jc01hAH;9I~yx/WLvibkA\"rE7J94wIKMgIXFYtl!4Y*V*G9rkG_BZ3R}F|=?)`dJ;[f|)7h6|T#KH:_`oIZiM?A}Z)C4=7kD3QUK=1IfV8w])bB]nd_,d{eaTx{5\"p?~3<9Z/ZOpd*bPqOa!%+7o=K1z5z<KNRPQQ6.K/J9R)#Zh<1b(%3gdNCg?e?XO?%D*v7JkxWL[>IOAVnf6qMu9Iz&G)E5yq4[}{F<T)vUV|Ma8g}kz|RRw!%nW%:DGKhX/1f$#&U({55eoBXdptI\"910lq:gQ\"uw3NFE*I`3]U%pU{Vf>75Ci^&Z`gQfa{$~TypOYMvGh9FnS]l<Lip%5Pt~a{P(@FCetFTGQX;.,]@}=`ZZUv[Gc?aD<m;&Uu;jQ?1la{$~TypOYMMCh9FnS]l<Li+)sf0t2bcn+%Shc/ut<fQSV\"tPdD$~y/=x<H4&8#(.QWE;Fi8/r0>@R9GQzX.<D!mn^0+0/u:1xD2+6[q#ofa{$~TypOYMMCh9FnS]l<LioS#|`),|e3Km]2]$)aWM|O8TGXyM64A[=ktH~oJI|QPWLid[H/<ff}%90Sq:lQIKFf$O*wi%`c,IhL`KP)Zs|Xy|~:lQIKFf$Oz>*}rr\"ae,,9Z/#OnuPh.Q}!~S#L[9lxD(59QVzf\"U@B/(jl0o{Iy4<2pWm\"l(,j;``lcO3t1*IyQMQ\"2mkg\"`fiaysrap!2wP)Vf+\"U%XC*,lgbt|[D}}TW^aa@]KTY#;NH.Uuou#!.bi.Y2F0n`cNecfT:big,U%*FBL[3$W`=&r5RZYQ{T[C3$W\"&d(nIRWtKQS`JWu@EKh3jK\"U%XC*,lgbt|[D}}TW^aa@]KkxUz~;AiCJC.8\"27k6/Tx}:7u#O@wYgbX,;lkP|wRMnI]2N*P@bzf%%&jyB6QYjI5(KNR]v#mt*mzmNML%e[wiiTkn2kMkpLuPsOmoaxlHvRN6uA4gDABzJaSelNeiwD2u9QkwUFBagH5mofn9OH0pI7Qq57j4hny0Su30qutxGV7oQllPfhHqcOFPT2AVdsR6XYLQh1GoJOhzX2yTt7Vx5D";
function suWA8P() {
  var wNry6ty = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    sbzi0WS,
    qMDpo0,
    sVlagno;
  sbzi0WS = void 0x0, qMDpo0 = [];
  try {
    sbzi0WS = Object, qMDpo0.push("".__proto__.constructor.name);
  } catch (e) {}
  Qb5OEb: for (sVlagno = 0; sVlagno < wNry6ty.length; sVlagno++) try {
    var E5KfACE;
    sbzi0WS = wNry6ty[sVlagno]();
    for (E5KfACE = 0; E5KfACE < qMDpo0.length; E5KfACE++) if (typeof sbzi0WS[qMDpo0[E5KfACE]] === "undefined") continue Qb5OEb;
    return sbzi0WS;
  } catch (e) {}
  return sbzi0WS || this;
}
sbzi0WS = suWA8P() || {}, qMDpo0 = sbzi0WS.TextDecoder, sVlagno = sbzi0WS.Uint8Array, E5KfACE = sbzi0WS.Buffer, dxvWvjX = sbzi0WS.String || String, Aaad76 = sbzi0WS.Array || Array, aTii1Y = function () {
  var wNry6ty = new Aaad76(0x80),
    sbzi0WS,
    qMDpo0;
  sbzi0WS = dxvWvjX.fromCodePoint || dxvWvjX.fromCharCode, qMDpo0 = [];
  return function (sVlagno) {
    var E5KfACE, Aaad76, aTii1Y, pys2VSU;
    Aaad76 = void 0x0, aTii1Y = sVlagno.length, qMDpo0.length = 0;
    for (pys2VSU = 0; pys2VSU < aTii1Y;) {
      Aaad76 = sVlagno[pys2VSU++], Aaad76 <= 127 ? E5KfACE = Aaad76 : Aaad76 <= 0xdf ? E5KfACE = (Aaad76 & 31) << 6 | sVlagno[pys2VSU++] & 63 : Aaad76 <= 0xef ? E5KfACE = (Aaad76 & 15) << 12 | (sVlagno[pys2VSU++] & 63) << 6 | sVlagno[pys2VSU++] & 63 : dxvWvjX.fromCodePoint ? E5KfACE = (Aaad76 & 7) << 18 | (sVlagno[pys2VSU++] & 63) << 12 | (sVlagno[pys2VSU++] & 63) << 6 | sVlagno[pys2VSU++] & 63 : (E5KfACE = 63, pys2VSU += 3), qMDpo0.push(wNry6ty[E5KfACE] || (wNry6ty[E5KfACE] = sbzi0WS(E5KfACE)));
    }
    return qMDpo0.join("");
  };
}();
function MCPECn(wNry6ty) {
  return typeof qMDpo0 !== "undefined" && qMDpo0 ? new qMDpo0().decode(new sVlagno(wNry6ty)) : typeof E5KfACE !== "undefined" && E5KfACE ? E5KfACE.from(wNry6ty).toString("utf-8") : aTii1Y(wNry6ty);
}
function osyJJim(wNry6ty, sbzi0WS, qMDpo0) {
  switch (wNry6ty) {
    case "l6IaZX":
      return sbzi0WS * qMDpo0;
  }
}
<<<<<<< HEAD
function c8uAGgP() {}
function htM6V4() {}
const {
    Boom: EjHklXn
  } = require("@hapi/boom"),
  gXRGZD = require("node-cache"),
=======
let baileysApiPromise;
async function getBaileysApi() {
  if (!baileysApiPromise) {
    baileysApiPromise = (async () => {
      const mod = await import("baileys");
      const api = mod.default && typeof mod.default === "object" ? mod.default : mod;
      const baileys = {
        makeWASocket: mod.makeWASocket ||
          (typeof mod.default === "function" ? mod.default : null) ||
          api.makeWASocket,
        useMultiFileAuthState: mod.useMultiFileAuthState || api.useMultiFileAuthState,
        makeCacheableSignalKeyStore: mod.makeCacheableSignalKeyStore || api.makeCacheableSignalKeyStore,
        fetchLatestBaileysVersion: mod.fetchLatestBaileysVersion || api.fetchLatestBaileysVersion,
        DisconnectReason: mod.DisconnectReason || api.DisconnectReason,
      };

      for (const name of Object.keys(baileys).filter((key) => key !== "DisconnectReason")) {
        if (typeof baileys[name] !== "function") {
          throw new Error("The installed Baileys package does not expose " + name);
        }
      }
      if (!baileys.DisconnectReason) {
        throw new Error("The installed Baileys package does not expose DisconnectReason");
      }

      return baileys;
    })();
  }
  return baileysApiPromise;
}

async function getBaileysVersion() {
  const { fetchLatestBaileysVersion } = await getBaileysApi();
  const result = await fetchLatestBaileysVersion();
  if (!result || !Array.isArray(result.version) || result.version.length !== 3 ||
      !result.version.every(Number.isInteger)) {
    throw new Error("Baileys did not return a valid WhatsApp Web version");
  }
  return result;
}
const gXRGZD = require("node-cache"),
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
  fnRbOv = require("pino"),
  i5Jkp4U = require("axios"),
  fVA1bQM = require("path"),
  VsgBCqS = require("fs"),
  ddYCzWF = require("chalk"),
  xqqBFcb = require("pm2"),
  {
    exec: pjzgMo
  } = require("child_process"),
  {
    toBoolean: UDGjDpH,
    prefix: Ylvkzc,
    cache: UxEptlx,
    dlPngs: x30xdd,
    restoreMuteTimers: IcSTrJb,
    Baileys: O39pAW6,
    formatTime: edMprS
  } = require("./func"),
  YdKzQd = () => {
    return require("../config");
  },
  {
    commands: l0CfgT,
    init: j9dfqo
  } = require("./plugin"),
  {
    initializeStore: YS4DNt8
  } = require("./db"),
  ou0UN1 = require("./handler/msg"),
  ynPBRM = require("./handler/poll"),
  fl48rH = require("./handler/group"),
  cmdmF9 = require("./handler/edit"),
  {
    handleAntilinkEdit: ytzAu_,
    toBoolean: UDGjDpH
  } = require("./func"),
  cPm2Dv = require("./handler/sock"),
  {
    antidelete: VGZpEL
  } = require("./handler/del"),
  {
    sendStatus: Algi89q,
    startStatus: aGPDwB,
    stopStatus: pSAEmC
  } = require("./handler/bstatus"),
  {
    checkNdUpdate: EW2c2A
  } = require("./upd"),
  {
    getData: aFVST1I,
    storeData: XrhBlAy
  } = require("./db");
require("./db/db");
const b3MB_e = new gXRGZD(),
  T1pVR4V = YdKzQd().OWNER_NUMBER,
  BnOTG6R = "" + T1pVR4V + "@s.whatsapp.net",
  uhDFLmR = (YdKzQd().WORKTYPE && YdKzQd().WORKTYPE.toLowerCase().trim()) == "public" ? "public" : "private";
pys2VSU = fVA1bQM.join(__dirname, "session"), 0, null;
let iBqqyH = null,
  lP5pMni = null,
  iu4JTpy = null,
  z0MG3T = false,
  zM8oQK = false,
  N78uQu = null,
  OKF16d = false;
const YsCKwt_ = new WeakSet();
let buEfyi = true,
  uWU_Tw = 0,
  UR5dgP = 0,
  rBQjbm = 0;
async function WZsY87(sbzi0WS, qMDpo0) {
  if (!qMDpo0) {
    qMDpo0 = function (qMDpo0, sVlagno) {
      return sbzi0WS(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
    };
  }
  if (!sbzi0WS) {
    sbzi0WS = function (sbzi0WS) {
      var qMDpo0 = "ex](K#Q^l6LDuwoz_ti:}5PTmbG=@/d)<cY%y>kh8pSa0!7E4UBMF?3v2*qZ.C1WX&rV9g$Hf;{s[,\"|AOInNJj+`R~",
        wNry6ty,
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU;
      wNry6ty = "" + (sbzi0WS || ""), sVlagno = wNry6ty.length, E5KfACE = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
      for (pys2VSU = 0; pys2VSU < sVlagno; pys2VSU++) {
        var xTKyIW5 = qMDpo0.indexOf(wNry6ty[pys2VSU]);
        if (xTKyIW5 === -1) continue;
        if (aTii1Y < 0) {
          aTii1Y = xTKyIW5;
        } else {
          aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
          do {
            E5KfACE.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
          } while (Aaad76 > 7);
          aTii1Y = -1;
        }
      }
      if (aTii1Y > -1) {
        E5KfACE.push((dxvWvjX | aTii1Y << Aaad76) & 255);
      }
      return MCPECn(E5KfACE);
    };
  }
  return (await aFVST1I("lastConnMsgTime")) || 0;
}
async function qfLphA9(wNry6ty) {
  await XrhBlAy("lastConnMsgTime", wNry6ty);
}
async function bPycWb() {
  return (await aFVST1I("lastSessionId")) || null;
}
async function PCVMTS(sbzi0WS, qMDpo0, sVlagno) {
  if (!sVlagno) {
    sVlagno = function (sbzi0WS, sVlagno) {
      return qMDpo0(wNry6ty.slice(sbzi0WS, sbzi0WS + sVlagno));
    };
  }
  if (!qMDpo0) {
    qMDpo0 = function (sbzi0WS) {
      var qMDpo0 = "Qn<Ur&,;_BTbJ$2otR3v8*56SWw:N/A9c@qmk}z^)YxOMhuFKG>L7?~0Xs{CIg%(\"|Hj.Eef]Dy`!4#1plV=[id+PaZ",
        sVlagno,
        wNry6ty,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU;
      sVlagno = "" + (sbzi0WS || ""), wNry6ty = sVlagno.length, E5KfACE = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
      for (pys2VSU = 0; pys2VSU < wNry6ty; pys2VSU++) {
        var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
        if (xTKyIW5 === -1) continue;
        if (aTii1Y < 0) {
          aTii1Y = xTKyIW5;
        } else {
          aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
          do {
            E5KfACE.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
          } while (Aaad76 > 7);
          aTii1Y = -1;
        }
      }
      if (aTii1Y > -1) {
        E5KfACE.push((dxvWvjX | aTii1Y << Aaad76) & 255);
      }
      return MCPECn(E5KfACE);
    };
  }
  await XrhBlAy("lastSessionId", sbzi0WS);
}
function aj_QWmA(sbzi0WS, qMDpo0) {
  if (!qMDpo0) {
    qMDpo0 = function (qMDpo0, sVlagno) {
      return sbzi0WS(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
    };
  }
  if (!sbzi0WS) {
    sbzi0WS = function (sbzi0WS) {
      var qMDpo0 = "+?NvsAf#YoU_TD:KrG~^]Hb|04Rk,JCxq9u{*%lMS75en1!)W(yw6Q;m[FI2<LZ\"gtiaXOE@dz&.`8Bj}>/Ph3$cVp=",
        sVlagno,
        wNry6ty,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU;
      sVlagno = "" + (sbzi0WS || ""), wNry6ty = sVlagno.length, E5KfACE = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
      for (pys2VSU = 0; pys2VSU < wNry6ty; pys2VSU++) {
        var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
        if (xTKyIW5 === -1) continue;
        if (aTii1Y < 0) {
          aTii1Y = xTKyIW5;
        } else {
          aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
          do {
            E5KfACE.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
          } while (Aaad76 > 7);
          aTii1Y = -1;
        }
      }
      if (aTii1Y > -1) {
        E5KfACE.push((dxvWvjX | aTii1Y << Aaad76) & 255);
      }
      return MCPECn(E5KfACE);
    };
  }
  const sVlagno = fVA1bQM.join(pys2VSU, "creds.json");
  return VsgBCqS.existsSync(sVlagno);
}
if (!VsgBCqS.existsSync(pys2VSU)) {
  VsgBCqS.mkdirSync(pys2VSU, {
    recursive: true
  });
}
const P_3dc74 = wNry6ty => {
  return new Promise(sbzi0WS => {
    return setTimeout(sbzi0WS, wNry6ty);
  });
};
function fFYUBY(sbzi0WS, qMDpo0 = "ERROR", sVlagno, E5KfACE) {
  if (!E5KfACE) {
    E5KfACE = function (sbzi0WS, qMDpo0) {
      return sVlagno(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
    };
  }
  if (!sVlagno) {
    sVlagno = function (sbzi0WS) {
      var qMDpo0 = "\"85C:(_[IDa=G0|luH@WKP3<go!RxqtysLdji#6?~feU.M;4SFN}7vmh+r%]zk$Z){VnT2c,AQwXb9>/*BpJ^`E&OY1",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        wNry6ty,
        pys2VSU,
        xTKyIW5;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, wNry6ty = 0, pys2VSU = -1;
      for (xTKyIW5 = 0; xTKyIW5 < E5KfACE; xTKyIW5++) {
        var E_YnkDF = qMDpo0.indexOf(sVlagno[xTKyIW5]);
        if (E_YnkDF === -1) continue;
        if (pys2VSU < 0) {
          pys2VSU = E_YnkDF;
        } else {
          pys2VSU += E_YnkDF * 91, Aaad76 |= pys2VSU << wNry6ty, wNry6ty += (pys2VSU & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, wNry6ty -= 8;
          } while (wNry6ty > 7);
          pys2VSU = -1;
        }
      }
      if (pys2VSU > -1) {
        dxvWvjX.push((Aaad76 | pys2VSU << wNry6ty) & 255);
      }
      return MCPECn(dxvWvjX);
    };
  }
  const dxvWvjX = new Date().toISOString(),
    Aaad76 = "\n[" + dxvWvjX + "] " + qMDpo0 + "\nMessage: " + (sbzi0WS.message || "Unknown error") + "\nStack Trace:\n" + (sbzi0WS.stack || "No stack trace") + "\n\nRaw Error Data:\n" + JSON.stringify(sbzi0WS, null, 2) + "\n\n==============================\n",
    aTii1Y = fVA1bQM.join(__dirname, "disconnect.log");
  VsgBCqS.appendFileSync(aTii1Y, Aaad76);
}
async function Jm6VYdV(sbzi0WS, qMDpo0, sVlagno) {
  if (!qMDpo0) {
    qMDpo0 = function (qMDpo0, sVlagno) {
      return sbzi0WS(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
    };
  }
  if (!sbzi0WS) {
    sbzi0WS = function (sbzi0WS) {
      var qMDpo0 = "E2BhG|Zi(um1QL*X{CT<)rjM+Unw9>~x5d,:kcpPqF@[b?.yNSeA73J#HtvRa_I^gY46%$]WVO=}&;zso\"8/0KDl!`f",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        xTKyIW5,
        E_YnkDF;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
      for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
        var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
        if (suWA8P === -1) continue;
        if (xTKyIW5 < 0) {
          xTKyIW5 = suWA8P;
        } else {
          xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
          } while (aTii1Y > 7);
          xTKyIW5 = -1;
        }
      }
      if (xTKyIW5 > -1) {
        dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
      }
      return MCPECn(dxvWvjX);
    };
  }
  sVlagno = YdKzQd().SESSION_ID;
  if (!sVlagno && !aj_QWmA()) {
<<<<<<< HEAD
    function E5KfACE(sbzi0WS) {
      var qMDpo0 = "LU%gX=3+AwF@[cN>_t5$KaHJEvYTB9Q:D7PVl4](,uxs.oM^\"I|?e<`);biy18nfCSm~WjpZ2Ghr!OR*q6d#z/0&}k{",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        xTKyIW5,
        E_YnkDF;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
      for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
        var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
        if (suWA8P === -1) continue;
        if (xTKyIW5 < 0) {
          xTKyIW5 = suWA8P;
        } else {
          xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
          } while (aTii1Y > 7);
          xTKyIW5 = -1;
        }
      }
      if (xTKyIW5 > -1) {
        dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
      }
      return MCPECn(dxvWvjX);
    }
    function dxvWvjX(sbzi0WS, qMDpo0) {
      return E5KfACE(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
    }
    console.log("NO SESSION ID/CREDS.JSON FOUND, GET ONE: https://kordai.tech/session (alt: https://kordai.tech/session)"), pjzgMo("npx pm2 stop kord-v2", sbzi0WS => {
=======
    console.log("NO SESSION ID/CREDS.JSON FOUND, GET ONE: https://muna-pair.onrender.com"), pjzgMo("npx pm2 stop muna", sbzi0WS => {
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
      if (sbzi0WS) {
        function qMDpo0(sbzi0WS) {
          var qMDpo0 = "fULNT=YF*D3s:a{]l6.?hv1gEWGK,;QRcV&2AB#$r~^o@u+|4nkzi[(`%!jI>wZq_5/x\"pbM890dSH7Pytm}O)JeX<C",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function sVlagno(sbzi0WS, sVlagno) {
          return qMDpo0(wNry6ty.slice(sbzi0WS, sbzi0WS + sVlagno));
        }
        process.exit(1);
      }
    });
    return;
  }
  if (sVlagno && sVlagno !== "") {
    try {
      function Aaad76(sbzi0WS) {
        var qMDpo0 = "}+g&q\"V9$s8n]<D1^x,?~eaI*=ZJTF@u3KBCdRQP|X/m.4SH){!bkYvNAjzy:72lGWU6ML#;%0[`h(f_oi5prOwc>Et",
          sVlagno,
          E5KfACE,
          dxvWvjX,
          Aaad76,
          aTii1Y,
          xTKyIW5,
          E_YnkDF;
        sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
        for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
          var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
          if (suWA8P === -1) continue;
          if (xTKyIW5 < 0) {
            xTKyIW5 = suWA8P;
          } else {
            xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
            do {
              dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
            } while (aTii1Y > 7);
            xTKyIW5 = -1;
          }
        }
        if (xTKyIW5 > -1) {
          dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
        }
        return MCPECn(dxvWvjX);
      }
      function aTii1Y(sbzi0WS, qMDpo0) {
        return Aaad76(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
      }
      const xTKyIW5 = await bPycWb();
      if (xTKyIW5 === sVlagno && aj_QWmA()) {
        function E_YnkDF(sbzi0WS) {
          var qMDpo0 = "VjsOc%H*U\"m2M0etxChlJo:W.7&)#r]5K>v,=(a+fXFwD43yAB/qN18k_G|~EIS@QYgzZb{u9`}[Tn^!;LpdiRP6$?<",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function suWA8P(sbzi0WS, qMDpo0) {
          return E_YnkDF(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        function osyJJim() {
          var sbzi0WS = function (sbzi0WS) {
            var qMDpo0 = sbzi0WS.length,
              sVlagno,
              E5KfACE,
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              E_YnkDF,
              suWA8P,
              osyJJim,
              htM6V4;
            if (qMDpo0 < 2) return 0;
            sVlagno = Math.max(...sbzi0WS), E5KfACE = Math.min(...sbzi0WS);
            if (sVlagno === E5KfACE) return 0;
            dxvWvjX = Array(qMDpo0 - 1).fill(Number.MAX_SAFE_INTEGER), Aaad76 = Array(qMDpo0 - 1).fill(Number.MIN_SAFE_INTEGER), aTii1Y = Math.ceil((sVlagno - E5KfACE) / (qMDpo0 - 1)), xTKyIW5 = 0;
            for (E_YnkDF = 0; E_YnkDF < qMDpo0; E_YnkDF++) {
              if (sbzi0WS[E_YnkDF] === E5KfACE || sbzi0WS[E_YnkDF] === sVlagno) continue;
              xTKyIW5 = Math.floor((sbzi0WS[E_YnkDF] - E5KfACE) / aTii1Y), dxvWvjX[xTKyIW5] = Math.min(dxvWvjX[xTKyIW5], sbzi0WS[E_YnkDF]), Aaad76[xTKyIW5] = Math.max(Aaad76[xTKyIW5], sbzi0WS[E_YnkDF]);
            }
            suWA8P = Number.MIN_SAFE_INTEGER, osyJJim = E5KfACE;
            for (htM6V4 = 0; htM6V4 < qMDpo0 - 1; htM6V4++) {
              if (dxvWvjX[htM6V4] === Number.MAX_SAFE_INTEGER && Aaad76[htM6V4] === Number.MIN_SAFE_INTEGER) continue;
              suWA8P = Math.max(suWA8P, dxvWvjX[htM6V4] - osyJJim), osyJJim = Aaad76[htM6V4];
            }
            suWA8P = Math.max(suWA8P, sVlagno - osyJJim);
            return suWA8P;
          };
          console.log(sbzi0WS);
        }
        console.log(ddYCzWF.green("✓ Session ID unchanged, using local credentials")), rBQjbm = 0;
        return;
      }
      console.log(ddYCzWF.yellow("⚠ Session ID changed or missing local creds, fetching from server..."));
      const htM6V4 = sVlagno.replace("kord_ai-", ""),
        EjHklXn = [(process.env.KORD_DASH_URL || "https://muna-pair.onrender.com").replace(new RegExp("\\/$", ""), "")];
      let gXRGZD = null;
      for (const fnRbOv of EjHklXn) try {
        function UDGjDpH(sbzi0WS) {
          var qMDpo0 = "BfePV^9l{EOC=+*]RZ3LI18H4.utmK#SyTAkbvG;i~dq!wsh6&zJN5Qn\"}g[?r<D$x@j`%:,M)F(/p>2o7|0U_YacXW",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function Ylvkzc(sbzi0WS, qMDpo0) {
          return UDGjDpH(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        const UxEptlx = await i5Jkp4U.get("" + fnRbOv + "/api/files/fetchv2/" + htM6V4 + "?apikey=kordAi.key", {
          timeout: 0x4e20
        });
        if (UxEptlx.data?.status === "success" && UxEptlx.data?.data?.files) {
          gXRGZD = UxEptlx;
          break;
        }
      } catch (e) {
<<<<<<< HEAD
        function x30xdd(sbzi0WS) {
          var qMDpo0 = "2x3d=k%g^\"_6HFBzO@p$X1m?/N(7o:lRt>Lb;nK#QD|9u!je`v&E~+aZ.W0){fyUcCV8G]w5q*r<sJTi4SPMY,[hA}I",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function IcSTrJb(sbzi0WS, qMDpo0) {
          return x30xdd(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        console.log(ddYCzWF.yellow("session fetch via " + fnRbOv + " failed, trying next..."));
=======
        console.log(ddYCzWF.yellow("Session download from " + fnRbOv + " failed" + (e.response ? " (" + e.response.status + "): " + (e.response.data?.message || "Request rejected") : ": " + e.message)));
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
      }
      if (gXRGZD && gXRGZD.data.status === "success" && gXRGZD.data.data?.files) {
        function O39pAW6(sbzi0WS) {
          var qMDpo0 = "tVn?*Q[0BZDS@$AWIE>j`v);zl1<xb%83:HUFT_M^&]O#aKq,w4!/kcg9Js7f|=yiXm{o~25G}RrL\"p(+NuhPYe.d6C",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function edMprS(sbzi0WS, qMDpo0) {
          return O39pAW6(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        const l0CfgT = gXRGZD.data.data.files;
        for (const j9dfqo in l0CfgT) {
          function YS4DNt8(sbzi0WS) {
            var qMDpo0 = "w1!SeQ[d,m];#>c5%GF6{(7V\"2M_*oBIu=n:XROap9Yg@^xLj/WyiJ0N38<}UsZCH?`tE.~+$DTPqrK|Ak)f4&zhblv",
              sVlagno,
              E5KfACE,
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              E_YnkDF;
            sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
            for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
              var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
              if (suWA8P === -1) continue;
              if (xTKyIW5 < 0) {
                xTKyIW5 = suWA8P;
              } else {
                xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
                do {
                  dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
                } while (aTii1Y > 7);
                xTKyIW5 = -1;
              }
            }
            if (xTKyIW5 > -1) {
              dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
            }
            return MCPECn(dxvWvjX);
          }
          function ou0UN1(sbzi0WS, qMDpo0) {
            return YS4DNt8(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
          }
          VsgBCqS.writeFileSync(fVA1bQM.join(pys2VSU, j9dfqo), JSON.stringify(l0CfgT[j9dfqo]));
        }
        await PCVMTS(sVlagno), console.log(ddYCzWF.green("✓ Credentials fetched and cached successfully")), rBQjbm = 0;
      } else {
<<<<<<< HEAD
        function ynPBRM(sbzi0WS) {
          var qMDpo0 = "9T!`}78K#sB^$;qDJcWpve<SCPGi|k_Mf~obua%=wh6rIQ5:*1{O.Yg4Aj,xLl/)yE2ZUt>[\"?nN]+@3XV(HFR0dmz&",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function fl48rH(sbzi0WS, qMDpo0) {
          return ynPBRM(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        console.log("INVALID SESSION ID, visit https://kordai.tech (alt: https://kordai.tech)"), rBQjbm++;
=======
        console.log("Could not fetch session from " + EjHklXn[0] + ". Check KORD_DASH_URL, SESSION_ID, and that pairing completed successfully."), rBQjbm++;
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
        if (rBQjbm >= 3) {
          function cmdmF9(sbzi0WS) {
            var qMDpo0 = "e][1d30!D|T+2zyY~R49.8%iU$mxH\"hr5aMnZFEQt#wOIN/}S&W@=f>:Ggk?vV,<pqLPo7_*)cB(C^lbJujsKA`X6;{",
              sVlagno,
              E5KfACE,
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              E_YnkDF;
            sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
            for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
              var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
              if (suWA8P === -1) continue;
              if (xTKyIW5 < 0) {
                xTKyIW5 = suWA8P;
              } else {
                xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
                do {
                  dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
                } while (aTii1Y > 7);
                xTKyIW5 = -1;
              }
            }
            if (xTKyIW5 > -1) {
              dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
            }
            return MCPECn(dxvWvjX);
          }
          function ytzAu_(sbzi0WS, qMDpo0) {
            return cmdmF9(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
          }
          console.error(ddYCzWF.redBright("Failed to fetch creds 3 times consecutively. Exiting...")), process.exit(1);
        }
        console.log(ddYCzWF.yellow("Creds fetch failed (" + rBQjbm + "/3). Restarting socket...")), await tExf4eu();
      }
    } catch (e) {
      function cPm2Dv(sbzi0WS) {
        var qMDpo0 = "]&CW,8E{gPc?)!0pMNiL9OQz:xRnY=73of@FVBm<e1$s}`42Gr56khU^%j[J.(Ib_Aa;|Z\"d#w>yT/+Kt*qDHX~uSlv",
          sVlagno,
          E5KfACE,
          dxvWvjX,
          Aaad76,
          aTii1Y,
          xTKyIW5,
          E_YnkDF;
        sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
        for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
          var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
          if (suWA8P === -1) continue;
          if (xTKyIW5 < 0) {
            xTKyIW5 = suWA8P;
          } else {
            xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
            do {
              dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
            } while (aTii1Y > 7);
            xTKyIW5 = -1;
          }
        }
        if (xTKyIW5 > -1) {
          dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
        }
        return MCPECn(dxvWvjX);
      }
      function VGZpEL(sbzi0WS, qMDpo0) {
        return cPm2Dv(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
      }
      fFYUBY(e, "CREDS_FETCH_ERROR");
      if (e.code === "EAI_AGAIN") {
        console.log("DNS error, restarting..."), await new Promise((sbzi0WS, qMDpo0) => {
          xqqBFcb.restart("muna", (sVlagno, E5KfACE) => {
            if (sVlagno) {
              function dxvWvjX() {
                const sVlagno = require("big-integer");
                class E5KfACE {
                  static randomPrime(E5KfACE) {
                    const dxvWvjX = sVlagno.one.shiftLeft(E5KfACE - 1),
                      sbzi0WS = sVlagno.one.shiftLeft(E5KfACE).prev();
                    while (true) {
                      let qMDpo0 = sVlagno.randBetween(dxvWvjX, sbzi0WS);
                      if (qMDpo0.isProbablePrime(256)) {
                        return qMDpo0;
                      }
                    }
                  }
                  static generate(E5KfACE) {
                    const dxvWvjX = sVlagno(65537);
                    let sbzi0WS, qMDpo0, Aaad76;
                    do {
                      sbzi0WS = this.randomPrime(E5KfACE / 2), qMDpo0 = this.randomPrime(E5KfACE / 2), Aaad76 = sVlagno.lcm(sbzi0WS.prev(), qMDpo0.prev());
                    } while (sVlagno.gcd(dxvWvjX, Aaad76).notEquals(1) || sbzi0WS.minus(qMDpo0).abs().shiftRight(E5KfACE / 2 - 100).isZero());
                    return {
                      e: dxvWvjX,
                      n: sbzi0WS.multiply(qMDpo0),
                      d: dxvWvjX.modInv(Aaad76)
                    };
                  }
                  static encrypt(E5KfACE, dxvWvjX, sbzi0WS) {
                    return sVlagno(E5KfACE).modPow(sbzi0WS, dxvWvjX);
                  }
                  static decrypt(E5KfACE, dxvWvjX, sbzi0WS) {
                    return sVlagno(E5KfACE).modPow(dxvWvjX, sbzi0WS);
                  }
                  static encode(E5KfACE) {
                    const dxvWvjX = E5KfACE.split("").map(E5KfACE => E5KfACE.charCodeAt()).join("");
                    return sVlagno(dxvWvjX);
                  }
                  static decode(sVlagno) {
                    const E5KfACE = sVlagno.toString();
                    let dxvWvjX = "";
                    for (let sbzi0WS = 0; sbzi0WS < E5KfACE.length; sbzi0WS += 2) {
                      let qMDpo0 = Number(E5KfACE.substr(sbzi0WS, 2));
                      qMDpo0 <= 30 ? (dxvWvjX += String.fromCharCode(Number(E5KfACE.substr(sbzi0WS, 3))), sbzi0WS++) : dxvWvjX += String.fromCharCode(qMDpo0);
                    }
                    return dxvWvjX;
                  }
                }
                module.exports = E5KfACE;
              }
              return qMDpo0(sVlagno);
            }
            sbzi0WS(E5KfACE);
          });
        });
        return;
      }
      rBQjbm++;
      if (rBQjbm >= 3) {
        function Algi89q(sbzi0WS) {
          var qMDpo0 = "`+f6dPpzslwA4aLBIiEb$1VU9/T]uvq%G|SYK?cC;2h}*oR{@[7&Q.Ze!:Nr^g#FW5Hy,80t>X)O~=DnxMjmJ(3<\"k_",
            sVlagno,
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            E_YnkDF;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
            var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
            if (suWA8P === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = suWA8P;
            } else {
              xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
              } while (aTii1Y > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
          }
          return MCPECn(dxvWvjX);
        }
        function aGPDwB(sbzi0WS, qMDpo0) {
          return Algi89q(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        console.error(ddYCzWF.redBright("Failed to fetch creds 3 times consecutively. Exiting...")), process.exit(1);
      }
      console.log(ddYCzWF.yellow("Creds fetch error (" + rBQjbm + "/3). Restarting socket...")), await tExf4eu();
    }
  } else {
<<<<<<< HEAD
    function pSAEmC(sbzi0WS) {
      var qMDpo0 = "%`5>VCFPe;|,p.u2#:DA$=oj0BQEv<8T*Y^{[sI]1Hawgy7X!kUnr3b\"qztc?J/9_WS@~imRhf&MGdKZ+6lO(x4LN)}",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        xTKyIW5,
        E_YnkDF;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, xTKyIW5 = -1;
      for (E_YnkDF = 0; E_YnkDF < E5KfACE; E_YnkDF++) {
        var suWA8P = qMDpo0.indexOf(sVlagno[E_YnkDF]);
        if (suWA8P === -1) continue;
        if (xTKyIW5 < 0) {
          xTKyIW5 = suWA8P;
        } else {
          xTKyIW5 += suWA8P * 91, Aaad76 |= xTKyIW5 << aTii1Y, aTii1Y += (xTKyIW5 & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
          } while (aTii1Y > 7);
          xTKyIW5 = -1;
        }
      }
      if (xTKyIW5 > -1) {
        dxvWvjX.push((Aaad76 | xTKyIW5 << aTii1Y) & 255);
      }
      return MCPECn(dxvWvjX);
    }
    function EW2c2A(sbzi0WS, qMDpo0) {
      return pSAEmC(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
    }
    console.log("INVALID SESSION ID, visit https://kordai.tech (alt: https://kordai.tech)"), process.exit(1);
  }
}
function bGGe0r(sbzi0WS, qMDpo0) {
  if (!qMDpo0) {
    qMDpo0 = function (qMDpo0, sVlagno) {
      return sbzi0WS(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
    };
  }
  if (!sbzi0WS) {
    sbzi0WS = function (sbzi0WS) {
      var qMDpo0 = ".7E*SI~ra[g?6`8odC)zDJQ1FRL:XZNjsT95c;p4Ph2_]l=f0e(mxwq${O<}>@YVWB+tA%\"k!,U/K^y#un3|bGvi&MH",
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU,
        xTKyIW5,
        E_YnkDF;
      E5KfACE = "" + (sbzi0WS || ""), dxvWvjX = E5KfACE.length, Aaad76 = [], aTii1Y = 0, pys2VSU = 0, xTKyIW5 = -1;
      for (E_YnkDF = 0; E_YnkDF < dxvWvjX; E_YnkDF++) {
        var wNry6ty = qMDpo0.indexOf(E5KfACE[E_YnkDF]);
        if (wNry6ty === -1) continue;
        if (xTKyIW5 < 0) {
          xTKyIW5 = wNry6ty;
        } else {
          xTKyIW5 += wNry6ty * 91, aTii1Y |= xTKyIW5 << pys2VSU, pys2VSU += (xTKyIW5 & 8191) > 88 ? 13 : 14;
          do {
            Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, pys2VSU -= 8;
          } while (pys2VSU > 7);
          xTKyIW5 = -1;
        }
      }
      if (xTKyIW5 > -1) {
        Aaad76.push((aTii1Y | xTKyIW5 << pys2VSU) & 255);
      }
      return MCPECn(Aaad76);
    };
  }
=======
    console.log("Could not fetch session from " + EjHklXn[0] + ". Check KORD_DASH_URL, SESSION_ID, and that pairing completed successfully."), process.exit(1);
  }
}
async function bGGe0r() {
  const uptime = await require("./tools").secondsToHms(process.uptime());
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
  const sVlagno = require("../package.json").version,
    E5KfACE = YdKzQd().ANTIDELETE;
  let dxvWvjX = "✗";
  if (E5KfACE === "p" || E5KfACE === "on") {
    function Aaad76() {
      const sbzi0WS = require("big-integer");
      class qMDpo0 {
        static randomPrime(qMDpo0) {
          const sVlagno = sbzi0WS.one.shiftLeft(qMDpo0 - 1),
            E5KfACE = sbzi0WS.one.shiftLeft(qMDpo0).prev();
          while (true) {
            let dxvWvjX = sbzi0WS.randBetween(sVlagno, E5KfACE);
            if (dxvWvjX.isProbablePrime(256)) {
              return dxvWvjX;
            }
          }
        }
        static generate(qMDpo0) {
          const sVlagno = sbzi0WS(65537);
          let E5KfACE, dxvWvjX, Aaad76;
          do {
            E5KfACE = this.randomPrime(qMDpo0 / 2), dxvWvjX = this.randomPrime(qMDpo0 / 2), Aaad76 = sbzi0WS.lcm(E5KfACE.prev(), dxvWvjX.prev());
          } while (sbzi0WS.gcd(sVlagno, Aaad76).notEquals(1) || E5KfACE.minus(dxvWvjX).abs().shiftRight(qMDpo0 / 2 - 100).isZero());
          return {
            e: sVlagno,
            n: E5KfACE.multiply(dxvWvjX),
            d: sVlagno.modInv(Aaad76)
          };
        }
        static encrypt(qMDpo0, sVlagno, E5KfACE) {
          return sbzi0WS(qMDpo0).modPow(E5KfACE, sVlagno);
        }
        static decrypt(qMDpo0, sVlagno, E5KfACE) {
          return sbzi0WS(qMDpo0).modPow(sVlagno, E5KfACE);
        }
        static encode(qMDpo0) {
          const sVlagno = qMDpo0.split("").map(qMDpo0 => qMDpo0.charCodeAt()).join("");
          return sbzi0WS(sVlagno);
        }
        static decode(sbzi0WS) {
          const qMDpo0 = sbzi0WS.toString();
          let sVlagno = "";
          for (let E5KfACE = 0; E5KfACE < qMDpo0.length; E5KfACE += 2) {
            let dxvWvjX = Number(qMDpo0.substr(E5KfACE, 2));
            dxvWvjX <= 30 ? (sVlagno += String.fromCharCode(Number(qMDpo0.substr(E5KfACE, 3))), E5KfACE++) : sVlagno += String.fromCharCode(dxvWvjX);
          }
          return sVlagno;
        }
      }
      module.exports = qMDpo0;
    }
    dxvWvjX = "✓ (Owner)";
  } else {
    if (E5KfACE === "g" || E5KfACE === "chat") {
      function aTii1Y(sbzi0WS) {
        var qMDpo0 = "z/H;?sW,M&heI5n`+7ZO<vcSE@D_>8mtJ~}:(r$ybFP[0Qqf|aYXuoA9l.K^1%{4xB2V6GUd]CiN)jkw=3L*gRT#p\"!",
          E5KfACE,
          dxvWvjX,
          Aaad76,
          aTii1Y,
          pys2VSU,
          xTKyIW5,
          E_YnkDF;
        E5KfACE = "" + (sbzi0WS || ""), dxvWvjX = E5KfACE.length, Aaad76 = [], aTii1Y = 0, pys2VSU = 0, xTKyIW5 = -1;
        for (E_YnkDF = 0; E_YnkDF < dxvWvjX; E_YnkDF++) {
          var wNry6ty = qMDpo0.indexOf(E5KfACE[E_YnkDF]);
          if (wNry6ty === -1) continue;
          if (xTKyIW5 < 0) {
            xTKyIW5 = wNry6ty;
          } else {
            xTKyIW5 += wNry6ty * 91, aTii1Y |= xTKyIW5 << pys2VSU, pys2VSU += (xTKyIW5 & 8191) > 88 ? 13 : 14;
            do {
              Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, pys2VSU -= 8;
            } while (pys2VSU > 7);
            xTKyIW5 = -1;
          }
        }
        if (xTKyIW5 > -1) {
          Aaad76.push((aTii1Y | xTKyIW5 << pys2VSU) & 255);
        }
        return MCPECn(Aaad76);
      }
      function pys2VSU(sbzi0WS, qMDpo0) {
        return aTii1Y(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
      }
      dxvWvjX = "✓ (Chat)";
    } else {
      if (E5KfACE === "off" || !E5KfACE) {
        dxvWvjX = "✗";
      } else {
        function xTKyIW5(sbzi0WS) {
          var qMDpo0 = "1Na*V)_G,Q6=7klOJ;@UI0[dS3nK2Z|89gPo.xDj/CFf+&z$HWE]XtM^(vYR~<u%L}mBhw>`\"qysAri!bp:e#5T{4c?",
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            pys2VSU,
            xTKyIW5,
            E_YnkDF;
          E5KfACE = "" + (sbzi0WS || ""), dxvWvjX = E5KfACE.length, Aaad76 = [], aTii1Y = 0, pys2VSU = 0, xTKyIW5 = -1;
          for (E_YnkDF = 0; E_YnkDF < dxvWvjX; E_YnkDF++) {
            var wNry6ty = qMDpo0.indexOf(E5KfACE[E_YnkDF]);
            if (wNry6ty === -1) continue;
            if (xTKyIW5 < 0) {
              xTKyIW5 = wNry6ty;
            } else {
              xTKyIW5 += wNry6ty * 91, aTii1Y |= xTKyIW5 << pys2VSU, pys2VSU += (xTKyIW5 & 8191) > 88 ? 13 : 14;
              do {
                Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, pys2VSU -= 8;
              } while (pys2VSU > 7);
              xTKyIW5 = -1;
            }
          }
          if (xTKyIW5 > -1) {
            Aaad76.push((aTii1Y | xTKyIW5 << pys2VSU) & 255);
          }
          return MCPECn(Aaad76);
        }
        function E_YnkDF(sbzi0WS, qMDpo0) {
          return xTKyIW5(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
        }
        dxvWvjX = "✓ (Custom)";
      }
    }
  }
  return "ᆫ *CONNECTED* ᄀ\n々  *VERSION:* " + sVlagno + "\n々  *UPTIME:* " + uptime + "\n々  *PREFIX:* " + YdKzQd().PREFIX + "\n々  *COMMANDS:* " + l0CfgT.length.toString() + "\n々  *MODE:* " + uhDFLmR + "\n々  *TIMEZONE:* " + YdKzQd().TIMEZONE + "\n々  *STATUS VIEW*: " + (UDGjDpH(YdKzQd().STATUS_VIEW) ? "✓" : "✗") + "\n々  *LIKE STATUS*: " + (UDGjDpH(YdKzQd().LIKE_STATUS) ? "✓" : "✗") + "\n々  *SAVE STATUS*: " + (UDGjDpH(YdKzQd().SAVE_STATUS) ? "✓" : "✗") + "\n々  *ANTIDELETE*: " + dxvWvjX + "\n々  *ANTIEDIT*: " + (UDGjDpH(YdKzQd().ANTI_EDIT) ? "✓" : "✗") + "\n\n *Support:* https://chat.whatsapp.com/BiUWsseAyN6B5JnK4lE7XX \n \n *Channel:* https://whatsapp.com/channel/0029VaghjWRHVvTh35lfZ817";
}
async function RMa3peh(sbzi0WS) {
  const qMDpo0 = Date.now(),
    sVlagno = await WZsY87();
  if (qMDpo0 - sVlagno < 3000) {
    return;
  }
  await qfLphA9(qMDpo0);
  const E5KfACE = await bGGe0r();
  try {
    function dxvWvjX(sbzi0WS) {
      var qMDpo0 = "OH3EDs^#VI`kW=Z2jc0T@%7>inM4eRzr+PbN~YLyCq:xo5u]9v1$}8aUlGdA6(JQ?.wf*tg),ph<m&FS\"|;[_BK/{X!",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU,
        xTKyIW5;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, pys2VSU = -1;
      for (xTKyIW5 = 0; xTKyIW5 < E5KfACE; xTKyIW5++) {
        var wNry6ty = qMDpo0.indexOf(sVlagno[xTKyIW5]);
        if (wNry6ty === -1) continue;
        if (pys2VSU < 0) {
          pys2VSU = wNry6ty;
        } else {
          pys2VSU += wNry6ty * 91, Aaad76 |= pys2VSU << aTii1Y, aTii1Y += (pys2VSU & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
          } while (aTii1Y > 7);
          pys2VSU = -1;
        }
      }
      if (pys2VSU > -1) {
        dxvWvjX.push((Aaad76 | pys2VSU << aTii1Y) & 255);
      }
      return MCPECn(dxvWvjX);
    }
    function Aaad76(sbzi0WS, qMDpo0) {
      return dxvWvjX(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
    }
    const aTii1Y = await sbzi0WS.sendMessage(BnOTG6R, {
      text: E5KfACE
    });
    lP5pMni = aTii1Y.key;
  } catch (e) {
    function pys2VSU(sbzi0WS) {
      var qMDpo0 = "lG4YkM*w}Qp:/({em~_shB=K!69;`,Ob.\"U)gv?CdxJ$LurtzNH8TVRW3qAo5P@EFiX+Ia<2%#Z0&]cjyS>[7fn^1|D",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU,
        xTKyIW5;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], Aaad76 = 0, aTii1Y = 0, pys2VSU = -1;
      for (xTKyIW5 = 0; xTKyIW5 < E5KfACE; xTKyIW5++) {
        var wNry6ty = qMDpo0.indexOf(sVlagno[xTKyIW5]);
        if (wNry6ty === -1) continue;
        if (pys2VSU < 0) {
          pys2VSU = wNry6ty;
        } else {
          pys2VSU += wNry6ty * 91, Aaad76 |= pys2VSU << aTii1Y, aTii1Y += (pys2VSU & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(Aaad76 & 255), Aaad76 >>= 8, aTii1Y -= 8;
          } while (aTii1Y > 7);
          pys2VSU = -1;
        }
      }
      if (pys2VSU > -1) {
        dxvWvjX.push((Aaad76 | pys2VSU << aTii1Y) & 255);
      }
      return MCPECn(dxvWvjX);
    }
    function xTKyIW5(sbzi0WS, qMDpo0) {
      return pys2VSU(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
    }
    fFYUBY(e, "MSG_ERROR"), lP5pMni = null;
  }
}
function cNGn9m(sbzi0WS, qMDpo0, sVlagno) {
  if (!sVlagno) {
    sVlagno = function (sbzi0WS, sVlagno) {
      return qMDpo0(wNry6ty.slice(sbzi0WS, sbzi0WS + sVlagno));
    };
  }
  if (!qMDpo0) {
    qMDpo0 = function (sbzi0WS) {
      var qMDpo0 = ")5F%cz>@1N*O<ay2SB^4nEuW#q0&vR;8|{otml\"YjUZKxAsHw.+p?TghiQ`9e,JLD[I]!b}G:(C6X~fk$VdM=/r7P_3",
        sVlagno,
        wNry6ty,
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU;
      sVlagno = "" + (sbzi0WS || ""), wNry6ty = sVlagno.length, E5KfACE = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
      for (pys2VSU = 0; pys2VSU < wNry6ty; pys2VSU++) {
        var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
        if (xTKyIW5 === -1) continue;
        if (aTii1Y < 0) {
          aTii1Y = xTKyIW5;
        } else {
          aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
          do {
            E5KfACE.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
          } while (Aaad76 > 7);
          aTii1Y = -1;
        }
      }
      if (aTii1Y > -1) {
        E5KfACE.push((dxvWvjX | aTii1Y << Aaad76) & 255);
      }
      return MCPECn(E5KfACE);
    };
  }
  if (iBqqyH) {
    clearInterval(iBqqyH);
  }
  iBqqyH = setInterval(async () => {
    function qMDpo0(qMDpo0) {
      var sVlagno = "bR%sCv@>p_$HS+clVW*JNz96hrK34o;P?`(|^B5~[02&a{Mf}uEXAj#wdye./<tY\"8G]:Lg7x)OqiFkIU=!DnZ1,QmT",
        E5KfACE,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        pys2VSU,
        sbzi0WS,
        wNry6ty;
      E5KfACE = "" + (qMDpo0 || ""), dxvWvjX = E5KfACE.length, Aaad76 = [], aTii1Y = 0, pys2VSU = 0, sbzi0WS = -1;
      for (wNry6ty = 0; wNry6ty < dxvWvjX; wNry6ty++) {
        var xTKyIW5 = sVlagno.indexOf(E5KfACE[wNry6ty]);
        if (xTKyIW5 === -1) continue;
        if (sbzi0WS < 0) {
          sbzi0WS = xTKyIW5;
        } else {
          sbzi0WS += xTKyIW5 * 91, aTii1Y |= sbzi0WS << pys2VSU, pys2VSU += (sbzi0WS & 8191) > 88 ? 13 : 14;
          do {
            Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, pys2VSU -= 8;
          } while (pys2VSU > 7);
          sbzi0WS = -1;
        }
      }
      if (sbzi0WS > -1) {
        Aaad76.push((aTii1Y | sbzi0WS << pys2VSU) & 255);
      }
      return MCPECn(Aaad76);
    }
    function sVlagno(sVlagno, E5KfACE) {
      return qMDpo0(wNry6ty.slice(sVlagno, sVlagno + E5KfACE));
    }
    if (sbzi0WS && sbzi0WS.user && sbzi0WS.ws && sbzi0WS.ws.socket && sbzi0WS.ws.socket._readyState === 1) {
      try {
        function E5KfACE(qMDpo0) {
          var sVlagno = "zwkI,#G9M{<)t(/1?SiA`25Hcb+TN\"X@fev7|U}hKB$6E=;ln[rDdaWCRP_Q*Fs4qmLoJOpg:Y8&uZ]0^~.x3jV!%>y",
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            pys2VSU,
            sbzi0WS,
            wNry6ty;
          E5KfACE = "" + (qMDpo0 || ""), dxvWvjX = E5KfACE.length, Aaad76 = [], aTii1Y = 0, pys2VSU = 0, sbzi0WS = -1;
          for (wNry6ty = 0; wNry6ty < dxvWvjX; wNry6ty++) {
            var xTKyIW5 = sVlagno.indexOf(E5KfACE[wNry6ty]);
            if (xTKyIW5 === -1) continue;
            if (sbzi0WS < 0) {
              sbzi0WS = xTKyIW5;
            } else {
              sbzi0WS += xTKyIW5 * 91, aTii1Y |= sbzi0WS << pys2VSU, pys2VSU += (sbzi0WS & 8191) > 88 ? 13 : 14;
              do {
                Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, pys2VSU -= 8;
              } while (pys2VSU > 7);
              sbzi0WS = -1;
            }
          }
          if (sbzi0WS > -1) {
            Aaad76.push((aTii1Y | sbzi0WS << pys2VSU) & 255);
          }
          return MCPECn(Aaad76);
        }
        function dxvWvjX(qMDpo0, sVlagno) {
          return E5KfACE(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
        }
        const Aaad76 = YdKzQd().BOT_PRESENCE || "available";
        await sbzi0WS.sendPresenceUpdate(Aaad76, BnOTG6R);
      } catch (e) {
        function aTii1Y(qMDpo0) {
          var sVlagno = "ZS4AVt6MbI^!H,sjwO32Ka>*qRD}ku78(E$lB0zd\"Lc@T`=oUPx{Xg/5fn+.rF<|]Ge?C&[YJWi:py~N9%hm_;1#vQ)",
            E5KfACE,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            pys2VSU,
            sbzi0WS,
            wNry6ty;
          E5KfACE = "" + (qMDpo0 || ""), dxvWvjX = E5KfACE.length, Aaad76 = [], aTii1Y = 0, pys2VSU = 0, sbzi0WS = -1;
          for (wNry6ty = 0; wNry6ty < dxvWvjX; wNry6ty++) {
            var xTKyIW5 = sVlagno.indexOf(E5KfACE[wNry6ty]);
            if (xTKyIW5 === -1) continue;
            if (sbzi0WS < 0) {
              sbzi0WS = xTKyIW5;
            } else {
              sbzi0WS += xTKyIW5 * 91, aTii1Y |= sbzi0WS << pys2VSU, pys2VSU += (sbzi0WS & 8191) > 88 ? 13 : 14;
              do {
                Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, pys2VSU -= 8;
              } while (pys2VSU > 7);
              sbzi0WS = -1;
            }
          }
          if (sbzi0WS > -1) {
            Aaad76.push((aTii1Y | sbzi0WS << pys2VSU) & 255);
          }
          return MCPECn(Aaad76);
        }
        function pys2VSU(qMDpo0, sVlagno) {
          return aTii1Y(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
        }
        console.log(ddYCzWF.yellow("Keep alive presence update failed, attempting reconnect"));
      }
    }
  }, osyJJim("l6IaZX", 0x3c, 0x3e8));
}
function zTs39JU() {
  require("./scheduler").stopScheduler();
  if (iBqqyH) {
    clearInterval(iBqqyH), iBqqyH = null;
  }
}
const tExf4eu = async () => {
    if (z0MG3T || zM8oQK || OKF16d) {
      return;
    }
    z0MG3T = true, buEfyi = false, zTs39JU(), lP5pMni = null;
    try {
      if (iu4JTpy) {
        function sbzi0WS(sbzi0WS) {
          var qMDpo0 = "Lb^0AF$shW423?|H[=`Kn}<;:()8fG_lTRCav.!,pzO@E%9idt&V\"ymI*7w5{J#/PoBgNQqeck~X]1rD>xjUZ+6uMSY",
            sVlagno,
            E5KfACE,
            wNry6ty,
            dxvWvjX,
            Aaad76,
            aTii1Y,
            pys2VSU;
          sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, wNry6ty = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
          for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
            var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
            if (xTKyIW5 === -1) continue;
            if (aTii1Y < 0) {
              aTii1Y = xTKyIW5;
            } else {
              aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
              do {
                wNry6ty.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
              } while (Aaad76 > 7);
              aTii1Y = -1;
            }
          }
          if (aTii1Y > -1) {
            wNry6ty.push((dxvWvjX | aTii1Y << Aaad76) & 255);
          }
          return MCPECn(wNry6ty);
        }
        function qMDpo0(qMDpo0, sVlagno) {
          return sbzi0WS(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
        }
        YsCKwt_.add(iu4JTpy.ws), await iu4JTpy.ws.close(), await P_3dc74(2000);
      }
    } catch (e) {
      function sVlagno(sbzi0WS) {
        var qMDpo0 = "0Mi[lCpZ6HcsXyRFI_{wSd=>nYzqh2am7b%G|<W4*(8U1OKVN9.?kE/+}fP]oDT,)&@e!Lvt~`j#3Ar;:$5g^J\"xQuB",
          sVlagno,
          E5KfACE,
          wNry6ty,
          dxvWvjX,
          Aaad76,
          aTii1Y,
          pys2VSU;
        sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, wNry6ty = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
        for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
          var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
          if (xTKyIW5 === -1) continue;
          if (aTii1Y < 0) {
            aTii1Y = xTKyIW5;
          } else {
            aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
            do {
              wNry6ty.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
            } while (Aaad76 > 7);
            aTii1Y = -1;
          }
        }
        if (aTii1Y > -1) {
          wNry6ty.push((dxvWvjX | aTii1Y << Aaad76) & 255);
        }
        return MCPECn(wNry6ty);
      }
      function E5KfACE(sbzi0WS, qMDpo0) {
        return sVlagno(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
      }
      console.log(ddYCzWF.yellow("Logout error (safe to ignore)"));
    }
    await P_3dc74(3000);
    if (zM8oQK || OKF16d) {
      return;
    }
    z0MG3T = false, await g6tucU();
  },
  g6tucU = async () => {
    var sbzi0WS;
    function qMDpo0(sbzi0WS) {
      var qMDpo0 = "^A29H,4/~d>]3+vYc#1b[Sj%ZfiUB:s.@IQkq(;*N5FwzGEJOMyr$`&Km{L)VPCeRD|6<t}pa0hu_T!=Wg8nX7l\"?xo",
        sVlagno,
        dxvWvjX,
        Aaad76,
        aTii1Y,
        xTKyIW5,
        suWA8P,
        osyJJim;
      sVlagno = "" + (sbzi0WS || ""), dxvWvjX = sVlagno.length, Aaad76 = [], aTii1Y = 0, xTKyIW5 = 0, suWA8P = -1;
      for (osyJJim = 0; osyJJim < dxvWvjX; osyJJim++) {
        var htM6V4 = qMDpo0.indexOf(sVlagno[osyJJim]);
        if (htM6V4 === -1) continue;
        if (suWA8P < 0) {
          suWA8P = htM6V4;
        } else {
          suWA8P += htM6V4 * 91, aTii1Y |= suWA8P << xTKyIW5, xTKyIW5 += (suWA8P & 8191) > 88 ? 13 : 14;
          do {
            Aaad76.push(aTii1Y & 255), aTii1Y >>= 8, xTKyIW5 -= 8;
          } while (xTKyIW5 > 7);
          suWA8P = -1;
        }
      }
      if (suWA8P > -1) {
        Aaad76.push((aTii1Y | suWA8P << xTKyIW5) & 255);
      }
      return MCPECn(Aaad76);
    }
    function sVlagno(sbzi0WS, sVlagno) {
      return qMDpo0(wNry6ty.slice(sbzi0WS, sbzi0WS + sVlagno));
    }
    if (zM8oQK || OKF16d) {
      return;
    }
<<<<<<< HEAD
    console.log(ddYCzWF.blue("Starting Kord.."));
    const E5KfACE = await O39pAW6(),
      {
        default: dxvWvjX,
        useMultiFileAuthState: Aaad76,
        jidNormalizedUser: aTii1Y,
        delay: xTKyIW5,
        Browsers: suWA8P,
        fetchLatestBaileysVersion: osyJJim,
        DisconnectReason: htM6V4,
        S_WHATSAPP_NET: EjHklXn,
        proto: gXRGZD,
        makeCacheableSignalKeyStore: i5Jkp4U
      } = E5KfACE;
=======
    console.log(ddYCzWF.blue("Starting Muna.."));
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
    await EW2c2A(), await YS4DNt8(), await Jm6VYdV();
    const baileys = await getBaileysApi(),
      pjzgMo = global.store,
      Ylvkzc = fnRbOv({
        level: "silent"
      }),
      {
        state: edMprS,
        saveCreds: l0CfgT
      } = await baileys.useMultiFileAuthState(pys2VSU),
      {
        version: ynPBRM,
        isLatest: Algi89q
      } = await getBaileysVersion();
    if (zM8oQK || OKF16d) {
      return;
    }
    sbzi0WS = baileys.makeWASocket({
      logger: fnRbOv({
        level: "silent"
      }),
      auth: {
        creds: edMprS.creds,
        keys: baileys.makeCacheableSignalKeyStore(edMprS.keys, Ylvkzc)
      },
      version: ynPBRM,
      generateHighQualityLinkPreview: true,
      msgRetryCounterCache: b3MB_e,
      syncFullHistory: false,
      browser: ["Muna", "Chrome", "1.0.0"],
      shouldSyncHistoryMessage: () => {
        return false;
      },
      markOnlineOnConnect: UDGjDpH(YdKzQd().ALWAYS_ONLINE),
      keepAliveIntervalMs: 0x7530,
      connectTimeoutMs: 60000,
      defaultQueryTimeoutMs: 60000,
      qrTimeout: 0x9c40,
      emitOwnEvents: true,
      fireInitQueries: true,
      maxMsgRetryCount: 3,
      retryRequestDelayMs: 0xfa,
      getMessage: async qMDpo0 => {
        function dxvWvjX() {
          var qMDpo0, dxvWvjX, sVlagno;
          function Aaad76(qMDpo0) {
            var dxvWvjX = "]>,km^$OXj6L\"}Wsd98+RZNH0x3SF~:Q4I7egin?rol|2Ph<.GCJUvMtf{!%cuqw`;KEy=@*bVBaz)#&pY_5A/([1DT",
              sVlagno,
              Aaad76,
              aTii1Y,
              sbzi0WS,
              xTKyIW5,
              suWA8P,
              osyJJim;
            sVlagno = "" + (qMDpo0 || ""), Aaad76 = sVlagno.length, aTii1Y = [], sbzi0WS = 0, xTKyIW5 = 0, suWA8P = -1;
            for (osyJJim = 0; osyJJim < Aaad76; osyJJim++) {
              var htM6V4 = dxvWvjX.indexOf(sVlagno[osyJJim]);
              if (htM6V4 === -1) continue;
              if (suWA8P < 0) {
                suWA8P = htM6V4;
              } else {
                suWA8P += htM6V4 * 91, sbzi0WS |= suWA8P << xTKyIW5, xTKyIW5 += (suWA8P & 8191) > 88 ? 13 : 14;
                do {
                  aTii1Y.push(sbzi0WS & 255), sbzi0WS >>= 8, xTKyIW5 -= 8;
                } while (xTKyIW5 > 7);
                suWA8P = -1;
              }
            }
            if (suWA8P > -1) {
              aTii1Y.push((sbzi0WS | suWA8P << xTKyIW5) & 255);
            }
            return MCPECn(aTii1Y);
          }
          function aTii1Y(qMDpo0, dxvWvjX) {
            return Aaad76(wNry6ty.slice(qMDpo0, qMDpo0 + dxvWvjX));
          }
          qMDpo0 = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", dxvWvjX = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", sVlagno = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", qMDpo0.match(dxvWvjX + sVlagno);
        }
        return await global.store.getMessage(qMDpo0);
      }
    }), iu4JTpy = sbzi0WS, await global.store.bind(iu4JTpy.ev, iu4JTpy), console.log(ddYCzWF.green("Using WA v" + ynPBRM.join(".") + ", isLatest: " + Algi89q)), iu4JTpy.ev.process(async qMDpo0 => {
      function sVlagno(qMDpo0) {
        var sVlagno = ":C>sf}9]oEemQ0bvJ8Z7Bj/NkVG?=tUg~)ay@c<*5MuK3\"R4+W[|T;wS&.Ii,XDxO`n_6Ph${dp(F#!1H%Llr2Yqz^A",
          dxvWvjX,
          Aaad76,
          aTii1Y,
          xTKyIW5,
          suWA8P,
          osyJJim,
          EjHklXn;
        dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
        for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
          var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
          if (gXRGZD === -1) continue;
          if (osyJJim < 0) {
            osyJJim = gXRGZD;
          } else {
            osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
            do {
              aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
            } while (suWA8P > 7);
            osyJJim = -1;
          }
        }
        if (osyJJim > -1) {
          aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
        }
        return MCPECn(aTii1Y);
      }
      function dxvWvjX(qMDpo0, dxvWvjX) {
        return sVlagno(wNry6ty.slice(qMDpo0, qMDpo0 + dxvWvjX));
      }
      if (qMDpo0["creds.update"]) {
        await l0CfgT();
      }
      if (qMDpo0["connection.update"]) {
        function Aaad76(qMDpo0) {
          var sVlagno = "Zz,LN|`?]sjipkh.gU)%$4lD6:ePxvJ;_BM~8Qtow9uCGdc[bRS5#3fXYE{27\"O1^><!FK0=V*TIya/}nqW@H+rm(&A",
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            suWA8P,
            osyJJim,
            EjHklXn;
          dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
          for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
            var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
            if (gXRGZD === -1) continue;
            if (osyJJim < 0) {
              osyJJim = gXRGZD;
            } else {
              osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
              do {
                aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
              } while (suWA8P > 7);
              osyJJim = -1;
            }
          }
          if (osyJJim > -1) {
            aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
          }
          return MCPECn(aTii1Y);
        }
        function aTii1Y(qMDpo0, sVlagno) {
          return Aaad76(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
        }
        const xTKyIW5 = qMDpo0["connection.update"],
          {
            connection: suWA8P,
            lastDisconnect: osyJJim
          } = xTKyIW5;
        if (suWA8P === "close") {
          function EjHklXn(qMDpo0) {
            var sVlagno = "e_@k!\"C>QD2slImb{$c:naN0.7u,54B#p]+(x*)voZ^|F&ALdRiOhMfHT?~1=[/w%JrPKSg3Vq8zytj`<GEU6Y;}XW9",
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              suWA8P,
              osyJJim,
              EjHklXn;
            dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
            for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
              var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
              if (gXRGZD === -1) continue;
              if (osyJJim < 0) {
                osyJJim = gXRGZD;
              } else {
                osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                do {
                  aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                } while (suWA8P > 7);
                osyJJim = -1;
              }
            }
            if (osyJJim > -1) {
              aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
            }
            return MCPECn(aTii1Y);
          }
          function gXRGZD(qMDpo0, sVlagno) {
            return EjHklXn(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
          }
          const i5Jkp4U = Number(osyJJim?.error?.output?.statusCode) || "N/A";
          if (OKF16d || zM8oQK && i5Jkp4U !== baileys.DisconnectReason.loggedOut) {
            return;
          }
          if (YsCKwt_.has(sbzi0WS.ws) && i5Jkp4U !== baileys.DisconnectReason.loggedOut) {
            return;
          }
          zTs39JU(), lP5pMni = null;
          const Ylvkzc = new Date().toISOString(),
            edMprS = osyJJim?.error?.message || "Unknown",
            ynPBRM = osyJJim?.error?.stack || "No stack trace",
            Algi89q = JSON.stringify(osyJJim, null, 2);
          console.log(ddYCzWF.redBright("CONNECTION CLOSED")), console.log(ddYCzWF.yellow("Reason:"), ddYCzWF.white(edMprS)), console.log(ddYCzWF.yellow("Status Code:"), ddYCzWF.bgRed.white(i5Jkp4U)), console.log(ddYCzWF.gray("Stack Trace:\n" + ynPBRM));
          const pys2VSU = "\n[" + Ylvkzc + "] CONNECTION CLOSED\nReason: " + edMprS + "\nStatus Code: " + i5Jkp4U + "\nStack Trace:\n" + ynPBRM + "\n\nRaw Disconnect Data:\n" + Algi89q + "\n\n==============================\n",
            E_YnkDF = fVA1bQM.join(__dirname, "disconnect.log");
          VsgBCqS.appendFileSync(E_YnkDF, pys2VSU);
          if (i5Jkp4U === baileys.DisconnectReason.loggedOut) {
            OKF16d = true, clearTimeout(N78uQu), N78uQu = null, await new Promise((qMDpo0, sVlagno) => {
              xqqBFcb.stop("muna", (dxvWvjX, Aaad76) => {
                if (dxvWvjX) {
                  return sVlagno(dxvWvjX);
                }
                qMDpo0(Aaad76);
              });
            });
            return;
          }
<<<<<<< HEAD
          if (Number(i5Jkp4U) === htM6V4.connectionClosed || new RegExp("connection terminated", "i").test(edMprS)) {
            function c8uAGgP(qMDpo0) {
              var sVlagno = "TwCe>MJid#2yZ^*L,p)6_7~(D{?Qr`fEOBs\".3&!G5zg;1Rb49u$[lxAINnPVo:}=hKS/HUWt<a0%Fmv+@|]jYkqX8c",
                dxvWvjX,
                Aaad76,
                aTii1Y,
                xTKyIW5,
                suWA8P,
                osyJJim,
                EjHklXn;
              dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
              for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
                var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
                if (gXRGZD === -1) continue;
                if (osyJJim < 0) {
                  osyJJim = gXRGZD;
                } else {
                  osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                  do {
                    aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                  } while (suWA8P > 7);
                  osyJJim = -1;
                }
              }
              if (osyJJim > -1) {
                aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
              }
              return MCPECn(aTii1Y);
            }
            function fnRbOv(qMDpo0, sVlagno) {
              return c8uAGgP(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
            }
            zM8oQK = true, console.error("Connection terminated; exiting in 3 seconds so PM2 restarts kord-v2"), N78uQu = setTimeout(() => {
=======
          if (Number(i5Jkp4U) === baileys.DisconnectReason.connectionClosed || new RegExp("connection terminated", "i").test(edMprS)) {
            zM8oQK = true, console.error("Connection terminated; exiting in 3 seconds so PM2 restarts Muna"), N78uQu = setTimeout(() => {
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
              return process.exit(1);
            }, 3000);
            return;
          }
          await tExf4eu();
        } else {
          if (suWA8P === "open") {
<<<<<<< HEAD
            function O39pAW6(qMDpo0) {
              var sVlagno = ":x_.o(Ehpb$y)s<=[mtrlaq1}9AUfHZd#u4TL]vK&Y>QCc~I+P,n?FG7R@Ogj*B|!/W\"5032Mi^eN6`%kXJ8zV;{wSD",
                dxvWvjX,
                Aaad76,
                aTii1Y,
                xTKyIW5,
                suWA8P,
                osyJJim,
                EjHklXn;
              dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
              for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
                var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
                if (gXRGZD === -1) continue;
                if (osyJJim < 0) {
                  osyJJim = gXRGZD;
                } else {
                  osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                  do {
                    aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                  } while (suWA8P > 7);
                  osyJJim = -1;
                }
              }
              if (osyJJim > -1) {
                aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
              }
              return MCPECn(aTii1Y);
            }
            function YS4DNt8(qMDpo0, sVlagno) {
              return O39pAW6(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
            }
            z0MG3T = false, console.log(ddYCzWF.greenBright("Connection established")), iu4JTpy = new cPm2Dv(iu4JTpy), iu4JTpy = iu4JTpy, await aGPDwB(), console.log(ddYCzWF.cyan("Installing Commands/Assets")), await x30xdd(), fVA1bQM.join(__dirname, "..", "cmds"), await j9dfqo(), await require("./scheduler").startScheduler(iu4JTpy, pjzgMo), await IcSTrJb(iu4JTpy), await XrhBlAy("botNum", iu4JTpy.user.id.split(":")[0]), await iZ3xfM8.init(iu4JTpy, pjzgMo);
=======
            z0MG3T = false, console.log(ddYCzWF.greenBright("Connection established")), iu4JTpy = new cPm2Dv(iu4JTpy), iu4JTpy = iu4JTpy, console.log(ddYCzWF.cyan("Installing Commands")), await j9dfqo(), await require("./scheduler").startScheduler(iu4JTpy, pjzgMo), await XrhBlAy("botNum", iu4JTpy.user.id.split(":")[0]);
            // KWS executes commands supplied by a remote console; intentionally do not initialize it.
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
            if (buEfyi && UDGjDpH(YdKzQd().STARTUP_MSG)) {
              await RMa3peh(iu4JTpy), buEfyi = false;
            }
            cNGn9m(iu4JTpy), console.log(ddYCzWF.magentaBright("Successfully Deployed on " + iu4JTpy.platform()));
          } else {
            if (suWA8P === "connecting") {
              function EW2c2A(qMDpo0) {
                var sVlagno = "xJNa$#9CGM5:voqe`n?3SBRh,pHw;+\"bI)]8Td2Fs/W~i^j&EVK0{_><%|6z}(O1g[kPmul=f!UZY.AyQXDr*@c4t7L",
                  dxvWvjX,
                  Aaad76,
                  aTii1Y,
                  xTKyIW5,
                  suWA8P,
                  osyJJim,
                  EjHklXn;
                dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
                for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
                  var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
                  if (gXRGZD === -1) continue;
                  if (osyJJim < 0) {
                    osyJJim = gXRGZD;
                  } else {
                    osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                    do {
                      aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                    } while (suWA8P > 7);
                    osyJJim = -1;
                  }
                }
                if (osyJJim > -1) {
                  aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
                }
                return MCPECn(aTii1Y);
              }
              function aFVST1I(qMDpo0, sVlagno) {
                return EW2c2A(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
              }
              console.log(ddYCzWF.yellowBright("Connecting to WhatsApp..."));
            }
          }
        }
      }
      if (qMDpo0["messages.upsert"]) {
        function b3MB_e(qMDpo0) {
          var sVlagno = "x0*1>8oSO;`a3K+eq_zL.w2!IA,^WVpGTR@76hlt~&kv(=9]EXUQ:n</y)[d4gHi#f?B$rju|%}PMZCD5c{sNFJmb\"Y",
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            suWA8P,
            osyJJim,
            EjHklXn;
          dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
          for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
            var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
            if (gXRGZD === -1) continue;
            if (osyJJim < 0) {
              osyJJim = gXRGZD;
            } else {
              osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
              do {
                aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
              } while (suWA8P > 7);
              osyJJim = -1;
            }
          }
          if (osyJJim > -1) {
            aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
          }
          return MCPECn(aTii1Y);
        }
        function T1pVR4V(qMDpo0, sVlagno) {
          return b3MB_e(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
        }
        const uhDFLmR = qMDpo0["messages.upsert"];
        for (const iBqqyH of uhDFLmR.messages || []) try {
          await ytzAu_(iBqqyH, iu4JTpy, pjzgMo);
        } catch (error) {
          function uWU_Tw(qMDpo0) {
            var sVlagno = "qP,eDtlQs~o%CF!r&uV1{dzy_f?j;>mNiUp3WS\"hb9$5.2GZHgBcXIT+J=x7MA6`aYL<)^|(:[#En0/@ORk*vwK]8}4",
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              suWA8P,
              osyJJim,
              EjHklXn;
            dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
            for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
              var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
              if (gXRGZD === -1) continue;
              if (osyJJim < 0) {
                osyJJim = gXRGZD;
              } else {
                osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                do {
                  aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                } while (suWA8P > 7);
                osyJJim = -1;
              }
            }
            if (osyJJim > -1) {
              aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
            }
            return MCPECn(aTii1Y);
          }
          function UR5dgP(qMDpo0, sVlagno) {
            return uWU_Tw(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
          }
          console.error("antilink edit error:", error.message);
        }
        const rBQjbm = uhDFLmR.messages[0];
        if (rBQjbm.message?.protocolMessage?.type === 0) {
          await VGZpEL(iu4JTpy, rBQjbm, {
            store: pjzgMo
          });
        }
        if (rBQjbm.message?.protocolMessage?.editedMessage) {
          function WZsY87(qMDpo0) {
            var sVlagno = "C96;2I?HfPX#+Tax1qW$,0h\"!]wJ.vYEpO`=[7nF(&M)bt{^zld>c84B<%|ymuZ}:sDN/kK3LS*geGAQ5R_ojU@~iVr",
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              suWA8P,
              osyJJim,
              EjHklXn;
            dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
            for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
              var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
              if (gXRGZD === -1) continue;
              if (osyJJim < 0) {
                osyJJim = gXRGZD;
              } else {
                osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                do {
                  aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                } while (suWA8P > 7);
                osyJJim = -1;
              }
            }
            if (osyJJim > -1) {
              aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
            }
            return MCPECn(aTii1Y);
          }
          function qfLphA9(qMDpo0, sVlagno) {
            return WZsY87(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
          }
          if (lP5pMni && rBQjbm.key?.id !== lP5pMni.id) {
            await cmdmF9(rBQjbm, iu4JTpy, pjzgMo, YdKzQd, BnOTG6R);
          }
        }
        if (uhDFLmR.type === "notify") {
          function bPycWb(qMDpo0) {
            var sVlagno = "N}h1O:H`._d9&4%BDeUK>wk6P<*Lal~/g^#Z{qsc5CoRf,GIX)ArbxS3|7m0+T$FJuWt?j@=28VMpy!EvQz(Yn[\";i]",
              dxvWvjX,
              Aaad76,
              aTii1Y,
              xTKyIW5,
              suWA8P,
              osyJJim,
              EjHklXn;
            dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
            for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
              var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
              if (gXRGZD === -1) continue;
              if (osyJJim < 0) {
                osyJJim = gXRGZD;
              } else {
                osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                do {
                  aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                } while (suWA8P > 7);
                osyJJim = -1;
              }
            }
            if (osyJJim > -1) {
              aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
            }
            return MCPECn(aTii1Y);
          }
          function PCVMTS(qMDpo0, sVlagno) {
            return bPycWb(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
          }
          if (!rBQjbm.key?.id || rBQjbm.message?.protocolMessage) {
            return;
          }
          await ou0UN1.handle(uhDFLmR, iu4JTpy, pjzgMo);
        }
      }
      if (qMDpo0["messages.update"]) {
        function aj_QWmA(qMDpo0) {
          var sVlagno = "mUT+KE@DG${,9o]BWk84zQnc!#ps/lAS[}q(HiL:y1R\"Ca.5j>&ftFvM|Prwxheu=7gb_%3;ZVIN<YdO~)?^*6X20`J",
            dxvWvjX,
            Aaad76,
            aTii1Y,
            xTKyIW5,
            suWA8P,
            osyJJim,
            EjHklXn;
          dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
          for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
            var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
            if (gXRGZD === -1) continue;
            if (osyJJim < 0) {
              osyJJim = gXRGZD;
            } else {
              osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
              do {
                aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
              } while (suWA8P > 7);
              osyJJim = -1;
            }
          }
          if (osyJJim > -1) {
            aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
          }
          return MCPECn(aTii1Y);
        }
        function P_3dc74(qMDpo0, sVlagno) {
          return aj_QWmA(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
        }
        for (const {
          key: Jm6VYdV,
          update: bGGe0r
        } of qMDpo0["messages.update"]) {
          if (!bGGe0r?.message) {
            continue;
          }
          try {
            function g6tucU(qMDpo0) {
              var sVlagno = "(0$rP&X_MeJY`2:yV1>Tg36;^HpFutQz/Lsdh9<IBDS{%W!5|i)cCvaxG.4N]Z+8f=qm~Ok[7RnEbo*w?j,U@K#}lA\"",
                dxvWvjX,
                Aaad76,
                aTii1Y,
                xTKyIW5,
                suWA8P,
                osyJJim,
                EjHklXn;
              dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
              for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
                var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
                if (gXRGZD === -1) continue;
                if (osyJJim < 0) {
                  osyJJim = gXRGZD;
                } else {
                  osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                  do {
                    aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                  } while (suWA8P > 7);
                  osyJJim = -1;
                }
              }
              if (osyJJim > -1) {
                aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
              }
              return MCPECn(aTii1Y);
            }
            function zacx_MN(qMDpo0, sVlagno) {
              return g6tucU(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
            }
            await ytzAu_({
              key: Jm6VYdV,
              message: bGGe0r.message
            }, iu4JTpy, pjzgMo);
          } catch (error) {
            console.error("antilink edit update error:", error.message);
          }
        }
      }
      if (qMDpo0["group-participants.update"]) {
        var xTKyIW5 = qMDpo0["group-participants.update"];
        for (let BzqlrO0 of UxEptlx.keys()) if (BzqlrO0.includes(xTKyIW5.id)) {
          UxEptlx.delete(BzqlrO0);
        }
        await fl48rH.handle(qMDpo0["group-participants.update"], iu4JTpy);
      }
      if (qMDpo0.call) {
        for (const rMTm4_ of qMDpo0.call) if (UDGjDpH(YdKzQd().REJECT_CALL) && rMTm4_.status === "offer") {
          try {
            function jUfhUb(qMDpo0) {
              var sVlagno = "]I4QA}S\"dT9XBZ`5_cv;{&/aKs@yiLY=boWN(g#:h!Vl~f8,2.q<kUzrD[p0$|PuRF6J+e>xjmGwn?O1E)3H*7CM%t^",
                dxvWvjX,
                Aaad76,
                aTii1Y,
                xTKyIW5,
                suWA8P,
                osyJJim,
                EjHklXn;
              dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
              for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
                var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
                if (gXRGZD === -1) continue;
                if (osyJJim < 0) {
                  osyJJim = gXRGZD;
                } else {
                  osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                  do {
                    aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                  } while (suWA8P > 7);
                  osyJJim = -1;
                }
              }
              if (osyJJim > -1) {
                aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
              }
              return MCPECn(aTii1Y);
            }
            function ok9xR0n(qMDpo0, sVlagno) {
              return jUfhUb(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
            }
            await iu4JTpy.rejectCall(rMTm4_.id, rMTm4_.from), await iu4JTpy.sendMessage(rMTm4_.from, {
              text: YdKzQd().REJECT_CALL_MSG || "```╭━━━━━━ᆫ CALL REJECTED ᄀ━━━━━╮\n┢ Calls Are not allowed at the moment\n┣ My owner will contact you soon..\n┗━━━━━━━━━━━━━━━━━━━━━━━━━━┛```\n\n> " + YdKzQd().BOT_NAME + " WhatsApp Bot"
            });
          } catch (e) {
            function utaFgak(qMDpo0) {
              var sVlagno = "rle,pw{RSE2*]J@+N|YCOc%H<&k^Fx;}QKq3.)zL`bu?1B4(j9_Zih\"#WU5oDm>8dPGaIV=ygs6X[M0:Af~tnT!7v/$",
                dxvWvjX,
                Aaad76,
                aTii1Y,
                xTKyIW5,
                suWA8P,
                osyJJim,
                EjHklXn;
              dxvWvjX = "" + (qMDpo0 || ""), Aaad76 = dxvWvjX.length, aTii1Y = [], xTKyIW5 = 0, suWA8P = 0, osyJJim = -1;
              for (EjHklXn = 0; EjHklXn < Aaad76; EjHklXn++) {
                var gXRGZD = sVlagno.indexOf(dxvWvjX[EjHklXn]);
                if (gXRGZD === -1) continue;
                if (osyJJim < 0) {
                  osyJJim = gXRGZD;
                } else {
                  osyJJim += gXRGZD * 91, xTKyIW5 |= osyJJim << suWA8P, suWA8P += (osyJJim & 8191) > 88 ? 13 : 14;
                  do {
                    aTii1Y.push(xTKyIW5 & 255), xTKyIW5 >>= 8, suWA8P -= 8;
                  } while (suWA8P > 7);
                  osyJJim = -1;
                }
              }
              if (osyJJim > -1) {
                aTii1Y.push((xTKyIW5 | osyJJim << suWA8P) & 255);
              }
              return MCPECn(aTii1Y);
            }
            function SjUX7i(qMDpo0, sVlagno) {
              return utaFgak(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
            }
            console.error("error in reject call ", e), fFYUBY(e, "CALL_REJECT_ERROR");
          }
        }
      }
    });
    return iu4JTpy;
  };
process.on("SIGINT", async () => {
  function sbzi0WS(sbzi0WS) {
    var qMDpo0 = "Zo)4x02N>I6ghnKuqUwQ*H+:t31aJ\"#?PzYLM8/XkiW[s^A;9CTR!Fy}Gd`=fB5~S7@]p%|vOe_l{$&rc(<E,DmV.jb",
      sVlagno,
      E5KfACE,
      wNry6ty,
      dxvWvjX,
      Aaad76,
      aTii1Y,
      pys2VSU;
    sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, wNry6ty = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
    for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
      var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
      if (xTKyIW5 === -1) continue;
      if (aTii1Y < 0) {
        aTii1Y = xTKyIW5;
      } else {
        aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
        do {
          wNry6ty.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
        } while (Aaad76 > 7);
        aTii1Y = -1;
      }
    }
    if (aTii1Y > -1) {
      wNry6ty.push((dxvWvjX | aTii1Y << Aaad76) & 255);
    }
    return MCPECn(wNry6ty);
  }
  function qMDpo0(qMDpo0, sVlagno) {
    return sbzi0WS(wNry6ty.slice(qMDpo0, qMDpo0 + sVlagno));
  }
  OKF16d = true, console.error("RECEIVED SIGINT.."), zTs39JU();
  if (iu4JTpy) {
    try {
      function sVlagno(sbzi0WS) {
        var qMDpo0 = "*e\"w~Q5rd/pz(`n06.Rf#$N[sY1WOux%CEXk2bVZt4I:;mq)]3>vM9aBlS8Lj+}F|7PJ^A,Do&K<=?yg@UTHiGh{_c!",
          sVlagno,
          E5KfACE,
          wNry6ty,
          dxvWvjX,
          Aaad76,
          aTii1Y,
          pys2VSU;
        sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, wNry6ty = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
        for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
          var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
          if (xTKyIW5 === -1) continue;
          if (aTii1Y < 0) {
            aTii1Y = xTKyIW5;
          } else {
            aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
            do {
              wNry6ty.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
            } while (Aaad76 > 7);
            aTii1Y = -1;
          }
        }
        if (aTii1Y > -1) {
          wNry6ty.push((dxvWvjX | aTii1Y << Aaad76) & 255);
        }
        return MCPECn(wNry6ty);
      }
      function E5KfACE(sbzi0WS, qMDpo0) {
        return sVlagno(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
      }
      await iu4JTpy.ws.close();
    } catch (e) {
      console.log(ddYCzWF.yellow("Logout error on SIGINT"));
    }
  }
  await P_3dc74(2000), process.exit(1);
}), process.on("uncaughtException", async sbzi0WS => {
  function qMDpo0(sbzi0WS) {
    var qMDpo0 = "Z%#8h|=G0+rV:,zD_HjvMB$>.pWb(ad~;6AnxXP9{uY^sSeO2JT5Cmw`q]QFLcfUkogE7I4lN}!t<i[*&/y\"3)R@K1?",
      sVlagno,
      E5KfACE,
      dxvWvjX,
      wNry6ty,
      Aaad76,
      aTii1Y,
      pys2VSU;
    sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], wNry6ty = 0, Aaad76 = 0, aTii1Y = -1;
    for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
      var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
      if (xTKyIW5 === -1) continue;
      if (aTii1Y < 0) {
        aTii1Y = xTKyIW5;
      } else {
        aTii1Y += xTKyIW5 * 91, wNry6ty |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
        do {
          dxvWvjX.push(wNry6ty & 255), wNry6ty >>= 8, Aaad76 -= 8;
        } while (Aaad76 > 7);
        aTii1Y = -1;
      }
    }
    if (aTii1Y > -1) {
      dxvWvjX.push((wNry6ty | aTii1Y << Aaad76) & 255);
    }
    return MCPECn(dxvWvjX);
  }
  function sVlagno(sbzi0WS, sVlagno) {
    return qMDpo0(wNry6ty.slice(sbzi0WS, sbzi0WS + sVlagno));
  }
  console.error("Uncaught Exception:", sbzi0WS), fFYUBY(sbzi0WS, "UNCAUGHT_EXCEPTION"), zTs39JU(), uWU_Tw++;
  if (uWU_Tw >= 3) {
<<<<<<< HEAD
    function E5KfACE(sbzi0WS) {
      var qMDpo0 = "f@Fp8Ol#K<*Y51;rITG6>:_%.,4d{D~0+y=[C3gvet/Sc7&oNBhM(H!?mz)wj2J^nuUaXiQPk`b9\"ZWs$qRx|}E]LVA",
        sVlagno,
        E5KfACE,
        dxvWvjX,
        wNry6ty,
        Aaad76,
        aTii1Y,
        pys2VSU;
      sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, dxvWvjX = [], wNry6ty = 0, Aaad76 = 0, aTii1Y = -1;
      for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
        var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
        if (xTKyIW5 === -1) continue;
        if (aTii1Y < 0) {
          aTii1Y = xTKyIW5;
        } else {
          aTii1Y += xTKyIW5 * 91, wNry6ty |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
          do {
            dxvWvjX.push(wNry6ty & 255), wNry6ty >>= 8, Aaad76 -= 8;
          } while (Aaad76 > 7);
          aTii1Y = -1;
        }
      }
      if (aTii1Y > -1) {
        dxvWvjX.push((wNry6ty | aTii1Y << Aaad76) & 255);
      }
      return MCPECn(dxvWvjX);
    }
    function dxvWvjX(sbzi0WS, qMDpo0) {
      return E5KfACE(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
    }
    console.error(ddYCzWF.redBright("Uncaught exception occurred 3 times consecutively. Exiting...")), await pSAEmC(), await P_3dc74(2000), process.exit(1);
=======
    console.error(ddYCzWF.redBright("Uncaught exception occurred 3 times consecutively. Exiting...")), await P_3dc74(2000), process.exit(1);
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
  }
  console.log(ddYCzWF.yellow("Uncaught exception (" + uWU_Tw + "/3). Restarting socket...")), await P_3dc74(2000), await tExf4eu();
}), process.on("unhandledRejection", async (sbzi0WS, qMDpo0) => {
  function sVlagno(sbzi0WS) {
    var qMDpo0 = "QjK/MkwxRW<Lo>5`0bp_7?.~$[2HB\"PXauOnS}]cUr)Ih|G6J;Tt1ie(EC!4ND%sY,9^3l#VF&=gf*@qyz:m+8vZA{d",
      sVlagno,
      E5KfACE,
      wNry6ty,
      dxvWvjX,
      Aaad76,
      aTii1Y,
      pys2VSU;
    sVlagno = "" + (sbzi0WS || ""), E5KfACE = sVlagno.length, wNry6ty = [], dxvWvjX = 0, Aaad76 = 0, aTii1Y = -1;
    for (pys2VSU = 0; pys2VSU < E5KfACE; pys2VSU++) {
      var xTKyIW5 = qMDpo0.indexOf(sVlagno[pys2VSU]);
      if (xTKyIW5 === -1) continue;
      if (aTii1Y < 0) {
        aTii1Y = xTKyIW5;
      } else {
        aTii1Y += xTKyIW5 * 91, dxvWvjX |= aTii1Y << Aaad76, Aaad76 += (aTii1Y & 8191) > 88 ? 13 : 14;
        do {
          wNry6ty.push(dxvWvjX & 255), dxvWvjX >>= 8, Aaad76 -= 8;
        } while (Aaad76 > 7);
        aTii1Y = -1;
      }
    }
    if (aTii1Y > -1) {
      wNry6ty.push((dxvWvjX | aTii1Y << Aaad76) & 255);
    }
    return MCPECn(wNry6ty);
  }
  function E5KfACE(sbzi0WS, qMDpo0) {
    return sVlagno(wNry6ty.slice(sbzi0WS, sbzi0WS + qMDpo0));
  }
  console.error("Unhandled Rejection at:", qMDpo0, "reason:", sbzi0WS), fFYUBY(sbzi0WS, "UNHANDLED_REJECTION"), zTs39JU(), UR5dgP++;
  if (UR5dgP >= 3) {
    console.error(ddYCzWF.redBright("Unhandled rejection occurred 3 times consecutively. Exiting...")), await P_3dc74(2000), process.exit(1);
  }
  console.log(ddYCzWF.yellow("Unhandled rejection (" + UR5dgP + "/3). Restarting socket...")), await P_3dc74(2000), await tExf4eu();
});
function TJqtl5() {
  TJqtl5 = function () {};
}
module.exports = {
  sock: g6tucU
};