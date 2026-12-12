"use strict";

var aypc5YE, Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_, uePGYr3, WJibBje, rm4jvIq, usPVFz, GKsgth;
const UCcaPWC = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", "id", 0x1f, 0x9, 0x4, 0xf7, 0xa, 0xb, null, 0x5, 0x2d1, 0x30b, 0x34d, 0xf, 0x35a, 0x14, 0x435, 0x18, 0x55e, 0x12, 0x5ad, 0x2ad, 0x610, 0x653, 0x6ca, 0x767, 0x76f, 0x7a2, 0x6e0, 0x7ad, 0x7be, 0x841, 0x6d9, !0x1, 0x826, 0x7c7, 0x8d4, 0x7b2, 0x2ba, 0xa3b, " ", "i", 0xb1e, 0xb4b, !0x0, 0x3e8, 0x36ee80, 0x5265c00, 0x10, 0xbff, 0x3, 0xc46, 0xce8, 0xd1e, 0xd3e, 0xd44, 0xd72, 0xdce, 0x13, 0x2, 0x39];
function LJbsDYY(aypc5YE) {
  var Zwc0xy = "rS;.%MZf1OxLnqWJV`2swd^6j8lb&9$zU,vX4G7I)<HK(Chuc#a|gBoY/~tRF+3\"[=yTD_AiN?ek{!0]*}5PQ:>m@Ep",
    f0jGEvl,
    dFgtAX,
    OdYiBR_,
    uePGYr3,
    WJibBje,
    rm4jvIq,
    usPVFz;
  f0jGEvl = "" + (aypc5YE || ""), dFgtAX = f0jGEvl.length, OdYiBR_ = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
  for (usPVFz = 0; usPVFz < dFgtAX; usPVFz++) {
    var GKsgth = Zwc0xy.indexOf(f0jGEvl[usPVFz]);
    if (GKsgth === -1) continue;
    if (rm4jvIq < 0) {
      rm4jvIq = GKsgth;
    } else {
      rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
      do {
        OdYiBR_.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
      } while (WJibBje > 7);
      rm4jvIq = -1;
    }
  }
  if (rm4jvIq > -1) {
    OdYiBR_.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
  }
  return NUhw7tk(OdYiBR_);
}
function TS_9Jg(Zwc0xy, f0jGEvl) {
  return LJbsDYY(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
}
aypc5YE = "p8,,HRjO0[X}Ebw&UM[r88rJVnqcAU`LmM;,9o8l3h!yXbJrzjF}mCP_!0&KGi!/V]G0jH[Pob$\"~XbyGFViz&BX!evU2pbcHo@%)!4%`X_{q]M;cz0XiVa%4m<y~L]/inY_s~QIycj}P_~%GXj@+2Jvkc*XwY!jjp]=w`NW@y%h;im>P7T24zf6z{ZD6tEwJUm*y|7z!}w;nl9G,P1zHDyR!5TBMQ4\"+0V3,+M7(ZLp1R+Zm;u|~:kU/pS`a*7KBJ*\"#H>~=g|AZ9|[*8moqVJK]]p[nlzo`<ypPeY#@Hlzu~8xp=!L9*TW<?K,>,&/~3gzpcb{DWC2]_qah8zA_u4W^bJ)^LXxqunH0O_MgAt/oe}9[w)=j//piZG?x_+8`66]#Zj2=N_Qq=MA@lS[N;s>~=k~V[@Khjb]I3DTy{JBbHD92&,$qWlr6[>B^]*?q,m;qyX!!{7)Br0!XX>gTO$o]R/ucFZ%[Oz0c$SF;ZSkCv|lKLUuDQjlwq?2JdxGDV1ZKc~?oziLfK=cl%QGc#.jO$i#sfPw]|QBLet;#LP8rKKKU?,0h$L`YVO[[{GF!8u9[OVOd{9kF3F?}FFX[o./Iw@?b7w>M]9^!9KMxXy1cvKMx~Ug>^[Su0#99o6P1|5h$xws{J;FolLU<*c;Kce9F7zUir9JF!6{y$ZRpH;;wLh&!G?r`5eB0^!vAzt!a;6/c~?ozir{l@|(zBYbd$g[0R,g6=gTD>iA.]2`}F/vL0<q[@Kkc~|UR!j;{GyyIo6|19&41N+!uM$X2[HTrw\":$v_c[qAIb7fTMih4(Nu/T(m[ip@4X2g[h0E_8k(u_{h2J}DD0dE>1qNxbfpoMBjDW$QyFbMm6jy*2KJ1Rt,6k7WzK7`&i3e>jy*2KJ1Rt,f3Hbrk)!Z0z5_a;+7waYo_a(*AgfZ{w4R5n{I9sfU/uJb}_%j1)PO#h(yhFB3]K_vv.<Phvdm1k&yuONA|9)<o,0X}[aRyZ+6vHnf%qR3$Z>!><JKSfk|*>Trm4X43abm}?5xP7TrhEQkPk)0}Y?xy62J5{5DbLvW#U\"@u`w*m466Z\"eS\"7m+,`Bu08e}{]u*hO*4YH6Q|pf]%}MBb?e^Goyh`m7x`(*X_>$Oo4E!Ii@4O0Q7466mtVz[3OK?:*fHdE%ZY}>@am+GU$Jes%v!3@Y^WW~v[5]+GO_w6%0O+.HuO;;gQ2`(*h+L8m+$prWA9+o7BNp_c:tYW{7&MdtLK7%dJ=oz%KW/Y%XX\"^*fKc,eFQI;m`?OET8q/`h*NK#qsWV9s_*d^hc$Rtv7gr;.nO|hq;(aZNzDnR%(D`hg^B5HRR.l~B?UGp>).;K:n_fU$KBr#.BGP3)8V[c/h=A^/;UB|.NT)+X&j1H776X)11|R8P>X6j,776X)11|R8P>id,*Iww7]VWu;\"V~c/h776X)11|R8P>?*z.?&pe~Is]\"4ZVLfyN8$&?gBVM1wu]o9biP7.{[JaavdvIOv${MLj)v\"Q.t@|a)f\"]W[,q%;^aXlRC~v${CNZV9L+:j#e8^1x=WAUxkD8KCi;y,T/Vw!D}u$zU[%]//(!Dp;<e{x=hAIwJzjA3g,Cci@XKcCb~{cqxH7,vc`9(J,!il71=7NI*kbt==z*`e)[YK}zOXg_4%9Q!D~$_XB8]whyaYJki^=Q=WN_~,r8|OZ:J>09;ncG]%$0[r[rQo`wy20:56&B+$(;ohR&EaN6z(uR`Wk~$<P:lgAw(v;}][d;?~}Wu}!QItsz;KJqA\"1M;UNVVBe_JjKnbF<eV|!N.CA!Zc}yT$2*_w\"V4W69N.dixTCbIrZMGrWSbbjhwe,RbwNOGtL~UW8HeX.7kK9{|$2&=q#NICGO~lC[_+K89!6i7]T`mT*`Vw|LE=6YdM!!JT{o,bFgJ::xlR;u\"`>;f{c8YQ)dK*2qbs_Ms*}z;n*qD>P6Xczf;(xMBqdni:>l7EwUqan\"p_lyF1uAJX[+q7L^2%XS|4/}G0&>lk2z+s~639|C0>l_6<Dq=E2![6]4]VB|b.yi)#,X[+_(xVB\"JdZk0$4LE<Me~}k\"JaSf&@?1MUUc9MB?(9t46X\".DM#Uof5ntEj\"axowo?EdP$U:IX>+e~Sd]6X5|}=i~#fo5V/XsJ/wyk<u:TZo5V/XsJ/\"%3eTve&CA@;MI9@$nr\"D4u2}[7@_4R1_>lk2<`HWWE2![6]4]VB|bq_ZC$4iHaw7wokB||~,=i6Xw?r*]i#:n0%VZ)74Hg>>5mx<n>[>]AeEc#G[k|6Mz\"u#[lHF/#d2j)pDh:k2^Mm~JChU|<;QirtSv8[gQ+!9#f>;tmqDBg=/Y&&r|?bPWV~<$lWqpIeg=5lB%5hJv7XBzkVgIJyKO~x6ui5du%hLL>IC[LCM?dw17;%X|[VN+!/e7KSk]*?7u{~VEVf[Zs$KCX$GK?~V+a%of]zyS2(x}+5e}hL6Y>:tV$xN\":+CjehKBA$pS`L/0h[yucT4zQXB?oD:3Yu<,ze8!mrr?P|Azb&#*E$J[O8Ff,2mbD/Xof{&i8S;1paTl?^OB7[~Wr]OhIbMC{{c\"Cu^/.ir>6a%a_~\"96Mpv2_pNvi{}}Nrb>/zJqx96Y%cO66]w^vM5lun3)w@6]`^D|KBI1bG8\"NN_*BETC]M~B+JT~4@YK>vA*:E5U1aAtr19(J>/b+Wi>v_@:P^hIvQ[or)^{a{|cg\"cU@|xjznw)ig6{h#~;&T<2CBo_1*u8qH?w19R{Ihoc1/38II4N0Ixbc00@r]wq!}2Z2MVZNhs,i:Bq`si,=EZD>LRwRX|/g)ig6{h#~)Q3e.)l/`5Gj]^pS%D!G?rC#UcT$~G8GR]x]I&Q9a>j)#@G%gzOl>e7Hu<g2lcEf4~Jl]uoXjOV[2LcKYJFYOVTaB41X(2bVlNn8dDPX?(?}5t.Vkiw5g;;tiWVV&8|b?XSNxA)g}u=Q5Z=.JCSGSM,4<$[+iHiXZCS000{.{vZ=.JCSGSM,Ouf<4T?zgCdS00$C&fYe*0v<;%W8gKi9l,uRc2dJ@(mWF=D6C:,R[xrZR$1]x]I&Q9a>*VZ:ni{qi.o<&N(nWOAQlRE9bGaQJ?7c>=66MCv7bBh|Lb[Dr!{9kJVr!dE^cy)L?7^^Q#=_!5:_ko`;|8{2!R@Q!<>_kg?4Su8UUCo3@UP,`ga+*r<QQCyDKLz9%a_T^1|T;XW:F6)db/O#Nc|YKI2IBf9;lXX^~4zvllZtBf)KO]m\"Y?6x]l@q<1GlZOf5?)7cVmoA7y7sO]^tVRT$;m1e`|7k$a6V)b?(Ef2KL06[zqlw_OeO[pmLgs@,Hac^_%GBRE?hYmV<1P|KT8Ie4WeUPUU3Hooc1DW}>8>GH}N_K.{z||;e{NoWq7K@)8Ng<~nH<V8Nhl%%=$^UWvhl%K!>wPLm?]xV_LRH29NFJ?mK>[%RT{`J?7cQV&EfP)IKJ?8NGl%}h&jLPR`<U(xD8sPqOUtNd0~gwOf<^DB7HKzQ2}#05zvl+BBfw*(xors@hXvM04J7ySs_u]^$#bIJ_2ISfk7nu<tP?bIM0sJSfKkM#;LYV%4Gt&Qv<;%9YYh#|u=\"]e67,G0B2/KP+6{TgeXZSo&IcmQI|9==$/pe_%KP=pByQTj{P|z2eB+Jz;$829VJJq7fH[0?5ReeX9=%5>eHXm%bVe3@CD|g!K*rJ;p0(UO3zYA1Ak`wgcb`I4eSp53G(I4e[5f^ky:aRk4JA3*n@EHc=E$b$!rx+uo~T9X]mXHpE,0,+=qe6MucR!~b[N@x8ui@J247#vXs,h!GQj4~D4!K*IsfvEe[O3zYA1A{3KyZ+6vHn.R9&Mc~gB}}[2,\"`|JaFX6SPS%XIc~NO3t`uk`Ok;+w)2g0EMHdybUSrMDvAP7weaGbOWbEB0LaYq8w3KOpsSRfoKaDC7ZjJxCvfhsUT3Mb0WFfC5bfn4StI1TOgzLXaVtkapfFTl1Tw8KfZgZmTkNWyi6gzuPACdL984gQZ84izn88wR3uwCI45GLAyu";
function Dr1WU5G() {
  var aypc5YE = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Zwc0xy,
    f0jGEvl,
    dFgtAX;
  Zwc0xy = void 0x0, f0jGEvl = [];
  try {
    Zwc0xy = Object, f0jGEvl.push("".__proto__.constructor.name);
  } catch (e) {}
  c2zhts: for (dFgtAX = 0; dFgtAX < aypc5YE.length; dFgtAX++) try {
    var OdYiBR_;
    Zwc0xy = aypc5YE[dFgtAX]();
    for (OdYiBR_ = 0; OdYiBR_ < f0jGEvl.length; OdYiBR_++) if (typeof Zwc0xy[f0jGEvl[OdYiBR_]] === "undefined") continue c2zhts;
    return Zwc0xy;
  } catch (e) {}
  return Zwc0xy || this;
}
Zwc0xy = Dr1WU5G() || {}, f0jGEvl = Zwc0xy.TextDecoder, dFgtAX = Zwc0xy.Uint8Array, OdYiBR_ = Zwc0xy.Buffer, uePGYr3 = Zwc0xy.String || String, WJibBje = Zwc0xy.Array || Array, rm4jvIq = function () {
  var aypc5YE = new WJibBje(0x80),
    Zwc0xy,
    f0jGEvl;
  Zwc0xy = uePGYr3.fromCodePoint || uePGYr3.fromCharCode, f0jGEvl = [];
  return function (dFgtAX) {
    var OdYiBR_, WJibBje, rm4jvIq, usPVFz;
    WJibBje = void 0x0, rm4jvIq = dFgtAX.length, f0jGEvl.length = 0;
    for (usPVFz = 0; usPVFz < rm4jvIq;) {
      WJibBje = dFgtAX[usPVFz++], WJibBje <= 0x7f ? OdYiBR_ = WJibBje : WJibBje <= 0xdf ? OdYiBR_ = (WJibBje & 31) << 6 | dFgtAX[usPVFz++] & 63 : WJibBje <= 0xef ? OdYiBR_ = (WJibBje & 15) << 12 | (dFgtAX[usPVFz++] & 63) << 6 | dFgtAX[usPVFz++] & 63 : uePGYr3.fromCodePoint ? OdYiBR_ = (WJibBje & 7) << 18 | (dFgtAX[usPVFz++] & 63) << 12 | (dFgtAX[usPVFz++] & 63) << 6 | dFgtAX[usPVFz++] & 63 : (OdYiBR_ = 63, usPVFz += 3), f0jGEvl.push(aypc5YE[OdYiBR_] || (aypc5YE[OdYiBR_] = Zwc0xy(OdYiBR_)));
    }
    return f0jGEvl.join("");
  };
}();
function NUhw7tk(aypc5YE) {
  return typeof f0jGEvl !== "undefined" && f0jGEvl ? new f0jGEvl().decode(new dFgtAX(aypc5YE)) : typeof OdYiBR_ !== "undefined" && OdYiBR_ ? OdYiBR_.from(aypc5YE).toString("utf-8") : rm4jvIq(aypc5YE);
}
function PCmcD8Z(Zwc0xy, f0jGEvl, dFgtAX) {
  function OdYiBR_(Zwc0xy) {
    var f0jGEvl = "\"rj~dEoxl1PeTcXaw!+R6,In*FJZL9:]2h8#^VDf@q;s4`U[=SmM<0$b|v.Ky/3iWOu(NQGkB{&YApC>H}7?_5t%z)g",
      OdYiBR_,
      uePGYr3,
      aypc5YE,
      WJibBje,
      rm4jvIq,
      usPVFz,
      GKsgth;
    OdYiBR_ = "" + (Zwc0xy || ""), uePGYr3 = OdYiBR_.length, aypc5YE = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
    for (GKsgth = 0; GKsgth < uePGYr3; GKsgth++) {
      var LJbsDYY = f0jGEvl.indexOf(OdYiBR_[GKsgth]);
      if (LJbsDYY === -1) continue;
      if (usPVFz < 0) {
        usPVFz = LJbsDYY;
      } else {
        usPVFz += LJbsDYY * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
        do {
          aypc5YE.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
        } while (rm4jvIq > 7);
        usPVFz = -1;
      }
    }
    if (usPVFz > -1) {
      aypc5YE.push((WJibBje | usPVFz << rm4jvIq) & 255);
    }
    return NUhw7tk(aypc5YE);
  }
  function uePGYr3(Zwc0xy, f0jGEvl) {
    return OdYiBR_(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
  }
  switch (Zwc0xy) {
    case "CgIw6S_":
      return f0jGEvl * dFgtAX;
  }
}
usPVFz = Object.create(null), GKsgth = void 0x0;
function cqWMD7g(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_ = {}, uePGYr3, WJibBje, rm4jvIq, LJbsDYY) {
  if (!WJibBje) {
    WJibBje = function (Zwc0xy, f0jGEvl) {
      return uePGYr3(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    };
  }
  if (!uePGYr3) {
    uePGYr3 = function (Zwc0xy) {
      var f0jGEvl = "(Bnti%2:u,kd7+HPUlGA*6m0O}wL;Xp@SQ5^F9_aEcs/Yvr&oRbCI{8$#DNM\"Ty!K)x`h3q=41gVJ>f~e.[<jWZ|]z?",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        LJbsDYY,
        TS_9Jg;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, LJbsDYY = -1;
      for (TS_9Jg = 0; TS_9Jg < OdYiBR_; TS_9Jg++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[TS_9Jg]);
        if (Dr1WU5G === -1) continue;
        if (LJbsDYY < 0) {
          LJbsDYY = Dr1WU5G;
        } else {
          LJbsDYY += Dr1WU5G * 91, WJibBje |= LJbsDYY << rm4jvIq, rm4jvIq += (LJbsDYY & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          LJbsDYY = -1;
        }
      }
      if (LJbsDYY > -1) {
        uePGYr3.push((WJibBje | LJbsDYY << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    };
  }
  rm4jvIq = void 0x0, LJbsDYY = {
    Q45V1L: function (Zwc0xy, f0jGEvl) {
      if (!f0jGEvl) {
        f0jGEvl = function (f0jGEvl, dFgtAX) {
          return Zwc0xy(aypc5YE.slice(f0jGEvl, f0jGEvl + dFgtAX));
        };
      }
      if (!Zwc0xy) {
        Zwc0xy = function (Zwc0xy) {
          var f0jGEvl = ";[7kwIdzie=pXCf>%]HcW~O5\"J/:R4s3SQ0qFZnx@`|jy21t*PMlY)UvKG,{^A$9oruT?bV(NmL6_+D#a8BhgE.!<}&",
            dFgtAX,
            OdYiBR_,
            uePGYr3,
            WJibBje,
            rm4jvIq,
            LJbsDYY,
            TS_9Jg;
          dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, LJbsDYY = -1;
          for (TS_9Jg = 0; TS_9Jg < OdYiBR_; TS_9Jg++) {
            var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[TS_9Jg]);
            if (Dr1WU5G === -1) continue;
            if (LJbsDYY < 0) {
              LJbsDYY = Dr1WU5G;
            } else {
              LJbsDYY += Dr1WU5G * 91, WJibBje |= LJbsDYY << rm4jvIq, rm4jvIq += (LJbsDYY & 8191) > 88 ? 13 : 14;
              do {
                uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
              } while (rm4jvIq > 7);
              LJbsDYY = -1;
            }
          }
          if (LJbsDYY > -1) {
            uePGYr3.push((WJibBje | LJbsDYY << rm4jvIq) & 255);
          }
          return NUhw7tk(uePGYr3);
        };
      }
      var [dFgtAX, OdYiBR_] = GKsgth;
      if (!YhY1DPo.client || YhY1DPo.epoch !== OdYiBR_ || !_IDqWjA(dFgtAX)) {
        return;
      }
      clearTimeout(YhY1DPo.timers.get(dFgtAX.id));
      const uePGYr3 = setTimeout(() => {
        function Zwc0xy(Zwc0xy) {
          var f0jGEvl = "@&opJc3ba)j|:^>]WDuxz~qFSw9K$MB+[U=<kYTr7*?\"0!1;mC}Gh2Z{NdQf,Ivg/L(iPs_tX#5.RenE8ly6HVA4O%`",
            dFgtAX,
            OdYiBR_,
            uePGYr3,
            WJibBje,
            rm4jvIq,
            LJbsDYY,
            TS_9Jg;
          dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, LJbsDYY = -1;
          for (TS_9Jg = 0; TS_9Jg < OdYiBR_; TS_9Jg++) {
            var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[TS_9Jg]);
            if (Dr1WU5G === -1) continue;
            if (LJbsDYY < 0) {
              LJbsDYY = Dr1WU5G;
            } else {
              LJbsDYY += Dr1WU5G * 91, WJibBje |= LJbsDYY << rm4jvIq, rm4jvIq += (LJbsDYY & 8191) > 88 ? 13 : 14;
              do {
                uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
              } while (rm4jvIq > 7);
              LJbsDYY = -1;
            }
          }
          if (LJbsDYY > -1) {
            uePGYr3.push((WJibBje | LJbsDYY << rm4jvIq) & 255);
          }
          return NUhw7tk(uePGYr3);
        }
        function f0jGEvl(f0jGEvl, dFgtAX) {
          return Zwc0xy(aypc5YE.slice(f0jGEvl, f0jGEvl + dFgtAX));
        }
        YhY1DPo.timers.delete(dFgtAX.id), EiBR0Hu(dFgtAX.id, OdYiBR_).catch(Zwc0xy => {
          function f0jGEvl(Zwc0xy) {
            var f0jGEvl = "!bvj{w0_>Wig)m%LJ/a9152o^kA;yUH?T*YGn#cFR6epV3E@q}\"~8.MKNOh:X$<tDB(suS,C[l7&|x4]=IQz+ZfP`rd",
              uePGYr3,
              dFgtAX,
              OdYiBR_,
              WJibBje,
              rm4jvIq,
              LJbsDYY,
              TS_9Jg;
            uePGYr3 = "" + (Zwc0xy || ""), dFgtAX = uePGYr3.length, OdYiBR_ = [], WJibBje = 0, rm4jvIq = 0, LJbsDYY = -1;
            for (TS_9Jg = 0; TS_9Jg < dFgtAX; TS_9Jg++) {
              var Dr1WU5G = f0jGEvl.indexOf(uePGYr3[TS_9Jg]);
              if (Dr1WU5G === -1) continue;
              if (LJbsDYY < 0) {
                LJbsDYY = Dr1WU5G;
              } else {
                LJbsDYY += Dr1WU5G * 91, WJibBje |= LJbsDYY << rm4jvIq, rm4jvIq += (LJbsDYY & 8191) > 88 ? 13 : 14;
                do {
                  OdYiBR_.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
                } while (rm4jvIq > 7);
                LJbsDYY = -1;
              }
            }
            if (LJbsDYY > -1) {
              OdYiBR_.push((WJibBje | LJbsDYY << rm4jvIq) & 255);
            }
            return NUhw7tk(OdYiBR_);
          }
          function uePGYr3(Zwc0xy, uePGYr3) {
            return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + uePGYr3));
          }
          console.error("Scheduled command failed:", Zwc0xy.message), RbzDB2N(dFgtAX, OdYiBR_);
        });
      }, Math.min(0x7fffffff, Math.max(1, dFgtAX.exectime - Date.now())));
      uePGYr3.unref?.(), YhY1DPo.timers.set(dFgtAX.id, uePGYr3);
    }
  };
  if (f0jGEvl === "lXCRKDzdsv") {
    GKsgth = [];
  }
  if (f0jGEvl === "GBldd0Szbw") {
    function TS_9Jg() {
      var f0jGEvl = function (...f0jGEvl) {
          GKsgth = f0jGEvl;
          return LJbsDYY[Zwc0xy].apply(this);
        },
        dFgtAX;
      dFgtAX = OdYiBR_[Zwc0xy];
      if (dFgtAX) {
        MMtf8k3(f0jGEvl, dFgtAX);
      }
      return f0jGEvl;
    }
    rm4jvIq = usPVFz[Zwc0xy] || (usPVFz[Zwc0xy] = TS_9Jg());
  } else {
    rm4jvIq = LJbsDYY[Zwc0xy]();
  }
  if (dFgtAX === "yCAAYAk1On") {
    function Dr1WU5G(Zwc0xy) {
      var f0jGEvl = "QF2dJ:s&c*W^VRBLo}.SI1`|Cjh6Ot!z_<3#EP7%{D\"prv5@ZeTa$[x90N]Hmy/Xk>A?iGwfn,qgu=b4(KU8l+YM)~;",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        LJbsDYY,
        TS_9Jg;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, LJbsDYY = -1;
      for (TS_9Jg = 0; TS_9Jg < OdYiBR_; TS_9Jg++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[TS_9Jg]);
        if (Dr1WU5G === -1) continue;
        if (LJbsDYY < 0) {
          LJbsDYY = Dr1WU5G;
        } else {
          LJbsDYY += Dr1WU5G * 91, WJibBje |= LJbsDYY << rm4jvIq, rm4jvIq += (LJbsDYY & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          LJbsDYY = -1;
        }
      }
      if (LJbsDYY > -1) {
        uePGYr3.push((WJibBje | LJbsDYY << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function PCmcD8Z(Zwc0xy, f0jGEvl) {
      return Dr1WU5G(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    return {
      Z7BbJWzaIF: rm4jvIq
    };
  } else {
    return rm4jvIq;
  }
}
function MMtf8k3() {}
const {
    randomUUID: bAf1xj
  } = require("crypto"),
  {
    commands: Y5lB7tj
  } = require("./plugin"),
  {
    getData: eRIeXZ,
    storeData: qmtTQS
  } = require("./db"),
  {
    Baileys: VCZxO6,
    prefix: d3kKS9D,
    toBoolean: jdsasVh
  } = require("./func"),
  {
    smsg: _g7Urh
  } = require("./message"),
  OCBAIw = require("./handler/cmd"),
  vOnr25 = () => {
    return require("../config");
  },
  bsynpQ = "schdlcmd_timers",
  IqtkUhB = PCmcD8Z("CgIw6S_", 7, 86400000),
  NZvEJp = Symbol.for("kord.commandScheduler.v1"),
  YhY1DPo = globalThis[NZvEJp] ||= {
    timers: new Map(),
    queue: Promise.resolve(),
    epoch: 0,
    client: null,
    store: null
  };
function IwMZdkz(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy, dFgtAX) {
      return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
    };
  }
  if (!f0jGEvl) {
    f0jGEvl = function (Zwc0xy) {
      var f0jGEvl = "[FyvP:Rfp*(A`QXO=)ao&NSTZ@4itBzd$\"jc%<bWC;V}G_J~{|ru8>mhU7n5Y?Ek#+IwL9lg]qx1e0M.26/!D,3H^Ks",
        dFgtAX,
        OdYiBR_,
        aypc5YE,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, aypc5YE = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < OdYiBR_; usPVFz++) {
        var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            aypc5YE.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        aypc5YE.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(aypc5YE);
    };
  }
  const OdYiBR_ = YhY1DPo.queue.then(Zwc0xy);
  YhY1DPo.queue = OdYiBR_.catch(() => {});
  return OdYiBR_;
}
function _IDqWjA(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy, dFgtAX) {
      return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
    };
  }
  if (!f0jGEvl) {
    f0jGEvl = function (Zwc0xy) {
      var f0jGEvl = "GkHrN%q(Beb:*ZzyY0,#mCQo[8w^4j?~$5`;+9S{&}s\"1xtv!WfMA/pi)uRX|FV@T>E<_U7aI]gDh2LOKJd.cln6P3=",
        dFgtAX,
        aypc5YE,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz;
      dFgtAX = "" + (Zwc0xy || ""), aypc5YE = dFgtAX.length, OdYiBR_ = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < aypc5YE; usPVFz++) {
        var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            OdYiBR_.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        OdYiBR_.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(OdYiBR_);
    };
  }
  return Zwc0xy && typeof Zwc0xy.id === "string" && typeof Zwc0xy.chat === "string" && typeof Zwc0xy.command === "string" && typeof Zwc0xy.args === "string" && Number.isFinite(Zwc0xy.exectime) && Zwc0xy.raw?.key?.id && Zwc0xy.raw?.message && Zwc0xy.chat === (Zwc0xy.raw.key.remoteJidAlt || Zwc0xy.raw.key.remoteJid);
}
async function hjaBtK() {
  const aypc5YE = await eRIeXZ(bsynpQ);
  return aypc5YE && typeof aypc5YE === "object" && !Array.isArray(aypc5YE) ? aypc5YE : {};
}
function GHooOBf(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy, dFgtAX) {
      return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
    };
  }
  if (!f0jGEvl) {
    f0jGEvl = function (Zwc0xy) {
      var f0jGEvl = "89@K7\"+prn&,qHvtu*jsUgX^mLRbQk<C)]}WY2h[4~cfzx|V6yeM#I%`O3(_ElaG50{w/JNZFP:!A?>D=d1S$.B;Toi",
        dFgtAX,
        aypc5YE,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz;
      dFgtAX = "" + (Zwc0xy || ""), aypc5YE = dFgtAX.length, OdYiBR_ = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < aypc5YE; usPVFz++) {
        var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            OdYiBR_.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        OdYiBR_.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(OdYiBR_);
    };
  }
  return Y5lB7tj.findLast(f0jGEvl => {
    function dFgtAX(f0jGEvl) {
      var dFgtAX = "^n,~}c{i)zOS2\"DJ=7dW_Xo8@fH[]4?#/C!:PjRaZub<T(KhM;N9s6eV`mEI%qBYG+|&r0lFwUL1Q*Apy>tx3k.g5$v",
        OdYiBR_,
        Zwc0xy,
        aypc5YE,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz;
      OdYiBR_ = "" + (f0jGEvl || ""), Zwc0xy = OdYiBR_.length, aypc5YE = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < Zwc0xy; usPVFz++) {
        var GKsgth = dFgtAX.indexOf(OdYiBR_[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            aypc5YE.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        aypc5YE.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(aypc5YE);
    }
    function OdYiBR_(f0jGEvl, OdYiBR_) {
      return dFgtAX(aypc5YE.slice(f0jGEvl, f0jGEvl + OdYiBR_));
    }
    return f0jGEvl.cmd?.split("|").some(f0jGEvl => {
      function dFgtAX(f0jGEvl) {
        var dFgtAX = "I04DuA,VzgKcTd*[6CeR_.($kWf]8/?357=^bU9Qny%vxjs{rtqF)#2E1@JwZX;L\"S+|oGBi&N<}O:!mpMahYl`H>~P",
          OdYiBR_,
          Zwc0xy,
          aypc5YE,
          uePGYr3,
          WJibBje,
          rm4jvIq,
          usPVFz;
        OdYiBR_ = "" + (f0jGEvl || ""), Zwc0xy = OdYiBR_.length, aypc5YE = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
        for (usPVFz = 0; usPVFz < Zwc0xy; usPVFz++) {
          var GKsgth = dFgtAX.indexOf(OdYiBR_[usPVFz]);
          if (GKsgth === -1) continue;
          if (rm4jvIq < 0) {
            rm4jvIq = GKsgth;
          } else {
            rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
            do {
              aypc5YE.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
            } while (WJibBje > 7);
            rm4jvIq = -1;
          }
        }
        if (rm4jvIq > -1) {
          aypc5YE.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
        }
        return NUhw7tk(aypc5YE);
      }
      function OdYiBR_(f0jGEvl, OdYiBR_) {
        return dFgtAX(aypc5YE.slice(f0jGEvl, f0jGEvl + OdYiBR_));
      }
      return f0jGEvl.trim().toLowerCase() === Zwc0xy;
    });
  });
}
function xtqLNX(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  if (!OdYiBR_) {
    OdYiBR_ = function (Zwc0xy, f0jGEvl) {
      return dFgtAX(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    };
  }
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy) {
      var f0jGEvl = "R68q^U%eX>y:?~#i!kaoL<{M9F,(lK.r*/BI=Ox@chb&P1dV3\"p`0Q+m)7AfY}TnZ|]wG24WN;5SJHu_Esgvz$DC[tj",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        GKsgth;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (GKsgth = 0; GKsgth < OdYiBR_; GKsgth++) {
        var aypc5YE = f0jGEvl.indexOf(dFgtAX[GKsgth]);
        if (aypc5YE === -1) continue;
        if (usPVFz < 0) {
          usPVFz = aypc5YE;
        } else {
          usPVFz += aypc5YE * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    };
  }
  const uePGYr3 = GHooOBf(f0jGEvl);
  if (!uePGYr3) {
    return "Unknown command.";
  }
  if (f0jGEvl === "schdlcmd") {
    return "Scheduling another schedule is not supported.";
  }
  if (jdsasVh(uePGYr3.pm) && Zwc0xy.isGroup) {
    return "PM only command.";
  }
  if (jdsasVh(uePGYr3.gc) && !Zwc0xy.isGroup) {
    return "Group only command.";
  }
  if (jdsasVh(uePGYr3.adminOnly) && (!Zwc0xy.isGroup || !Zwc0xy.isAdmin)) {
    function WJibBje(Zwc0xy) {
      var f0jGEvl = "=;Br(ljZ`5#W*in%wh9GPE2&RTM?AoFz~>/6\"+S01mUy,J8aQNI<.HtdpuKv}Y{)Lbcs3!O:|f7@C[qe_xDX$]4V^kg",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        GKsgth;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (GKsgth = 0; GKsgth < OdYiBR_; GKsgth++) {
        var aypc5YE = f0jGEvl.indexOf(dFgtAX[GKsgth]);
        if (aypc5YE === -1) continue;
        if (usPVFz < 0) {
          usPVFz = aypc5YE;
        } else {
          usPVFz += aypc5YE * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function rm4jvIq(Zwc0xy, f0jGEvl) {
      return WJibBje(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    return "Admin only command.";
  }
  if (jdsasVh(uePGYr3.fromMe) && !Zwc0xy.isCreator) {
    function usPVFz(Zwc0xy) {
      var f0jGEvl = "nX,Hv\"]r`t(5p3uoJ+i78E;<QG|:DkAU&B?=mK*zIM)ORb}Vy@Z6W/l0sY_4hTgwC{.P19%[xS#fc!>$d~Ne^L2qjaF",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        GKsgth;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (GKsgth = 0; GKsgth < OdYiBR_; GKsgth++) {
        var aypc5YE = f0jGEvl.indexOf(dFgtAX[GKsgth]);
        if (aypc5YE === -1) continue;
        if (usPVFz < 0) {
          usPVFz = aypc5YE;
        } else {
          usPVFz += aypc5YE * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function GKsgth(Zwc0xy, f0jGEvl) {
      return usPVFz(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    return "Owner only command.";
  }
  return null;
}
const PqEaIjP = Zwc0xy => {
  function f0jGEvl(Zwc0xy) {
    var f0jGEvl = "7(m10rNl~qDXC>.Tpjwfvk^S;V3RhE*uFLO+?s:iyzao|JU/c!#e{HPnt,]QKYA)6W%&`2\"gx5$}dI4_8=9ZGb[B<M@",
      dFgtAX,
      aypc5YE,
      OdYiBR_,
      uePGYr3,
      WJibBje,
      rm4jvIq,
      usPVFz;
    dFgtAX = "" + (Zwc0xy || ""), aypc5YE = dFgtAX.length, OdYiBR_ = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
    for (usPVFz = 0; usPVFz < aypc5YE; usPVFz++) {
      var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
      if (GKsgth === -1) continue;
      if (rm4jvIq < 0) {
        rm4jvIq = GKsgth;
      } else {
        rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
        do {
          OdYiBR_.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
        } while (WJibBje > 7);
        rm4jvIq = -1;
      }
    }
    if (rm4jvIq > -1) {
      OdYiBR_.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
    }
    return NUhw7tk(OdYiBR_);
  }
  function dFgtAX(Zwc0xy, dFgtAX) {
    return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
  }
  return typeof Zwc0xy === "string" ? Zwc0xy.replace(new RegExp(":\\d+(?=@)", ""), "") : "";
};
async function QghduKA(Zwc0xy, f0jGEvl, dFgtAX) {
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy, dFgtAX) {
      return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
    };
  }
  if (!f0jGEvl) {
    f0jGEvl = function (Zwc0xy) {
      var f0jGEvl = "swh{76,qBVXeb$z)dfH}mPT#:I;l[G3%~inSQL*JuY&pkC/5\"K`.|4rgWM(_=+@y8>FN2aRcZA1UEDO?]!^<0tx9ovj",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        aypc5YE,
        WJibBje,
        rm4jvIq,
        usPVFz;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], aypc5YE = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < OdYiBR_; usPVFz++) {
        var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, aypc5YE |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(aypc5YE & 255), aypc5YE >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        uePGYr3.push((aypc5YE | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(uePGYr3);
    };
  }
  if (!Zwc0xy.isGroup) {
    return false;
  }
  const OdYiBR_ = await Zwc0xy.client.groupMetadata(Zwc0xy.chat),
    uePGYr3 = new Set([Zwc0xy.sender, Zwc0xy.lid, Zwc0xy.key.participant, Zwc0xy.key.participantAlt].map(PqEaIjP).filter(Boolean));
  return (OdYiBR_.participants || []).some(Zwc0xy => {
    function f0jGEvl(f0jGEvl) {
      var dFgtAX = "yiqe>%/={!^Z48:Xh0<Wd2]tu9vsz\"a?VYQBFRG_7MCNOK~;mPTA,[|}l(wLg3kSob+.Ux6)&@`$HfcD1jJIn*p#r5E",
        OdYiBR_,
        uePGYr3,
        aypc5YE,
        WJibBje,
        rm4jvIq,
        usPVFz,
        GKsgth;
      OdYiBR_ = "" + (f0jGEvl || ""), uePGYr3 = OdYiBR_.length, aypc5YE = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (GKsgth = 0; GKsgth < uePGYr3; GKsgth++) {
        var LJbsDYY = dFgtAX.indexOf(OdYiBR_[GKsgth]);
        if (LJbsDYY === -1) continue;
        if (usPVFz < 0) {
          usPVFz = LJbsDYY;
        } else {
          usPVFz += LJbsDYY * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            aypc5YE.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        aypc5YE.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(aypc5YE);
    }
    function dFgtAX(Zwc0xy, dFgtAX) {
      return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
    }
    return ["admin", "superadmin"].includes(Zwc0xy.admin) && [Zwc0xy.id, Zwc0xy.jid, Zwc0xy.phoneNumber, Zwc0xy.lid].some(Zwc0xy => {
      return uePGYr3.has(PqEaIjP(Zwc0xy));
    });
  });
}
function i5CubRU() {
  function Zwc0xy(Zwc0xy) {
    var f0jGEvl = "J`D]%PC+{e[Tvqa@bc^f~29?ZQ,r*LKA/d=n:zh_IVGE&#)3!jkot0y;s>URSu|4B$m1\"iW(O6.FgxYMw5Nl<p7HX8}",
      dFgtAX,
      aypc5YE,
      OdYiBR_,
      uePGYr3,
      WJibBje,
      rm4jvIq,
      usPVFz;
    dFgtAX = "" + (Zwc0xy || ""), aypc5YE = dFgtAX.length, OdYiBR_ = [], uePGYr3 = 0, WJibBje = 0, rm4jvIq = -1;
    for (usPVFz = 0; usPVFz < aypc5YE; usPVFz++) {
      var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
      if (GKsgth === -1) continue;
      if (rm4jvIq < 0) {
        rm4jvIq = GKsgth;
      } else {
        rm4jvIq += GKsgth * 91, uePGYr3 |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
        do {
          OdYiBR_.push(uePGYr3 & 255), uePGYr3 >>= 8, WJibBje -= 8;
        } while (WJibBje > 7);
        rm4jvIq = -1;
      }
    }
    if (rm4jvIq > -1) {
      OdYiBR_.push((uePGYr3 | rm4jvIq << WJibBje) & 255);
    }
    return NUhw7tk(OdYiBR_);
  }
  function f0jGEvl(f0jGEvl, dFgtAX) {
    return Zwc0xy(aypc5YE.slice(f0jGEvl, f0jGEvl + dFgtAX));
  }
  YhY1DPo.epoch++, YhY1DPo.client = null;
  for (const dFgtAX of YhY1DPo.timers.values()) clearTimeout(dFgtAX);
  YhY1DPo.timers.clear();
}
function RbzDB2N(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  if (!OdYiBR_) {
    OdYiBR_ = function (Zwc0xy, f0jGEvl) {
      return dFgtAX(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    };
  }
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy) {
      var f0jGEvl = "(6b/Fp825ql73JwP!0TW+:sMn)=HvQ<XN4iZh`~#EIjSVr,;kBCaAf1DytK%x&_Lo[gd\"$@Yz9G]}c?|*uUe.m^>R{O",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        aypc5YE,
        WJibBje,
        rm4jvIq,
        usPVFz;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], aypc5YE = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < OdYiBR_; usPVFz++) {
        var GKsgth = f0jGEvl.indexOf(dFgtAX[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, aypc5YE |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(aypc5YE & 255), aypc5YE >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        uePGYr3.push((aypc5YE | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(uePGYr3);
    };
  }
  if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
    return;
  }
  const uePGYr3 = setTimeout(() => {
    function dFgtAX(dFgtAX) {
      var uePGYr3 = "4][zl#9a6KZidEU=b$7Y)!w0yJ8r<MhA*(?;:gv+W{~Tt@\"PI.km/qxfuV3pn,C|&LRGOoDSQ_B%HX`1se}25N>jFc^",
        Zwc0xy,
        f0jGEvl,
        OdYiBR_,
        aypc5YE,
        WJibBje,
        rm4jvIq,
        usPVFz;
      Zwc0xy = "" + (dFgtAX || ""), f0jGEvl = Zwc0xy.length, OdYiBR_ = [], aypc5YE = 0, WJibBje = 0, rm4jvIq = -1;
      for (usPVFz = 0; usPVFz < f0jGEvl; usPVFz++) {
        var GKsgth = uePGYr3.indexOf(Zwc0xy[usPVFz]);
        if (GKsgth === -1) continue;
        if (rm4jvIq < 0) {
          rm4jvIq = GKsgth;
        } else {
          rm4jvIq += GKsgth * 91, aypc5YE |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
          do {
            OdYiBR_.push(aypc5YE & 255), aypc5YE >>= 8, WJibBje -= 8;
          } while (WJibBje > 7);
          rm4jvIq = -1;
        }
      }
      if (rm4jvIq > -1) {
        OdYiBR_.push((aypc5YE | rm4jvIq << WJibBje) & 255);
      }
      return NUhw7tk(OdYiBR_);
    }
    function uePGYr3(uePGYr3, Zwc0xy) {
      return dFgtAX(aypc5YE.slice(uePGYr3, uePGYr3 + Zwc0xy));
    }
    YhY1DPo.timers.delete(Zwc0xy.id), EiBR0Hu(Zwc0xy.id, f0jGEvl).catch(dFgtAX => {
      function uePGYr3(dFgtAX) {
        var uePGYr3 = "wOMTZyo/QJD,.At6bNSIc}0@5a74lq;iYV[3(<|d?`n81~K{+LE_X\"P^)R9C&!k*:e2F$H=>zG#WmBUs]fjru%pvxhg",
          OdYiBR_,
          Zwc0xy,
          f0jGEvl,
          aypc5YE,
          WJibBje,
          rm4jvIq,
          usPVFz;
        OdYiBR_ = "" + (dFgtAX || ""), Zwc0xy = OdYiBR_.length, f0jGEvl = [], aypc5YE = 0, WJibBje = 0, rm4jvIq = -1;
        for (usPVFz = 0; usPVFz < Zwc0xy; usPVFz++) {
          var GKsgth = uePGYr3.indexOf(OdYiBR_[usPVFz]);
          if (GKsgth === -1) continue;
          if (rm4jvIq < 0) {
            rm4jvIq = GKsgth;
          } else {
            rm4jvIq += GKsgth * 91, aypc5YE |= rm4jvIq << WJibBje, WJibBje += (rm4jvIq & 8191) > 88 ? 13 : 14;
            do {
              f0jGEvl.push(aypc5YE & 255), aypc5YE >>= 8, WJibBje -= 8;
            } while (WJibBje > 7);
            rm4jvIq = -1;
          }
        }
        if (rm4jvIq > -1) {
          f0jGEvl.push((aypc5YE | rm4jvIq << WJibBje) & 255);
        }
        return NUhw7tk(f0jGEvl);
      }
      function OdYiBR_(dFgtAX, OdYiBR_) {
        return uePGYr3(aypc5YE.slice(dFgtAX, dFgtAX + OdYiBR_));
      }
      console.error("Scheduled command retry failed:", dFgtAX.message), RbzDB2N(Zwc0xy, f0jGEvl);
    });
  }, 0x7530);
  uePGYr3.unref?.(), YhY1DPo.timers.set(Zwc0xy.id, uePGYr3);
}
async function EiBR0Hu(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  if (!OdYiBR_) {
    OdYiBR_ = function (Zwc0xy, f0jGEvl) {
      return dFgtAX(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    };
  }
  if (!dFgtAX) {
    dFgtAX = function (Zwc0xy) {
      var f0jGEvl = "qT~:,.o#42FtW9Cl%Be8m^_Sx<5Lz/>[Ev}&`KY1)N0nrbsjuZ?|iHX6pAdfRy!ckI37\"w]+$J(VM;={*UgOaDQhGP@",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    };
  }
  if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
    return;
  }
  const uePGYr3 = YhY1DPo.client,
    WJibBje = await IwMZdkz(async () => {
      return (await hjaBtK())[Zwc0xy];
    });
  if (!_IDqWjA(WJibBje)) {
    return;
  }
  if (WJibBje.exectime > Date.now()) {
    function rm4jvIq(Zwc0xy) {
      var f0jGEvl = "/e<9|!=VHZ{mhUX,Lz.2DoMET?J4GS5u*iasFYyp01[cA`Qg:nO&tj(^+%~lKkWb\"w};$)rf#RxN8PB7>@C]3dq_vI6",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function usPVFz(Zwc0xy, f0jGEvl) {
      return rm4jvIq(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    return GKsgth = [WJibBje, f0jGEvl], new cqWMD7g("Q45V1L", "qxddNP7JyQ", "yCAAYAk1On").Z7BbJWzaIF;
  }
  const {
      proto: LJbsDYY
    } = await VCZxO6(),
    TS_9Jg = LJbsDYY.WebMessageInfo.fromObject({
      ...WJibBje.raw,
      messageTimestamp: WJibBje.raw.messageTimestamp ?? Math.floor((Number.isFinite(WJibBje.setAt) ? WJibBje.setAt : WJibBje.exectime) / 1000)
    });
  TS_9Jg.key = {
    ...WJibBje.raw.key
  };
  const Dr1WU5G = await _g7Urh(uePGYr3, TS_9Jg, YhY1DPo.store);
  if (!Dr1WU5G || Dr1WU5G.chat !== WJibBje.chat || Dr1WU5G.sender !== WJibBje.setBy) {
    throw new Error("Scheduled message identity could not be restored");
  }
  Dr1WU5G.isAdmin = await QghduKA(Dr1WU5G);
  const PCmcD8Z = xtqLNX(Dr1WU5G, WJibBje.command),
    MMtf8k3 = (await eRIeXZ("banned")) || [],
    bAf1xj = Dr1WU5G.isGroup && jdsasVh(vOnr25().DISABLE_GRP) || !Dr1WU5G.isGroup && jdsasVh(vOnr25().DISABLE_PM);
  if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
    return;
  }
  const IqtkUhB = await IwMZdkz(async () => {
    function dFgtAX(dFgtAX) {
      var OdYiBR_ = "RCn6gZloj%#}Y50eHP^.]W{B,)sK7u*Ima;kQ_(3GFyiNf[|h&$bU!\"</q9?>8EV=wLScTMxz4tAv@OXp+d1rD:J`2~",
        uePGYr3,
        Zwc0xy,
        f0jGEvl,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      uePGYr3 = "" + (dFgtAX || ""), Zwc0xy = uePGYr3.length, f0jGEvl = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < Zwc0xy; LJbsDYY++) {
        var Dr1WU5G = OdYiBR_.indexOf(uePGYr3[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            f0jGEvl.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        f0jGEvl.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(f0jGEvl);
    }
    function OdYiBR_(OdYiBR_, uePGYr3) {
      return dFgtAX(aypc5YE.slice(OdYiBR_, OdYiBR_ + uePGYr3));
    }
    if (!YhY1DPo.client || YhY1DPo.epoch !== f0jGEvl) {
      return false;
    }
    const uePGYr3 = await hjaBtK();
    if (!uePGYr3[Zwc0xy]) {
      return false;
    }
    delete uePGYr3[Zwc0xy], await qmtTQS(bsynpQ, uePGYr3);
    return true;
  });
  if (!IqtkUhB) {
    return;
  }
  if (PCmcD8Z) {
    return Dr1WU5G.send("Scheduled " + WJibBje.command + " cancelled: " + PCmcD8Z);
  }
  if (bAf1xj || Array.isArray(MMtf8k3) && MMtf8k3.includes(Dr1WU5G.sender)) {
    return;
  }
  Dr1WU5G.body = "" + WJibBje.command + (WJibBje.args ? " " + WJibBje.args : ""), Dr1WU5G.text = WJibBje.args, Dr1WU5G.command = "" + (d3kKS9D || "") + WJibBje.command, await OCBAIw.handle(Dr1WU5G, uePGYr3, YhY1DPo.store, false, d3kKS9D || "", Y5lB7tj);
}
async function wZICoQN(Zwc0xy, f0jGEvl) {
  function dFgtAX(Zwc0xy) {
    var f0jGEvl = "tI?Y/ze^JP=!vX~yn,)3x\"sdgH8K#CUi&{q(A>M[LBmc.49]|lbNVRQ7+<k:Tp$W*Z605%@r`;oh_fEFDaw1S2jG}uO",
      dFgtAX,
      OdYiBR_,
      uePGYr3,
      WJibBje,
      rm4jvIq,
      usPVFz,
      LJbsDYY;
    dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
    for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
      var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
      if (Dr1WU5G === -1) continue;
      if (usPVFz < 0) {
        usPVFz = Dr1WU5G;
      } else {
        usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
        do {
          uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
        } while (rm4jvIq > 7);
        usPVFz = -1;
      }
    }
    if (usPVFz > -1) {
      uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
    }
    return NUhw7tk(uePGYr3);
  }
  function OdYiBR_(Zwc0xy, f0jGEvl) {
    return dFgtAX(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
  }
  i5CubRU(), YhY1DPo.client = Zwc0xy, YhY1DPo.store = f0jGEvl;
  const uePGYr3 = YhY1DPo.epoch,
    WJibBje = await IwMZdkz(hjaBtK);
  let rm4jvIq = 0;
  for (const usPVFz of Object.values(WJibBje)) if (_IDqWjA(usPVFz)) {
    function LJbsDYY(Zwc0xy) {
      var f0jGEvl = "c[(92mQe|iSUI;/,1Ptol!5W^Tpjdh~AJb@.s=ZVRGK\"])H4<F?aw>yxY{7`}+%L*CkB&$un36fMXz8#0Eg_qODNv:r",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function Dr1WU5G(Zwc0xy, f0jGEvl) {
      return LJbsDYY(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    GKsgth = [usPVFz, uePGYr3], cqWMD7g("Q45V1L", "qxddNP7JyQ", "yCAAYAk1On").Z7BbJWzaIF;
  } else {
    rm4jvIq++;
  }
  if (rm4jvIq) {
    function PCmcD8Z(Zwc0xy) {
      var f0jGEvl = "ar.lT5_*E7]Bh0I$)[gZn6Mpdm`w<A8{?tzK=X&yYc!/;2G\"JW>N}O:~Hok^ieuq+,v@(RVCQjxfSD4bF#sL9P3|1U%",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function MMtf8k3(Zwc0xy, f0jGEvl) {
      return PCmcD8Z(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    console.warn("Scheduler: skipped " + rm4jvIq + " legacy records without a recoverable command/context");
  }
}
async function px8GS2(Zwc0xy, f0jGEvl, dFgtAX, OdYiBR_) {
  try {
    function uePGYr3(Zwc0xy) {
      var f0jGEvl = "%eE)*6wq2cxt/Ph?jfi1WCmRg>O}Q9JYNb\"^4<.5:+DUr(&dMuyHT$LK`#{SX]|=7ps80GIVa;oBzv_,kln@~[AZ!F3",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function WJibBje(Zwc0xy, f0jGEvl) {
      return uePGYr3(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    const rm4jvIq = String(f0jGEvl || "").trim();
    if (!rm4jvIq) {
      function usPVFz(Zwc0xy) {
        var f0jGEvl = "\"xjY8~4piHIfZO+D]gezc2`<Q&K=^}1|$mb!d/SLo*U):;t(FWJ?r>ukBl9@hGv_ANy%Ta#M.RP3CV507{,w6Xn[qsE",
          dFgtAX,
          OdYiBR_,
          uePGYr3,
          WJibBje,
          rm4jvIq,
          usPVFz,
          LJbsDYY;
        dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
        for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
          var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
          if (Dr1WU5G === -1) continue;
          if (usPVFz < 0) {
            usPVFz = Dr1WU5G;
          } else {
            usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
            do {
              uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
            } while (rm4jvIq > 7);
            usPVFz = -1;
          }
        }
        if (usPVFz > -1) {
          uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
        }
        return NUhw7tk(uePGYr3);
      }
      function LJbsDYY(Zwc0xy, f0jGEvl) {
        return usPVFz(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
      }
      return Zwc0xy.send("Usage: " + dFgtAX + " 20m ping\n" + dFgtAX + " list\n" + dFgtAX + " cancel <id>");
    }
    if (new RegExp("^list$", "i").test(rm4jvIq)) {
      function Dr1WU5G(Zwc0xy) {
        var f0jGEvl = "5\"^Ocs;Yb@%gzS!vyH?+QxAI~:)q8G>C6,N/79Dk30Xitn`{w|T1a$B*eJM}LlRp_fF2hZ=]Pj4<u[oVUrK(#Em.&dW",
          dFgtAX,
          OdYiBR_,
          uePGYr3,
          WJibBje,
          rm4jvIq,
          usPVFz,
          LJbsDYY;
        dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
        for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
          var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
          if (Dr1WU5G === -1) continue;
          if (usPVFz < 0) {
            usPVFz = Dr1WU5G;
          } else {
            usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
            do {
              uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
            } while (rm4jvIq > 7);
            usPVFz = -1;
          }
        }
        if (usPVFz > -1) {
          uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
        }
        return NUhw7tk(uePGYr3);
      }
      function PCmcD8Z(Zwc0xy, f0jGEvl) {
        return Dr1WU5G(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
      }
      const MMtf8k3 = await IwMZdkz(hjaBtK),
        Y5lB7tj = Object.values(MMtf8k3).filter(f0jGEvl => {
          function dFgtAX(f0jGEvl) {
            var dFgtAX = "\"]+XHgd<iJeEf[;9uV#4|2YA&jQ6>c18`w.pBrtSy_7qonb}5zZNT:~vkK,m3)@^(LlDGM=/*?0!F$OxI{%UCWsPaRh",
              OdYiBR_,
              Zwc0xy,
              uePGYr3,
              WJibBje,
              rm4jvIq,
              usPVFz,
              LJbsDYY;
            OdYiBR_ = "" + (f0jGEvl || ""), Zwc0xy = OdYiBR_.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
            for (LJbsDYY = 0; LJbsDYY < Zwc0xy; LJbsDYY++) {
              var Dr1WU5G = dFgtAX.indexOf(OdYiBR_[LJbsDYY]);
              if (Dr1WU5G === -1) continue;
              if (usPVFz < 0) {
                usPVFz = Dr1WU5G;
              } else {
                usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
                do {
                  uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
                } while (rm4jvIq > 7);
                usPVFz = -1;
              }
            }
            if (usPVFz > -1) {
              uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
            }
            return NUhw7tk(uePGYr3);
          }
          function OdYiBR_(f0jGEvl, OdYiBR_) {
            return dFgtAX(aypc5YE.slice(f0jGEvl, f0jGEvl + OdYiBR_));
          }
          return _IDqWjA(f0jGEvl) && f0jGEvl.chat === Zwc0xy.chat && (Zwc0xy.isCreator || f0jGEvl.setBy === Zwc0xy.sender);
        });
      return Zwc0xy.send(Y5lB7tj.length ? Y5lB7tj.map(Zwc0xy => {
        function f0jGEvl(Zwc0xy) {
          var f0jGEvl = "kePlV%O<LNid}|:xC4UT~j,Y!Z=`9Fq[D\"m$Qp.cy860EAsWuMS?Gv;w{hb&^K7fH2(Bo)z]#rgI1/t*X35+_>nR@Ja",
            dFgtAX,
            OdYiBR_,
            uePGYr3,
            WJibBje,
            rm4jvIq,
            usPVFz,
            LJbsDYY;
          dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
          for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
            var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
            if (Dr1WU5G === -1) continue;
            if (usPVFz < 0) {
              usPVFz = Dr1WU5G;
            } else {
              usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
              do {
                uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
              } while (rm4jvIq > 7);
              usPVFz = -1;
            }
          }
          if (usPVFz > -1) {
            uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
          }
          return NUhw7tk(uePGYr3);
        }
        function dFgtAX(Zwc0xy, dFgtAX) {
          return f0jGEvl(aypc5YE.slice(Zwc0xy, Zwc0xy + dFgtAX));
        }
        return "" + Zwc0xy.id + ": " + Zwc0xy.command + (Zwc0xy.args ? " " + Zwc0xy.args : "") + "\n" + new Date(Zwc0xy.exectime).toISOString();
      }).join("\n\n") : "No scheduled commands here.");
    }
    const eRIeXZ = rm4jvIq.match(new RegExp("^cancel\\s+(\\S+)$", "i"));
    if (eRIeXZ) {
      function d3kKS9D(Zwc0xy) {
        var f0jGEvl = "70mX#h8&G=NTLjb}o,UB%\"aPRQe)>?gJZ;iqn4A/wF2z:l*c(<^`Vy9C@dIs6v.xu_{p1YS[$WrMt5|HOEf]kD3+~!K",
          dFgtAX,
          OdYiBR_,
          uePGYr3,
          WJibBje,
          rm4jvIq,
          usPVFz,
          LJbsDYY;
        dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
        for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
          var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
          if (Dr1WU5G === -1) continue;
          if (usPVFz < 0) {
            usPVFz = Dr1WU5G;
          } else {
            usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
            do {
              uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
            } while (rm4jvIq > 7);
            usPVFz = -1;
          }
        }
        if (usPVFz > -1) {
          uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
        }
        return NUhw7tk(uePGYr3);
      }
      function jdsasVh(Zwc0xy, f0jGEvl) {
        return d3kKS9D(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
      }
      const _g7Urh = await IwMZdkz(async () => {
        function f0jGEvl(f0jGEvl) {
          var dFgtAX = "KZX&3jWt7ainS09V(r.]?k[>JLN/BHOf8q{h+Apwgdm`%,1$P<Ee_Ql2:u~@GYo!T*=)v;M45ysx^I|6DbR}zcFUC#\"",
            OdYiBR_,
            uePGYr3,
            Zwc0xy,
            WJibBje,
            rm4jvIq,
            usPVFz,
            LJbsDYY;
          OdYiBR_ = "" + (f0jGEvl || ""), uePGYr3 = OdYiBR_.length, Zwc0xy = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
          for (LJbsDYY = 0; LJbsDYY < uePGYr3; LJbsDYY++) {
            var Dr1WU5G = dFgtAX.indexOf(OdYiBR_[LJbsDYY]);
            if (Dr1WU5G === -1) continue;
            if (usPVFz < 0) {
              usPVFz = Dr1WU5G;
            } else {
              usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
              do {
                Zwc0xy.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
              } while (rm4jvIq > 7);
              usPVFz = -1;
            }
          }
          if (usPVFz > -1) {
            Zwc0xy.push((WJibBje | usPVFz << rm4jvIq) & 255);
          }
          return NUhw7tk(Zwc0xy);
        }
        function dFgtAX(dFgtAX, OdYiBR_) {
          return f0jGEvl(aypc5YE.slice(dFgtAX, dFgtAX + OdYiBR_));
        }
        const OdYiBR_ = await hjaBtK(),
          uePGYr3 = OdYiBR_[eRIeXZ[1]];
        if (!_IDqWjA(uePGYr3) || uePGYr3.chat !== Zwc0xy.chat || !Zwc0xy.isCreator && uePGYr3.setBy !== Zwc0xy.sender) {
          return false;
        }
        delete OdYiBR_[uePGYr3.id], await qmtTQS(bsynpQ, OdYiBR_), clearTimeout(YhY1DPo.timers.get(uePGYr3.id)), YhY1DPo.timers.delete(uePGYr3.id);
        return true;
      });
      return Zwc0xy.send(_g7Urh ? "Schedule cancelled." : "Schedule not found.");
    }
    const OCBAIw = rm4jvIq.match(new RegExp("^(\\d+)(s|m|hr|h|d|w)\\s+(\\S+)(?:\\s+([\\s\\S]*))?$", "i"));
    if (!OCBAIw) {
      function vOnr25(Zwc0xy) {
        var f0jGEvl = "4|L65R\"vTd@fpt#{elsu}$!3zhV&bg+mUx%M1;^/INHPo)DFaik,yEC=8Q?W_[`Oc<0JG>:BjrZ(7q2]Sw~XnAYK.*9",
          dFgtAX,
          OdYiBR_,
          uePGYr3,
          WJibBje,
          rm4jvIq,
          usPVFz,
          LJbsDYY;
        dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
        for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
          var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
          if (Dr1WU5G === -1) continue;
          if (usPVFz < 0) {
            usPVFz = Dr1WU5G;
          } else {
            usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
            do {
              uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
            } while (rm4jvIq > 7);
            usPVFz = -1;
          }
        }
        if (usPVFz > -1) {
          uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
        }
        return NUhw7tk(uePGYr3);
      }
      function NZvEJp(Zwc0xy, f0jGEvl) {
        return vOnr25(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
      }
      return Zwc0xy.send("Usage: " + dFgtAX + " 20m ping (units: s, m, h, hr, d, w)");
    }
    const GHooOBf = Number(OCBAIw[1]) * {
      s: 1000,
      m: 0xea60,
      h: 3600000,
      hr: 3600000,
      d: 86400000,
      w: 0x240c8400
    }[OCBAIw[2].toLowerCase()];
    if (!Number.isSafeInteger(GHooOBf) || GHooOBf <= 0 || GHooOBf > IqtkUhB) {
      return Zwc0xy.send("Schedule time must be greater than zero and no more than 7 days.");
    }
    const PqEaIjP = OCBAIw[3].toLowerCase();
    Zwc0xy.isAdmin = await QghduKA(Zwc0xy);
    const i5CubRU = xtqLNX(Zwc0xy, PqEaIjP);
    if (i5CubRU) {
      function RbzDB2N(Zwc0xy) {
        var f0jGEvl = "rft3yOk<NgWaDhzm~8QCw`U&Zs2Rxqp{_}GbI]A^P1T4cK>$oFY+(9*5u0)=Xj|MLn@V6?il7S%d:EH/v!B;#e\"[.J,",
          dFgtAX,
          OdYiBR_,
          uePGYr3,
          WJibBje,
          rm4jvIq,
          usPVFz,
          LJbsDYY;
        dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
        for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
          var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
          if (Dr1WU5G === -1) continue;
          if (usPVFz < 0) {
            usPVFz = Dr1WU5G;
          } else {
            usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
            do {
              uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
            } while (rm4jvIq > 7);
            usPVFz = -1;
          }
        }
        if (usPVFz > -1) {
          uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
        }
        return NUhw7tk(uePGYr3);
      }
      function EiBR0Hu(Zwc0xy, f0jGEvl) {
        return RbzDB2N(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
      }
      return Zwc0xy.send(i5CubRU);
    }
    const {
        proto: wZICoQN
      } = await VCZxO6(),
      px8GS2 = wZICoQN.WebMessageInfo.toObject(wZICoQN.WebMessageInfo.fromObject(Zwc0xy.data), {
        bytes: String,
        longs: String
      });
    px8GS2.key = {
      ...Zwc0xy.data.key
    };
    const hLErnT = {
      id: bAf1xj(),
      chat: Zwc0xy.chat,
      setBy: Zwc0xy.sender,
      setAt: Date.now(),
      command: PqEaIjP,
      args: OCBAIw[4] || "",
      exectime: Date.now() + GHooOBf,
      raw: px8GS2
    };
    if (!_IDqWjA(hLErnT)) {
      throw new Error("Message context could not be saved");
    }
    await IwMZdkz(async () => {
      const Zwc0xy = await hjaBtK();
      Zwc0xy[hLErnT.id] = hLErnT, await qmtTQS(bsynpQ, Zwc0xy);
    }), YhY1DPo.store = OdYiBR_ || YhY1DPo.store, GKsgth = [hLErnT, YhY1DPo.epoch], new cqWMD7g("Q45V1L", "qxddNP7JyQ", "yCAAYAk1On").Z7BbJWzaIF;
    return Zwc0xy.send("\u2713 " + PqEaIjP + " scheduled for " + OCBAIw[1] + OCBAIw[2] + "\nID: " + hLErnT.id);
  } catch (error) {
    function QH2nCNN(Zwc0xy) {
      var f0jGEvl = "Z]!7>|yNPAX`6Un4~,Wm$dt.I3D@oHkv\"S(G^1Mrc92z0uO{5;}8=E#i+TF*eqC_Jx):f&wp/?sRb[V%ahKjlBLgQY<",
        dFgtAX,
        OdYiBR_,
        uePGYr3,
        WJibBje,
        rm4jvIq,
        usPVFz,
        LJbsDYY;
      dFgtAX = "" + (Zwc0xy || ""), OdYiBR_ = dFgtAX.length, uePGYr3 = [], WJibBje = 0, rm4jvIq = 0, usPVFz = -1;
      for (LJbsDYY = 0; LJbsDYY < OdYiBR_; LJbsDYY++) {
        var Dr1WU5G = f0jGEvl.indexOf(dFgtAX[LJbsDYY]);
        if (Dr1WU5G === -1) continue;
        if (usPVFz < 0) {
          usPVFz = Dr1WU5G;
        } else {
          usPVFz += Dr1WU5G * 91, WJibBje |= usPVFz << rm4jvIq, rm4jvIq += (usPVFz & 8191) > 88 ? 13 : 14;
          do {
            uePGYr3.push(WJibBje & 255), WJibBje >>= 8, rm4jvIq -= 8;
          } while (rm4jvIq > 7);
          usPVFz = -1;
        }
      }
      if (usPVFz > -1) {
        uePGYr3.push((WJibBje | usPVFz << rm4jvIq) & 255);
      }
      return NUhw7tk(uePGYr3);
    }
    function _SMPHC(Zwc0xy, f0jGEvl) {
      return QH2nCNN(aypc5YE.slice(Zwc0xy, Zwc0xy + f0jGEvl));
    }
    console.error("Schedule error:", error.message);
    return Zwc0xy.send("Unable to save the schedule. Please try again.");
  }
}
function izn_Fv7() {
  izn_Fv7 = function () {};
}
module.exports = {
  scheduleCommand: px8GS2,
  startScheduler: wZICoQN,
  stopScheduler: i5CubRU
};