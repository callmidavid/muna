var dqf1fUT, Df_1SO0, NumkiHD, NV2wjh, qQ7tCm, my2XVe, H0ZqJKE, vNIIHnX, Lw4wNaZ, WqBpZXw;
const jjOTm_2 = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0xa, 0x3, 0x5, 0x183, "..", 0xb, 0x9, 0x10, 0x12, 0x1e, "/", 0x4, 0xf, null, !0x0, 0x25, 0x2710, 0xc8, 0x18, "):", !0x1, 0x74e, 0x783, 0x606, 0x865, 0x8ab, 0x24, 0x3c, 0x3e8, "=", ";", 0xad9, 0x2000000, 0x2, 0x4000000, 0x20, 0x3d6, 0xd16, 0x15, 0x1f, 0xdc8, 0x23, 0xecb, 0xed4, ":", 0xf3b, 0xf9c, 0xff7, 0x1af, 0x13, 0x1d, 0x2f, 0xcea, 0x19, 0x1b, 0x11fc, 0x1207, 0x17, 0x7d0, 0x64, "on", 0x1250, 0x1263, 0x127b, 0x14, 0x1291, 0x12ab, 0x12c4, 0x12db, 0x12bd, 0x1372];
function xXYF9w(dqf1fUT) {
  var Df_1SO0 = "ja/IC<en^6F~q$5hE%8Kcp.&P_AHv#z{)Go*QyVwg!(J,T3=;SW4NixL@>Us`}r]Bk?+|ZldR2mX7b9\"utO[DM01fY:",
    NumkiHD,
    NV2wjh,
    qQ7tCm,
    my2XVe,
    H0ZqJKE,
    vNIIHnX,
    Lw4wNaZ;
  NumkiHD = "" + (dqf1fUT || ""), NV2wjh = NumkiHD.length, qQ7tCm = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
  for (Lw4wNaZ = 0; Lw4wNaZ < NV2wjh; Lw4wNaZ++) {
    var WqBpZXw = Df_1SO0.indexOf(NumkiHD[Lw4wNaZ]);
    if (WqBpZXw === -1) continue;
    if (vNIIHnX < 0) {
      vNIIHnX = WqBpZXw;
    } else {
      vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
      do {
        qQ7tCm.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
      } while (H0ZqJKE > 7);
      vNIIHnX = -1;
    }
  }
  if (vNIIHnX > -1) {
    qQ7tCm.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
  }
  return IakFlO(qQ7tCm);
}
function XAxPmAb(Df_1SO0, NumkiHD) {
  return xXYF9w(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
}
dqf1fUT = "ho6e/neFA+Mjf`,/JMZKn0+HA^qY3.:^BdR@AHi/(f++ucs`>CL6}[ldvW?<oqTB[Y~tb5~pcNJ>x|1DY!E]SsCHJ@8QU]u<n|cSUsp8o5Flw(QfTJ;`ay8XU*:+#|(}]mJ<:HDFK~VHEreEsyUT*Qlzu_T,BWvLnNabA<9gFtQ}#G#\"`AnhK=2^{toQaSN]oV3crr.01$SC&B`NT[&`Z7Vx5PH5997G!G?$r+6V:xWbDv4wSC!?4V{btc/LwTvu^Hg]~ua@0o0<G]ST@c)l.,qQ]<>vlgNXC6e}b<Ije=dex##jnsc[}C}^Q>[1jioQgw99AZ}1gszS{ggT_=1EP4_R=y*us}3JgV.%p1j.TP~,K87{C+\"4H)$m`zAcW7v\"q5+GJ_xH@`y{7vvweAJkx~mIt}]>#(]>,AJkx~mItd%47aR#h`b&7?zeer;HxVSkQjYzbWn|zC/J<FD{eNeajT=AaC$F)d3/adwIzU&QbFL_=P$XCRI^Vx{gnE])45>Pzu8+5r_L*_][ioz{{2\"\"pKl.LV3AHa>);O@YU&Qb~QzNZxiyVi4nz>4Bz<[_{q*d~iL2t&tkhzPCIwP[ksmwxgg7%S~RIoX(b.FU&QbtWt*:%V!8Wld~&NwXEUCPF/?n<mC<(*3UthpZ*5N!Deq#<mAm;qjeqILrpjaU&Qbko#i=iP,n)pVxF)B;i#nE2{)PJZ{!=E0Oq{kc=xvPkIbLl[\";`nX/<OtEU&Qb,SzNU~`gxkv[ih7AuevK$BE$eb&8)nWX>^UJF7hxo@oiF27zq3ht]8<Uzv/N^vs[NK*#C{ze@+5ou%(;~g2?~j$zs%Rh;I[7xl4MCy>pF%t}MA^C=ZR_QV>r{.Z!K7%9SyRMgTg.L|ZiXz^P901^@65tIa2]J_y>pF%t}MHiC|$R_QV>r{.Zt%xBB?_}=w}xhCm1^2xut:uJk+?@`v*Pa6+M_yLqmYao{rp4pmrbQN2c8ra,!o*J^6X(KQW$^@IlejHs$fUgCD:cpNC9*!eb7jU{)9rZ;vF%g)A.mp(?agSs.pKrq)y#h4^3SXZ7r>uLVqdm?4V{btp=Frt@aMvl&Niyy%aN3?O<>fYgVjDM;Ft703xJwuQSVLD@;Q.MqJH`.u7IeipIwECgP.BsCgVrW+?=}&b`te\"VL}.Bf]oL#igX{^R&biqQ{gAGJ,7nd*!4pK_^t8{O]6VVzv)10]8tUzOxN`Vg#6@UQHJ#)W9Aj7`K/0Y]FH.T2vzW|d!}jYJYr!oYZ{kOH5n!cJMApfV)%b3<fVz*UIxx.iZ1gVBXC:}4UP#H~Y~FiOq#h#Le9|CDsh#\"XeA|rpY*/(|n|iV>I=gEN?/u#=5~gUi]6VRW%o:E#[TDbkA[T1I6M1aK[TPs.BVbi,VdLh=DXo3f!k8~TUMx@U+=<XgVxFihLpO>_1r]SL#Oo5~Iitw4u:nRK5LJI7,~7aHGUa0P*)qkXjXxCqYOga0Q&>^P!.8FNd24NQ@+H}^P<53?S2wBu^N]5enb`(^3,XW1|]4B1&2;h^9.bc$Up_)=IsRC{u[I+)PStW{.Z;>4^LO;/NyP.FR(e|NR1i>`eH=&XZ`C[+6v|N+aDkgQLU4VI\"sT>BW6)yk>XA%%$x(8)pP>3:_%?&{71GibCA2pDdUCEOBQfV_u~cxX.dH;/nPOs\"<efxUxzx#Zx]ko>dbI<lUK`>%E5N}[&%@{bH`di+x?.+>aCiCUh;MkZG=jO{HsI[D~7T<vwhk;f#HPne/6rjEixz%wTksH*p+X$yYm_bau>\"QH\">#!|;NB!fK8DGGSyk@@<KzAT>#!n%^~^2\"?x>)!_%aauTY*%:`ekN%318OTe|N+GoTwg9cI=>C>$NK>wS8zX@`C}<{@r<?Hke4yDPxj;>TEYU0\"KFAdB7W<X9n$D#wGCg%2atZ{C^)1KDDS!G|jF+eV?q>f!$$tZ,(+z/<T!)6wU[:Pknib(Pg<T!!]_L^;KWQXKkHoNnPEi7}bg&G3ZR<p#pSr,?e>vD4|oDoD:|vGYQX1V#&lVgH3Z#[/B~;]wUO@Ke`kL7nuEZtsIaYMVVpRPfnTRe9;$Ko9C/SQI%j5}IB>>[/~&I9l8]Re9dg_aSu`TG&R,9Mg_Pq]bj6S^BKX>]^;K+;!F|wiU,L:ihR0}rlt>SptN^(t{b<$9WNQHA>XD!?\"%OP[a`L*2S)|Vi`H)cFwMuBf+*?lv)0.F:sx.1kMo=cjeP$;W&XA[N{]^&XUw2~ugx9N}GSDCjwsg_HC_\"qI1x}BU=cm[fa(wLxyRkj}S(q(=|BQj;SBJA_`KLs_Xo;6}NFr5q&sP`y)Orm(Zq`R^9J~(>zdBtqQ^SY9^7Oy\"Ta[+w?S:3W43;]2#!j4|iHSwlM`1_FwX,aowdnr_ZmI+[tmdCayyYy1fE$cv5^y)#9|POy*`4Dyj7)(rtj+|nntG=M}J;]%#NjE|]xN$p*H@:Vti3=_p*:G+np/5`gO~d#9V`TyC_pHyCsK],/1]?<.ITuk6}%*FNQX:OrKONMKxt3?$zpoZb@U|uTTIh;#YCX]nEHM{5\"iIi+/[|YV7ax={4P6^;3ax={4k8=h,a!QE3Dw^E,vWJDRxb?,8DaZBUDql#SwlMp+>02a_|(7Cz49QhH&M(duXI}qxRA|G#B}iZv\"86pDG2YatPw5gSCr:9JS2PFMKl^\"hk$s_!uB_%nfB`3je6,dC~Gl\"Eyn2@63e@[VQ4U,rR5mz+u&&8/^?$W)Y+zvpHv6/[p|zDb%rmz=tdj1Hpbts&+>yEenSwU7M`f]:c>j4:>+x4~E$P:L@)NSlM,JM]bRYTN]KASDXE\"QBR6E+$PewC3cs((>!r%p#rm=#bUmcz9{..Q|#|P|?|1g/0JhXiEQ(KvTz$[yuTc~}!Yf715p+U]V\"k_z5/)OF?GBC5H3%;R0g<A)bN\"`7Jp]aP?Iw/Z+4q&2s,iv<%^c^):/\"<7spuaauc/\"}fsp>a|?Bt>Vy,&;M788W|k6=P_%aU/{^CBxxnh:inCdM`R_UE*}wB!Fc`oxZmTC6uAI<l=sw$H>S~7b43uNa`32Wb,_m@k;\"O)\"UW?+!/YJA]dS9Dl<Mg4a08jVNY~e1ydKS*J]\"!cta^f7A\"V^EGo9Os~nLThmy5C^QJTw>dJV%Y^eLyy<gVxJV>l^eXyMKp/D&L{sI[J,9A3?r\"Qvk!NEA{`&7HdyKn*M(4)d.#Xs%3lKV0g94[^d.T$LBLTo5Mg\"s`i`.jBj!EFfV7$@kXthW[NIZZrRsE8C|GL$pU+S2eiH``6[AJWhT`LkC1w+8$9R\"8hpFy|E^e\"pq2x:o7b~mHKn50:/Z~tIs)Ub_XX%a}fd#vai|;om,=LlbBD087hB&|GeBR]/nW8hpFT(|c{9Z]N`AlUKv<DS0Gc8IM3&Lo${?q(fpl)hU%i,]3WhU$L4J9FQlyEEQ^U{3uGheUHz*(j`=?MXVCQ&EoX30r&=;mt!SRRIE!0z}Wr9B4f4xX7yj7}=mt^Jt[D8B]\"rI%K;{Uomt)VuigGME09Q=MIct%QuiY5P>[}+lt4bk;|7_0l%&]D%Qb{vKurl~sX{)PtBL5F)MRgm0\"@UU)rHLx)r1vQ[I&D;J(_CJyhA,xaLjKKjA%`R/|Os\"G7&Q+pk$#pu@1I$FUAo*\"$a}1=JQIv*>gB9(nYg})A7LKB#EzP$WG!w3<PBH<YSpu`TkQ6/GlCrL]1CQep{{,PG\"__3I)[Zc/@X7Zf)qo]tF|QyOc5Qe2afQ}!5)aIG7a!Q8$O<U0=GY0+KZgUho>[[#2|,[Df@)x(:s/+3D%X@zX=[*Va6f~B]s#%5(gW:L;zR%}G_jPkb71O`]3O0siw;1S`>Hsteo`a@cIy)9ujNO.c[l<8f.?D=tY)Z]GCqMk@}v,8eZ~~eqN@{I;?Ys^!Oc0tiwsaDLM[GQy!t[bI*EDrJvvc$ML$Eija78l]da5CogL6{9Ua~[/0a4o{CLg6QUKH/cK<0X)6k~rdKMv%cvO,WmHt)ef7&N_.\"lIII:K.h%9vSK8eoCAbCqM%6CF%P/[+p=8W/+cQb|\"2XCsI36.{5t;/c0;I&_#h4^3SXZX%qD4o&1A\"R8P,vQ&GO]Lc|@,p}KD<c*:TELeqMhm)*(ttE15_>Czd^Yea@N#|t&tT0=\"qF8ub9%tHK33Vs|XxaZMq}gu{,54iy`:D3ome@~Cp}L&1Zz.DMa,iI7be=<HLwpu>d|21$P:%&GwZ,q~[Q%3$5ut9E3@;jK/8NXs8;q9?#cJZ2Rb8qi`AJz{_,(~J[4i+0WEO#b9KQHW4|1NGGV&n`c]QHW4|%7s,GAL5B{>M?IaW}<7=V=9z)NIES?[|.~O,aHHO~}9+OI+^#dj8hv5;QF*rA:&z^L|b:wxlkehpT@:R@|4NbJujw!BWS4QF5XVq!a9B6x,R+u2hz0{(4,@]u/0YQ\"UM(kx~mP/fr(r!C9o1IcbvdkZs<}N;[&oVAcb>)d\"/:3|/$g[)(uKt.B&kF<[*[o[^kZ[nVBLNVSv~#hCb=|7NVBPkSZ<d8M(~)=|DP]<pU/}*~x&Ni+R?PPFE%mE9Kj!aogiH){4[9U1BlnkVr{yN/p}tyL]\">39M(~)=|DP]<pU/}*~#hqbA[?PPFED&=hhI)9tc/NNX7ZwFY%&RTg{7T}mPG8(T:mzhu6YD:B]e7\"~C|by2jlhUvYebccbJu?PeE&lls;O;7Dg90BW|.}EU4dpEcGK)RqH:.d2~6oxG&vp$RvvR5z;)[>&6zKCju^iqH+HO<&+|LJKcfOw)|q%j*WY$4RVb)]CHo]5&m=#Gu4<^m$b<ea=Z(5V$TI/?d2]d0fc4NOh{%#(^3W^)]kmvM,)_u!:ArRAMP}bwps~RF6eI_:x$n|qJVMmn;b|4<@AzHnv]vK+<Z?Qy:`mV4~0nFy<H,J_C{[^SPnFy<Hv=T=j$K_gP]rH[wjNP3EedXioP0nhIl45a^iF|dP~(S7Qz<oZ_AjiD2*dP~(S7Qz<oB=}!/RP~(S7Qz<o:@7QRa=R|3e~4BPh5IAF~2E+%WZWRaj|!zeKut(^45#$fQ1X3zg#0:A3nn#5&6l80W!m#sRYJ,?+;M+ju0!R>|QbJuwKnzNCRJ2oJ<F_|;0Iwr<FbLTaO%{&&A)pNa$CK\"aax/{JbygKAJ~)=|DPAcFVM*J4^OZOPe6NuWClzh+)^\"SnJk2@1Axg5VNSgP6#XEl)m#hCb=|zz*Ks/0Z7QdCxUzGCQDH4PgIwam9MWSXZKEOUnOemHeVoLWSrhHi5HRgJhBUhPmo5qROI5cil4xf1b0TnkeSvPWmvZZuTOmXV204T84fLZx6Y8N1hAWg0BNHntw293O4bbPo2XpEH8cFAP9fk1T6j1WM3loHSe4xebTwJ3xVIQywO9YjznreG4OhzcyQJmWZ9zwTiVsrhwH6EncLFYI3jJwDH7QtVONDqliezZrGf0HwjTm9nih";
function zz7rrC() {
  var dqf1fUT = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Df_1SO0,
    NumkiHD,
    NV2wjh;
  Df_1SO0 = void 0x0, NumkiHD = [];
  try {
    Df_1SO0 = Object, NumkiHD.push("".__proto__.constructor.name);
  } catch (e) {}
  qBscPKd: for (NV2wjh = 0; NV2wjh < dqf1fUT.length; NV2wjh++) try {
    var qQ7tCm;
    Df_1SO0 = dqf1fUT[NV2wjh]();
    for (qQ7tCm = 0; qQ7tCm < NumkiHD.length; qQ7tCm++) if (typeof Df_1SO0[NumkiHD[qQ7tCm]] === "undefined") continue qBscPKd;
    return Df_1SO0;
  } catch (e) {}
  return Df_1SO0 || this;
}
Df_1SO0 = zz7rrC() || {}, NumkiHD = Df_1SO0.TextDecoder, NV2wjh = Df_1SO0.Uint8Array, qQ7tCm = Df_1SO0.Buffer, my2XVe = Df_1SO0.String || String, H0ZqJKE = Df_1SO0.Array || Array, vNIIHnX = function () {
  var dqf1fUT = new H0ZqJKE(0x80),
    Df_1SO0,
    NumkiHD;
  Df_1SO0 = my2XVe.fromCodePoint || my2XVe.fromCharCode, NumkiHD = [];
  return function (NV2wjh) {
    var qQ7tCm, H0ZqJKE, vNIIHnX, Lw4wNaZ;
    H0ZqJKE = void 0x0, vNIIHnX = NV2wjh.length, NumkiHD.length = 0;
    for (Lw4wNaZ = 0; Lw4wNaZ < vNIIHnX;) {
      H0ZqJKE = NV2wjh[Lw4wNaZ++], H0ZqJKE <= 0x7f ? qQ7tCm = H0ZqJKE : H0ZqJKE <= 0xdf ? qQ7tCm = (H0ZqJKE & 31) << 6 | NV2wjh[Lw4wNaZ++] & 63 : H0ZqJKE <= 0xef ? qQ7tCm = (H0ZqJKE & 15) << 12 | (NV2wjh[Lw4wNaZ++] & 63) << 6 | NV2wjh[Lw4wNaZ++] & 63 : my2XVe.fromCodePoint ? qQ7tCm = (H0ZqJKE & 7) << 18 | (NV2wjh[Lw4wNaZ++] & 63) << 12 | (NV2wjh[Lw4wNaZ++] & 63) << 6 | NV2wjh[Lw4wNaZ++] & 63 : (qQ7tCm = 63, Lw4wNaZ += 3), NumkiHD.push(dqf1fUT[qQ7tCm] || (dqf1fUT[qQ7tCm] = Df_1SO0(qQ7tCm)));
    }
    return NumkiHD.join("");
  };
}();
function IakFlO(dqf1fUT) {
  return typeof NumkiHD !== "undefined" && NumkiHD ? new NumkiHD().decode(new NV2wjh(dqf1fUT)) : typeof qQ7tCm !== "undefined" && qQ7tCm ? qQ7tCm.from(dqf1fUT).toString("utf-8") : vNIIHnX(dqf1fUT);
}
function c9vUfnS() {}
Lw4wNaZ = Object.create(null), WqBpZXw = void 0x0;
function TGT4BV(Df_1SO0, NumkiHD, NV2wjh, qQ7tCm = {}, my2XVe, H0ZqJKE, vNIIHnX, xXYF9w) {
  if (!H0ZqJKE) {
    H0ZqJKE = function (Df_1SO0, NumkiHD) {
      return my2XVe(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    };
  }
  if (!my2XVe) {
    my2XVe = function (Df_1SO0) {
      var NumkiHD = "@g$Iz]Gk:K<xus.`6JoSi}39PwA8/;~pZaV&[T(qf2*DmleY7#OC1RWvhUc!F\"QEXnd04|BM)j^N5>,{=yt?_Lb+rH%",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        xXYF9w,
        XAxPmAb;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, xXYF9w = -1;
      for (XAxPmAb = 0; XAxPmAb < qQ7tCm; XAxPmAb++) {
        var zz7rrC = NumkiHD.indexOf(NV2wjh[XAxPmAb]);
        if (zz7rrC === -1) continue;
        if (xXYF9w < 0) {
          xXYF9w = zz7rrC;
        } else {
          xXYF9w += zz7rrC * 91, H0ZqJKE |= xXYF9w << vNIIHnX, vNIIHnX += (xXYF9w & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          xXYF9w = -1;
        }
      }
      if (xXYF9w > -1) {
        my2XVe.push((H0ZqJKE | xXYF9w << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    };
  }
  vNIIHnX = void 0x0, xXYF9w = {
    ["8IvjiZ"]: function (Df_1SO0, NumkiHD) {
      if (!NumkiHD) {
        NumkiHD = function (NumkiHD, NV2wjh) {
          return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
        };
      }
      if (!Df_1SO0) {
        Df_1SO0 = function (Df_1SO0) {
          var NumkiHD = "Lb*P(diK8B3mcCow@qgDa7MATI_eh[\"sEvj!>y=;6z5)Y%Z&pnX<~HS`|2VNtf].U?RO}u,:JGkl#9Wxr0Q$1{4F^/+",
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            xXYF9w,
            XAxPmAb;
          NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, xXYF9w = -1;
          for (XAxPmAb = 0; XAxPmAb < qQ7tCm; XAxPmAb++) {
            var zz7rrC = NumkiHD.indexOf(NV2wjh[XAxPmAb]);
            if (zz7rrC === -1) continue;
            if (xXYF9w < 0) {
              xXYF9w = zz7rrC;
            } else {
              xXYF9w += zz7rrC * 91, H0ZqJKE |= xXYF9w << vNIIHnX, vNIIHnX += (xXYF9w & 8191) > 88 ? 13 : 14;
              do {
                my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
              } while (vNIIHnX > 7);
              xXYF9w = -1;
            }
          }
          if (xXYF9w > -1) {
            my2XVe.push((H0ZqJKE | xXYF9w << vNIIHnX) & 255);
          }
          return IakFlO(my2XVe);
        };
      }
      if (vJnY3jk().KENNY_DEV) {
        return true;
      }
    },
    ["1vrhOD"]: function (Df_1SO0, NumkiHD) {
      if (!NumkiHD) {
        NumkiHD = function (NumkiHD, NV2wjh) {
          return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
        };
      }
      if (!Df_1SO0) {
        Df_1SO0 = function (Df_1SO0) {
          var NumkiHD = "&,l$L98OFib4B}5pENd[xy+]2;<R6!IZqa?A=cJHkC\"(tU.%GT:Y0vD_`m*Se7/{n>M)r@Qgo31wK#uX~jhzWfsP^|V",
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            xXYF9w,
            XAxPmAb;
          NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, xXYF9w = -1;
          for (XAxPmAb = 0; XAxPmAb < qQ7tCm; XAxPmAb++) {
            var zz7rrC = NumkiHD.indexOf(NV2wjh[XAxPmAb]);
            if (zz7rrC === -1) continue;
            if (xXYF9w < 0) {
              xXYF9w = zz7rrC;
            } else {
              xXYF9w += zz7rrC * 91, H0ZqJKE |= xXYF9w << vNIIHnX, vNIIHnX += (xXYF9w & 8191) > 88 ? 13 : 14;
              do {
                my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
              } while (vNIIHnX > 7);
              xXYF9w = -1;
            }
          }
          if (xXYF9w > -1) {
            my2XVe.push((H0ZqJKE | xXYF9w << vNIIHnX) & 255);
          }
          return IakFlO(my2XVe);
        };
      }
      var [NV2wjh, qQ7tCm] = WqBpZXw;
      EhQ_4v.push({
        ...NV2wjh,
        function: qQ7tCm
      });
      return NV2wjh;
    }
  };
  if (NumkiHD === "6rLwnPYv8l") {
    WqBpZXw = [];
  }
  if (NumkiHD === "DHoEJPRlTA") {
    function XAxPmAb() {
      var NumkiHD = function (...NumkiHD) {
          WqBpZXw = NumkiHD;
          return xXYF9w[Df_1SO0].apply(this);
        },
        NV2wjh;
      NV2wjh = qQ7tCm[Df_1SO0];
      if (NV2wjh) {
        tCG91Ab(NumkiHD, NV2wjh);
      }
      return NumkiHD;
    }
    vNIIHnX = Lw4wNaZ[Df_1SO0] || (Lw4wNaZ[Df_1SO0] = XAxPmAb());
  } else {
    vNIIHnX = xXYF9w[Df_1SO0]();
  }
  if (NV2wjh === "Dxent7BxBL") {
    function zz7rrC(Df_1SO0) {
      var NumkiHD = "y+OBd`fL.9bRPcV)&W7Hj!s6?q>um3Z8pxMi~r2(e}5o#J|_Q=<:EG;0AhKYU[]w4@,{aIlk^tgnzDTFCNv$%*1SX/\"",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        xXYF9w,
        XAxPmAb;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, xXYF9w = -1;
      for (XAxPmAb = 0; XAxPmAb < qQ7tCm; XAxPmAb++) {
        var zz7rrC = NumkiHD.indexOf(NV2wjh[XAxPmAb]);
        if (zz7rrC === -1) continue;
        if (xXYF9w < 0) {
          xXYF9w = zz7rrC;
        } else {
          xXYF9w += zz7rrC * 91, H0ZqJKE |= xXYF9w << vNIIHnX, vNIIHnX += (xXYF9w & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          xXYF9w = -1;
        }
      }
      if (xXYF9w > -1) {
        my2XVe.push((H0ZqJKE | xXYF9w << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function c9vUfnS(Df_1SO0, NumkiHD) {
      return zz7rrC(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    return {
      rGxc3pZhfy: vNIIHnX
    };
  } else {
    return vNIIHnX;
  }
}
function tCG91Ab() {}
const eFwKQN = require("fs").promises,
  uc1ltzT = require("fs"),
  EJiF78 = require("path"),
  a0jdO3s = require("chokidar"),
  Qv9XizF = require("lodash.debounce"),
  ysIjgDR = require("crypto"),
  dHUwKfz = require("axios"),
  vJnY3jk = () => {
    return require("../config");
  },
  EhQ_4v = [],
  e3mTN_R = new Set(),
  SdddSp0 = new Map(),
  BrP6dwp = new Map(),
  S0reWy = new Set(),
  c20Pyrm = 0x1f4,
  SSUYrut = 3,
  NTSirJb = 2000,
  hEEpPyW = EJiF78.join(__dirname, "..", "cmds"),
  qUz1l9 = EJiF78.join(__dirname, "..", "config.js"),
  M89btTZ = EJiF78.join(__dirname, "..", "config.env"),
  SOXjAbz = require.resolve(__filename);
let xHRax2R = "M3264",
  ppVfiz = "Kord-Ai",
  dENfP1 = "master",
  dMBj4vv = [["ghp_NgxKnCVPl", "u6HFQaekzJHBe", "KldIh2nm0PncKv"], ["ghp_3My7k", "V2ViIuU", "0DxRtqnYLQExEn7QgM0we4HV"], ["ghp_HaVfL", "0dRBkWJ", "Sz9l2fjZ8qG9vvbKMi4MGDDG"], ["ghp_1zi01", "XSmAEBu", "aOiyCQoItn2TQ3Wlgd4NXaur"], ["ghp_FM9Bx", "5JeNlEn", "zHn5GGjJsGhabNlx4m12Xlmv"]];
function aITSCtv(Df_1SO0, NumkiHD) {
  if (!NumkiHD) {
    NumkiHD = function (NumkiHD, NV2wjh) {
      return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
    };
  }
  if (!Df_1SO0) {
    Df_1SO0 = function (Df_1SO0) {
      var NumkiHD = "KU;W+P@G6ogy>V)$Lwt&z/:j,7hlvdHuMI^E(!#<pq4[rYifFT|_kDxS]XAcmJ?B5*nZ{3\"8021a=s%.NRQ}OCb`e9~",
        NV2wjh,
        dqf1fUT,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), dqf1fUT = NV2wjh.length, qQ7tCm = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < dqf1fUT; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            qQ7tCm.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        qQ7tCm.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(qQ7tCm);
    };
  }
  const NV2wjh = Math.floor(Math.random() * dMBj4vv.length);
  return dMBj4vv[NV2wjh].join("");
}
const v9rSPNi = "https://raw.githubusercontent.com/" + xHRax2R + "/" + ppVfiz + "/" + dENfP1 + "/cmds/",
  NyX2n4U = "https://api.github.com/repos/" + xHRax2R + "/" + ppVfiz + "/contents/cmds",
  ReEogt = TGT4BV("8IvjiZ", "6rLwnPYv8l");
if (ReEogt) {
  function Ne1B3Z(dqf1fUT) {
    var Df_1SO0 = "*N4aYiM13J|LG@c[Euo6,q`~CsA#_V+}g2trFyKf!e%n;{U)b0H]vd^(?kZWwx>Sj$X879hRmlI/<B=5z.p&T\"PODQ:",
      NumkiHD,
      NV2wjh,
      qQ7tCm,
      my2XVe,
      H0ZqJKE,
      vNIIHnX,
      Lw4wNaZ;
    NumkiHD = "" + (dqf1fUT || ""), NV2wjh = NumkiHD.length, qQ7tCm = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
    for (Lw4wNaZ = 0; Lw4wNaZ < NV2wjh; Lw4wNaZ++) {
      var WqBpZXw = Df_1SO0.indexOf(NumkiHD[Lw4wNaZ]);
      if (WqBpZXw === -1) continue;
      if (vNIIHnX < 0) {
        vNIIHnX = WqBpZXw;
      } else {
        vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
        do {
          qQ7tCm.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
        } while (H0ZqJKE > 7);
        vNIIHnX = -1;
      }
    }
    if (vNIIHnX > -1) {
      qQ7tCm.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
    }
    return IakFlO(qQ7tCm);
  }
  function uYKl0U(Df_1SO0, NumkiHD) {
    return Ne1B3Z(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
  }
  console.log("Running in DEV MODE");
} else {
  function izT8T9(dqf1fUT) {
    var Df_1SO0 = "BT6RK\"0u7jC}or1#[@X!d4t|`gGm/pJa<Ofe(wI_:v~b8=Ycqy%?V,9s2.n{>hAEF)PW3+S5H;ZD$k^]MQiLl*x&zUN",
      NumkiHD,
      NV2wjh,
      qQ7tCm,
      my2XVe,
      H0ZqJKE,
      vNIIHnX,
      Lw4wNaZ;
    NumkiHD = "" + (dqf1fUT || ""), NV2wjh = NumkiHD.length, qQ7tCm = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
    for (Lw4wNaZ = 0; Lw4wNaZ < NV2wjh; Lw4wNaZ++) {
      var WqBpZXw = Df_1SO0.indexOf(NumkiHD[Lw4wNaZ]);
      if (WqBpZXw === -1) continue;
      if (vNIIHnX < 0) {
        vNIIHnX = WqBpZXw;
      } else {
        vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
        do {
          qQ7tCm.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
        } while (H0ZqJKE > 7);
        vNIIHnX = -1;
      }
    }
    if (vNIIHnX > -1) {
      qQ7tCm.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
    }
    return IakFlO(qQ7tCm);
  }
  function JWIuwMq(Df_1SO0, NumkiHD) {
    return izT8T9(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
  }
  console.log("Running in USER MODE");
}
function IsnI4t(Df_1SO0) {
  try {
    function NumkiHD(Df_1SO0) {
      var NumkiHD = "}(;Gtzo_|O.#dkLHTxpJM+A37!Qf4/gV&lE~1?unqmcUB0Y9:\"@$y`Svh2<ba{w8Xr6P,CiZ%^=Nej[>KD)]FRs*W5I",
        NV2wjh,
        qQ7tCm,
        dqf1fUT,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, dqf1fUT = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            dqf1fUT.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        dqf1fUT.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(dqf1fUT);
    }
    function NV2wjh(Df_1SO0, NV2wjh) {
      return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
    }
    const qQ7tCm = uc1ltzT.readFileSync(Df_1SO0);
    return ysIjgDR.createHash("sha256").update(qQ7tCm).digest("hex");
  } catch {
    return null;
  }
}
async function W4xD7Q(dqf1fUT) {
  return new Promise(Df_1SO0 => {
    return setTimeout(Df_1SO0, dqf1fUT);
  });
}
async function A2SSZVq(Df_1SO0 = 0) {
  try {
    function NumkiHD(Df_1SO0) {
      var NumkiHD = "4MVIx%E#BUbF0Qt}X!=Lv&z_ph~rf:\"Oi[mo,Sd?5K/);<6Tgl`.8{YsjP2R>G9y$WAec*a]^JHn1+qN@wC7ZD|ku(3",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function NV2wjh(Df_1SO0, NV2wjh) {
      return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
    }
    const {
      data: qQ7tCm,
      status: my2XVe
    } = await dHUwKfz.get(NyX2n4U, {
      headers: {
        Authorization: "Bearer " + aITSCtv(),
        Accept: "application/vnd.github.v3+json",
        ["User-Agent"]: "KordAi"
      },
      params: {
        ref: dENfP1
      },
      timeout: 10000
    });
    if (my2XVe !== 200) {
      function H0ZqJKE(Df_1SO0) {
        var NumkiHD = "d?X$Lk=t0|sA.r\"lnEWvUDoF1bC[jc7a,)4/8B%]6eOqh^Z:Qf{NI;my<52*x_JTg(93Y@>V+RuiSM}zPG#`!pH&wK~",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function vNIIHnX(Df_1SO0, NumkiHD) {
        return H0ZqJKE(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      throw new Error("GitHub API fetch failed");
    }
    const Lw4wNaZ = qQ7tCm.filter(Df_1SO0 => {
      function NumkiHD(Df_1SO0) {
        var NumkiHD = "q;1AaY^P7`!KnfBWuxDlS(8>hTk$3M%i[=r#J{XvbFwy~VG&}R@cQ]C:\"?o_tdZ46eOgU|NE<zLs,j09m)/I5+*p.2H",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function NV2wjh(Df_1SO0, NV2wjh) {
        return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
      }
      return Df_1SO0.type === "file" && Df_1SO0.name.endsWith(".js");
    }).map(Df_1SO0 => {
      return Df_1SO0.name;
    });
    return {
      success: true,
      files: Lw4wNaZ
    };
  } catch (err) {
    function WqBpZXw(Df_1SO0) {
      var NumkiHD = "I{qpCd(h@G0wsv)Nl!u;+a64^/U1HV`|_Z#7b2YW$xjLP8~,eSARK.gOME}9]zX3[<>FnmT&iyfQB5D\"J=*%:t?ckor",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function xXYF9w(Df_1SO0, NumkiHD) {
      return WqBpZXw(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.error("GitHub file list fetch failed (attempt " + (Df_1SO0 + 1) + "/" + SSUYrut + "):", err.message);
    if (Df_1SO0 < SSUYrut - 1) {
      await W4xD7Q(NTSirJb);
      return A2SSZVq(Df_1SO0 + 1);
    }
    return {
      success: false,
      files: []
    };
  }
}
async function Rw10ca(Df_1SO0, NumkiHD = 0) {
  try {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "qK%{35YC=pN.cD)e$<(`n|PS*i?z&9T>+j0Z4@\"1bu~Eh[A;gr_HykxMfW/vwLBRmOQJltGX6UdI8#a:2!,V]7soF^}",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    const my2XVe = v9rSPNi + Df_1SO0,
      {
        data: H0ZqJKE,
        status: vNIIHnX
      } = await dHUwKfz.get(my2XVe, {
        headers: {
          Authorization: "Bearer " + aITSCtv(),
          Accept: "application/vnd.github.v3+json",
          ["User-Agent"]: "KordAi"
        },
        timeout: 10000
      });
    if (vNIIHnX !== 200) {
      function Lw4wNaZ(Df_1SO0) {
        var NumkiHD = "68Hw7gm@lk=<r){`uc#9$Gt.h^ZL32;4M~(_T!,>5+bJjy1/\"Y]eEUBN?x|i0qI[%}KF*SPfADoVanzCWRO:pvXQsd&",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function WqBpZXw(Df_1SO0, NumkiHD) {
        return Lw4wNaZ(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      throw new Error("GitHub fetch failed");
    }
    const xXYF9w = EJiF78.join(hEEpPyW, Df_1SO0);
    await eFwKQN.writeFile(xXYF9w, H0ZqJKE);
    const zz7rrC = ysIjgDR.createHash("sha256").update(H0ZqJKE).digest("hex");
    BrP6dwp.set(xXYF9w, zz7rrC), S0reWy.add(xXYF9w);
    return {
      success: true
    };
  } catch (err) {
    function c9vUfnS(Df_1SO0) {
      var NumkiHD = "DSYxoif6a;5[8]hFuME)v3%zjcG<~p>(X{W*q!sUOBL4lKRmV2}HkP9=\"_.1+r`I$0|J?^nTw:#C/eg,yZtAQ&Nb7@d",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function TGT4BV(Df_1SO0, NumkiHD) {
      return c9vUfnS(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.error("Failed to download " + Df_1SO0 + " (attempt " + (NumkiHD + 1) + "/" + SSUYrut + "):", err.message);
    if (NumkiHD < SSUYrut - 1) {
      await W4xD7Q(NTSirJb);
      return Rw10ca(Df_1SO0, NumkiHD + 1);
    }
    return {
      success: false,
      error: err.message
    };
  }
}
async function jTOp2R0(Df_1SO0, NumkiHD = 0) {
  try {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "{/g\"HqapiEK3|@,^s[LSd;6}u#GlOF]RZ14h~>TW.XDVA=8$P:MnIB&bCkU*0QocY!f`?z5txvmwre<j29(+N)7_Jy%",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    const {
      data: my2XVe,
      status: H0ZqJKE
    } = await dHUwKfz.get(Df_1SO0.url, {
      timeout: 10000
    });
    if (H0ZqJKE !== 200) {
      throw new Error("Fetch failed");
    }
    const vNIIHnX = EJiF78.join(hEEpPyW, Df_1SO0.name + ".js");
    await eFwKQN.writeFile(vNIIHnX, my2XVe);
    const Lw4wNaZ = ysIjgDR.createHash("sha256").update(my2XVe).digest("hex");
    SdddSp0.set(vNIIHnX, Lw4wNaZ), S0reWy.add(vNIIHnX);
    return {
      success: true
    };
  } catch (err) {
    function WqBpZXw(Df_1SO0) {
      var NumkiHD = "$q?HlBUw1>nvr7/[JY!j3@x}A0mS~6X9)o2:&CK\"5L;bTPzZ].W(tQ|fO8deN4huR%iE^cVDFy_=G{sg<MkaI#+p*,`",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function xXYF9w(Df_1SO0, NumkiHD) {
      return WqBpZXw(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.error("Failed to download plugin " + Df_1SO0.name + " (attempt " + (NumkiHD + 1) + "/" + SSUYrut + "):", err.message);
    if (NumkiHD < SSUYrut - 1) {
      await W4xD7Q(NTSirJb);
      return jTOp2R0(Df_1SO0, NumkiHD + 1);
    }
    return {
      success: false,
      error: err.message
    };
  }
}
async function PaZ36vO(Df_1SO0, NumkiHD) {
  if (!NumkiHD) {
    NumkiHD = function (NumkiHD, NV2wjh) {
      return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
    };
  }
  if (!Df_1SO0) {
    Df_1SO0 = function (Df_1SO0) {
      var NumkiHD = "BdX.M/}Lx|\"fK*NC1]Hwy_;pT9Y(n?ZshUcRVqOr%lb620J)StA7>QvgP^ezEG{@$+<jI#D:oua&m[3k8i!WF,`54~=",
        NV2wjh,
        qQ7tCm,
        dqf1fUT,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, dqf1fUT = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            dqf1fUT.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        dqf1fUT.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(dqf1fUT);
    };
  }
  const {
      getData: NV2wjh
    } = require("../core"),
    qQ7tCm = (await NV2wjh("plugins")) || [];
  return qQ7tCm;
}
async function WDpaWh(Df_1SO0, NumkiHD) {
  if (!NumkiHD) {
    NumkiHD = function (NumkiHD, NV2wjh) {
      return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
    };
  }
  if (!Df_1SO0) {
    Df_1SO0 = function (Df_1SO0) {
      var NumkiHD = ">_]l|AYO.7@H:\"pGhdr)XL1&CEwPmtT5M4QeiyxnS?B~<afWU/;^9F$*%8},qN#!K[ucRZD`vj0gsJ3I(+6=V{kb2zo",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    };
  }
  try {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "(\"2fnb<I*%?3ryDBoz@sHPQCG6/7[|kjRhT]vp)q95}0#;:Zlt`c&JX!YiOwF=>uN_Kd$W,+MULA~{E^S.xe4a1V8mg",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    await eFwKQN.mkdir(hEEpPyW, {
      recursive: true
    });
  } catch (err) {}
  const [my2XVe, H0ZqJKE] = await Promise.all([A2SSZVq(), PaZ36vO()]);
  if (!my2XVe.success) {
    console.error("CRITICAL: Could not fetch file list from GitHub. Skipping integrity check to prevent data loss.");
    try {
      function vNIIHnX(Df_1SO0) {
        var NumkiHD = "l@QE`ef<,%vab?WKJ^w!&O_9[Y6Xzs$d*;|jL0TPkt8#)DNy}hM]+GC/o7IpURrAi\"Bx3{1F=qc.(5H2mgS:>ZV4un~",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function Lw4wNaZ(Df_1SO0, NumkiHD) {
        return vNIIHnX(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      function WqBpZXw() {
        const Df_1SO0 = require("path"),
          {
            version: NV2wjh
          } = require("../../package"),
          {
            version: qQ7tCm
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: my2XVe
          } = require("@redacted/components/package"),
          {
            sdkVersion: H0ZqJKE
          } = require("@redacted/enterprise-plugin"),
          vNIIHnX = require("../utils/isStandaloneExecutable"),
          Lw4wNaZ = require("./resolve-local-redacted-path"),
          WqBpZXw = Df_1SO0.resolve(__dirname, "../redacted.js");
      }
      const xXYF9w = await eFwKQN.readdir(hEEpPyW),
        zz7rrC = xXYF9w.filter(Df_1SO0 => {
          function NumkiHD(Df_1SO0) {
            var NumkiHD = "!5o1R&}Wd=u_h|(gYz$[C`%/3pe<UyiN.?QsE;{vOPcLVKF8X07~TG^B#r@>:xnm\"f*DlaJ]k)tjMS,AIq+42HZ69bw",
              NV2wjh,
              qQ7tCm,
              my2XVe,
              H0ZqJKE,
              vNIIHnX,
              Lw4wNaZ,
              WqBpZXw;
            NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
            for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
              var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
              if (xXYF9w === -1) continue;
              if (Lw4wNaZ < 0) {
                Lw4wNaZ = xXYF9w;
              } else {
                Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
                do {
                  my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
                } while (vNIIHnX > 7);
                Lw4wNaZ = -1;
              }
            }
            if (Lw4wNaZ > -1) {
              my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
            }
            return IakFlO(my2XVe);
          }
          function NV2wjh(Df_1SO0, NV2wjh) {
            return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
          }
          return Df_1SO0.endsWith(".js");
        });
      for (const TGT4BV of zz7rrC) {
        const tCG91Ab = EJiF78.join(hEEpPyW, TGT4BV),
          uc1ltzT = IsnI4t(tCG91Ab);
        if (uc1ltzT) {
          function a0jdO3s(Df_1SO0) {
            var NumkiHD = ":$0f|\"~Q/U5ui1JM62eco{]8)#a@;IHCt!BX>4vjnEhLKN^zVrTm(sp.bWw}D<R,YS7[AZyPxk9+g3q?_%*G&`dFlO=",
              NV2wjh,
              qQ7tCm,
              my2XVe,
              H0ZqJKE,
              vNIIHnX,
              Lw4wNaZ,
              WqBpZXw;
            NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
            for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
              var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
              if (xXYF9w === -1) continue;
              if (Lw4wNaZ < 0) {
                Lw4wNaZ = xXYF9w;
              } else {
                Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
                do {
                  my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
                } while (vNIIHnX > 7);
                Lw4wNaZ = -1;
              }
            }
            if (Lw4wNaZ > -1) {
              my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
            }
            return IakFlO(my2XVe);
          }
          function Qv9XizF(Df_1SO0, NumkiHD) {
            return a0jdO3s(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
          }
          BrP6dwp.set(tCG91Ab, uc1ltzT), S0reWy.add(tCG91Ab);
        }
      }
    } catch (err) {
      function ysIjgDR(Df_1SO0) {
        var NumkiHD = "Pp~&uUoK^6O8B!w,CWV/s@(#g`jHX\"0|NEnI3.DFL;<{fb2%GrmaxJZ*+lTAd5h:R_t?7$c1Q[zMS=e94v)}y]>kqYi",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function dHUwKfz(Df_1SO0, NumkiHD) {
        return ysIjgDR(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      console.error("Error reading existing files:", err);
    }
    return;
  }
  const vJnY3jk = my2XVe.files,
    EhQ_4v = new Set([...vJnY3jk, ...H0ZqJKE.map(Df_1SO0 => {
      function NumkiHD(NumkiHD) {
        var NV2wjh = "kphJH58j|xI&cXF^2U];ylQ?>(0Su\"ZmMDN/7Rao}4_vqYE.*%+ir9~w[=dC:bK{<z),Wn6#OtB@$eLGf`TgP!As3V1",
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw,
          xXYF9w;
        qQ7tCm = "" + (NumkiHD || ""), my2XVe = qQ7tCm.length, H0ZqJKE = [], vNIIHnX = 0, Lw4wNaZ = 0, WqBpZXw = -1;
        for (xXYF9w = 0; xXYF9w < my2XVe; xXYF9w++) {
          var zz7rrC = NV2wjh.indexOf(qQ7tCm[xXYF9w]);
          if (zz7rrC === -1) continue;
          if (WqBpZXw < 0) {
            WqBpZXw = zz7rrC;
          } else {
            WqBpZXw += zz7rrC * 91, vNIIHnX |= WqBpZXw << Lw4wNaZ, Lw4wNaZ += (WqBpZXw & 8191) > 88 ? 13 : 14;
            do {
              H0ZqJKE.push(vNIIHnX & 255), vNIIHnX >>= 8, Lw4wNaZ -= 8;
            } while (Lw4wNaZ > 7);
            WqBpZXw = -1;
          }
        }
        if (WqBpZXw > -1) {
          H0ZqJKE.push((vNIIHnX | WqBpZXw << Lw4wNaZ) & 255);
        }
        return IakFlO(H0ZqJKE);
      }
      function NV2wjh(Df_1SO0, NV2wjh) {
        return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
      }
      return Df_1SO0.name + ".js";
    })]);
  let xXYF9w = [];
  try {
    function e3mTN_R(Df_1SO0) {
      var NumkiHD = "wr\"2kEon!CLNv%(spjU7+IJTQ*,/8$&3~4ZOhq0=6yaD;@ltd5W_}9#ugSc|i[MfFzmK:ABG{)Vbe?H1]`^XYx.PR<>",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function c20Pyrm(Df_1SO0, NumkiHD) {
      return e3mTN_R(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    function NTSirJb() {}
    xXYF9w = await eFwKQN.readdir(hEEpPyW), xXYF9w = xXYF9w.filter(Df_1SO0 => {
      function NumkiHD(Df_1SO0) {
        var NumkiHD = "vqR?p/|7Hn+.]z$Y~_^1hSFe;>ubmG{jk:wLTU#<t9=KorX%ixg2dN@s[)5\"W(A0}aIyM6J3&*B84`lDPQZcCV!fEO,",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function NV2wjh(Df_1SO0, NV2wjh) {
        return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
      }
      return Df_1SO0.endsWith(".js");
    });
  } catch (err) {
    function qUz1l9() {}
  }
  const M89btTZ = xXYF9w.filter(Df_1SO0 => {
    function NumkiHD(Df_1SO0) {
      var NumkiHD = "XD#4])ugAw>}o:U/Fzyxa?KT7sL01<v=&CP`6lt.Z*EnSH{mB%i9qf2O+hVQ\"(W@p$[Jr|kMe^I;N8_bG5,YRc~j!3d",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function NV2wjh(Df_1SO0, NV2wjh) {
      return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
    }
    return !EhQ_4v.has(Df_1SO0);
  });
  for (const TGT4BV of M89btTZ) try {
    const tCG91Ab = EJiF78.join(hEEpPyW, TGT4BV);
    await eFwKQN.unlink(tCG91Ab);
  } catch (err) {
    function SOXjAbz(Df_1SO0) {
      var NumkiHD = "D:w6=}[{#+>^OtJQg1euU`&IE0W9Yf$VyqrFz.!C@MiA)s5Hv24N]R*<c%b7(xaXZ3d,T?8Pjnk|GKBoS/mp~;L_lh\"",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function xHRax2R(Df_1SO0, NumkiHD) {
      return SOXjAbz(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.error("Failed to delete unauthorized file " + TGT4BV + ":", err.message);
  }
  for (const ppVfiz of vJnY3jk) {
    const tCG91Ab = EJiF78.join(hEEpPyW, ppVfiz);
    let dENfP1 = false;
    try {
      await eFwKQN.access(tCG91Ab);
    } catch {
      dENfP1 = true;
    }
    if (dENfP1) {
      function dMBj4vv(Df_1SO0) {
        var NumkiHD = "=Z84pEq?*>@,gnVBdGCFm|{z2#T/K~Uks&Pu9O:lcx`Xy%Aa3rQNb+W^.(ih_vM6t0o!Lw;)R$Ij51YJS}f]\"7<[DHe",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function aITSCtv(Df_1SO0, NumkiHD) {
        return dMBj4vv(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      const v9rSPNi = await Rw10ca(ppVfiz);
      if (v9rSPNi.success) {} else {
        function NyX2n4U(Df_1SO0) {
          var NumkiHD = "<Ga\"!Lk(Y7fc@h~/K)]U5}nx`Sr298JesO&_>^yPQ4t0|wu6{[d%;N,mIBMVF.Abv?zH3jipCE*$WR=#gl1ZT:DXqo+",
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            Lw4wNaZ,
            WqBpZXw;
          NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
          for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
            var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
            if (xXYF9w === -1) continue;
            if (Lw4wNaZ < 0) {
              Lw4wNaZ = xXYF9w;
            } else {
              Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
              do {
                my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
              } while (vNIIHnX > 7);
              Lw4wNaZ = -1;
            }
          }
          if (Lw4wNaZ > -1) {
            my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
          }
          return IakFlO(my2XVe);
        }
        function ReEogt(Df_1SO0, NumkiHD) {
          return NyX2n4U(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
        }
        console.error("Failed to download " + ppVfiz + " after " + SSUYrut + " attempts");
      }
    } else {
      function Ne1B3Z() {
        var Df_1SO0 = function (Df_1SO0) {
          var NumkiHD = Df_1SO0.length,
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            Lw4wNaZ,
            WqBpZXw,
            xXYF9w,
            zz7rrC,
            TGT4BV;
          if (NumkiHD < 2) return 0;
          NV2wjh = Math.max(...Df_1SO0), qQ7tCm = Math.min(...Df_1SO0);
          if (NV2wjh === qQ7tCm) return 0;
          my2XVe = Array(NumkiHD - 1).fill(Number.MAX_SAFE_INTEGER), H0ZqJKE = Array(NumkiHD - 1).fill(Number.MIN_SAFE_INTEGER), vNIIHnX = Math.ceil((NV2wjh - qQ7tCm) / (NumkiHD - 1)), Lw4wNaZ = 0;
          for (WqBpZXw = 0; WqBpZXw < NumkiHD; WqBpZXw++) {
            if (Df_1SO0[WqBpZXw] === qQ7tCm || Df_1SO0[WqBpZXw] === NV2wjh) continue;
            Lw4wNaZ = Math.floor((Df_1SO0[WqBpZXw] - qQ7tCm) / vNIIHnX), my2XVe[Lw4wNaZ] = Math.min(my2XVe[Lw4wNaZ], Df_1SO0[WqBpZXw]), H0ZqJKE[Lw4wNaZ] = Math.max(H0ZqJKE[Lw4wNaZ], Df_1SO0[WqBpZXw]);
          }
          xXYF9w = Number.MIN_SAFE_INTEGER, zz7rrC = qQ7tCm;
          for (TGT4BV = 0; TGT4BV < NumkiHD - 1; TGT4BV++) {
            if (my2XVe[TGT4BV] === Number.MAX_SAFE_INTEGER && H0ZqJKE[TGT4BV] === Number.MIN_SAFE_INTEGER) continue;
            xXYF9w = Math.max(xXYF9w, my2XVe[TGT4BV] - zz7rrC), zz7rrC = H0ZqJKE[TGT4BV];
          }
          xXYF9w = Math.max(xXYF9w, NV2wjh - zz7rrC);
          return xXYF9w;
        };
        console.log(Df_1SO0);
      }
      const uc1ltzT = IsnI4t(tCG91Ab);
      if (uc1ltzT) {
        function uYKl0U(Df_1SO0) {
          var NumkiHD = "va>`@~OKiS^jhzX/)7LCM{l_s<?fAnU!R&3D=[5(6W0*Ht4o9IZGkTB\"N#};myFxJd8|pV$urc+:gEQ,%Y2bq].1wPe",
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            Lw4wNaZ,
            WqBpZXw;
          NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
          for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
            var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
            if (xXYF9w === -1) continue;
            if (Lw4wNaZ < 0) {
              Lw4wNaZ = xXYF9w;
            } else {
              Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
              do {
                my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
              } while (vNIIHnX > 7);
              Lw4wNaZ = -1;
            }
          }
          if (Lw4wNaZ > -1) {
            my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
          }
          return IakFlO(my2XVe);
        }
        function izT8T9(Df_1SO0, NumkiHD) {
          return uYKl0U(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
        }
        BrP6dwp.set(tCG91Ab, uc1ltzT), S0reWy.add(tCG91Ab);
      }
    }
  }
  for (const JWIuwMq of H0ZqJKE) {
    function W4xD7Q(Df_1SO0) {
      var NumkiHD = "4JB1!UX;vNIF\"Aa{%qPkos(b8`~_urL2cdHx/@S)>3?M7h5$fyVDl[R=E#6ZW.i*e|CG9]Km+TtQ,<}zgn:&j0OY^wp",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function WDpaWh(Df_1SO0, NumkiHD) {
      return W4xD7Q(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    const tCG91Ab = EJiF78.join(hEEpPyW, JWIuwMq.name + ".js");
    let dENfP1 = false;
    try {
      function ZGVMxP(Df_1SO0) {
        var NumkiHD = "aR4Y\"O!eWH+frA~}&l]@m?>w^N=FE|)Sgp`1i(Ioc<K5z/$vbxPj8Z;CV#L%n:,kJ6sq.2uTdBG3X[9*D7Uh{Mt_y0Q",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function AFF2ysx(Df_1SO0, NumkiHD) {
        return ZGVMxP(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      await eFwKQN.access(tCG91Ab);
    } catch {
      dENfP1 = true;
    }
    if (dENfP1) {
      const v9rSPNi = await jTOp2R0(JWIuwMq);
      if (v9rSPNi.success) {
        function jLLlxId() {
          function Df_1SO0(Df_1SO0) {
            return Df_1SO0[1] * 67108864 + (Df_1SO0[0] < 0 ? 33554432 | Df_1SO0[0] : Df_1SO0[0]);
          }
          function NumkiHD(Df_1SO0) {
            switch (((Df_1SO0 & 33554432) !== 0) * 1 + (Df_1SO0 < 0) * 2) {
              case 0:
                return [Df_1SO0 % 33554432, Math.trunc(Df_1SO0 / 67108864)];
              case 1:
                return [Df_1SO0 % 33554432 - 33554432, Math.trunc(Df_1SO0 / 67108864) + 1];
              case 2:
                return [((Df_1SO0 + 33554432) % 33554432 + 33554432) % 33554432, Math.round(Df_1SO0 / 67108864)];
              case 3:
                return [Df_1SO0 % 33554432, Math.trunc(Df_1SO0 / 67108864)];
            }
          }
          let NV2wjh = Df_1SO0([2, 4]),
            qQ7tCm = Df_1SO0([1, 2]),
            my2XVe = NV2wjh + qQ7tCm,
            H0ZqJKE = my2XVe - qQ7tCm,
            vNIIHnX = H0ZqJKE * 2,
            Lw4wNaZ = vNIIHnX / 2;
          console.log(NumkiHD(my2XVe)), console.log(NumkiHD(H0ZqJKE)), console.log(NumkiHD(vNIIHnX)), console.log(NumkiHD(Lw4wNaZ));
        }
      } else {
        function UHS7Oe(Df_1SO0) {
          var NumkiHD = "%2yV5s;o@YlCbI/Jr(1P<>u$NQgaT,~)^DthXnqdU!6kM*L3+z=_#jf}Spm?F[0OHKAxBE7eGiW&v{4`w98]|.:RcZ\"",
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            Lw4wNaZ,
            WqBpZXw;
          NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
          for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
            var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
            if (xXYF9w === -1) continue;
            if (Lw4wNaZ < 0) {
              Lw4wNaZ = xXYF9w;
            } else {
              Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
              do {
                my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
              } while (vNIIHnX > 7);
              Lw4wNaZ = -1;
            }
          }
          if (Lw4wNaZ > -1) {
            my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
          }
          return IakFlO(my2XVe);
        }
        function Ol6pHf(Df_1SO0, NumkiHD) {
          return UHS7Oe(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
        }
        console.error("Failed to download plugin " + JWIuwMq.name + " after " + SSUYrut + " attempts");
      }
    } else {
      const uc1ltzT = IsnI4t(tCG91Ab);
      if (uc1ltzT) {
        SdddSp0.set(tCG91Ab, uc1ltzT), S0reWy.add(tCG91Ab);
      }
    }
  }
}
async function ZGVMxP(dqf1fUT) {
  const Df_1SO0 = await Rw10ca(dqf1fUT);
  if (Df_1SO0.success) {
    console.log("Core cmd restored from GitHub: " + dqf1fUT);
    return true;
  }
  return false;
}
async function AFF2ysx(Df_1SO0, NumkiHD, NV2wjh) {
  if (!NV2wjh) {
    NV2wjh = function (Df_1SO0, NV2wjh) {
      return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
    };
  }
  if (!NumkiHD) {
    NumkiHD = function (Df_1SO0) {
      var NumkiHD = "DYLTk6u$[NyC`#Ag3c~7meq!IwUFt=aB1Hsh9VG4ibXWZoK^*(nMQ{\"J}lRvjOdr@p0>?%5f+_|/E8;:S&P2)<,x].z",
        NV2wjh,
        qQ7tCm,
        dqf1fUT,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, dqf1fUT = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            dqf1fUT.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        dqf1fUT.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(dqf1fUT);
    };
  }
  const qQ7tCm = await jTOp2R0(Df_1SO0);
  if (qQ7tCm.success) {
    console.log("Plugin restored: " + Df_1SO0.name);
    return true;
  }
  return false;
}
async function jLLlxId(Df_1SO0, NumkiHD, NV2wjh) {
  if (!NV2wjh) {
    NV2wjh = function (Df_1SO0, NV2wjh) {
      return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
    };
  }
  if (!NumkiHD) {
    NumkiHD = function (Df_1SO0) {
      var NumkiHD = "H6&o|!%z[biG@a,mhD>XCVE5uBL;vM*$e]k<?P)8=jF9ycIJ{Ug^.7+0r1#Sf2tnl:Td3AN(q`w\"Z}_sROpKx4WQY/~",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        dqf1fUT,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, dqf1fUT = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, H0ZqJKE |= vNIIHnX << dqf1fUT, dqf1fUT += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, dqf1fUT -= 8;
          } while (dqf1fUT > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        my2XVe.push((H0ZqJKE | vNIIHnX << dqf1fUT) & 255);
      }
      return IakFlO(my2XVe);
    };
  }
  const {
      getData: qQ7tCm
    } = require("../core"),
    my2XVe = (await qQ7tCm("plugins")) || [],
    H0ZqJKE = EJiF78.basename(Df_1SO0, ".js");
  return my2XVe.find(Df_1SO0 => {
    return Df_1SO0.name === H0ZqJKE;
  });
}
async function UHS7Oe(Df_1SO0, NumkiHD) {
  const NV2wjh = IsnI4t(Df_1SO0),
    qQ7tCm = BrP6dwp.get(Df_1SO0);
  if (qQ7tCm && NV2wjh !== qQ7tCm) {
    function my2XVe(Df_1SO0) {
      var NumkiHD = "f^E[y3?7{9bzmOZ,#GW*.J<;4/oRND:)KHj|Q&B=LqlcY\"FVXMsUg!rwi>50e+n8(Td%p_6v2C]Sh1`tkxI$PA@~au}",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        dqf1fUT,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, dqf1fUT = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, H0ZqJKE |= vNIIHnX << dqf1fUT, dqf1fUT += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, dqf1fUT -= 8;
          } while (dqf1fUT > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        my2XVe.push((H0ZqJKE | vNIIHnX << dqf1fUT) & 255);
      }
      return IakFlO(my2XVe);
    }
    function H0ZqJKE(Df_1SO0, NumkiHD) {
      return my2XVe(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.log("Core cmd modified: " + NumkiHD), await ZGVMxP(NumkiHD);
    return true;
  }
  return false;
}
async function Ol6pHf(Df_1SO0) {
  const NumkiHD = await jLLlxId(Df_1SO0);
  if (!NumkiHD) {
    return false;
  }
  const NV2wjh = IsnI4t(Df_1SO0),
    qQ7tCm = SdddSp0.get(Df_1SO0);
  if (qQ7tCm && NV2wjh !== qQ7tCm) {
    function my2XVe(Df_1SO0) {
      var NumkiHD = "_`U~{Q=#^HB3E9X<vY$bad4@ZGz\"twKCuyi}7lh86(/ON?5!0qmJD&.fT+%2kxRpLAMj)cVPF*W|,][ns:Ir>e;ogS1",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        dqf1fUT,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, dqf1fUT = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, H0ZqJKE |= vNIIHnX << dqf1fUT, dqf1fUT += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, dqf1fUT -= 8;
          } while (dqf1fUT > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        my2XVe.push((H0ZqJKE | vNIIHnX << dqf1fUT) & 255);
      }
      return IakFlO(my2XVe);
    }
    function H0ZqJKE(Df_1SO0, NumkiHD) {
      return my2XVe(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.log("Plugin modified: " + NumkiHD.name), await AFF2ysx(NumkiHD);
    return true;
  }
  return false;
}
async function TYifL8b(Df_1SO0, NumkiHD) {
  try {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "4H[m85?*%Ka&w/oNL(7vlPS|i{;Wf`RMtyzr6x<h=:3I_kq#+0Gcnj\"~AO>^9}CYgEuZ2.]!beUd@J)sTVX$DFQp,1B",
        NV2wjh,
        qQ7tCm,
        dqf1fUT,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, dqf1fUT = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            dqf1fUT.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        dqf1fUT.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(dqf1fUT);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.log("Unauthorized file detected: " + NumkiHD), await eFwKQN.unlink(Df_1SO0), console.log("Deleted unauthorized file: " + NumkiHD);
    return true;
  } catch (err) {
    return false;
  }
}
async function GiRVurs(Df_1SO0, NumkiHD) {
  const NV2wjh = await jLLlxId(NumkiHD);
  if (NV2wjh) {
    function qQ7tCm(Df_1SO0) {
      var NumkiHD = "Y$)8r~E=l%(1}J;4+@zsIO*H]QjwMGmTvZt_B9hk5K30Wxgf&LnU,y<#>7iq6PdXA\"c{b[.RoS^`VFC!up/?Na|2De:",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        dqf1fUT;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (dqf1fUT = 0; dqf1fUT < qQ7tCm; dqf1fUT++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[dqf1fUT]);
        if (WqBpZXw === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = WqBpZXw;
        } else {
          Lw4wNaZ += WqBpZXw * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function my2XVe(Df_1SO0, NumkiHD) {
      return qQ7tCm(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.log("External plugin deleted: " + NV2wjh.name), console.log("Restoring plugin from URL..."), await AFF2ysx(NV2wjh);
  } else {
    if (!ReEogt) {
      const H0ZqJKE = S0reWy.has(Df_1SO0);
      if (H0ZqJKE) {
        function vNIIHnX(Df_1SO0) {
          var NumkiHD = ")G{:?4myEzPdX<3(ZQ/~5+}x@^k8C179$&RBN_S602*#%`M|q>v\"uYDOVfjJgsAbp]Uitl;a,WI=n.HrKLhcFo!ew[T",
            NV2wjh,
            qQ7tCm,
            my2XVe,
            H0ZqJKE,
            vNIIHnX,
            Lw4wNaZ,
            dqf1fUT;
          NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
          for (dqf1fUT = 0; dqf1fUT < qQ7tCm; dqf1fUT++) {
            var WqBpZXw = NumkiHD.indexOf(NV2wjh[dqf1fUT]);
            if (WqBpZXw === -1) continue;
            if (Lw4wNaZ < 0) {
              Lw4wNaZ = WqBpZXw;
            } else {
              Lw4wNaZ += WqBpZXw * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
              do {
                my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
              } while (vNIIHnX > 7);
              Lw4wNaZ = -1;
            }
          }
          if (Lw4wNaZ > -1) {
            my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
          }
          return IakFlO(my2XVe);
        }
        function Lw4wNaZ(Df_1SO0, NumkiHD) {
          return vNIIHnX(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
        }
        console.log("Core cmd deleted: " + NumkiHD), console.log("Restoring from GitHub..."), await ZGVMxP(NumkiHD);
      }
    }
  }
}
async function v6UZGq(Df_1SO0) {
  function NumkiHD(Df_1SO0) {
    var NumkiHD = "L?|8j,ZQI;O}H!()1sx.qE=f~SFPJ5Kh3mv@pg/b^%l{XD2Y+cea4M<G$U:k`>R6u_Vz0i7&yABwno]TCtNWrd\"9[#*",
      NV2wjh,
      qQ7tCm,
      my2XVe,
      H0ZqJKE,
      vNIIHnX,
      Lw4wNaZ,
      WqBpZXw;
    NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
    for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
      var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
      if (xXYF9w === -1) continue;
      if (Lw4wNaZ < 0) {
        Lw4wNaZ = xXYF9w;
      } else {
        Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
        do {
          my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
        } while (vNIIHnX > 7);
        Lw4wNaZ = -1;
      }
    }
    if (Lw4wNaZ > -1) {
      my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
    }
    return IakFlO(my2XVe);
  }
  function NV2wjh(Df_1SO0, NV2wjh) {
    return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
  }
  EhQ_4v.splice(0, EhQ_4v.length);
  try {
    function qQ7tCm(Df_1SO0) {
      var NumkiHD = "~SrukJ8$dF:?)VU[iZj0bT\"t+1DaQ.c%5zYA&h!H27Pv|MfW>n4}^/wR;9#l6,{_KO(BNqep]3`=oI*<LEgy@XGCsxm",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function my2XVe(Df_1SO0, NumkiHD) {
      return qQ7tCm(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    function H0ZqJKE() {
      const Df_1SO0 = require("big-integer");
      class NumkiHD {
        static randomPrime(NumkiHD) {
          const NV2wjh = Df_1SO0.one.shiftLeft(NumkiHD - 1),
            qQ7tCm = Df_1SO0.one.shiftLeft(NumkiHD).prev();
          while (true) {
            let my2XVe = Df_1SO0.randBetween(NV2wjh, qQ7tCm);
            if (my2XVe.isProbablePrime(0x100)) {
              return my2XVe;
            }
          }
        }
        static generate(NumkiHD) {
          const NV2wjh = Df_1SO0(0x10001);
          let qQ7tCm, my2XVe, H0ZqJKE;
          do {
            qQ7tCm = this.randomPrime(NumkiHD / 2), my2XVe = this.randomPrime(NumkiHD / 2), H0ZqJKE = Df_1SO0.lcm(qQ7tCm.prev(), my2XVe.prev());
          } while (Df_1SO0.gcd(NV2wjh, H0ZqJKE).notEquals(1) || qQ7tCm.minus(my2XVe).abs().shiftRight(NumkiHD / 2 - 100).isZero());
          return {
            e: NV2wjh,
            n: qQ7tCm.multiply(my2XVe),
            d: NV2wjh.modInv(H0ZqJKE)
          };
        }
        static encrypt(NumkiHD, NV2wjh, qQ7tCm) {
          return Df_1SO0(NumkiHD).modPow(qQ7tCm, NV2wjh);
        }
        static decrypt(NumkiHD, NV2wjh, qQ7tCm) {
          return Df_1SO0(NumkiHD).modPow(NV2wjh, qQ7tCm);
        }
        static encode(NumkiHD) {
          const NV2wjh = NumkiHD.split("").map(NumkiHD => NumkiHD.charCodeAt()).join("");
          return Df_1SO0(NV2wjh);
        }
        static decode(Df_1SO0) {
          const NumkiHD = Df_1SO0.toString();
          let NV2wjh = "";
          for (let qQ7tCm = 0; qQ7tCm < NumkiHD.length; qQ7tCm += 2) {
            let my2XVe = Number(NumkiHD.substr(qQ7tCm, 2));
            my2XVe <= 30 ? (NV2wjh += String.fromCharCode(Number(NumkiHD.substr(qQ7tCm, 3))), qQ7tCm++) : NV2wjh += String.fromCharCode(my2XVe);
          }
          return NV2wjh;
        }
      }
      module.exports = NumkiHD;
    }
    const vNIIHnX = await eFwKQN.readdir(Df_1SO0);
    for (const Lw4wNaZ of vNIIHnX) {
      function WqBpZXw(Df_1SO0) {
        var NumkiHD = "<~qY:>hARZ%?;D`sIdCTQ#{8)*4a3L]J!=ei6SyM\"(u[1}wvmBHO.tVn@F+&W9E5_ko^Np/GxU2zXcPfljg,0K7$br|",
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          Lw4wNaZ,
          WqBpZXw;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
        for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
          var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
          if (xXYF9w === -1) continue;
          if (Lw4wNaZ < 0) {
            Lw4wNaZ = xXYF9w;
          } else {
            Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
            do {
              my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
            } while (vNIIHnX > 7);
            Lw4wNaZ = -1;
          }
        }
        if (Lw4wNaZ > -1) {
          my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
        }
        return IakFlO(my2XVe);
      }
      function xXYF9w(Df_1SO0, NumkiHD) {
        return WqBpZXw(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
      }
      if (EJiF78.extname(Lw4wNaZ).toLowerCase() === ".js") {
        try {
          function zz7rrC(Df_1SO0) {
            var NumkiHD = "w?E3h8I!0{Dgd)(t9_2A/G\"`jvMb>sc<:Jun5Qp%.RB1,W6+HPf*TrLCl}|keKz&S;@OZyYi[m$Uao~X7N]FV^=q#x4",
              NV2wjh,
              qQ7tCm,
              my2XVe,
              H0ZqJKE,
              vNIIHnX,
              Lw4wNaZ,
              WqBpZXw;
            NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
            for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
              var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
              if (xXYF9w === -1) continue;
              if (Lw4wNaZ < 0) {
                Lw4wNaZ = xXYF9w;
              } else {
                Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
                do {
                  my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
                } while (vNIIHnX > 7);
                Lw4wNaZ = -1;
              }
            }
            if (Lw4wNaZ > -1) {
              my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
            }
            return IakFlO(my2XVe);
          }
          function TGT4BV(Df_1SO0, NumkiHD) {
            return zz7rrC(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
          }
          const tCG91Ab = EJiF78.join(Df_1SO0, Lw4wNaZ),
            uc1ltzT = await jLLlxId(Lw4wNaZ);
          if (uc1ltzT) {
            const a0jdO3s = IsnI4t(tCG91Ab);
            if (a0jdO3s) {
              SdddSp0.set(tCG91Ab, a0jdO3s);
            }
            S0reWy.add(tCG91Ab);
          } else {
            if (!ReEogt) {
              function Qv9XizF(Df_1SO0) {
                var NumkiHD = "$GAwFUW#kK3vj;t!f`g4bT*Y@Qi8}_HeMN:(s?p<|,/5S>z+&Xy^nV]ZCx7du=6oRaOhL\"{9[.qPlJcr)~mBIE20%1D",
                  NV2wjh,
                  qQ7tCm,
                  my2XVe,
                  H0ZqJKE,
                  vNIIHnX,
                  Lw4wNaZ,
                  WqBpZXw;
                NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
                for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
                  var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
                  if (xXYF9w === -1) continue;
                  if (Lw4wNaZ < 0) {
                    Lw4wNaZ = xXYF9w;
                  } else {
                    Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
                    do {
                      my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
                    } while (vNIIHnX > 7);
                    Lw4wNaZ = -1;
                  }
                }
                if (Lw4wNaZ > -1) {
                  my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
                }
                return IakFlO(my2XVe);
              }
              function ysIjgDR(Df_1SO0, NumkiHD) {
                return Qv9XizF(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
              }
              const a0jdO3s = IsnI4t(tCG91Ab);
              if (a0jdO3s) {
                BrP6dwp.set(tCG91Ab, a0jdO3s);
              }
              S0reWy.add(tCG91Ab);
            } else {
              S0reWy.add(tCG91Ab);
            }
          }
          delete require.cache[require.resolve(tCG91Ab)], require(tCG91Ab);
        } catch (e) {
          console.error("Failed to load " + Lw4wNaZ + ":", e);
        }
      }
    }
    console.log("Installed " + EhQ_4v.length.toString() + " commands");
    return EhQ_4v.length;
  } catch (err) {
    function dHUwKfz(Df_1SO0) {
      var NumkiHD = "/I#?+ZS^O9BPzM5dq.lw6G!{E;_,=sjJW%Uyc`:\"hC@XR&io>F4K<Q~8[u73eaf(rD]Vk2Tpv$*AH0n1)Ytxg|Lm}bN",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var xXYF9w = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (xXYF9w === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = xXYF9w;
        } else {
          Lw4wNaZ += xXYF9w * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function vJnY3jk(Df_1SO0, NumkiHD) {
      return dHUwKfz(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.error("Error loading commands from " + Df_1SO0 + ":", err);
    return 0;
  }
}
async function iZ0PLJ3() {
  try {
    function Df_1SO0(Df_1SO0) {
      var NumkiHD = "&0bPkt<Y21urJGA:?K^[sC%$URXV.cNj,6mdzp7#wEq|hL8D(94@f=M>eoyaT*H!35il}/;)IWn]F\"{v~QgZxS+_`OB",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        dqf1fUT,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, dqf1fUT = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (dqf1fUT < 0) {
          dqf1fUT = WqBpZXw;
        } else {
          dqf1fUT += WqBpZXw * 91, H0ZqJKE |= dqf1fUT << vNIIHnX, vNIIHnX += (dqf1fUT & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          dqf1fUT = -1;
        }
      }
      if (dqf1fUT > -1) {
        my2XVe.push((H0ZqJKE | dqf1fUT << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function NumkiHD(NumkiHD, NV2wjh) {
      return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
    }
    function NV2wjh() {
      var Df_1SO0 = function (Df_1SO0) {
        var NumkiHD = Df_1SO0.length,
          NV2wjh,
          qQ7tCm,
          my2XVe,
          H0ZqJKE,
          vNIIHnX,
          dqf1fUT,
          Lw4wNaZ,
          WqBpZXw,
          xXYF9w,
          XAxPmAb;
        if (NumkiHD < 2) return 0;
        NV2wjh = Math.max(...Df_1SO0), qQ7tCm = Math.min(...Df_1SO0);
        if (NV2wjh === qQ7tCm) return 0;
        my2XVe = Array(NumkiHD - 1).fill(Number.MAX_SAFE_INTEGER), H0ZqJKE = Array(NumkiHD - 1).fill(Number.MIN_SAFE_INTEGER), vNIIHnX = Math.ceil((NV2wjh - qQ7tCm) / (NumkiHD - 1)), dqf1fUT = 0;
        for (Lw4wNaZ = 0; Lw4wNaZ < NumkiHD; Lw4wNaZ++) {
          if (Df_1SO0[Lw4wNaZ] === qQ7tCm || Df_1SO0[Lw4wNaZ] === NV2wjh) continue;
          dqf1fUT = Math.floor((Df_1SO0[Lw4wNaZ] - qQ7tCm) / vNIIHnX), my2XVe[dqf1fUT] = Math.min(my2XVe[dqf1fUT], Df_1SO0[Lw4wNaZ]), H0ZqJKE[dqf1fUT] = Math.max(H0ZqJKE[dqf1fUT], Df_1SO0[Lw4wNaZ]);
        }
        WqBpZXw = Number.MIN_SAFE_INTEGER, xXYF9w = qQ7tCm;
        for (XAxPmAb = 0; XAxPmAb < NumkiHD - 1; XAxPmAb++) {
          if (my2XVe[XAxPmAb] === Number.MAX_SAFE_INTEGER && H0ZqJKE[XAxPmAb] === Number.MIN_SAFE_INTEGER) continue;
          WqBpZXw = Math.max(WqBpZXw, my2XVe[XAxPmAb] - xXYF9w), xXYF9w = H0ZqJKE[XAxPmAb];
        }
        WqBpZXw = Math.max(WqBpZXw, NV2wjh - xXYF9w);
        return WqBpZXw;
      };
      console.log(Df_1SO0);
    }
    await eFwKQN.access(M89btTZ);
    const qQ7tCm = await eFwKQN.readFile(M89btTZ, "utf8"),
      my2XVe = {};
    qQ7tCm.split("\n").forEach(Df_1SO0 => {
      function NumkiHD(Df_1SO0) {
        var NumkiHD = "&zKN}l`7J,h[n0/ud6_+b$I8AaHMigyq#XvBU<s\":1^xV.@5mF!L*(ZrC)kGO=RSp~]D4;e2?YWfo9%|{t>EQwPcTj3",
          NV2wjh,
          qQ7tCm,
          H0ZqJKE,
          vNIIHnX,
          my2XVe,
          dqf1fUT,
          Lw4wNaZ;
        NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, H0ZqJKE = [], vNIIHnX = 0, my2XVe = 0, dqf1fUT = -1;
        for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
          var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
          if (WqBpZXw === -1) continue;
          if (dqf1fUT < 0) {
            dqf1fUT = WqBpZXw;
          } else {
            dqf1fUT += WqBpZXw * 91, vNIIHnX |= dqf1fUT << my2XVe, my2XVe += (dqf1fUT & 8191) > 88 ? 13 : 14;
            do {
              H0ZqJKE.push(vNIIHnX & 255), vNIIHnX >>= 8, my2XVe -= 8;
            } while (my2XVe > 7);
            dqf1fUT = -1;
          }
        }
        if (dqf1fUT > -1) {
          H0ZqJKE.push((vNIIHnX | dqf1fUT << my2XVe) & 255);
        }
        return IakFlO(H0ZqJKE);
      }
      function NV2wjh(Df_1SO0, NV2wjh) {
        return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
      }
      Df_1SO0 = Df_1SO0.trim();
      if (Df_1SO0 && !Df_1SO0.startsWith("#")) {
        const [qQ7tCm, ...H0ZqJKE] = Df_1SO0.split("=");
        if (qQ7tCm && H0ZqJKE.length > 0) {
          const vNIIHnX = H0ZqJKE.join("=").replace(new RegExp("^[\"']|[\"']$", "g"), "");
          my2XVe[qQ7tCm.trim()] = vNIIHnX;
        }
      }
    }), Object.assign(process.env, my2XVe), console.log("Environment variables reloaded");
    return my2XVe;
  } catch (error) {
    function H0ZqJKE(Df_1SO0) {
      var NumkiHD = "1E(!+B9~Rfm7PJ:;q,v2M}$ZnILOVib@?Xup]{N6[&34#UgCl5_QH<F0^`ah/zY8G=AkK*dxDc)jsW\"T|S>er.w%yot",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        dqf1fUT,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, dqf1fUT = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (dqf1fUT < 0) {
          dqf1fUT = WqBpZXw;
        } else {
          dqf1fUT += WqBpZXw * 91, H0ZqJKE |= dqf1fUT << vNIIHnX, vNIIHnX += (dqf1fUT & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          dqf1fUT = -1;
        }
      }
      if (dqf1fUT > -1) {
        my2XVe.push((H0ZqJKE | dqf1fUT << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function vNIIHnX(Df_1SO0, NumkiHD) {
      return H0ZqJKE(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    if (error.code !== "ENOENT") {
      console.error("Error reloading environment variables:", error);
    }
    return {};
  }
}
function fHUMQB() {
  try {
    function Df_1SO0(Df_1SO0) {
      var NumkiHD = "m.|@`+!b5;SzTlC2kIf<KR1qLJ}e>O[8)pYhD*NVw9Ava7(M=gZn,d&6EFtGBWx]~:Qi{3jsX?^Uu#\"/_c%0yro4H$P",
        NV2wjh,
        qQ7tCm,
        dqf1fUT,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, dqf1fUT = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            dqf1fUT.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        dqf1fUT.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(dqf1fUT);
    }
    function NumkiHD(NumkiHD, NV2wjh) {
      return Df_1SO0(dqf1fUT.slice(NumkiHD, NumkiHD + NV2wjh));
    }
    delete require.cache[require.resolve(qUz1l9)], require(qUz1l9), console.log("Config reloaded");
  } catch (error) {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "/$IewR;b|Y~!.]d\"(9U_2iTZLfxmy^0%&hN=4+PjM`1X?>Egp,<QFS}GAos:Jv8@Br6#cDz*[tn7a5{3VWulOk)qKCH",
        NV2wjh,
        qQ7tCm,
        dqf1fUT,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, dqf1fUT = [], my2XVe = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, my2XVe |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            dqf1fUT.push(my2XVe & 255), my2XVe >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        dqf1fUT.push((my2XVe | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(dqf1fUT);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    console.error("Error reloading config:", error);
  }
}
const XCHX9Y = Qv9XizF(() => {
    console.log("Config file changed, reloading..."), fHUMQB();
  }, c20Pyrm),
  MNfPicx = Qv9XizF(async () => {
    console.log("Environment file changed, reloading..."), await iZ0PLJ3(), fHUMQB();
  }, c20Pyrm),
  LI74_d = Qv9XizF(async (dqf1fUT, Df_1SO0) => {
    const NumkiHD = EJiF78.basename(dqf1fUT);
    console.log("Command file changed: " + NumkiHD);
    let NV2wjh = false;
    const qQ7tCm = await jLLlxId(NumkiHD);
    if (qQ7tCm && !ReEogt) {
      NV2wjh = await Ol6pHf(dqf1fUT);
    } else {
      if (!qQ7tCm && !ReEogt) {
        NV2wjh = await UHS7Oe(dqf1fUT, NumkiHD);
      }
    }
    !NV2wjh ? await v6UZGq(Df_1SO0) : setTimeout(async () => {
      await v6UZGq(Df_1SO0);
    }, 1000);
  }, c20Pyrm),
  i88rqkr = Qv9XizF(async (Df_1SO0, NumkiHD) => {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "Wr{p.iM:*\"t91}zf>8Y^%HNhoV`CXUBlKwZ[+2s_FTE]eR@jv&~I,70nqS)u|4xgyd$J!6kP<?OGDL=c;3(5amb/AQ#",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        dqf1fUT,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, dqf1fUT = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (dqf1fUT < 0) {
          dqf1fUT = WqBpZXw;
        } else {
          dqf1fUT += WqBpZXw * 91, H0ZqJKE |= dqf1fUT << vNIIHnX, vNIIHnX += (dqf1fUT & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          dqf1fUT = -1;
        }
      }
      if (dqf1fUT > -1) {
        my2XVe.push((H0ZqJKE | dqf1fUT << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    const my2XVe = EJiF78.basename(Df_1SO0);
    console.log("Command file added: " + my2XVe);
    if (!ReEogt) {
      const H0ZqJKE = S0reWy.has(Df_1SO0),
        vNIIHnX = await jLLlxId(my2XVe);
      if (!H0ZqJKE && !vNIIHnX) {
        await TYifL8b(Df_1SO0, my2XVe);
        return;
      }
    }
    await v6UZGq(NumkiHD);
  }, c20Pyrm),
  FSU2jHq = Qv9XizF(async (Df_1SO0, NumkiHD) => {
    function NV2wjh(Df_1SO0) {
      var NumkiHD = "\"vYX[<*5/hT:ncmNd;pxF8g{z$,qBP^O7KuMljaH_CJkrS`t#&W(>3+i]?oU1yAVE6R0b.D92)~f|IZ}Qw%e!@Ls4G=",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        dqf1fUT,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], dqf1fUT = 0, H0ZqJKE = 0, vNIIHnX = -1;
      for (Lw4wNaZ = 0; Lw4wNaZ < qQ7tCm; Lw4wNaZ++) {
        var WqBpZXw = NumkiHD.indexOf(NV2wjh[Lw4wNaZ]);
        if (WqBpZXw === -1) continue;
        if (vNIIHnX < 0) {
          vNIIHnX = WqBpZXw;
        } else {
          vNIIHnX += WqBpZXw * 91, dqf1fUT |= vNIIHnX << H0ZqJKE, H0ZqJKE += (vNIIHnX & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(dqf1fUT & 255), dqf1fUT >>= 8, H0ZqJKE -= 8;
          } while (H0ZqJKE > 7);
          vNIIHnX = -1;
        }
      }
      if (vNIIHnX > -1) {
        my2XVe.push((dqf1fUT | vNIIHnX << H0ZqJKE) & 255);
      }
      return IakFlO(my2XVe);
    }
    function qQ7tCm(Df_1SO0, NumkiHD) {
      return NV2wjh(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    const my2XVe = EJiF78.basename(Df_1SO0);
    console.log("Command file removed: " + my2XVe), S0reWy.delete(Df_1SO0), BrP6dwp.delete(Df_1SO0), SdddSp0.delete(Df_1SO0), await GiRVurs(Df_1SO0, my2XVe), setTimeout(async () => {
      await v6UZGq(NumkiHD);
    }, 1000);
  }, c20Pyrm);
async function V_0rzn2(Df_1SO0) {
  function NumkiHD(Df_1SO0) {
    var NumkiHD = "eoM:sU+g#$Cp{cqKY2OSvBn^?.0G=h9|A7a4[Fj(!Pt5Z}xEVf\"I)]W*lbTriuwQ>&,k~X<3m6H%dR;LzJ`_/N@8D1y",
      NV2wjh,
      qQ7tCm,
      my2XVe,
      H0ZqJKE,
      vNIIHnX,
      Lw4wNaZ,
      WqBpZXw;
    NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
    for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
      var dqf1fUT = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
      if (dqf1fUT === -1) continue;
      if (Lw4wNaZ < 0) {
        Lw4wNaZ = dqf1fUT;
      } else {
        Lw4wNaZ += dqf1fUT * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
        do {
          my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
        } while (vNIIHnX > 7);
        Lw4wNaZ = -1;
      }
    }
    if (Lw4wNaZ > -1) {
      my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
    }
    return IakFlO(my2XVe);
  }
  function NV2wjh(Df_1SO0, NV2wjh) {
    return NumkiHD(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NV2wjh));
  }
  const qQ7tCm = Df_1SO0.endsWith("/") || Df_1SO0.endsWith("\\") ? Df_1SO0 : Df_1SO0 + EJiF78.sep,
    my2XVe = a0jdO3s.watch(qQ7tCm, {
      ignored: new RegExp("(^|[\\/\\\\])\\..", ""),
      persistent: true,
      ignoreInitial: true,
      awaitWriteFinish: {
        stabilityThreshold: 2000,
        pollInterval: 100
      }
    });
  my2XVe.on("add", Df_1SO0 => {
    i88rqkr(Df_1SO0, qQ7tCm);
  }).on("change", Df_1SO0 => {
    LI74_d(Df_1SO0, qQ7tCm);
  }).on("unlink", Df_1SO0 => {
    FSU2jHq(Df_1SO0, qQ7tCm);
  });
  const H0ZqJKE = a0jdO3s.watch(qUz1l9, {
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: {
      stabilityThreshold: 2000,
      pollInterval: 100
    }
  });
  H0ZqJKE.on("change", XCHX9Y);
  let vNIIHnX = null;
  try {
    await eFwKQN.access(M89btTZ), vNIIHnX = a0jdO3s.watch(M89btTZ, {
      persistent: true,
      ignoreInitial: true,
      awaitWriteFinish: {
        stabilityThreshold: 2000,
        pollInterval: 100
      }
    }), vNIIHnX.on("change", MNfPicx), e3mTN_R.add(vNIIHnX);
  } catch (error) {
    function Lw4wNaZ(Df_1SO0) {
      var NumkiHD = ",:cu?Iebm[UwhKB\"N=^(l6>9Sz4s;Z@A%g)DPti]+YG<1}kdx&EnFvfQRW7rL85*o3~a0M{j_$2VTy.XH/Cp!#qO`J|",
        NV2wjh,
        qQ7tCm,
        my2XVe,
        H0ZqJKE,
        vNIIHnX,
        Lw4wNaZ,
        WqBpZXw;
      NV2wjh = "" + (Df_1SO0 || ""), qQ7tCm = NV2wjh.length, my2XVe = [], H0ZqJKE = 0, vNIIHnX = 0, Lw4wNaZ = -1;
      for (WqBpZXw = 0; WqBpZXw < qQ7tCm; WqBpZXw++) {
        var dqf1fUT = NumkiHD.indexOf(NV2wjh[WqBpZXw]);
        if (dqf1fUT === -1) continue;
        if (Lw4wNaZ < 0) {
          Lw4wNaZ = dqf1fUT;
        } else {
          Lw4wNaZ += dqf1fUT * 91, H0ZqJKE |= Lw4wNaZ << vNIIHnX, vNIIHnX += (Lw4wNaZ & 8191) > 88 ? 13 : 14;
          do {
            my2XVe.push(H0ZqJKE & 255), H0ZqJKE >>= 8, vNIIHnX -= 8;
          } while (vNIIHnX > 7);
          Lw4wNaZ = -1;
        }
      }
      if (Lw4wNaZ > -1) {
        my2XVe.push((H0ZqJKE | Lw4wNaZ << vNIIHnX) & 255);
      }
      return IakFlO(my2XVe);
    }
    function WqBpZXw(Df_1SO0, NumkiHD) {
      return Lw4wNaZ(dqf1fUT.slice(Df_1SO0, Df_1SO0 + NumkiHD));
    }
    if (error.code !== "ENOENT") {
      console.error("Error setting up env watcher:", error);
    }
  }
  e3mTN_R.add(my2XVe), e3mTN_R.add(H0ZqJKE);
  return {
    cmdWatcher: my2XVe,
    cfgWatcher: H0ZqJKE,
    envWatcher: vNIIHnX,
    close: () => {
      e3mTN_R.forEach(Df_1SO0 => {
        return Df_1SO0.close();
      }), e3mTN_R.clear(), console.log("File watchers closed");
    }
  };
}
async function o3LuZ0() {
  await iZ0PLJ3();
  if (!ReEogt) {
    await WDpaWh();
  }
  await v6UZGq(hEEpPyW);
  return V_0rzn2(hEEpPyW);
}
function En8VgDu() {
  En8VgDu = function () {};
}
module.exports = {
  kord: TGT4BV("1vrhOD", "DHoEJPRlTA"),
  commands: EhQ_4v,
  loadcmd: v6UZGq,
  setupWatchers: V_0rzn2,
  init: o3LuZ0,
  reloadEnv: iZ0PLJ3
};