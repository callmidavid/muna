var YXtdF0m, mjGREf6, irNgMz, E39Cldf, pkIJnC, AiiW6D1, beGFk9W, CmQ16j;
const UVx0gDb = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0xb, 0xa7, 0x4, 0x9, 0x133, 0x137, 0x10, 0x14f, 0x11e, 0x13, 0x127, 0x163, 0x17a, 0xf, 0x5, 0xa, 0x14, "id", "@", 0x4cb, 0x12, 0x1b, 0x1a, 0x4d3, 0x72, 0x17];
function Qc4Mp3(YXtdF0m) {
  var mjGREf6 = ")^.;sGno(C3@STzuB0?`AI,fh56W4O9dYbkN+:cEm$xyagP}<KXtV=Z{\"vq[%JH>j/eF2iRQr8Dw7]U#_&~|L1pl!M*",
    irNgMz,
    E39Cldf,
    pkIJnC,
    AiiW6D1,
    beGFk9W,
    CmQ16j,
    Qc4Mp3;
  irNgMz = "" + (YXtdF0m || ""), E39Cldf = irNgMz.length, pkIJnC = [], AiiW6D1 = 0, beGFk9W = 0, CmQ16j = -1;
  for (Qc4Mp3 = 0; Qc4Mp3 < E39Cldf; Qc4Mp3++) {
    var l2PKCn = mjGREf6.indexOf(irNgMz[Qc4Mp3]);
    if (l2PKCn === -1) continue;
    if (CmQ16j < 0) {
      CmQ16j = l2PKCn;
    } else {
      CmQ16j += l2PKCn * 91, AiiW6D1 |= CmQ16j << beGFk9W, beGFk9W += (CmQ16j & 8191) > 88 ? 13 : 14;
      do {
        pkIJnC.push(AiiW6D1 & 255), AiiW6D1 >>= 8, beGFk9W -= 8;
      } while (beGFk9W > 7);
      CmQ16j = -1;
    }
  }
  if (CmQ16j > -1) {
    pkIJnC.push((AiiW6D1 | CmQ16j << beGFk9W) & 255);
  }
  return oW1AP1T(pkIJnC);
}
function l2PKCn(mjGREf6, irNgMz) {
  return Qc4Mp3(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
}
YXtdF0m = "u{\"97XSZmXouZRY+ccl+Do1x9p>sLeUBqgVQ]iHUJ>yo)KQZqL\"\"QpSG]s\"Kl.Rqm]odXWaXg3KqvK\"WuqS=c^b1tmFhPG&9Shz!dBe5hPTX+<l%G@yyY8bUP9@0{bM+&]CmP6w(WUhV[0o0:d5#qjNETP,hG54miz>><3ZZ^1|]59ErjT^4>V\"}_XgU==rEh[^p>,38srG$gi]iF6kj<:R&r]~RtM[%g^hTFYoay,)2;B7+|u8n]j/mbBXV{!,)6x#D,P/@yYnf&%9;v|rlg+0[.<#2L~rRK}sNc3LRRm^p&jDYXnC$RThllfhR99=&0FHhfwimCEPBVgFllfhR99=&0FHhfZ0r4paQ4w[A/=5L0{=SiryXRul|X/PRV}d_jDYXn=HAP/p/dtKFunoh{O\"\"vTz64FW]Lo_&,n~9#uQCys1I&,3k2mVm+)S7)n1t|WOMeyu0>g#4rQas^~!gu}{$10ezwua5$[SFT#(s9WHr0,@7d?he~5JJ^:BDCaa*E(RG.`4`lHp3N0a3TvzAv3{.u^$+F6ibD>M=]kE?`*buLf5@/\"4]Zqx9JX\"2*B@X6GZu^2jc$O2.QA^&>%m+*sq0c[V]BdM+UOT@kE:e(C7SilF/~ipJf_G}7C22ilbDt`l!F3xp&`l?&zX>;fHul;7;T`MeZ8@$_B<@*J\"gF2o4]aP+=O6,%P57wXco+w<Dz4R^P.Ne7U|&1aA\"si<@*JlJh#nL%gA\"Bi$^IKzRPvnLCPd\"w_n^P._$GXn:)5bD>SXzc3=A&6z6O,h2n}TaNw00=)(aqB23p;r#aS7uD>L9&{=ZZbI%eJZLfOOh,Q~U1mtFJj%W7$8n)?4*!2<(]DIstbwx2OuN}sN{]RG6=hf?_ZZgV0~sp4Gqxs]oZEe+v5yU<FhXLK+;H<!~AIVZ@D:w7CboudL=4pPiDY@luOm]pq8m6]r.,kDz}UO}:o8RFuj!ya~4aYiN<3/4d5>~sp}2Py@61(XV/9n3OiNMkz.J{XiG8}Q}bvw+07w`V=dyf>BvXyW_e3?:}~v*y>uli&:[v\"o/@;jgEua44ri#7/(`+u+cY/tVEHn58xiy@erNV2k@rS%w4vyV>8THnj()ytiX7dj_u]V!|;$>jZ`JvhsmNFcq0g~S*l&dvh:7#5Pv0fSeCdFArZGs7~(m=%6sjZMzvhsmNFcq0g~S}c?I\"Mp>S;Kc6<,B\"_G_K!6gB7^CG5ztB>*ES0L~2cN=(>?/nu{GCvB*iGP:S|^HFl)2v6$|kiu{;vG5yvny>S;Kc6<,B88SMzVB>|k{J.89783((A4X+663$ISwS|^/AfLhhG1~{:D>gQq/nu{JF]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfBc7d60}OBd7dj_u]V!|;$>jZ`JvhsmNFcq0g~S}c|;$>jZ`JvhsmP`Vh=%$d*5i/4q#sQZQnT,f~vnuJNF5q0g[S}c|;$>jZ`JvhsmNFcq0g~S}c|;$>t&6@fCu{GCvB*iUw4|?H!\"x9e;C\"|kZhh663$ISwS?H{\"~i|X/dEb/nu{GCvB*ipAnQ9HQ!XdZtC\"|kiQxnn$,n/nu{GCvB*i%PGqp*^CldZtC\"|k,EBCw/nu{GCvB*ik+,uA*KCN)5vX$|k1@R{CyM?CL$}YR*UjEF%([*_@R(>T}5@)UgT^/nu{JF]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfw=KdG%;n]Am8Hsqsi@eexfBc7d60A<7<zUBr;{r%mWb`4),bM@o^EMU_Th}UBrU$%(@**QztWrFh9DrNVRk)P#jfhC*/t{w~t*zh],aMCmk%g>&igFaBL/LyP%6{r@Xe~Pdv2+]y_E`o7HefaM#$mFY\"RFiw0HV^9bDX0CjcxeMzSsvKNgqSMZFB5RQW0JNkMd2e9zEp3N5WaLcQVFiBLGD4CyonnuWVX9bjWPo6LfuZPWxpvPtrZp2MH3yFCvGjzZFqNFxEd47ZLfgFnuZoxcZWPkImgq7QfHLVqmykSUn0czgz6";
function jULFHqu() {
  var YXtdF0m = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    mjGREf6,
    irNgMz,
    E39Cldf;
  mjGREf6 = void 0x0, irNgMz = [];
  try {
    mjGREf6 = Object, irNgMz.push("".__proto__.constructor.name);
  } catch (e) {}
  sGuGVi: for (E39Cldf = 0; E39Cldf < YXtdF0m.length; E39Cldf++) try {
    var pkIJnC;
    mjGREf6 = YXtdF0m[E39Cldf]();
    for (pkIJnC = 0; pkIJnC < irNgMz.length; pkIJnC++) if (typeof mjGREf6[irNgMz[pkIJnC]] === "undefined") continue sGuGVi;
    return mjGREf6;
  } catch (e) {}
  return mjGREf6 || this;
}
mjGREf6 = jULFHqu() || {}, irNgMz = mjGREf6.TextDecoder, E39Cldf = mjGREf6.Uint8Array, pkIJnC = mjGREf6.Buffer, AiiW6D1 = mjGREf6.String || String, beGFk9W = mjGREf6.Array || Array, CmQ16j = function () {
  var YXtdF0m = new beGFk9W(0x80),
    mjGREf6,
    irNgMz;
  mjGREf6 = AiiW6D1.fromCodePoint || AiiW6D1.fromCharCode, irNgMz = [];
  return function (E39Cldf) {
    var pkIJnC, beGFk9W, CmQ16j, Qc4Mp3;
    beGFk9W = void 0x0, CmQ16j = E39Cldf.length, irNgMz.length = 0;
    for (Qc4Mp3 = 0; Qc4Mp3 < CmQ16j;) {
      beGFk9W = E39Cldf[Qc4Mp3++], beGFk9W <= 0x7f ? pkIJnC = beGFk9W : beGFk9W <= 0xdf ? pkIJnC = (beGFk9W & 0x1f) << 6 | E39Cldf[Qc4Mp3++] & 63 : beGFk9W <= 0xef ? pkIJnC = (beGFk9W & 15) << 12 | (E39Cldf[Qc4Mp3++] & 63) << 6 | E39Cldf[Qc4Mp3++] & 63 : AiiW6D1.fromCodePoint ? pkIJnC = (beGFk9W & 7) << 18 | (E39Cldf[Qc4Mp3++] & 63) << 12 | (E39Cldf[Qc4Mp3++] & 63) << 6 | E39Cldf[Qc4Mp3++] & 63 : (pkIJnC = 63, Qc4Mp3 += 0x3), irNgMz.push(YXtdF0m[pkIJnC] || (YXtdF0m[pkIJnC] = mjGREf6(pkIJnC)));
    }
    return irNgMz.join("");
  };
}();
function oW1AP1T(YXtdF0m) {
  return typeof irNgMz !== "undefined" && irNgMz ? new irNgMz().decode(new E39Cldf(YXtdF0m)) : typeof pkIJnC !== "undefined" && pkIJnC ? pkIJnC.from(YXtdF0m).toString("utf-8") : CmQ16j(YXtdF0m);
}
function hYOzAD() {}
function ZQ_XGpp() {}
const L1Ce_nR = require("chalk"),
  s7EN8Yb = () => {
    return require("../../config");
  },
  {
    toBoolean: cJJyfa,
    lidToJid: PTdnA6P
  } = require("../func"),
  bQ5JMx = async (mjGREf6, irNgMz, E39Cldf = {}) => {
    function pkIJnC(mjGREf6) {
      var irNgMz = "+zPhS!rixj|A4lo^5@gq?vZ([/nd`TsBea%<8IMKNO~{}mX9,fU6RQ;#u)_cp10$]LYy3GC7k2=tb>:FV\"DEJ*&WHw.",
        E39Cldf,
        pkIJnC,
        AiiW6D1,
        beGFk9W,
        CmQ16j,
        Qc4Mp3,
        l2PKCn;
      E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
      for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
        var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
        if (jULFHqu === -1) continue;
        if (Qc4Mp3 < 0) {
          Qc4Mp3 = jULFHqu;
        } else {
          Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
          do {
            AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
          } while (CmQ16j > 7);
          Qc4Mp3 = -1;
        }
      }
      if (Qc4Mp3 > -1) {
        AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
      }
      return oW1AP1T(AiiW6D1);
    }
    function AiiW6D1(mjGREf6, irNgMz) {
      return pkIJnC(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
    }
    const beGFk9W = s7EN8Yb().ANTIDELETE;
    if (!beGFk9W) {
      return;
    }
    const CmQ16j = irNgMz.key.remoteJid,
      Qc4Mp3 = irNgMz.message.protocolMessage.key.id,
      l2PKCn = E39Cldf.store;
    await l2PKCn.bind(mjGREf6.ev);
    if (CmQ16j === "status@broadcast") {
      return;
    }
    try {
      function jULFHqu(mjGREf6) {
        var irNgMz = "t)]ulfL,G[h\"V7CRJZXI(F$mro+*@P3B!WyAc:i.g2{;j|YUsvn4=b<qzpD6KT1a0HeEN?&~w89S^}/Qd_x#`>5OM%k",
          E39Cldf,
          pkIJnC,
          AiiW6D1,
          beGFk9W,
          CmQ16j,
          Qc4Mp3,
          l2PKCn;
        E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
        for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
          var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
          if (jULFHqu === -1) continue;
          if (Qc4Mp3 < 0) {
            Qc4Mp3 = jULFHqu;
          } else {
            Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
            do {
              AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
            } while (CmQ16j > 7);
            Qc4Mp3 = -1;
          }
        }
        if (Qc4Mp3 > -1) {
          AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
        }
        return oW1AP1T(AiiW6D1);
      }
      function ZQ_XGpp(mjGREf6, irNgMz) {
        return jULFHqu(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
      }
      const cJJyfa = await l2PKCn.findMsg(Qc4Mp3);
      if (!cJJyfa || !cJJyfa.message) {
        return;
      }
      const PTdnA6P = mjGREf6.decodeJid(cJJyfa.key.participantPn ? cJJyfa.key.participantPn : cJJyfa.participant ? cJJyfa.participant : irNgMz.key.participantPn ? irNgMz.key.participantPn : irNgMz.message.protocolMessage.key.participant || cJJyfa.key.remoteJid),
        bQ5JMx = mjGREf6.decodeJid(irNgMz.key.participantPn ? irNgMz.key.participantPn : irNgMz.participant || irNgMz.message.protocolMessage.key.participant || cJJyfa.key.remoteJid),
        GyQZ8uK = PTdnA6P;
      let _jquQw = [];
      if (beGFk9W === "p" || beGFk9W === "on") {
        function C44gNsR(mjGREf6) {
          var irNgMz = "Su(9]mes5X!GU}OA8p<7a|`:4fq%F[#bMCn>Id,=coTYH@+r/).JV{\"Q3~60^Zh*PW$&L1xv_zy2tD;k?gwNBjlEiRK",
            E39Cldf,
            pkIJnC,
            AiiW6D1,
            beGFk9W,
            CmQ16j,
            Qc4Mp3,
            l2PKCn;
          E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
          for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
            var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
            if (jULFHqu === -1) continue;
            if (Qc4Mp3 < 0) {
              Qc4Mp3 = jULFHqu;
            } else {
              Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
              do {
                AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
              } while (CmQ16j > 7);
              Qc4Mp3 = -1;
            }
          }
          if (Qc4Mp3 > -1) {
            AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
          }
          return oW1AP1T(AiiW6D1);
        }
        function MJwwiF(mjGREf6, irNgMz) {
          return C44gNsR(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
        }
        _jquQw = ["" + s7EN8Yb().OWNER_NUMBER + "@s.whatsapp.net"];
      } else {
        function zgDSD8(mjGREf6) {
          var irNgMz = "V=}u7HEO3Gx6_!eKq*ms>jv&<R\"%$kA#|L{CXB?S4/^8o1(rtbl,i0IgD];YayWZ@Q~2Pcw:+)T.zh`p5J[9NUdnFMf",
            E39Cldf,
            pkIJnC,
            AiiW6D1,
            beGFk9W,
            CmQ16j,
            Qc4Mp3,
            l2PKCn;
          E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
          for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
            var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
            if (jULFHqu === -1) continue;
            if (Qc4Mp3 < 0) {
              Qc4Mp3 = jULFHqu;
            } else {
              Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
              do {
                AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
              } while (CmQ16j > 7);
              Qc4Mp3 = -1;
            }
          }
          if (Qc4Mp3 > -1) {
            AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
          }
          return oW1AP1T(AiiW6D1);
        }
        function MJcpOxk(mjGREf6, irNgMz) {
          return zgDSD8(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
        }
        if (beGFk9W === "g" || beGFk9W === "chat") {
          _jquQw = [CmQ16j];
        } else {
          function xCGwp18(mjGREf6) {
            var irNgMz = "7>i_zd@Uc)]`8g46&lS03Zm*Ho+/Cx.#e2LAW,\"BV{fOQ%9Gp1I^sJw:?q<M;ya!vYD}Ehr(uNt[P|nb=kjF5R~KXT$",
              E39Cldf,
              pkIJnC,
              AiiW6D1,
              beGFk9W,
              CmQ16j,
              Qc4Mp3,
              l2PKCn;
            E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
            for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
              var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
              if (jULFHqu === -1) continue;
              if (Qc4Mp3 < 0) {
                Qc4Mp3 = jULFHqu;
              } else {
                Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                do {
                  AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                } while (CmQ16j > 7);
                Qc4Mp3 = -1;
              }
            }
            if (Qc4Mp3 > -1) {
              AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
            }
            return oW1AP1T(AiiW6D1);
          }
          function pgbEo7(mjGREf6, irNgMz) {
            return xCGwp18(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
          }
          if (beGFk9W === "off") {
            return;
          } else {
            function m6Nttl() {
              var irNgMz, E39Cldf, pkIJnC;
              function AiiW6D1(irNgMz) {
                var E39Cldf = "=|0ZzA7#^hv<MaD%/$b\"k61Oli@!3>J.+Kj(}dqtE&fTG*5gS]He2X9ULo8[wC`p;NVm{PBY?nRu,4QIs:~rWxF_yc)",
                  pkIJnC,
                  AiiW6D1,
                  beGFk9W,
                  mjGREf6,
                  CmQ16j,
                  Qc4Mp3,
                  l2PKCn;
                pkIJnC = "" + (irNgMz || ""), AiiW6D1 = pkIJnC.length, beGFk9W = [], mjGREf6 = 0, CmQ16j = 0, Qc4Mp3 = -1;
                for (l2PKCn = 0; l2PKCn < AiiW6D1; l2PKCn++) {
                  var jULFHqu = E39Cldf.indexOf(pkIJnC[l2PKCn]);
                  if (jULFHqu === -1) continue;
                  if (Qc4Mp3 < 0) {
                    Qc4Mp3 = jULFHqu;
                  } else {
                    Qc4Mp3 += jULFHqu * 91, mjGREf6 |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                    do {
                      beGFk9W.push(mjGREf6 & 255), mjGREf6 >>= 8, CmQ16j -= 8;
                    } while (CmQ16j > 7);
                    Qc4Mp3 = -1;
                  }
                }
                if (Qc4Mp3 > -1) {
                  beGFk9W.push((mjGREf6 | Qc4Mp3 << CmQ16j) & 255);
                }
                return oW1AP1T(beGFk9W);
              }
              function beGFk9W(irNgMz, E39Cldf) {
                return AiiW6D1(YXtdF0m.slice(irNgMz, irNgMz + E39Cldf));
              }
              irNgMz = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", E39Cldf = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", pkIJnC = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", irNgMz.match(E39Cldf + pkIJnC);
            }
            if (beGFk9W) {
              function PHD9kWt(mjGREf6) {
                var irNgMz = "4)WM(7S0pq`]rXsc!^;&lUyO3vAuV[@J~9gHe%Q6*zjbTZ:Y<x}5w.2hDL>fB={iE8?t,nNIo\"P#F|dKaR_km/1+G$C",
                  E39Cldf,
                  pkIJnC,
                  AiiW6D1,
                  beGFk9W,
                  CmQ16j,
                  Qc4Mp3,
                  l2PKCn;
                E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
                for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
                  var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
                  if (jULFHqu === -1) continue;
                  if (Qc4Mp3 < 0) {
                    Qc4Mp3 = jULFHqu;
                  } else {
                    Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                    do {
                      AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                    } while (CmQ16j > 7);
                    Qc4Mp3 = -1;
                  }
                }
                if (Qc4Mp3 > -1) {
                  AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
                }
                return oW1AP1T(AiiW6D1);
              }
              function sBECuYx(mjGREf6, irNgMz) {
                return PHD9kWt(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
              }
              const FqASsK2 = Array.isArray(beGFk9W) ? beGFk9W : [beGFk9W];
              _jquQw = FqASsK2.map(mjGREf6 => {
                function irNgMz(mjGREf6) {
                  var irNgMz = "hlS/NUvV&^)<u~kQo\"yAI,nFa_bmfWZ[;t`+s$*GL4OCXR:%2>qp|{6HT3xrdEY8jDc9!]MJ(.B}e#7zPw=0K1@?gi5",
                    E39Cldf,
                    pkIJnC,
                    AiiW6D1,
                    beGFk9W,
                    CmQ16j,
                    Qc4Mp3,
                    l2PKCn;
                  E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
                  for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
                    var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
                    if (jULFHqu === -1) continue;
                    if (Qc4Mp3 < 0) {
                      Qc4Mp3 = jULFHqu;
                    } else {
                      Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                      do {
                        AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                      } while (CmQ16j > 7);
                      Qc4Mp3 = -1;
                    }
                  }
                  if (Qc4Mp3 > -1) {
                    AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
                  }
                  return oW1AP1T(AiiW6D1);
                }
                function E39Cldf(mjGREf6, E39Cldf) {
                  return irNgMz(YXtdF0m.slice(mjGREf6, mjGREf6 + E39Cldf));
                }
                if (typeof mjGREf6 === "string" && mjGREf6.includes("@")) {
                  return mjGREf6;
                } else {
                  function pkIJnC(mjGREf6) {
                    var irNgMz = "N@58t+#lzwH6oBf2X)qpRas^UY0A1V;}cT7KI9WPvJ,u:/S<g`i{|LOkZ$~]M!3dbm?%F[ChjQ=.r>x_4e\"E*nD&yG(",
                      E39Cldf,
                      pkIJnC,
                      AiiW6D1,
                      beGFk9W,
                      CmQ16j,
                      Qc4Mp3,
                      l2PKCn;
                    E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
                    for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
                      var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
                      if (jULFHqu === -1) continue;
                      if (Qc4Mp3 < 0) {
                        Qc4Mp3 = jULFHqu;
                      } else {
                        Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                        do {
                          AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                        } while (CmQ16j > 7);
                        Qc4Mp3 = -1;
                      }
                    }
                    if (Qc4Mp3 > -1) {
                      AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
                    }
                    return oW1AP1T(AiiW6D1);
                  }
                  function AiiW6D1(mjGREf6, irNgMz) {
                    return pkIJnC(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
                  }
                  return "" + mjGREf6 + "@s.whatsapp.net";
                }
              });
            } else {
              return;
            }
          }
        }
      }
      const YpSO16A = {
        key: {
          fromMe: !0x1,
          participant: "0@s.whatsapp.net",
          remoteJid: "status@broadcast",
          id: Qc4Mp3
        },
        message: {
          conversation: "*ANTIDELETE DETECTED*"
        }
      };
      for (const xcYhfm9 of _jquQw) {
        function dsW3wgy(mjGREf6) {
          var irNgMz = "_<@6jh/\"]}5K(lGD&my:BAeH=3XLo~k02d[R>q1U+u!4fwc9*i.navOF{JrZs`M,z8^IN;SPpEV$7Y#txW)?C%|TQbg",
            E39Cldf,
            pkIJnC,
            AiiW6D1,
            beGFk9W,
            CmQ16j,
            Qc4Mp3,
            l2PKCn;
          E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
          for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
            var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
            if (jULFHqu === -1) continue;
            if (Qc4Mp3 < 0) {
              Qc4Mp3 = jULFHqu;
            } else {
              Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
              do {
                AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
              } while (CmQ16j > 7);
              Qc4Mp3 = -1;
            }
          }
          if (Qc4Mp3 > -1) {
            AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
          }
          return oW1AP1T(AiiW6D1);
        }
        function nHU9u9(mjGREf6, irNgMz) {
          return dsW3wgy(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
        }
        const kaTWdw = await mjGREf6.sendMessage(xcYhfm9, {
          forward: cJJyfa
        }, {
          quoted: YpSO16A
        });
        if (kaTWdw) {
          function D9YPZp6(mjGREf6) {
            var irNgMz = ">dkc)7fq0rTt/gsUi^R%*3J5}~@ZmhzMNYvb[lX;y4p6jC2Pex+1F_{`8KAw9LHaBWO:]S!VD\"$|?<&=Q(,GIEu#.on",
              E39Cldf,
              pkIJnC,
              AiiW6D1,
              beGFk9W,
              CmQ16j,
              Qc4Mp3,
              l2PKCn;
            E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
            for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
              var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
              if (jULFHqu === -1) continue;
              if (Qc4Mp3 < 0) {
                Qc4Mp3 = jULFHqu;
              } else {
                Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                do {
                  AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                } while (CmQ16j > 7);
                Qc4Mp3 = -1;
              }
            }
            if (Qc4Mp3 > -1) {
              AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
            }
            return oW1AP1T(AiiW6D1);
          }
          function BY0tB9e(mjGREf6, irNgMz) {
            return D9YPZp6(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
          }
          let FUmL3j = "Private Chat";
          if (CmQ16j.endsWith("@g.us")) {
            try {
              function aJn05oT(mjGREf6) {
                var irNgMz = "x5mfT_0(>2cAMw.[EbpV8Rnq/;\"*3iYayk@zZ)`PF{J&IgKNQoWvXrtCO9j%4h7eU:1=D|~#+s!l]?^uB6dHGLS,$<}",
                  E39Cldf,
                  pkIJnC,
                  AiiW6D1,
                  beGFk9W,
                  CmQ16j,
                  Qc4Mp3,
                  l2PKCn;
                E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
                for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
                  var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
                  if (jULFHqu === -1) continue;
                  if (Qc4Mp3 < 0) {
                    Qc4Mp3 = jULFHqu;
                  } else {
                    Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                    do {
                      AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                    } while (CmQ16j > 7);
                    Qc4Mp3 = -1;
                  }
                }
                if (Qc4Mp3 > -1) {
                  AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
                }
                return oW1AP1T(AiiW6D1);
              }
              function f2ILiNW(mjGREf6, irNgMz) {
                return aJn05oT(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
              }
              const Kud6nw = await mjGREf6.groupMetadata(CmQ16j);
              FUmL3j = Kud6nw.subject;
            } catch (e) {
              function oOl4vi(mjGREf6) {
                var irNgMz = "HCU/xJoRvPs@~zB+n4luGw$<Fc![mO):tW^,h*9Q8TN\"abYd7g_M]`}S0y?r&Kfq{3pZ26DI|(ji=%AVXEL.k15#e>;",
                  E39Cldf,
                  pkIJnC,
                  AiiW6D1,
                  beGFk9W,
                  CmQ16j,
                  Qc4Mp3,
                  l2PKCn;
                E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
                for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
                  var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
                  if (jULFHqu === -1) continue;
                  if (Qc4Mp3 < 0) {
                    Qc4Mp3 = jULFHqu;
                  } else {
                    Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
                    do {
                      AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
                    } while (CmQ16j > 7);
                    Qc4Mp3 = -1;
                  }
                }
                if (Qc4Mp3 > -1) {
                  AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
                }
                return oW1AP1T(AiiW6D1);
              }
              function MPXiOT(mjGREf6, irNgMz) {
                return oOl4vi(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
              }
              FUmL3j = CmQ16j.split("@")[0];
            }
          }
          const fmuAKOQ = [GyQZ8uK, bQ5JMx].filter((mjGREf6, irNgMz, E39Cldf) => {
              function pkIJnC(mjGREf6) {
                var E39Cldf = "WJYG&~nCR#S`D.{0@7)kOrd\"(cL$u^yV5bUHKel!vf:_sT?Zj49Xp;Nw}PEa%>mM32|A[</,=iIB*ozh]x6F8t1+gqQ",
                  pkIJnC,
                  AiiW6D1,
                  beGFk9W,
                  CmQ16j,
                  Qc4Mp3,
                  l2PKCn,
                  jULFHqu;
                pkIJnC = "" + (mjGREf6 || ""), AiiW6D1 = pkIJnC.length, beGFk9W = [], CmQ16j = 0, Qc4Mp3 = 0, l2PKCn = -1;
                for (jULFHqu = 0; jULFHqu < AiiW6D1; jULFHqu++) {
                  var ZQ_XGpp = E39Cldf.indexOf(pkIJnC[jULFHqu]);
                  if (ZQ_XGpp === -1) continue;
                  if (l2PKCn < 0) {
                    l2PKCn = ZQ_XGpp;
                  } else {
                    l2PKCn += ZQ_XGpp * 91, CmQ16j |= l2PKCn << Qc4Mp3, Qc4Mp3 += (l2PKCn & 8191) > 88 ? 13 : 14;
                    do {
                      beGFk9W.push(CmQ16j & 255), CmQ16j >>= 8, Qc4Mp3 -= 8;
                    } while (Qc4Mp3 > 7);
                    l2PKCn = -1;
                  }
                }
                if (l2PKCn > -1) {
                  beGFk9W.push((CmQ16j | l2PKCn << Qc4Mp3) & 255);
                }
                return oW1AP1T(beGFk9W);
              }
              function AiiW6D1(mjGREf6, irNgMz) {
                return pkIJnC(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
              }
              return E39Cldf.indexOf(mjGREf6) === irNgMz;
            }),
            d4Dlbb = xcYhfm9 === CmQ16j,
            _Rl1Dax = d4Dlbb ? "```\n┌─────❖\n│ DELETED MESSAGE\n└┬────❖\n │▸ Sender    : @" + GyQZ8uK.split("@")[0] + "\n │▸ Deleted by: @" + bQ5JMx.split("@")[0] + "  \n │▸ Time      : " + new Date().toLocaleTimeString() + "\n └─────────────────────┈\n```" : "```\n┌─────────❖\n│ DELETION LOG  \n└┬────────❖\n │▸ Timestamp : " + new Date().toLocaleString() + "\n │▸ Sender    : @" + GyQZ8uK?.split("@")[0] + "\n │▸ Chat      : " + FUmL3j + "\n │▸ Deleted by: @" + bQ5JMx?.split("@")[0] + "\n │▸ Group chat: " + (CmQ16j.endsWith("@g.us") ? "Yes" : "No") + "\n └───────────────────────────┈\n```";
          await mjGREf6.sendMessage(xcYhfm9, {
            text: _Rl1Dax,
            mentions: fmuAKOQ
          }, {
            quoted: kaTWdw
          });
        }
      }
    } catch (e) {
      function Ym87KHx(mjGREf6) {
        var irNgMz = "~|E^+:r1MkJbqdD,nBfOP7ezjI3YS]vV><)l!$H0%6m{u\"4_.?G*/W;@&yTRX=L2[#ogCFisN}(ahtU8wc9A`KQ5xpZ",
          E39Cldf,
          pkIJnC,
          AiiW6D1,
          beGFk9W,
          CmQ16j,
          Qc4Mp3,
          l2PKCn;
        E39Cldf = "" + (mjGREf6 || ""), pkIJnC = E39Cldf.length, AiiW6D1 = [], beGFk9W = 0, CmQ16j = 0, Qc4Mp3 = -1;
        for (l2PKCn = 0; l2PKCn < pkIJnC; l2PKCn++) {
          var jULFHqu = irNgMz.indexOf(E39Cldf[l2PKCn]);
          if (jULFHqu === -1) continue;
          if (Qc4Mp3 < 0) {
            Qc4Mp3 = jULFHqu;
          } else {
            Qc4Mp3 += jULFHqu * 91, beGFk9W |= Qc4Mp3 << CmQ16j, CmQ16j += (Qc4Mp3 & 8191) > 88 ? 13 : 14;
            do {
              AiiW6D1.push(beGFk9W & 255), beGFk9W >>= 8, CmQ16j -= 8;
            } while (CmQ16j > 7);
            Qc4Mp3 = -1;
          }
        }
        if (Qc4Mp3 > -1) {
          AiiW6D1.push((beGFk9W | Qc4Mp3 << CmQ16j) & 255);
        }
        return oW1AP1T(AiiW6D1);
      }
      function dZlPFy(mjGREf6, irNgMz) {
        return Ym87KHx(YXtdF0m.slice(mjGREf6, mjGREf6 + irNgMz));
      }
      console.error(L1Ce_nR.red("Antidelete error: " + (e?.message || e)));
    }
  };
function ONkbszT() {
  ONkbszT = function () {};
}
module.exports = {
  antidelete: bQ5JMx
};