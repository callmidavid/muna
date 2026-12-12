var TV_8ro, zf_aev, HMDUJrK, DM1saen, NeHpQny, lr_x5qD, tZ94Zqx, aAWLUg;
const FopTaa = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x9, 0xa, 0x5, 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x2000000, 0x4000000, 0x2, 0x3, 0x164, "g", "@", 0x17a, 0x19f, 0x1be, 0xb, 0x203, 0x240, 0x12, 0x4, 0x2d9, 0xf, 0x2e5, 0x37c, 0x2e9, 0x2ef, 0x2f8, 0x15, !0x1, 0x555, "id", 0x13, !0x0, 0x639, 0x979, 0x951, 0xab1, 0xb1a, 0xb33, 0xb51, 0xb6e, 0xc0e, 0xc00, 0x1d, 0xb10, 0xb25, 0xce4, 0xcfd, "*", 0x1f4, 0x1f, 0xda0, 0xd97, 0x613];
function gVL7VTb(TV_8ro) {
  var zf_aev = "X&yoj:l.4;]Pd(U>7_=J*|/b^`Q)GfYVOmcNRg?na23$S8Hs6~Cv@Aw<}Lt0\"kTZ9+K1EzW%IhDx#,FM!B{eiprq[u5",
    HMDUJrK,
    DM1saen,
    NeHpQny,
    lr_x5qD,
    tZ94Zqx,
    aAWLUg,
    gVL7VTb;
  HMDUJrK = "" + (TV_8ro || ""), DM1saen = HMDUJrK.length, NeHpQny = [], lr_x5qD = 0, tZ94Zqx = 0, aAWLUg = -1;
  for (gVL7VTb = 0; gVL7VTb < DM1saen; gVL7VTb++) {
    var qXGcNgz = zf_aev.indexOf(HMDUJrK[gVL7VTb]);
    if (qXGcNgz === -1) continue;
    if (aAWLUg < 0) {
      aAWLUg = qXGcNgz;
    } else {
      aAWLUg += qXGcNgz * 91, lr_x5qD |= aAWLUg << tZ94Zqx, tZ94Zqx += (aAWLUg & 8191) > 88 ? 13 : 14;
      do {
        NeHpQny.push(lr_x5qD & 255), lr_x5qD >>= 8, tZ94Zqx -= 8;
      } while (tZ94Zqx > 7);
      aAWLUg = -1;
    }
  }
  if (aAWLUg > -1) {
    NeHpQny.push((lr_x5qD | aAWLUg << tZ94Zqx) & 255);
  }
  return LNRvhhr(NeHpQny);
}
function qXGcNgz(zf_aev, HMDUJrK) {
  return gVL7VTb(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
}
TV_8ro = "&{AkS0b/(+2j%E[4VSIo;C/OPM\"YQ1\"/T/YXDAfc[/]B`2ou;lPK23Y&_H.K2i|xUq.V)+D=t+lh8R_N+c@Y!(y@$bP/6P0x+HSMrz9b0P>2=D=/8f7;)d}.,\"UJ#:E2)2YNK/2nQ`|PNj[oRZ4lS,VO;ue=p}8{){n|?cR(JQ}zYrWlWIUg3b>X7\"X^[Vg&T$L*e\")=^T.c*ZcsEBPEYUEAt[HY68nzetbT_=>|]gE74lh~4o6LhwV%P.$+6TMYQ>X%=>1O/%74l:lEvNLHQx4)F^@0_nEusC&{*~o^;Y%~J.m$`w)z6LhwV%X(h,k8aV#8kD^m=i5.?53c^;`UrXJ<zjh&@v`2GJ/fOB`ND1e7?P5MSHSSy[`K,)|tP*e#C,.c=/!ZSSy[`K(]GQep{0yP@{UjhV)D%?a7HK$_{0yP@{U4tp{7aj>mUdC{9B\"]b@o3Ki:GS#_{7aj>mU]Ga@,wkcb@o3Ko<$74ncb@o3K58T7M.a;:uaP3z7u0dP]~uOGWI78`>KJpeA$lpuaP3z7u0d.EMN+ygxsU2dQ85T+ygxsUC6pkJZ!L)^Qa7HKrtWcy;gg^Qa7HKM]8{u`HoOMBXL<G,{X&V$wm`iW&(=!+sfLJMg|0GENh4RujOy6AZ{fu;T]okj&ZKLMelAwtlgmyTo`6ld3T2E76~6)f,[saQuMc#,}`f`)ESS(Q~r5%>>Ywn}W}y/V&|,7H45~|d^[}{(sNKvT``p0VOE8c1G8c1Z]:]7K`SOzJY]7K5NVnv6/w$E:sze`AZs#vUeLLv2A/ROKLzVO/B4Gy*}Z\"ec__LkR?hx~*r>k[6Aj3$EKo?,,G35TFIgTMLup>`bcFZ7fl:JJrM_ww@ltYE{H%TP_0kCFp[aEZ:$Vp$h|k2_c1:o6`z[es.Be_vM2oB<MW%yop>t1hAi|\"4rVFJ2]/R_t1_w3F7fq%9(4e,Ua!sImy2M45eojeUmL,fpo);:M3PaDbXn.ogyB&=_WkM|sJP2C4H).o);:M`G\"l]V_2b(CYF#ImzzgdY?&Sz`>d_Fn+1HrhV<Qa\"1kzJjBbc>#17CHwd$rPV^@1>kPghGz{7~Z@`0LkXbt5cgbvaG[c\"hkqABHDp#Hp&FG3~H#Dv/!~*V4V[@cH=AZ2{P@l+=Yd(Zk;\"3Ag8A;u~Ag?uz[5.LHc\"bzJzyb8;9D+/})CdG5`UUR:R_unU_fkL{__q[2+Gd$H#}jAnP]X1>K#lC+$0wp~nLk*0$cyb\"A;]k:bznr$GzadA#,9p?uTB^r;It,@!E>QgA[G[R~Oj!0n*W>zJl&OU[v!8C&5\"1>va{[`ZaTOnEgt1d)pApPZUq6ekhaKuGO{X)EDHUoo.kVV]6OB$;z}D**`WbJJ35rT2[1ePjb7PXduph\"g:y1nw\"hPR,#a[%5c]6OBIit3,32VnXZX<#!T\"s{W[PQpe]]A~,oUB2*hgyc1IZ\"^Z8..lm/^^uBpsrt_$GrS)waPIbC0H1Z5^2UKPmk]2.%a{;gxz_4m%2?<D`\";X^[,IEbheyAy,>a~9SH{R4gg)}e~s62z$g<#3=;5qk$i[7=E2j2[1emz_NE,c#S6O<d8pF*ZgZw>Cn%Einb%Puf7pEgX[qk$tXl=xg}kg.Obb%P<d7pWg4c$`[w(;rh,g*Utw.@<g4c$>5tEOzl3+@*Ib*P=X8=x&1B.pb7Jc:EnC.}k%\"v]q.U!leQeHA88yH#<abXp`TeR2`W~Cq/D76+d+j1X#kL/JF+]ip>a+_}*T9p&Ym[[abfzW+KkA;In_Br3*=[z^p0DYk\"N:Vn/~+b=TG3(;rq/m)]4hqYp.d4pu>U2v!!V]B[z^p0DYk\"N:Vn/~+unYGu=D2zwR+wIk!rQXnaDHAF/gP>2`2wiFs4pGH?Ve.RD:\"f$A;@+ho,vg*OnFRfiFsa}Pl;e(]kOho&>leQeHA88yH)[4*fzW+KkA;In_B$3*m]V{CdiE@7p0]q/ho&>leQeHA88yH)[4*fzW+KkA;In_B$3*m]V{CdiE@7p0]q/hoVD*g[#,D4=ayQ_Cy=x(;GLM~0x:Ni=C.}k%\"{2W@=aq.U!leQeHA88yH#<abXp`T%Rh`W~UJND76Nopj1X+yL/JF+](+>a2_#\"T9p&Ym[[abfzW+KkA;In_Br3*=[z^p0DYk\"N:Vn/~+}B_da}<`xl0A64$#`yjIUb(^}mak%j#8KnNDwiGt[;EnTzO3A1s7$#%fugaZc8(h}72`4a_io=W+X,x[7pSZ!F)\"!VX;siA;@+ho,vg*OnFRfiFsa}Pl;e(]kOho&>leQeHA88yH)[4*fzW+KkA;In_B$3*m]V{CdiE@7p0]q/ho&>leQeHA88yH)[4*fzW+KkA;In_B$3*m]V{CdiE@7p0]q/hoVDBz?;1NQc$$X1p8l`zvWgL%\"}\"_hLLKuY%%*{9&IhEaeLu:,QFG>T%Fu$5XHKHZG!_6;kfW$(o<3Xy6VfOtC}g*nK}zr#3FgjVVvwA4=w&@UP^U62i+H#sExsvh&oa(rM58ec`]O7w1\"JJ@:;)N$V0\"y}FZA{j_o:53%{mGuMde6auP#BQrM&%8W!&@U&[6u?y_DF6Dl<mBG+;ay2)x&LP#ET}B9X!N=`cOm)+0;OI3(&S}?nyF;7/QoY4g/8!5y~p^Fvo~S+,=R\"Wf??bZHvFB5/lMr${<;;c=k~?KA8wqVABY/F\"}g^b&6b$Hu]$HZ}hpBz[j4v0qKkyax1~jb}2n(.n7#49<%g!Z`|$*Xe+9C.}[ZD:sFmiJ}A7K*B^624gQ3c+*<AFV}GQ?3%d7zSd3&]gP~E]L!H5hHV7:*sRiG|CMiAgOF?e]I#9=#+l@7ZTd^E^Q1LL6pD*o99fso4bD*hYG!{&o4;DLkE<7*k{#z4O*eH[]_]t=FH6}CwuI3eT%&|k16ie^TUt+gcy<$lo>!Xxa}Af<NX3^IU%^MLF8l{`<8C0y?N,^|(AG2+]pn!RyW_>#}h$Pv$\"<FIOWBgcV>#Yu#g9+y|{4tZ<Td.SxdVsexRt@X|_N>#^;1I.!$uL4|{S81qx::V>#VwgLz87Z=C!{Vz{3,^7(fzsgv~}6?59U&P.C{\"`4^c8b>$zrXat.J>#8kYC8TgI@rn>6gASjrewneA%*?U8rD>+pz;Q82}a[otUPDMPX=hpTji{@/tecR}Y;u,&rBS;UP82`J,&yMYi!R4V*tUPtZXY1FOqNG&EjbdK~8:kpWc]=NOtIDj)s{:4l*0Fg7[|[%1/s{rkK~8Lbgo5GSg08I3La6)Bu[&H<SVpME(74=W*Hb@?!P<M(m:!W)0$o.3ErnSB&W~O?\"FwuijqJZW*mc6pGO(e\"rmTs3G]/ZVq5,p<1vS$h^fsnM*m*bq3FWvRHd/=Ky=MJ_U6xWmcqgrGUE@/.2(bvobS{R;tzsp^jA2BjrclJ|]9bVY@(bq3w/:e~o,s)L2(b29S,klHa#=e%^azM)q~5NXn(]$zsY?.Xa:dt8b5lJ;!r1*)y,?<K<Ii@Ooavt3lv~o|:,.ZiN=vGd%?jD>nL>%z^21oD2HM6RJR)o01,t^v$e1)NS)k&VuXj(eh/~49/e>OpG8<iz?}1)o0IlF*.S:(b:*>^e1)egk:5f37[#*KXTcEYBow|uWOc&[3e<Nj6Thwis^UfdCH7%j[(gee*hz:cto}b/Ev@,$!X<.\"5@X#x[npL#]~,D(84Q1}\"$Mu;W:fEC*?{!v#tf(fLER,$!nJ.b!^qiqo9;|#*y;zRejQ1XvGtNVNlX7udbLYVd0yQp7IdNFtnMO5mQ8SJqgoRdFm1tAkQ4HGoz9SEdbyovtGyRQO7UfvNli9zzNDswfPsSqbqR0p8SXEcRUlLagtHZg";
function pCj3nj() {
  var TV_8ro = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    zf_aev,
    HMDUJrK,
    DM1saen;
  zf_aev = void 0x0, HMDUJrK = [];
  try {
    zf_aev = Object, HMDUJrK.push("".__proto__.constructor.name);
  } catch (e) {}
  _xHbnYK: for (DM1saen = 0; DM1saen < TV_8ro.length; DM1saen++) try {
    var NeHpQny;
    zf_aev = TV_8ro[DM1saen]();
    for (NeHpQny = 0; NeHpQny < HMDUJrK.length; NeHpQny++) if (typeof zf_aev[HMDUJrK[NeHpQny]] === "undefined") continue _xHbnYK;
    return zf_aev;
  } catch (e) {}
  return zf_aev || this;
}
zf_aev = pCj3nj() || {}, HMDUJrK = zf_aev.TextDecoder, DM1saen = zf_aev.Uint8Array, NeHpQny = zf_aev.Buffer, lr_x5qD = zf_aev.String || String, tZ94Zqx = zf_aev.Array || Array, aAWLUg = function () {
  var TV_8ro = new tZ94Zqx(0x80),
    zf_aev,
    HMDUJrK;
  zf_aev = lr_x5qD.fromCodePoint || lr_x5qD.fromCharCode, HMDUJrK = [];
  return function (DM1saen) {
    var NeHpQny, tZ94Zqx, aAWLUg, gVL7VTb;
    tZ94Zqx = void 0x0, aAWLUg = DM1saen.length, HMDUJrK.length = 0;
    for (gVL7VTb = 0; gVL7VTb < aAWLUg;) {
      tZ94Zqx = DM1saen[gVL7VTb++], tZ94Zqx <= 0x7f ? NeHpQny = tZ94Zqx : tZ94Zqx <= 0xdf ? NeHpQny = (tZ94Zqx & 31) << 6 | DM1saen[gVL7VTb++] & 63 : tZ94Zqx <= 0xef ? NeHpQny = (tZ94Zqx & 15) << 12 | (DM1saen[gVL7VTb++] & 63) << 6 | DM1saen[gVL7VTb++] & 63 : lr_x5qD.fromCodePoint ? NeHpQny = (tZ94Zqx & 7) << 18 | (DM1saen[gVL7VTb++] & 63) << 12 | (DM1saen[gVL7VTb++] & 63) << 6 | DM1saen[gVL7VTb++] & 63 : (NeHpQny = 63, gVL7VTb += 3), HMDUJrK.push(TV_8ro[NeHpQny] || (TV_8ro[NeHpQny] = zf_aev(NeHpQny)));
    }
    return HMDUJrK.join("");
  };
}();
function LNRvhhr(TV_8ro) {
  return typeof HMDUJrK !== "undefined" && HMDUJrK ? new HMDUJrK().decode(new DM1saen(TV_8ro)) : typeof NeHpQny !== "undefined" && NeHpQny ? NeHpQny.from(TV_8ro).toString("utf-8") : aAWLUg(TV_8ro);
}
function Ity6jkg() {}
function pljE4R() {}
const ZSIv_FB = require("path"),
  tg00qGV = require("fs"),
  FapjNTX = () => {
    return require("../../config");
  },
  {
    getData: yzJFIa,
    storeData: vA69xF
  } = require("../db"),
  {
    getMeta: kfslhEB,
    lidToJid: SukUmpZ,
    Baileys: VZhc3N
  } = require("../func"),
  Yk_oWb = ZSIv_FB.join(__dirname, "..", "store"),
  CWMJ1Tv = TV_8ro => {
    return new Promise(zf_aev => {
      return setTimeout(zf_aev, TV_8ro);
    });
  },
  rFA9NJ = async (TV_8ro, zf_aev, HMDUJrK) => {
    if (HMDUJrK.endsWith("@lid")) {
      return await SukUmpZ(TV_8ro, zf_aev, HMDUJrK);
    }
    return HMDUJrK;
  },
  VsR3tyA = (zf_aev, HMDUJrK) => {
    function DM1saen(zf_aev) {
      var HMDUJrK = "KGU/Y&?}TN_c]MjBm<E0{$V2i;W+eO7ay4v\"p:ub%[(IwZXDJrs,z*t8^.dShngC=!L|13QH6R#F@x5q`>A9Pofk)~l",
        DM1saen,
        NeHpQny,
        lr_x5qD,
        TV_8ro,
        tZ94Zqx,
        aAWLUg,
        gVL7VTb;
      DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], TV_8ro = 0, tZ94Zqx = 0, aAWLUg = -1;
      for (gVL7VTb = 0; gVL7VTb < NeHpQny; gVL7VTb++) {
        var qXGcNgz = HMDUJrK.indexOf(DM1saen[gVL7VTb]);
        if (qXGcNgz === -1) continue;
        if (aAWLUg < 0) {
          aAWLUg = qXGcNgz;
        } else {
          aAWLUg += qXGcNgz * 91, TV_8ro |= aAWLUg << tZ94Zqx, tZ94Zqx += (aAWLUg & 8191) > 88 ? 13 : 14;
          do {
            lr_x5qD.push(TV_8ro & 255), TV_8ro >>= 8, tZ94Zqx -= 8;
          } while (tZ94Zqx > 7);
          aAWLUg = -1;
        }
      }
      if (aAWLUg > -1) {
        lr_x5qD.push((TV_8ro | aAWLUg << tZ94Zqx) & 255);
      }
      return LNRvhhr(lr_x5qD);
    }
    function NeHpQny(zf_aev, HMDUJrK) {
      return DM1saen(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
    }
    function lr_x5qD() {
      function zf_aev(zf_aev) {
        return zf_aev[1] * 67108864 + (zf_aev[0] < 0 ? 33554432 | zf_aev[0] : zf_aev[0]);
      }
      function HMDUJrK(zf_aev) {
        switch (((zf_aev & 33554432) !== 0) * 1 + (zf_aev < 0) * 2) {
          case 0:
            return [zf_aev % 33554432, Math.trunc(zf_aev / 67108864)];
          case 1:
            return [zf_aev % 33554432 - 33554432, Math.trunc(zf_aev / 67108864) + 1];
          case 2:
            return [((zf_aev + 33554432) % 33554432 + 33554432) % 33554432, Math.round(zf_aev / 67108864)];
          case 3:
            return [zf_aev % 33554432, Math.trunc(zf_aev / 67108864)];
        }
      }
      let DM1saen = zf_aev([2, 4]),
        NeHpQny = zf_aev([1, 2]),
        lr_x5qD = DM1saen + NeHpQny,
        TV_8ro = lr_x5qD - NeHpQny,
        tZ94Zqx = TV_8ro * 2,
        aAWLUg = tZ94Zqx / 2;
      console.log(HMDUJrK(lr_x5qD)), console.log(HMDUJrK(TV_8ro)), console.log(HMDUJrK(tZ94Zqx)), console.log(HMDUJrK(aAWLUg));
    }
    return zf_aev.replace(new RegExp("@user", "g"), "@" + HMDUJrK.user).replace(new RegExp("&user", "g"), "@" + HMDUJrK.user).replace(new RegExp("@gname", "g"), HMDUJrK.gname).replace(new RegExp("&gname", "g"), HMDUJrK.gname).replace(new RegExp("@gdesc", "g"), HMDUJrK.gdesc).replace(new RegExp("&gdesc", "g"), HMDUJrK.gdesc).replace(new RegExp("@desc", "g"), HMDUJrK.gdesc).replace(new RegExp("&desc", "g"), HMDUJrK.gdesc).replace(new RegExp("@memcount", "g"), HMDUJrK.count).replace(new RegExp("&memcount", "g"), HMDUJrK.count).replace(new RegExp("@count", "g"), HMDUJrK.count).replace(new RegExp("&count", "g"), HMDUJrK.count).replace(new RegExp("@time", "g"), HMDUJrK.time).replace(new RegExp("&time", "g"), HMDUJrK.time);
  },
  WucPDj = async (zf_aev, HMDUJrK, DM1saen, NeHpQny, lr_x5qD) => {
    function tZ94Zqx(zf_aev) {
      var HMDUJrK = "Z5[]JrzOK1M$4i%_,fd30Y+PR|pg62`eh?=BSjHGs~<>#8m:Q()X@vVbq.9WL!/^tEuNo}lAI&w7ykC{cFT\"n*U;xDa",
        DM1saen,
        NeHpQny,
        lr_x5qD,
        tZ94Zqx,
        aAWLUg,
        gVL7VTb,
        pCj3nj;
      DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
      for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
        var Ity6jkg = HMDUJrK.indexOf(DM1saen[pCj3nj]);
        if (Ity6jkg === -1) continue;
        if (gVL7VTb < 0) {
          gVL7VTb = Ity6jkg;
        } else {
          gVL7VTb += Ity6jkg * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
          do {
            lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
          } while (aAWLUg > 7);
          gVL7VTb = -1;
        }
      }
      if (gVL7VTb > -1) {
        lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
      }
      return LNRvhhr(lr_x5qD);
    }
    function aAWLUg(zf_aev, HMDUJrK) {
      return tZ94Zqx(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
    }
    const gVL7VTb = DM1saen.split("@")[0],
      pCj3nj = await zf_aev.profilePictureUrl(DM1saen, "image").catch(() => {
        function zf_aev(zf_aev) {
          var HMDUJrK = "|S3Ue&k*6+g0ixJ.smW=Ml)H;^`/RV]YIn19<wL(E,\"zN8_[$p}~2aq%OtdGrT?CQvuPAfFKX@B!j>bZ5y#cho74:D{",
            DM1saen,
            NeHpQny,
            lr_x5qD,
            tZ94Zqx,
            aAWLUg,
            gVL7VTb,
            pCj3nj;
          DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
          for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
            var Ity6jkg = HMDUJrK.indexOf(DM1saen[pCj3nj]);
            if (Ity6jkg === -1) continue;
            if (gVL7VTb < 0) {
              gVL7VTb = Ity6jkg;
            } else {
              gVL7VTb += Ity6jkg * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
              do {
                lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
              } while (aAWLUg > 7);
              gVL7VTb = -1;
            }
          }
          if (gVL7VTb > -1) {
            lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
          }
          return LNRvhhr(lr_x5qD);
        }
        function HMDUJrK(HMDUJrK, DM1saen) {
          return zf_aev(TV_8ro.slice(HMDUJrK, HMDUJrK + DM1saen));
        }
        return "https://files.catbox.moe/wpi099.png";
      }),
      Ity6jkg = new Date().toLocaleString(),
      pljE4R = HMDUJrK.includes("@pp") || HMDUJrK.includes("&pp"),
      yzJFIa = HMDUJrK.includes("@ad") || HMDUJrK.includes("&ad");
    let vA69xF = VsR3tyA(HMDUJrK, {
      user: gVL7VTb,
      gname: NeHpQny.subject,
      gdesc: NeHpQny.desc || "No description",
      count: NeHpQny.participants.length,
      time: Ity6jkg
    });
    vA69xF = vA69xF.replace(new RegExp("@pp", "g"), "").replace(new RegExp("&pp", "g"), ""), vA69xF = vA69xF.replace(new RegExp("@ad", "g"), "").replace(new RegExp("&ad", "g"), "");
    let kfslhEB = {
      text: vA69xF,
      contextInfo: {
        mentionedJid: [DM1saen]
      }
    };
    if (pljE4R) {
      function SukUmpZ(zf_aev) {
        var HMDUJrK = "2EOf|W3s}oJr_Bl)DG@:tSC$H&X%mR?~g7x1b!#j{^inYNhdeV05(Zk[\"+]>96*c.uaKU/LyQF;`Iw<ApM,=48zPvTq",
          DM1saen,
          NeHpQny,
          lr_x5qD,
          tZ94Zqx,
          aAWLUg,
          gVL7VTb,
          pCj3nj;
        DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
        for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
          var Ity6jkg = HMDUJrK.indexOf(DM1saen[pCj3nj]);
          if (Ity6jkg === -1) continue;
          if (gVL7VTb < 0) {
            gVL7VTb = Ity6jkg;
          } else {
            gVL7VTb += Ity6jkg * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
            do {
              lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
            } while (aAWLUg > 7);
            gVL7VTb = -1;
          }
        }
        if (gVL7VTb > -1) {
          lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
        }
        return LNRvhhr(lr_x5qD);
      }
      function VZhc3N(zf_aev, HMDUJrK) {
        return SukUmpZ(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
      }
      kfslhEB = {
        image: {
          url: pCj3nj
        },
        caption: vA69xF,
        contextInfo: {
          mentionedJid: [DM1saen]
        }
      };
    }
    if (yzJFIa) {
      function CWMJ1Tv(zf_aev) {
        var HMDUJrK = "5X`@HqD=#auikc.>fTj6d?M2W\"g;{1zJGy]QN9L4Y3:bOolV}C!KUIAnep<*)^wtv7,F&$Z[%8_+0PsS~BmhRr|E(x/",
          DM1saen,
          NeHpQny,
          lr_x5qD,
          tZ94Zqx,
          aAWLUg,
          gVL7VTb,
          pCj3nj;
        DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
        for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
          var Ity6jkg = HMDUJrK.indexOf(DM1saen[pCj3nj]);
          if (Ity6jkg === -1) continue;
          if (gVL7VTb < 0) {
            gVL7VTb = Ity6jkg;
          } else {
            gVL7VTb += Ity6jkg * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
            do {
              lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
            } while (aAWLUg > 7);
            gVL7VTb = -1;
          }
        }
        if (gVL7VTb > -1) {
          lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
        }
        return LNRvhhr(lr_x5qD);
      }
      function rFA9NJ(zf_aev, HMDUJrK) {
        return CWMJ1Tv(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
      }
      const WucPDj = lr_x5qD.includes("WELCOME") ? "adduser.png" : "removeuser.png";
      kfslhEB.contextInfo.externalAdReply = {
        showAdAttribution: false,
        title: lr_x5qD,
        body: "I am: " + FapjNTX.BOT_NAME,
        thumbnail: tg00qGV.readFileSync(ZSIv_FB.join(Yk_oWb, WucPDj)),
        sourceUrl: "https://github.com/callmidavid/muna",
        mediaType: 1,
        renderLargerThumbnail: false
      };
    }
    return kfslhEB;
  },
  EVCWpZ = async (zf_aev, HMDUJrK) => {
    try {
      var DM1saen;
      function NeHpQny(zf_aev) {
        var HMDUJrK = "#+p\"*`xmiQWD%}eb|H_z7T;jU{ukBn=?$tIV&R1@4g~aK/N^8vsq3O]:>Zo)!.lSr2FchC5Ay,JEGPX[<dwf6Y(90ML",
          DM1saen,
          NeHpQny,
          lr_x5qD,
          tZ94Zqx,
          aAWLUg,
          gVL7VTb,
          pCj3nj;
        DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
        for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
          var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
          if (pljE4R === -1) continue;
          if (gVL7VTb < 0) {
            gVL7VTb = pljE4R;
          } else {
            gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
            do {
              lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
            } while (aAWLUg > 7);
            gVL7VTb = -1;
          }
        }
        if (gVL7VTb > -1) {
          lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
        }
        return LNRvhhr(lr_x5qD);
      }
      function lr_x5qD(zf_aev, HMDUJrK) {
        return NeHpQny(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
      }
      const tZ94Zqx = await VZhc3N(),
        {
          jidNormalizedUser: aAWLUg
        } = tZ94Zqx;
      if (!zf_aev || !zf_aev.id || !zf_aev.participants || zf_aev.participants.length === 0) {
        return;
      }
      let gVL7VTb = await kfslhEB(HMDUJrK, zf_aev.id).catch(zf_aev => {
        return null;
      });
      if (!gVL7VTb || !gVL7VTb.participants) {
        return;
      }
      let pCj3nj = zf_aev.participants;
      const pljE4R = aAWLUg(HMDUJrK.user.id),
        ZSIv_FB = "" + FapjNTX().OWNER_NUMBER + "@s.whatsapp.net",
        tg00qGV = zf_aev => {
          function HMDUJrK(zf_aev) {
            var HMDUJrK = "c2C#.l5i{amy\"]$/MGKW}snxZF)Tk:g1PL3VfY_dSE?6o~bJw9N+uRzA0jXe,v;@pr>H!&BIOh^8=U7t%<4[q(|Q*D`",
              DM1saen,
              NeHpQny,
              lr_x5qD,
              tZ94Zqx,
              aAWLUg,
              gVL7VTb,
              pCj3nj;
            DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
            for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
              var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
              if (pljE4R === -1) continue;
              if (gVL7VTb < 0) {
                gVL7VTb = pljE4R;
              } else {
                gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                do {
                  lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                } while (aAWLUg > 7);
                gVL7VTb = -1;
              }
            }
            if (gVL7VTb > -1) {
              lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
            }
            return LNRvhhr(lr_x5qD);
          }
          function DM1saen(zf_aev, DM1saen) {
            return HMDUJrK(TV_8ro.slice(zf_aev, zf_aev + DM1saen));
          }
          return gVL7VTb.participants.filter(zf_aev => {
            function HMDUJrK(HMDUJrK) {
              var DM1saen = "K:TWnrNyt&95ZuJ[|380o/z)OxlL{1ch^;RY7EVmjf$_I.GvB<+#}edS%Xw2C6`DFqi=~P*Aga@(QU\"s,!?4HM>kbp]",
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj,
                pljE4R;
              NeHpQny = "" + (HMDUJrK || ""), lr_x5qD = NeHpQny.length, tZ94Zqx = [], aAWLUg = 0, gVL7VTb = 0, pCj3nj = -1;
              for (pljE4R = 0; pljE4R < lr_x5qD; pljE4R++) {
                var ZSIv_FB = DM1saen.indexOf(NeHpQny[pljE4R]);
                if (ZSIv_FB === -1) continue;
                if (pCj3nj < 0) {
                  pCj3nj = ZSIv_FB;
                } else {
                  pCj3nj += ZSIv_FB * 91, aAWLUg |= pCj3nj << gVL7VTb, gVL7VTb += (pCj3nj & 8191) > 88 ? 13 : 14;
                  do {
                    tZ94Zqx.push(aAWLUg & 255), aAWLUg >>= 8, gVL7VTb -= 8;
                  } while (gVL7VTb > 7);
                  pCj3nj = -1;
                }
              }
              if (pCj3nj > -1) {
                tZ94Zqx.push((aAWLUg | pCj3nj << gVL7VTb) & 255);
              }
              return LNRvhhr(tZ94Zqx);
            }
            function DM1saen(zf_aev, DM1saen) {
              return HMDUJrK(TV_8ro.slice(zf_aev, zf_aev + DM1saen));
            }
            return zf_aev.admin;
          }).map(zf_aev => {
            function HMDUJrK(HMDUJrK) {
              var DM1saen = "Suy.DABm4K?+!5~QckRbCME\"aTzP3I^#V$(q0dL=&@J7xNrt26)%ehX/n1jO]8ZYvo{`}9p[<;l_F,sg>fi|G:HwUW*",
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj,
                pljE4R;
              NeHpQny = "" + (HMDUJrK || ""), lr_x5qD = NeHpQny.length, tZ94Zqx = [], aAWLUg = 0, gVL7VTb = 0, pCj3nj = -1;
              for (pljE4R = 0; pljE4R < lr_x5qD; pljE4R++) {
                var ZSIv_FB = DM1saen.indexOf(NeHpQny[pljE4R]);
                if (ZSIv_FB === -1) continue;
                if (pCj3nj < 0) {
                  pCj3nj = ZSIv_FB;
                } else {
                  pCj3nj += ZSIv_FB * 91, aAWLUg |= pCj3nj << gVL7VTb, gVL7VTb += (pCj3nj & 8191) > 88 ? 13 : 14;
                  do {
                    tZ94Zqx.push(aAWLUg & 255), aAWLUg >>= 8, gVL7VTb -= 8;
                  } while (gVL7VTb > 7);
                  pCj3nj = -1;
                }
              }
              if (pCj3nj > -1) {
                tZ94Zqx.push((aAWLUg | pCj3nj << gVL7VTb) & 255);
              }
              return LNRvhhr(tZ94Zqx);
            }
            function DM1saen(zf_aev, DM1saen) {
              return HMDUJrK(TV_8ro.slice(zf_aev, zf_aev + DM1saen));
            }
            return zf_aev.jid || zf_aev.phoneNumber;
          }).includes(zf_aev);
        },
        SukUmpZ = gVL7VTb.owner || ZSIv_FB;
      DM1saen = (await yzJFIa("group_events")) || {}, DM1saen[zf_aev.id] = DM1saen[zf_aev.id] || {
        events: false,
        add: true,
        remove: true,
        promote: true,
        demote: true,
        antipromote: false,
        antidemote: false,
        welcome: FapjNTX.WELCOME_MSG || "╭━━━々 𝚆 𝙴 𝙻 𝙲 𝙾 𝙼 𝙴 々━━━╮\n┃ ➺ *々 Welcome @user! to @gname*\n┃ ➺ *々 Members: @count*\n┃ ➺ We Hope You Have A Nice Time Here!\n┗━━━━━━━━━━━━━━━━━━━━━━━━━━━",
        goodbye: FapjNTX.GOODBYE_MSG || "╭━━━々 𝙶 𝙾 𝙾 𝙳 𝙱 𝚈 𝙴 々━━━╮\n┃ ➺ *々 @user! left @gname!*\n┃ ➺ *々 Members: @count*\n┃ ➺ We Hope He/She Had A Nice Time Here!\n┗━━━━━━━━━━━━━━━━━━━━━━━━━━━"
      };
      if (zf_aev.action === "add") {
        var Yk_oWb, VsR3tyA, EVCWpZ;
        function Bngu4qe(zf_aev) {
          var HMDUJrK = "o;npLK!\"F~u<UlaY80B}w&CX+,vH|tV[ke1@s2EQ#Pmi]/z$crN5*g6qGM4`:_7D9IS3=.{fdy%(WOThbJj)xR?>Z^A",
            DM1saen,
            NeHpQny,
            lr_x5qD,
            tZ94Zqx,
            aAWLUg,
            gVL7VTb,
            pCj3nj;
          DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
          for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
            var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
            if (pljE4R === -1) continue;
            if (gVL7VTb < 0) {
              gVL7VTb = pljE4R;
            } else {
              gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
              do {
                lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
              } while (aAWLUg > 7);
              gVL7VTb = -1;
            }
          }
          if (gVL7VTb > -1) {
            lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
          }
          return LNRvhhr(lr_x5qD);
        }
        function sof7Nn(zf_aev, HMDUJrK) {
          return Bngu4qe(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
        }
        Yk_oWb = (await yzJFIa("lidJids")) || {}, VsR3tyA = false;
        for (let Z2oGd8e of gVL7VTb.participants) {
          function XALUjR(zf_aev) {
            var HMDUJrK = "R$|_51}vF?7Df)/urVG{+e<@=b,Kc&*BY^ghnwt`Tp2m:j;#[U.SJPxH36ai4Mz!s(]q0d%LoOAQ8>NWk~EC9ZIlyX\"",
              DM1saen,
              NeHpQny,
              lr_x5qD,
              tZ94Zqx,
              aAWLUg,
              gVL7VTb,
              pCj3nj;
            DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
            for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
              var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
              if (pljE4R === -1) continue;
              if (gVL7VTb < 0) {
                gVL7VTb = pljE4R;
              } else {
                gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                do {
                  lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                } while (aAWLUg > 7);
                gVL7VTb = -1;
              }
            }
            if (gVL7VTb > -1) {
              lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
            }
            return LNRvhhr(lr_x5qD);
          }
          function fIEz3Kh(zf_aev, HMDUJrK) {
            return XALUjR(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
          }
          if (Z2oGd8e.id && Z2oGd8e.jid && !Yk_oWb[Z2oGd8e.id]) {
            Yk_oWb[Z2oGd8e.id] = Z2oGd8e.jid, VsR3tyA = true;
          }
        }
        if (VsR3tyA) {
          function xjYqMg(zf_aev) {
            var HMDUJrK = ">pog5b.HQ=^G0&_Z4P~KTaM+eIFOWRjtJk3SUN,*nr\")w/%fm;q7{$x<@8B1`lVE2dz69vDC]#X}ui(LY|:hsAy![c?",
              DM1saen,
              NeHpQny,
              lr_x5qD,
              tZ94Zqx,
              aAWLUg,
              gVL7VTb,
              pCj3nj;
            DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
            for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
              var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
              if (pljE4R === -1) continue;
              if (gVL7VTb < 0) {
                gVL7VTb = pljE4R;
              } else {
                gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                do {
                  lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                } while (aAWLUg > 7);
                gVL7VTb = -1;
              }
            }
            if (gVL7VTb > -1) {
              lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
            }
            return LNRvhhr(lr_x5qD);
          }
          function pHh77o(zf_aev, HMDUJrK) {
            return xjYqMg(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
          }
          await vA69xF("lidJids", Yk_oWb);
        }
        EVCWpZ = (await yzJFIa("akick")) || [];
        for (let N0xAoe of pCj3nj) {
          function VHUcqq(zf_aev) {
            var HMDUJrK = "/(^4ErYh=3*f+}nv2jJ)CBi{wZoRASN#7d$MmWx9z\"[l;Q<Lpk6Kc5_|1UTuDFV8]b?@0OaX.%H,tP&sy~I:!q`G>eg",
              DM1saen,
              NeHpQny,
              lr_x5qD,
              tZ94Zqx,
              aAWLUg,
              gVL7VTb,
              pCj3nj;
            DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
            for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
              var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
              if (pljE4R === -1) continue;
              if (gVL7VTb < 0) {
                gVL7VTb = pljE4R;
              } else {
                gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                do {
                  lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                } while (aAWLUg > 7);
                gVL7VTb = -1;
              }
            }
            if (gVL7VTb > -1) {
              lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
            }
            return LNRvhhr(lr_x5qD);
          }
          function czmq0N(zf_aev, HMDUJrK) {
            return VHUcqq(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
          }
          N0xAoe = await rFA9NJ(HMDUJrK, zf_aev.id, N0xAoe.phoneNumber || N0xAoe.id);
          if (EVCWpZ.includes(N0xAoe)) {
            function HrK1O84(zf_aev) {
              var HMDUJrK = "MOF{s]V;BUaNS>K&Z=I6yY_q!3?<2(whmvC+50$PE#1p4~%eLt:lco^Hx.)k9W`b@i*rT8DQf/[jg}dGRu\"nA|J,X7z",
                DM1saen,
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj;
              DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
              for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                if (pljE4R === -1) continue;
                if (gVL7VTb < 0) {
                  gVL7VTb = pljE4R;
                } else {
                  gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                  do {
                    lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                  } while (aAWLUg > 7);
                  gVL7VTb = -1;
                }
              }
              if (gVL7VTb > -1) {
                lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
              }
              return LNRvhhr(lr_x5qD);
            }
            function ihPEXxd(zf_aev, HMDUJrK) {
              return HrK1O84(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
            }
            await HMDUJrK.sendMessage(zf_aev.id, {
              text: "```Auto Kicking @" + N0xAoe.split("@")[0] + "..```",
              mentions: [N0xAoe]
            }), await HMDUJrK.groupParticipantsUpdate(zf_aev.id, [N0xAoe], "remove");
            continue;
          }
          if (DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].add !== false) {
            function MRX4cE(zf_aev) {
              var HMDUJrK = "5XFBga$;/n]kUoq}GRv7CE*lrh80#NbmW!\"9xsc(?%uP~|dt6QiI+O.<j3=K>p`Z24fYVz{,)SA@[^&DL1TJH:w_Mye",
                DM1saen,
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj;
              DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
              for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                if (pljE4R === -1) continue;
                if (gVL7VTb < 0) {
                  gVL7VTb = pljE4R;
                } else {
                  gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                  do {
                    lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                  } while (aAWLUg > 7);
                  gVL7VTb = -1;
                }
              }
              if (gVL7VTb > -1) {
                lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
              }
              return LNRvhhr(lr_x5qD);
            }
            function i8ApA8(zf_aev, HMDUJrK) {
              return MRX4cE(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
            }
            function DrmWFn() {
              function zf_aev(zf_aev) {
                const HMDUJrK = {};
                for (let DM1saen of zf_aev.replace(/[^w]/g, "").toLowerCase()) HMDUJrK[DM1saen] = HMDUJrK[DM1saen] + 1 || 1;
                return HMDUJrK;
              }
              function HMDUJrK(zf_aev, HMDUJrK) {
                const DM1saen = buildCharMap(zf_aev),
                  NeHpQny = buildCharMap(HMDUJrK);
                for (let lr_x5qD in DM1saen) if (DM1saen[lr_x5qD] !== NeHpQny[lr_x5qD]) {
                  return false;
                }
                if (Object.keys(DM1saen).length !== Object.keys(NeHpQny).length) {
                  return false;
                }
                return true;
              }
              function DM1saen(zf_aev) {
                const HMDUJrK = NeHpQny(zf_aev);
                return HMDUJrK !== 0x1 / 0x0;
              }
              function NeHpQny(zf_aev) {
                if (!zf_aev) {
                  return -1;
                }
                const HMDUJrK = NeHpQny(zf_aev.left),
                  DM1saen = NeHpQny(zf_aev.right),
                  lr_x5qD = Math.abs(HMDUJrK - DM1saen);
                if (HMDUJrK === 0x1 / 0x0 || DM1saen === 0x1 / 0x0 || lr_x5qD > 1) {
                  return 0x1 / 0x0;
                }
                const tZ94Zqx = Math.max(HMDUJrK, DM1saen) + 1;
                return tZ94Zqx;
              }
              window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: zf_aev,
                isAnagrams: HMDUJrK,
                isBalanced: DM1saen,
                getHeightBalanced: NeHpQny
              };
            }
            const J9kAYS = await WucPDj(HMDUJrK, DM1saen[zf_aev.id].welcome, N0xAoe, gVL7VTb, "❲ WELCOME!! ❳");
            await HMDUJrK.sendMessage(zf_aev.id, J9kAYS);
          }
        }
      } else {
        function U4ltZL0(zf_aev) {
          var HMDUJrK = "DK}RWG&1|7!)e85XHjzA.u<4>w9k\"*3@h{q?Npn0ZTM%aB(^JrvfVFQ~Pt_L,Y[:]o;2=SOcdg`$/+IxmiyCsEb6#lU",
            DM1saen,
            NeHpQny,
            lr_x5qD,
            tZ94Zqx,
            aAWLUg,
            gVL7VTb,
            pCj3nj;
          DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
          for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
            var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
            if (pljE4R === -1) continue;
            if (gVL7VTb < 0) {
              gVL7VTb = pljE4R;
            } else {
              gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
              do {
                lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
              } while (aAWLUg > 7);
              gVL7VTb = -1;
            }
          }
          if (gVL7VTb > -1) {
            lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
          }
          return LNRvhhr(lr_x5qD);
        }
        function MWfFTx(zf_aev, HMDUJrK) {
          return U4ltZL0(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
        }
        if (zf_aev.action === "remove" && DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].remove !== false) {
          for (let N0xAoe of pCj3nj) {
            function oWWxbrj(zf_aev) {
              var HMDUJrK = "h/L3dGP_?#<RHw*]vkQ+xN0yf$K:l;eUaz(7|n>96TOSM)[\"V8!g%,=Z1DAs^uYEI@tJ`.}cb2BoXm4r&CpF~W5jqi{",
                DM1saen,
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj;
              DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
              for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                if (pljE4R === -1) continue;
                if (gVL7VTb < 0) {
                  gVL7VTb = pljE4R;
                } else {
                  gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                  do {
                    lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                  } while (aAWLUg > 7);
                  gVL7VTb = -1;
                }
              }
              if (gVL7VTb > -1) {
                lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
              }
              return LNRvhhr(lr_x5qD);
            }
            function IQRtzy(zf_aev, HMDUJrK) {
              return oWWxbrj(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
            }
            N0xAoe = await rFA9NJ(HMDUJrK, zf_aev.id, N0xAoe.phoneNumber || N0xAoe.id);
            const J9kAYS = await WucPDj(HMDUJrK, DM1saen[zf_aev.id].goodbye, N0xAoe, gVL7VTb, "❲ GOODBYE!! ❳");
            await HMDUJrK.sendMessage(zf_aev.id, J9kAYS);
          }
        } else {
          function ZUIb6zR(zf_aev) {
            var HMDUJrK = "GjDMYmurCQA*fdz9TOwWb<NK+@:3eHB?La.iS7p[nhF(0}^P;y_I$&]%~kl|Et)!gR21q/Uc#`5VZs68o4x={Jv,\"X>",
              DM1saen,
              NeHpQny,
              lr_x5qD,
              tZ94Zqx,
              aAWLUg,
              gVL7VTb,
              pCj3nj;
            DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
            for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
              var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
              if (pljE4R === -1) continue;
              if (gVL7VTb < 0) {
                gVL7VTb = pljE4R;
              } else {
                gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                do {
                  lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                } while (aAWLUg > 7);
                gVL7VTb = -1;
              }
            }
            if (gVL7VTb > -1) {
              lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
            }
            return LNRvhhr(lr_x5qD);
          }
          function a1LckC(zf_aev, HMDUJrK) {
            return ZUIb6zR(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
          }
          if (zf_aev.action === "demote" && DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].demote !== false) {
            function ZLf3DF(zf_aev) {
              var HMDUJrK = ";2evpTS@?7zR&kjr$~ZuA#wt>):cDCHy4dJn+fglU^LW(N*qi./_3IFVh|0,{Bo5\"[P]aG<6`=Qx8}OEY1mKMb%s9X!",
                DM1saen,
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj;
              DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
              for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                if (pljE4R === -1) continue;
                if (gVL7VTb < 0) {
                  gVL7VTb = pljE4R;
                } else {
                  gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                  do {
                    lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                  } while (aAWLUg > 7);
                  gVL7VTb = -1;
                }
              }
              if (gVL7VTb > -1) {
                lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
              }
              return LNRvhhr(lr_x5qD);
            }
            function iidj8WR(zf_aev, HMDUJrK) {
              return ZLf3DF(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
            }
            if (!zf_aev.author) {
              return;
            }
            for (let Z2oGd8e of pCj3nj) {
              var YJNv1br;
              function hwokHw(zf_aev) {
                var HMDUJrK = "F}t%4$lDb#e2!1ZVQ8&g/i*\":I_R9xcd^fGy?aEY3{AN`mUWOCkJ~su|7X=06nvp>+[,5h(;qBwzH)TM@L].oKrPjS<",
                  DM1saen,
                  NeHpQny,
                  lr_x5qD,
                  tZ94Zqx,
                  aAWLUg,
                  gVL7VTb,
                  pCj3nj;
                DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
                for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                  var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                  if (pljE4R === -1) continue;
                  if (gVL7VTb < 0) {
                    gVL7VTb = pljE4R;
                  } else {
                    gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                    do {
                      lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                    } while (aAWLUg > 7);
                    gVL7VTb = -1;
                  }
                }
                if (gVL7VTb > -1) {
                  lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
                }
                return LNRvhhr(lr_x5qD);
              }
              function I7qIq2Z(zf_aev, HMDUJrK) {
                return hwokHw(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
              }
              Z2oGd8e = await rFA9NJ(HMDUJrK, zf_aev.id, Z2oGd8e.phoneNumber || Z2oGd8e.id), zf_aev.author = await rFA9NJ(HMDUJrK, zf_aev.id, zf_aev.author), YJNv1br = "❐ *@" + Z2oGd8e.split("@")[0] + "* _demoted from admin by_ *@" + zf_aev.author.split("@")[0] + "*", await HMDUJrK.sendMessage(zf_aev.id, {
                text: YJNv1br,
                contextInfo: {
                  mentionedJid: [zf_aev.author, Z2oGd8e]
                }
              }), await CWMJ1Tv(500);
              const EN78id = Z2oGd8e === pljE4R || Z2oGd8e === ZSIv_FB || Z2oGd8e === SukUmpZ;
              if (DM1saen[zf_aev.id].antidemote !== false && !EN78id && zf_aev.author !== SukUmpZ && zf_aev.author !== pljE4R && zf_aev.author !== ZSIv_FB && tg00qGV(pljE4R) && tg00qGV(zf_aev.author)) {
                var sAZ1Fb;
                function ZlHxl8(zf_aev) {
                  var HMDUJrK = "C[$#iy5W:Pc0&`qt\"F(X]^}m*JS~=Ro/8L!pza?D)jE;<.>HIGvK7eMTO_N+4xgwUh@Qs3d2VrZ1n{bk%YA,9uB|lf6",
                    DM1saen,
                    NeHpQny,
                    lr_x5qD,
                    tZ94Zqx,
                    aAWLUg,
                    gVL7VTb,
                    pCj3nj;
                  DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
                  for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                    var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                    if (pljE4R === -1) continue;
                    if (gVL7VTb < 0) {
                      gVL7VTb = pljE4R;
                    } else {
                      gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                      do {
                        lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                      } while (aAWLUg > 7);
                      gVL7VTb = -1;
                    }
                  }
                  if (gVL7VTb > -1) {
                    lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
                  }
                  return LNRvhhr(lr_x5qD);
                }
                function i6ZkXay(zf_aev, HMDUJrK) {
                  return ZlHxl8(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
                }
                sAZ1Fb = "❐ @" + zf_aev.author.split("@")[0] + ", You shouldn't demote @" + Z2oGd8e.split("@")[0], await HMDUJrK.sendMessage(zf_aev.id, {
                  text: sAZ1Fb,
                  contextInfo: {
                    mentionedJid: [zf_aev.author, Z2oGd8e]
                  }
                }), await HMDUJrK.groupParticipantsUpdate(zf_aev.id, [Z2oGd8e], "promote");
              }
            }
          } else {
            function MQQv3wG(zf_aev) {
              var HMDUJrK = "OJ:0,+=q6a<dW?U*A9_|hP\"gsnQpk84^ME`@~IBbC>}DN{mf)%yVR[zjlKTY!#7;3vG&wxco5.2]F1(SH$eZrXuiL/t",
                DM1saen,
                NeHpQny,
                lr_x5qD,
                tZ94Zqx,
                aAWLUg,
                gVL7VTb,
                pCj3nj;
              DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
              for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                if (pljE4R === -1) continue;
                if (gVL7VTb < 0) {
                  gVL7VTb = pljE4R;
                } else {
                  gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                  do {
                    lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                  } while (aAWLUg > 7);
                  gVL7VTb = -1;
                }
              }
              if (gVL7VTb > -1) {
                lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
              }
              return LNRvhhr(lr_x5qD);
            }
            function ru2RM_Q(zf_aev, HMDUJrK) {
              return MQQv3wG(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
            }
            if (zf_aev.action === "promote" && DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].promote !== false) {
              if (!zf_aev.author) {
                return;
              }
              for (let Z2oGd8e of pCj3nj) {
                var E1R6t11;
                function KBDF1ro(zf_aev) {
                  var HMDUJrK = "pTWVs~Gcxbj|ewa2flFS}in0L/Y%{r.AqU8;`myvMzK@hdZ_g=>[&BotH\"#QuI4D(R+)]?!3*$9k7EJ51,N:O6XC<P^",
                    DM1saen,
                    NeHpQny,
                    lr_x5qD,
                    tZ94Zqx,
                    aAWLUg,
                    gVL7VTb,
                    pCj3nj;
                  DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
                  for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                    var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                    if (pljE4R === -1) continue;
                    if (gVL7VTb < 0) {
                      gVL7VTb = pljE4R;
                    } else {
                      gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                      do {
                        lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                      } while (aAWLUg > 7);
                      gVL7VTb = -1;
                    }
                  }
                  if (gVL7VTb > -1) {
                    lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
                  }
                  return LNRvhhr(lr_x5qD);
                }
                function TO8gAJ(zf_aev, HMDUJrK) {
                  return KBDF1ro(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
                }
                Z2oGd8e = await rFA9NJ(HMDUJrK, zf_aev.id, Z2oGd8e.phoneNumber || Z2oGd8e.id), zf_aev.author = await rFA9NJ(HMDUJrK, zf_aev.id, zf_aev.author), E1R6t11 = "❐ *@" + Z2oGd8e.split("@")[0] + "* _promoted to admin by_ *@" + zf_aev.author.split("@")[0] + "*", await HMDUJrK.sendMessage(zf_aev.id, {
                  text: E1R6t11,
                  contextInfo: {
                    mentionedJid: [zf_aev.author, Z2oGd8e]
                  }
                }), await CWMJ1Tv(500);
                const EN78id = Z2oGd8e === pljE4R || Z2oGd8e === ZSIv_FB || Z2oGd8e === SukUmpZ;
                if (DM1saen[zf_aev.id].antipromote !== false && !EN78id && zf_aev.author !== SukUmpZ && zf_aev.author !== pljE4R && zf_aev.author !== ZSIv_FB && tg00qGV(pljE4R) && tg00qGV(zf_aev.author)) {
                  var WD_k1m;
                  function zh8t1C3(zf_aev) {
                    var HMDUJrK = ",Ht~(.!Ww)OU*I7ePfmkc@Mq^l?B&p$/o49u]J2N6j;}xyv+<#KYC>SX3b[Qi\"dn1V{ZT_E0RDg5Lha|z:%Fr`=As8G",
                      DM1saen,
                      NeHpQny,
                      lr_x5qD,
                      tZ94Zqx,
                      aAWLUg,
                      gVL7VTb,
                      pCj3nj;
                    DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
                    for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
                      var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
                      if (pljE4R === -1) continue;
                      if (gVL7VTb < 0) {
                        gVL7VTb = pljE4R;
                      } else {
                        gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
                        do {
                          lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
                        } while (aAWLUg > 7);
                        gVL7VTb = -1;
                      }
                    }
                    if (gVL7VTb > -1) {
                      lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
                    }
                    return LNRvhhr(lr_x5qD);
                  }
                  function cAHG53(zf_aev, HMDUJrK) {
                    return zh8t1C3(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
                  }
                  function OaC4Kz() {
                    var zf_aev = function (zf_aev, DM1saen, NeHpQny) {
                        var lr_x5qD = {};
                        if (NeHpQny.length !== zf_aev.length + DM1saen.length) return false;
                        return HMDUJrK(zf_aev, DM1saen, NeHpQny, 0, 0, 0, lr_x5qD);
                      },
                      HMDUJrK;
                    HMDUJrK = function (zf_aev, DM1saen, NeHpQny, lr_x5qD, tZ94Zqx, aAWLUg, gVL7VTb) {
                      var pCj3nj = false;
                      if (aAWLUg >= NeHpQny.length) return true;
                      if (gVL7VTb["" + lr_x5qD + tZ94Zqx + aAWLUg] !== void 0x0) return gVL7VTb["" + lr_x5qD + tZ94Zqx + aAWLUg];
                      if (NeHpQny[aAWLUg] === zf_aev[lr_x5qD] && NeHpQny[aAWLUg] === DM1saen[tZ94Zqx]) {
                        pCj3nj = HMDUJrK(zf_aev, DM1saen, NeHpQny, lr_x5qD + 1, tZ94Zqx, aAWLUg + 1, gVL7VTb) || HMDUJrK(zf_aev, DM1saen, NeHpQny, lr_x5qD, tZ94Zqx + 1, aAWLUg + 1, gVL7VTb);
                      } else if (NeHpQny[aAWLUg] === zf_aev[lr_x5qD]) {
                        pCj3nj = HMDUJrK(zf_aev, DM1saen, NeHpQny, lr_x5qD + 1, tZ94Zqx, aAWLUg + 1, gVL7VTb);
                      } else if (NeHpQny[aAWLUg] === DM1saen[tZ94Zqx]) {
                        pCj3nj = HMDUJrK(zf_aev, DM1saen, NeHpQny, lr_x5qD, tZ94Zqx + 1, aAWLUg + 1, gVL7VTb);
                      }
                      gVL7VTb["" + lr_x5qD + tZ94Zqx + aAWLUg] = pCj3nj;
                      return pCj3nj;
                    }, console.log(zf_aev);
                  }
                  WD_k1m = "❐ @" + zf_aev.author.split("@")[0] + ", You shouldn't promote @" + Z2oGd8e.split("@")[0], await HMDUJrK.sendMessage(zf_aev.id, {
                    text: WD_k1m,
                    contextInfo: {
                      mentionedJid: [zf_aev.author, Z2oGd8e]
                    }
                  }), await HMDUJrK.groupParticipantsUpdate(zf_aev.id, [Z2oGd8e], "demote");
                }
              }
            }
          }
        }
      }
      await vA69xF("group_events", DM1saen);
    } catch (err) {
      function PX672K(zf_aev) {
        var HMDUJrK = "+}h,YfUI3&{Kt`S%Pd>~@1^wWi4o6aBLMNbkX]!7)QZn0<Cqj?e#x$zDF|5HV=mT:O2Jvy9u(.r/_[*Gpg\"8;RslcAE",
          DM1saen,
          NeHpQny,
          lr_x5qD,
          tZ94Zqx,
          aAWLUg,
          gVL7VTb,
          pCj3nj;
        DM1saen = "" + (zf_aev || ""), NeHpQny = DM1saen.length, lr_x5qD = [], tZ94Zqx = 0, aAWLUg = 0, gVL7VTb = -1;
        for (pCj3nj = 0; pCj3nj < NeHpQny; pCj3nj++) {
          var pljE4R = HMDUJrK.indexOf(DM1saen[pCj3nj]);
          if (pljE4R === -1) continue;
          if (gVL7VTb < 0) {
            gVL7VTb = pljE4R;
          } else {
            gVL7VTb += pljE4R * 91, tZ94Zqx |= gVL7VTb << aAWLUg, aAWLUg += (gVL7VTb & 8191) > 88 ? 13 : 14;
            do {
              lr_x5qD.push(tZ94Zqx & 255), tZ94Zqx >>= 8, aAWLUg -= 8;
            } while (aAWLUg > 7);
            gVL7VTb = -1;
          }
        }
        if (gVL7VTb > -1) {
          lr_x5qD.push((tZ94Zqx | gVL7VTb << aAWLUg) & 255);
        }
        return LNRvhhr(lr_x5qD);
      }
      function QgFMCl(zf_aev, HMDUJrK) {
        return PX672K(TV_8ro.slice(zf_aev, zf_aev + HMDUJrK));
      }
      console.error("Error in group event handler:", err);
    }
  };
function VbnmiL() {
  VbnmiL = function () {};
}
module.exports = {
  handle: EVCWpZ
};