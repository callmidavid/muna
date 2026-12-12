var _O2l7c, GxX6L_u, J6j3GiF, Gl0SFR, H4kbpS, GuAi6X, xvTZmMN, soWOYp;
const qvk8BW = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", !0x1, 0x5, !0x0, 0x149, 0xf, 0xa, 0x1d7, "\"", 0x9, 0x21e, "#", "=", 0x10, 0x10c, "\n", "g", 0x3c2, 0xb, 0x4, void 0x0, 0x4d4, 0x555, ",", 0x6f1, 0x6e4, 0x1f, 0x12];
function QMiAQPP(_O2l7c) {
  var GxX6L_u = "BAWpoTS5;qI3d]@<+[O:0#RLfNEkJ*ij97?^}1hKtnxbY`>2CgH|~{y6VuM8XzwmaD%\"lFc$er&UsP)/.!Q_4=(GZ,v",
    J6j3GiF,
    Gl0SFR,
    H4kbpS,
    GuAi6X,
    xvTZmMN,
    soWOYp,
    QMiAQPP;
  J6j3GiF = "" + (_O2l7c || ""), Gl0SFR = J6j3GiF.length, H4kbpS = [], GuAi6X = 0, xvTZmMN = 0, soWOYp = -1;
  for (QMiAQPP = 0; QMiAQPP < Gl0SFR; QMiAQPP++) {
    var B_OCljc = GxX6L_u.indexOf(J6j3GiF[QMiAQPP]);
    if (B_OCljc === -1) continue;
    if (soWOYp < 0) {
      soWOYp = B_OCljc;
    } else {
      soWOYp += B_OCljc * 91, GuAi6X |= soWOYp << xvTZmMN, xvTZmMN += (soWOYp & 8191) > 88 ? 13 : 14;
      do {
        H4kbpS.push(GuAi6X & 255), GuAi6X >>= 8, xvTZmMN -= 8;
      } while (xvTZmMN > 7);
      soWOYp = -1;
    }
  }
  if (soWOYp > -1) {
    H4kbpS.push((GuAi6X | soWOYp << xvTZmMN) & 255);
  }
  return VjguGW4(H4kbpS);
}
function B_OCljc(GxX6L_u, J6j3GiF) {
  return QMiAQPP(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
}
_O2l7c = "*rGunJj6[3Y<$L+i;++Ppi@.o:\"]:&:Q&oi^lkZOa,<NzTAu7U(Sm}`w^xFJoY(+%X\"H.uj+y4^RetdtV^%&?k5?NBRUwCWnBf[Vs5KkhHRT\"aEwM&E?y,_\"tf[Fx!pOTow1WFX[mu@2!Dg(XviR+_xqupq\"39f/qcH2czb>1|e29jjQ4<Kq!|z!5fD+1#z$55J5%BzUXfEMrj8|@a}Ko*Rj+V6VG[n1$ppl^a@kP,l/C,|fi_4T&T*jyqs(?C}}OwSyW(?OG!/h1[i#LqWxb+MGl|\"eZgv+EAA34IHCr[)4k4Xe2MrT$Ei5L##k<(uXq[MSi]lDq$M`ZR=#6A~yP>wQ,|^u!]AgR}mp1_C+DC[Orh`VCGE,:dVFw{B%,]h2]zI6QP4Q4W]T9msj+X?ECGjBaL>ec`t^,s@+?u@IYo1,g^uqL[Y$?J6VA|&l}>89cT_l</VX**V&opLU8+Qa<8nz2165<qq=]hD/f8W0>t9Fe>;HFAAqXtbXIJ7pUOK%0ziXdB_W!_Tkq2<=OKZR0bdd;dh#Wm5kp}||;u2^s3O!.f[8wvQ&thLT%fyn8GVj3#x5l?f8VaEQuDc4L]R|Q0>?OabR&X0^ho[,9D#Kts?%q$uN<O4XMMcW8)@&T>$]|3^)^euT;HN>;D98Q9;c3p,+agY2_<q7bx6o}^4_p.J#1mB)xfs`P~nBw4Z1nY|fp,wVS+?w3@fIqL{a4\"sNS%rxZR7aA?D16oUh$IjO2egmE2T~J&|GjIww2e_<W^ezg;`Td^e}d8nq=Jupe=j=D^7hfk1+&Zv14~Btgw:)x>0ab?YML0#jCnS:aCv<8)],03HhjAld/>QB\"2v14~e~yKi.LtQBZ2+,F(8]09i.I0RBC&i,03&+|niU5#_<qOn8S;bm}yT,8kq2<}6YJzg<g@bMn#>Rv]^c9&QA#^dvTiXdBs;(?/~*ur?4Q2t(Cq$)BwT*D<]QHM$iZ|kj6!gH2?~71*!U_JyVq\"^gmkd|kFd<sF;;h[{0>ms$z2JRX2&*{A8Nwq85z0uYWNUn#R8}yIaO$6y(9Y>HUi8$GxFLLXa/5?l,~aOY+N;(,aLG00>*>M{T00]pN6Bg:WU),Wv/CZ[$qYMJ6vjZ[$IKE*4Kpi)WJ6+e*D%@VQ/G0x:!J_gPsHLk{]&}J!f/hx#?0O`^:d,d]PwW?,gOpD.*dU;OIt=nV[E#/N,jUtlaZT0+poLF9GJ4`b86P63{]80[$HfIV!=]9>Ldz`B1xZ@SVYZ_aCC!@?=zF3rD5;m?D.<k=$Bn,CXY4)/|t:03rAd;T]xvk3PCjZ/6([f3K$:$8E1Te@X8FT5sK_NFk=Xg?r]<5=wVw7eqmD0^_B*1R!8@d~l7Lh*@R%J!d5O1ZRGbHYP8j6qj?N33K!{bJFANSW)oVVkhJz.o&TP8?Q7XA%.A{|Zmn3.%]Q&o3W_*Q]hT(Rh:0({bWhG8M!6b]w]ZVR(B*{]U<eCb*}U^V89@\"X+imOSP55u/VCoEJ;zgm*T?SeQB*1R!8YOfm:$Whg0,p7\"I>4+XPKo/IdV^9/jxO4=[QCT.v.R,{I)CZ#km8%r#!n`bPP@6;sug0p.<s{In;ycu<gTu,*o_n:,g&Nc}nJo_n:,gplykI*%6C=deGHZ,@c/v3:dUu7!myC0/dcaXnC`x1SzBdt%5d4,|T!gI7bNykp(9eh!KX$i)+}gmfDG$Mn`u,>qRj@!CW8fq*nIt4{!7GeRU[<]O!xXOKPx%2]y?kwkXvlQK5`d!(Z?A{o0u4yDzUHd7`\"1okn\"8!:.O=bQA`PmY.A<,bL!zgyO/@ud[OKK{UrDz6lpIwetGN!Ozaa7j`^i;[{y^gvpW`oOGn)Y$0gsX{/3(0tW5Eb`2}C3lg^!aCtD6vz%0{<Z(GoN>T]Qn~x;\"pEam(jrOO>*<.q2lJiS5_5nK[ul}Pb.K:5>k>ijP!9i^:8bX6)1k>ijP!9i^:?k<H<K6IDMx*dijHPb:u0X%Alm0@*<dPE_9i^:?k<H<Ki:B^)`i*<.q2lJiOd|s48*^0A:BO<\"9HP9}I[]Unop_pM`t_9{4[:YDuO$W]>E]IPC+}NM%.ST@X3BIlleVDnia6CyhsJNOYFhLVVKlDVxPzpUGK0gpoHi6dl8RxLMYwC6FGrszShg9zu4KugN8gtzjBfqimsRinebGJg4Edy2RbZ436cfRY1g2CPjY4QNBd5NxBoZntwHsFu9A29GivyDlCgfBhsalFG361uN";
function idheMo() {
  var _O2l7c = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    GxX6L_u,
    J6j3GiF,
    Gl0SFR;
  GxX6L_u = void 0x0, J6j3GiF = [];
  try {
    GxX6L_u = Object, J6j3GiF.push("".__proto__.constructor.name);
  } catch (e) {}
  pOzkDLY: for (Gl0SFR = 0; Gl0SFR < _O2l7c.length; Gl0SFR++) try {
    var H4kbpS;
    GxX6L_u = _O2l7c[Gl0SFR]();
    for (H4kbpS = 0; H4kbpS < J6j3GiF.length; H4kbpS++) if (typeof GxX6L_u[J6j3GiF[H4kbpS]] === "undefined") continue pOzkDLY;
    return GxX6L_u;
  } catch (e) {}
  return GxX6L_u || this;
}
GxX6L_u = idheMo() || {}, J6j3GiF = GxX6L_u.TextDecoder, Gl0SFR = GxX6L_u.Uint8Array, H4kbpS = GxX6L_u.Buffer, GuAi6X = GxX6L_u.String || String, xvTZmMN = GxX6L_u.Array || Array, soWOYp = function () {
  var _O2l7c = new xvTZmMN(0x80),
    GxX6L_u,
    J6j3GiF;
  GxX6L_u = GuAi6X.fromCodePoint || GuAi6X.fromCharCode, J6j3GiF = [];
  return function (Gl0SFR) {
    var H4kbpS, xvTZmMN, soWOYp, QMiAQPP;
    xvTZmMN = void 0x0, soWOYp = Gl0SFR.length, J6j3GiF.length = 0;
    for (QMiAQPP = 0; QMiAQPP < soWOYp;) {
      xvTZmMN = Gl0SFR[QMiAQPP++], xvTZmMN <= 0x7f ? H4kbpS = xvTZmMN : xvTZmMN <= 0xdf ? H4kbpS = (xvTZmMN & 31) << 6 | Gl0SFR[QMiAQPP++] & 63 : xvTZmMN <= 0xef ? H4kbpS = (xvTZmMN & 15) << 12 | (Gl0SFR[QMiAQPP++] & 63) << 6 | Gl0SFR[QMiAQPP++] & 63 : GuAi6X.fromCodePoint ? H4kbpS = (xvTZmMN & 7) << 18 | (Gl0SFR[QMiAQPP++] & 63) << 12 | (Gl0SFR[QMiAQPP++] & 63) << 6 | Gl0SFR[QMiAQPP++] & 63 : (H4kbpS = 63, QMiAQPP += 0x3), J6j3GiF.push(_O2l7c[H4kbpS] || (_O2l7c[H4kbpS] = GxX6L_u(H4kbpS)));
    }
    return J6j3GiF.join("");
  };
}();
function VjguGW4(_O2l7c) {
  return typeof J6j3GiF !== "undefined" && J6j3GiF ? new J6j3GiF().decode(new Gl0SFR(_O2l7c)) : typeof H4kbpS !== "undefined" && H4kbpS ? H4kbpS.from(_O2l7c).toString("utf-8") : soWOYp(_O2l7c);
}
function frlVR3A() {}
function OroY0Gx() {}
const ZVUPBZ = async (GxX6L_u, J6j3GiF, Gl0SFR = {}) => {
    function H4kbpS(GxX6L_u) {
      var J6j3GiF = "!Y?daI$,c<V{j&)*l0mJ(f>pZiqLHTMSB1/9|uwxkAn[z~X]h\"tO76#C=.E^b@Pe2g}`Q;8+NUFR%yG_DW4sK5ov:3r",
        Gl0SFR,
        H4kbpS,
        GuAi6X,
        xvTZmMN,
        soWOYp,
        QMiAQPP,
        B_OCljc;
      Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
      for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
        var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
        if (idheMo === -1) continue;
        if (QMiAQPP < 0) {
          QMiAQPP = idheMo;
        } else {
          QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
          do {
            GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
          } while (soWOYp > 7);
          QMiAQPP = -1;
        }
      }
      if (QMiAQPP > -1) {
        GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
      }
      return VjguGW4(GuAi6X);
    }
    function GuAi6X(GxX6L_u, J6j3GiF) {
      return H4kbpS(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
    }
    const xvTZmMN = require("fs/promises"),
      soWOYp = require("path"),
      {
        remove: QMiAQPP = false,
        create: B_OCljc = true
      } = Gl0SFR,
      idheMo = soWOYp.join(__dirname, "../config.env");
    let OroY0Gx = "",
      ZVUPBZ = false;
    try {
      function OgOuob(GxX6L_u) {
        var J6j3GiF = "Eoyj@egxri,+Rm5HSXu_=\"7NW&wVYIl3zO#sq~.A<0}|t^[(>)TCPfpD8$96Zd/UBFaK;kG]*h?4v%`b!Ln{:Q1c2MJ",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          B_OCljc;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
          var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
          if (idheMo === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = idheMo;
          } else {
            QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function bzJC6W(GxX6L_u, J6j3GiF) {
        return OgOuob(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      OroY0Gx = await xvTZmMN.readFile(idheMo, "utf8"), ZVUPBZ = true;
    } catch (err) {
      function XkW_52B(GxX6L_u) {
        var J6j3GiF = "a6X2Rf+;ls%)}$89YL]eIN{7T,c0_Zt^5OPV!|~rM>G`H*[goFAd1qE=@JbSy&Uvm<W(pz\".C:hD?#jwk4QnuKi3Bx/",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          B_OCljc;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
          var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
          if (idheMo === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = idheMo;
          } else {
            QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function vwOyJN7(GxX6L_u, J6j3GiF) {
        return XkW_52B(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      if (!B_OCljc && err.code === "ENOENT") {
        function HDyWzgp(GxX6L_u) {
          var J6j3GiF = "0oO^#mHxFq\",7U`_y]~TKMW1k3P(J.%c*D;E$pX6d:Y>lbj+IG[A2iQ/&=B)S?hv9wn@}{8!Z4|VgNC5zua<LRefrst",
            Gl0SFR,
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
            var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(GuAi6X);
        }
        function MHD1hSx(GxX6L_u, J6j3GiF) {
          return HDyWzgp(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
        }
        throw new Error("config.env file not found and create option is false");
      }
      if (err.code !== "ENOENT") {
        function XHv5g70(GxX6L_u) {
          var J6j3GiF = ".\"$m?&<#os/bu^I>VWQh]%,S}GeK6(l7=DUE_ZJdB3Pg!tr0cRHYMnNazw*285F;{qj+Ty[1OfAC:9)v~ixk`Lp4@X|",
            Gl0SFR,
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
            var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(GuAi6X);
        }
        function Q66Wuc(GxX6L_u, J6j3GiF) {
          return XHv5g70(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
        }
        throw new Error("Read error: " + err.message);
      }
    }
    const P6y9Ef = GxX6L_u => {
        function Gl0SFR(GxX6L_u) {
          var Gl0SFR = "9h+[ulOX6Y|e{cSDJd7M]KT>8\"=@0rq^p(vnsfH~2RwA4t#GVzEo!5j%a&mL`3:Q_x?1FB,;ZP/.gUWCbI<y}i)$kN*",
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            J6j3GiF,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          H4kbpS = "" + (GxX6L_u || ""), GuAi6X = H4kbpS.length, xvTZmMN = [], J6j3GiF = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < GuAi6X; B_OCljc++) {
            var idheMo = Gl0SFR.indexOf(H4kbpS[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, J6j3GiF |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                xvTZmMN.push(J6j3GiF & 255), J6j3GiF >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            xvTZmMN.push((J6j3GiF | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(xvTZmMN);
        }
        function H4kbpS(GxX6L_u, H4kbpS) {
          return Gl0SFR(_O2l7c.slice(GxX6L_u, GxX6L_u + H4kbpS));
        }
        if (GxX6L_u === null || GxX6L_u === undefined) {
          return "";
        }
        if (typeof GxX6L_u === "string" && (GxX6L_u.includes(" ") || GxX6L_u.includes("#") || GxX6L_u.includes("\""))) {
          function GuAi6X(GxX6L_u) {
            var Gl0SFR = "6xT\"Uz9Gs8?{Mg+/r71,Jm^.:qZA>Dta5co(};EHQ`dOC3<WFyu~Y4%NVk)2v]L_p@lh0RSXKeP$=!wBfibI*|[&#nj",
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              J6j3GiF,
              soWOYp,
              QMiAQPP,
              B_OCljc;
            H4kbpS = "" + (GxX6L_u || ""), GuAi6X = H4kbpS.length, xvTZmMN = [], J6j3GiF = 0, soWOYp = 0, QMiAQPP = -1;
            for (B_OCljc = 0; B_OCljc < GuAi6X; B_OCljc++) {
              var idheMo = Gl0SFR.indexOf(H4kbpS[B_OCljc]);
              if (idheMo === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = idheMo;
              } else {
                QMiAQPP += idheMo * 91, J6j3GiF |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  xvTZmMN.push(J6j3GiF & 255), J6j3GiF >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              xvTZmMN.push((J6j3GiF | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(xvTZmMN);
          }
          function xvTZmMN(GxX6L_u, Gl0SFR) {
            return GuAi6X(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
          }
          return "\"" + GxX6L_u.replace(new RegExp("\"", "g"), "\\\"") + "\"";
        }
        return GxX6L_u.toString();
      },
      DR5BdA = OroY0Gx.split("\n"),
      DyIX01l = DR5BdA.findIndex(J6j3GiF => {
        function Gl0SFR(J6j3GiF) {
          var Gl0SFR = "eOAw+B%Xorm4c\"jb8[^xFyt>gIlWNGR#HSV,</0:{u]~$9Q25Dqdp}L!3kT?M`EKU_6vJ*h7CP.z()=&Y|s;ai@Zf1n",
            H4kbpS,
            GuAi6X,
            GxX6L_u,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          H4kbpS = "" + (J6j3GiF || ""), GuAi6X = H4kbpS.length, GxX6L_u = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < GuAi6X; B_OCljc++) {
            var idheMo = Gl0SFR.indexOf(H4kbpS[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                GxX6L_u.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            GxX6L_u.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(GxX6L_u);
        }
        function H4kbpS(J6j3GiF, H4kbpS) {
          return Gl0SFR(_O2l7c.slice(J6j3GiF, J6j3GiF + H4kbpS));
        }
        const GuAi6X = J6j3GiF.trim();
        return GuAi6X.startsWith("" + GxX6L_u + "=") && !GuAi6X.startsWith("#");
      });
    if (QMiAQPP) {
      if (DyIX01l !== -1) {
        function ut8p0D(GxX6L_u) {
          var J6j3GiF = "WyftgG}z$`+le;8K2s{A%^DX:QixH(_ahMI*=P4Rp73J!C&O6Z?)51Yuq]F\"9jSErdk,nT0.b<[|mwvV~#cLNoU/B>@",
            Gl0SFR,
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
            var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(GuAi6X);
        }
        function vYKKnw(GxX6L_u, J6j3GiF) {
          return ut8p0D(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
        }
        DR5BdA.splice(DyIX01l, 1);
      }
    } else {
      const S7nLXn = P6y9Ef(J6j3GiF),
        Ovd7z6G = "" + GxX6L_u + "=" + S7nLXn;
      if (DyIX01l !== -1) {
        DR5BdA[DyIX01l] = Ovd7z6G;
      } else {
        function _Qx34X() {
          var GxX6L_u, J6j3GiF, Gl0SFR;
          function H4kbpS(GxX6L_u) {
            var J6j3GiF = "blNf8QjK,y9v7><Lm+_B6Y/?e21z;q~3a(V$GRsWodJD|4#tOxuhwnPA.:k%CI^T=Hr{c0Z[}i]pM)XF\"UE@*`g&!S5",
              Gl0SFR,
              H4kbpS,
              xvTZmMN,
              GuAi6X,
              soWOYp,
              QMiAQPP,
              B_OCljc;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, xvTZmMN = [], GuAi6X = 0, soWOYp = 0, QMiAQPP = -1;
            for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
              var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
              if (idheMo === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = idheMo;
              } else {
                QMiAQPP += idheMo * 91, GuAi6X |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  xvTZmMN.push(GuAi6X & 255), GuAi6X >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              xvTZmMN.push((GuAi6X | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(xvTZmMN);
          }
          function xvTZmMN(GxX6L_u, J6j3GiF) {
            return H4kbpS(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
          }
          GxX6L_u = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", J6j3GiF = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", Gl0SFR = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", GxX6L_u.match(J6j3GiF + Gl0SFR);
        }
        const XbPv_n = DR5BdA.findLastIndex(GxX6L_u => {
          function J6j3GiF(GxX6L_u) {
            var J6j3GiF = "=IOnTqt*!X>)Z;{z4$+hBY6/JlS#]aeA.G}CR(?ybpiufwVP12L&3F^|D_x@g~0c7mHsjUQEr\"[K5o%8:,`9v<NdMkW",
              Gl0SFR,
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              soWOYp,
              QMiAQPP,
              B_OCljc;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
            for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
              var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
              if (idheMo === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = idheMo;
              } else {
                QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(GuAi6X);
          }
          function Gl0SFR(GxX6L_u, Gl0SFR) {
            return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
          }
          return GxX6L_u.trim() !== "";
        });
        if (XbPv_n !== -1) {
          DR5BdA.splice(XbPv_n + 1, 0, Ovd7z6G);
        } else {
          function DFq3cCR(GxX6L_u) {
            var J6j3GiF = "8\"`c<jmt6;r,?ui_YEh]L!PM2O[&l:oU)a%1@d$^*fS=V9CgHp+R{#7}5KvIN~XekqbsQ3wDT04W/GAz>Bn.ZJ(|yFx",
              Gl0SFR,
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              soWOYp,
              QMiAQPP,
              B_OCljc;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
            for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
              var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
              if (idheMo === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = idheMo;
              } else {
                QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(GuAi6X);
          }
          function c1kQjA(GxX6L_u, J6j3GiF) {
            return DFq3cCR(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
          }
          DR5BdA.unshift(Ovd7z6G);
        }
      }
    }
    const CgQUwq6 = DR5BdA.join("\n").replace(new RegExp("\\n\\n\\n+", "g"), "\n\n").replace(new RegExp("^\\n+", ""), "").replace(new RegExp("\\n+$", ""), "\n");
    try {
      function MBKNURV(GxX6L_u) {
        var J6j3GiF = "*rNGLB$iO{a_WtA,mg3UEXl([R/Yu)J60`f#xHp1Q}d%\"^M:k.2hs?@+8&!|y~Poz=ZTIne>qw<V9v]c7jKCSF;D45b",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          B_OCljc;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
          var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
          if (idheMo === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = idheMo;
          } else {
            QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function zWZBGQ(GxX6L_u, J6j3GiF) {
        return MBKNURV(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      await xvTZmMN.writeFile(idheMo, CgQUwq6, "utf8");
      if (!QMiAQPP) {
        function xHy6zA5(GxX6L_u) {
          var J6j3GiF = ">,&r]sm:#c0n.^gtwaJ_$*QCD2@O9vIVh<iM6zK/5f(F|8bj[P1;BRZY=4yG+pl`kEWSU!LxoX3A%7}~dNHT{qeu?\")",
            Gl0SFR,
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
            var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(GuAi6X);
        }
        function cwsvrG(GxX6L_u, J6j3GiF) {
          return xHy6zA5(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
        }
        process.env[GxX6L_u] = J6j3GiF?.toString();
      } else {
        function ua4mp4(GxX6L_u) {
          var J6j3GiF = "2V1]5M)~6h8k9TwO`c;E}<^By+:au@Z\"mfUN(Rxt#Xq0jngbYe$[Iol{zS|%i3LGp_D?7PKWs!>QF.J=Hdr&vA,4C*/",
            Gl0SFR,
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            B_OCljc;
          Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
          for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
            var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
            if (idheMo === -1) continue;
            if (QMiAQPP < 0) {
              QMiAQPP = idheMo;
            } else {
              QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
              do {
                GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
              } while (soWOYp > 7);
              QMiAQPP = -1;
            }
          }
          if (QMiAQPP > -1) {
            GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
          }
          return VjguGW4(GuAi6X);
        }
        function YonTXBb(GxX6L_u, J6j3GiF) {
          return ua4mp4(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
        }
        delete process.env[GxX6L_u];
      }
      return {
        success: true,
        path: idheMo,
        key: GxX6L_u,
        value: QMiAQPP ? undefined : J6j3GiF,
        action: QMiAQPP ? "removed" : DyIX01l !== -1 ? "updated" : "added",
        fileCreated: !ZVUPBZ
      };
    } catch (err) {
      function yoNtt4(GxX6L_u) {
        var J6j3GiF = "%@B6o9pHy&/`7$APSN~LhR|3]Iq0fFO<}.iagmTEU1X(t:;V?[r{2Dk_duKGw>Y4Zv#x,8jJsC+)!W\"5z=^blnQe*Mc",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          B_OCljc;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
          var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
          if (idheMo === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = idheMo;
          } else {
            QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function IB247Hy(GxX6L_u, J6j3GiF) {
        return yoNtt4(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      throw new Error("Write error: " + err.message);
    }
  },
  OgOuob = async (GxX6L_u, J6j3GiF = "add") => {
    function Gl0SFR(GxX6L_u) {
      var J6j3GiF = "46dF3wb7Z]EQ1q&*5^Al@Myh+o!IeBCH9Pp0N[?uVckK;nLU=SmT._/`#Dzjfg2vi|sY<O$>(tXx\"R%G{Ja8W:~r}),",
        Gl0SFR,
        H4kbpS,
        GuAi6X,
        xvTZmMN,
        soWOYp,
        QMiAQPP,
        idheMo;
      Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
      for (idheMo = 0; idheMo < H4kbpS; idheMo++) {
        var frlVR3A = J6j3GiF.indexOf(Gl0SFR[idheMo]);
        if (frlVR3A === -1) continue;
        if (QMiAQPP < 0) {
          QMiAQPP = frlVR3A;
        } else {
          QMiAQPP += frlVR3A * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
          do {
            GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
          } while (soWOYp > 7);
          QMiAQPP = -1;
        }
      }
      if (QMiAQPP > -1) {
        GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
      }
      return VjguGW4(GuAi6X);
    }
    function H4kbpS(GxX6L_u, J6j3GiF) {
      return Gl0SFR(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
    }
    const GuAi6X = process.env.SUDO || "",
      xvTZmMN = GuAi6X ? GuAi6X.split(",").map(GxX6L_u => {
        function J6j3GiF(J6j3GiF) {
          var Gl0SFR = "U.|h({\"y76xrFegt=9#u%L:i+vAHl`>$WaO*)J;pM1]wIk3Kq!}0RSV2mzd4&<QPf_CY5j[?c~NE@TX^B/o8nbsDGZ,",
            H4kbpS,
            GuAi6X,
            xvTZmMN,
            soWOYp,
            QMiAQPP,
            idheMo,
            frlVR3A;
          H4kbpS = "" + (J6j3GiF || ""), GuAi6X = H4kbpS.length, xvTZmMN = [], soWOYp = 0, QMiAQPP = 0, idheMo = -1;
          for (frlVR3A = 0; frlVR3A < GuAi6X; frlVR3A++) {
            var OroY0Gx = Gl0SFR.indexOf(H4kbpS[frlVR3A]);
            if (OroY0Gx === -1) continue;
            if (idheMo < 0) {
              idheMo = OroY0Gx;
            } else {
              idheMo += OroY0Gx * 91, soWOYp |= idheMo << QMiAQPP, QMiAQPP += (idheMo & 8191) > 88 ? 13 : 14;
              do {
                xvTZmMN.push(soWOYp & 255), soWOYp >>= 8, QMiAQPP -= 8;
              } while (QMiAQPP > 7);
              idheMo = -1;
            }
          }
          if (idheMo > -1) {
            xvTZmMN.push((soWOYp | idheMo << QMiAQPP) & 255);
          }
          return VjguGW4(xvTZmMN);
        }
        function Gl0SFR(GxX6L_u, Gl0SFR) {
          return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
        }
        return GxX6L_u.trim();
      }).filter(GxX6L_u => {
        return GxX6L_u;
      }) : [];
    let soWOYp;
    switch (J6j3GiF) {
      case "add":
        if (!xvTZmMN.includes(GxX6L_u)) {
          soWOYp = [...xvTZmMN, GxX6L_u];
        } else {
          function QMiAQPP(GxX6L_u) {
            var J6j3GiF = "Mjd[8cX;/O~^eWUk6Tb5KEpz<fI3a1C?.yJP,Dw9hRus{+AlB2>!GS0gY:Qt=7VHv_imn%xr)*(#F$q&oZ\"N]|4L@`}",
              Gl0SFR,
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              soWOYp,
              QMiAQPP,
              idheMo;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
            for (idheMo = 0; idheMo < H4kbpS; idheMo++) {
              var frlVR3A = J6j3GiF.indexOf(Gl0SFR[idheMo]);
              if (frlVR3A === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = frlVR3A;
              } else {
                QMiAQPP += frlVR3A * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(GuAi6X);
          }
          function idheMo(GxX6L_u, J6j3GiF) {
            return QMiAQPP(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
          }
          return {
            success: false,
            message: "Number already exists in SUDO list",
            currentValue: GuAi6X
          };
        }
        break;
      case "remove":
        soWOYp = xvTZmMN.filter(J6j3GiF => {
          return J6j3GiF !== GxX6L_u;
        });
        if (soWOYp.length === xvTZmMN.length) {
          function frlVR3A(GxX6L_u) {
            var J6j3GiF = "u`Q*$/Wq3sRCVBi{:e#6r(=H!y1P@^SGIL7UNj]|m\"aE_c?vFzp~<}Th[&0obZwlXO4fAD58g%9nYJk>,x2dM.;Kt)+",
              Gl0SFR,
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              soWOYp,
              QMiAQPP,
              idheMo;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
            for (idheMo = 0; idheMo < H4kbpS; idheMo++) {
              var frlVR3A = J6j3GiF.indexOf(Gl0SFR[idheMo]);
              if (frlVR3A === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = frlVR3A;
              } else {
                QMiAQPP += frlVR3A * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(GuAi6X);
          }
          function OroY0Gx(GxX6L_u, J6j3GiF) {
            return frlVR3A(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
          }
          return {
            success: false,
            message: "Number not found in SUDO list",
            currentValue: GuAi6X
          };
        }
        break;
      case "replace":
        soWOYp = [GxX6L_u];
        break;
      default:
        throw new Error("Invalid action. Use: add, remove, or replace");
    }
    const OgOuob = soWOYp.join(",");
    try {
      function bzJC6W(GxX6L_u) {
        var J6j3GiF = "#|;jKVXZd`N?3EF}hgMCmzDRUcp{WH:vP~uwl)6S>o+8!5n[9xqtr*sJ]<O=.YGk$y/b_0LIAQ2%,e@\"^a&(71fBiT4",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          idheMo;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (idheMo = 0; idheMo < H4kbpS; idheMo++) {
          var frlVR3A = J6j3GiF.indexOf(Gl0SFR[idheMo]);
          if (frlVR3A === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = frlVR3A;
          } else {
            QMiAQPP += frlVR3A * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function XkW_52B(GxX6L_u, J6j3GiF) {
        return bzJC6W(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      await ZVUPBZ("SUDO", OgOuob);
      return {
        success: true,
        action: J6j3GiF,
        number: GxX6L_u,
        oldValue: GuAi6X,
        newValue: OgOuob
      };
    } catch (err) {
      function vwOyJN7(GxX6L_u) {
        var J6j3GiF = "awH6Dvt.7=Nhl/O`J?G9noRMC$8XT3d>\"+y:B&kZAE!;Fc24S{V}5%j(@Um<xWr*p,bsz~Qei][Y_1LIgqKu^0fP)|#",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          idheMo;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (idheMo = 0; idheMo < H4kbpS; idheMo++) {
          var frlVR3A = J6j3GiF.indexOf(Gl0SFR[idheMo]);
          if (frlVR3A === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = frlVR3A;
          } else {
            QMiAQPP += frlVR3A * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function HDyWzgp(GxX6L_u, J6j3GiF) {
        return vwOyJN7(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      throw new Error("Failed to update SUDO: " + err.message);
    }
  },
  bzJC6W = GxX6L_u => {
    function J6j3GiF(GxX6L_u) {
      var J6j3GiF = "H1jGBhvq2w!7t~]@XF}LpP{3nR0.aJ/UINE69Tix|^s`c,o>)8(Vr=ub<CfQZ_m?W[Mz\";e%dASY:K+#*k4DyO5lg$&",
        Gl0SFR,
        _O2l7c,
        H4kbpS,
        GuAi6X,
        xvTZmMN,
        soWOYp,
        QMiAQPP;
      Gl0SFR = "" + (GxX6L_u || ""), _O2l7c = Gl0SFR.length, H4kbpS = [], GuAi6X = 0, xvTZmMN = 0, soWOYp = -1;
      for (QMiAQPP = 0; QMiAQPP < _O2l7c; QMiAQPP++) {
        var B_OCljc = J6j3GiF.indexOf(Gl0SFR[QMiAQPP]);
        if (B_OCljc === -1) continue;
        if (soWOYp < 0) {
          soWOYp = B_OCljc;
        } else {
          soWOYp += B_OCljc * 91, GuAi6X |= soWOYp << xvTZmMN, xvTZmMN += (soWOYp & 8191) > 88 ? 13 : 14;
          do {
            H4kbpS.push(GuAi6X & 255), GuAi6X >>= 8, xvTZmMN -= 8;
          } while (xvTZmMN > 7);
          soWOYp = -1;
        }
      }
      if (soWOYp > -1) {
        H4kbpS.push((GuAi6X | soWOYp << xvTZmMN) & 255);
      }
      return VjguGW4(H4kbpS);
    }
    function Gl0SFR(GxX6L_u, Gl0SFR) {
      return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
    }
    return process.env[GxX6L_u];
  },
  XkW_52B = async () => {
    const _O2l7c = require("fs/promises"),
      GxX6L_u = require("path"),
      J6j3GiF = GxX6L_u.join(__dirname, "../config.env");
    try {
      await _O2l7c.access(J6j3GiF);
      return true;
    } catch {
      return false;
    }
  },
  vwOyJN7 = async () => {
    function GxX6L_u(GxX6L_u) {
      var J6j3GiF = ">d:Mv`lB6.+L9T?pe}|#aNuW<q2n$&7m_8IERDg4ZX=fPVK1^Usz;S*y)Axw{C~[/]ForJk!0,@HchG35tb\"(jiO%YQ",
        Gl0SFR,
        H4kbpS,
        GuAi6X,
        xvTZmMN,
        soWOYp,
        QMiAQPP,
        B_OCljc;
      Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
      for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
        var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
        if (idheMo === -1) continue;
        if (QMiAQPP < 0) {
          QMiAQPP = idheMo;
        } else {
          QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
          do {
            GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
          } while (soWOYp > 7);
          QMiAQPP = -1;
        }
      }
      if (QMiAQPP > -1) {
        GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
      }
      return VjguGW4(GuAi6X);
    }
    function J6j3GiF(J6j3GiF, Gl0SFR) {
      return GxX6L_u(_O2l7c.slice(J6j3GiF, J6j3GiF + Gl0SFR));
    }
    const Gl0SFR = require("fs/promises"),
      H4kbpS = require("path"),
      GuAi6X = H4kbpS.join(__dirname, "../config.env");
    try {
      function xvTZmMN(GxX6L_u) {
        var J6j3GiF = "dnOD\"J6C]!slj0(%FXB/Ptvru4bASxVTzcqWfM#o,.<*p3yaL?52|KhE[`=iQG_@};1)>wZgY9Ik{m&U8HN:e^+$R~7",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          B_OCljc;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
          var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
          if (idheMo === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = idheMo;
          } else {
            QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function soWOYp(GxX6L_u, J6j3GiF) {
        return xvTZmMN(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      const QMiAQPP = await Gl0SFR.readFile(GuAi6X, "utf8"),
        B_OCljc = QMiAQPP.split("\n").map(GxX6L_u => {
          function J6j3GiF(GxX6L_u) {
            var J6j3GiF = "w:%)sO?&C4nFbot2$Rx!yLgJ{80mq6DPf/SeBzK_cV\"T,h+U^HIAd9<3[5a|l.X1(iGMY#`kE;>=pu~vN7]Q@rWjZ*}",
              Gl0SFR,
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              soWOYp,
              QMiAQPP,
              B_OCljc;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
            for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
              var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
              if (idheMo === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = idheMo;
              } else {
                QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(GuAi6X);
          }
          function Gl0SFR(GxX6L_u, Gl0SFR) {
            return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
          }
          return GxX6L_u.trim();
        }).filter(GxX6L_u => {
          function J6j3GiF(GxX6L_u) {
            var J6j3GiF = "Ql<5o:#I!,c>.A8fgED9j@H3xe7+%;aVZTki}^(YGUbX2hBrut_/[O$)6dnJ=1p0wvmN4FP|]sqy~LMC*Kz{&W`\"S?R",
              Gl0SFR,
              H4kbpS,
              GuAi6X,
              xvTZmMN,
              soWOYp,
              QMiAQPP,
              B_OCljc;
            Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
            for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
              var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
              if (idheMo === -1) continue;
              if (QMiAQPP < 0) {
                QMiAQPP = idheMo;
              } else {
                QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
                do {
                  GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
                } while (soWOYp > 7);
                QMiAQPP = -1;
              }
            }
            if (QMiAQPP > -1) {
              GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
            }
            return VjguGW4(GuAi6X);
          }
          function Gl0SFR(GxX6L_u, Gl0SFR) {
            return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
          }
          return GxX6L_u && !GxX6L_u.startsWith("#") && GxX6L_u.includes("=");
        }).map(GxX6L_u => {
          return GxX6L_u.split("=")[0];
        });
      return B_OCljc;
    } catch (err) {
      function idheMo(GxX6L_u) {
        var J6j3GiF = "|s`y2:z&7gTe.4L!?,W%=8$_^)/PZ[vh~K0x6c1oNV(qdnBQtFUbE{9iGl5RaYwJSO;@D>ApfMrmuCI#*}X3<j+kH]\"",
          Gl0SFR,
          H4kbpS,
          GuAi6X,
          xvTZmMN,
          soWOYp,
          QMiAQPP,
          B_OCljc;
        Gl0SFR = "" + (GxX6L_u || ""), H4kbpS = Gl0SFR.length, GuAi6X = [], xvTZmMN = 0, soWOYp = 0, QMiAQPP = -1;
        for (B_OCljc = 0; B_OCljc < H4kbpS; B_OCljc++) {
          var idheMo = J6j3GiF.indexOf(Gl0SFR[B_OCljc]);
          if (idheMo === -1) continue;
          if (QMiAQPP < 0) {
            QMiAQPP = idheMo;
          } else {
            QMiAQPP += idheMo * 91, xvTZmMN |= QMiAQPP << soWOYp, soWOYp += (QMiAQPP & 8191) > 88 ? 13 : 14;
            do {
              GuAi6X.push(xvTZmMN & 255), xvTZmMN >>= 8, soWOYp -= 8;
            } while (soWOYp > 7);
            QMiAQPP = -1;
          }
        }
        if (QMiAQPP > -1) {
          GuAi6X.push((xvTZmMN | QMiAQPP << soWOYp) & 255);
        }
        return VjguGW4(GuAi6X);
      }
      function frlVR3A(GxX6L_u, J6j3GiF) {
        return idheMo(_O2l7c.slice(GxX6L_u, GxX6L_u + J6j3GiF));
      }
      throw new Error("Failed to read env file: " + err.message);
    }
  },
  HDyWzgp = GxX6L_u => {
    function J6j3GiF(GxX6L_u) {
      var J6j3GiF = "j57zuU_!>vw.ok/FCnPpi[DyM;=\"bGL$&IWreRQx]XsY49cOd%AH8h2<+{E:*@0(J6Tq`lgS)Z}NK|,^#1mf?VBa~3t",
        Gl0SFR,
        _O2l7c,
        H4kbpS,
        GuAi6X,
        xvTZmMN,
        soWOYp,
        QMiAQPP;
      Gl0SFR = "" + (GxX6L_u || ""), _O2l7c = Gl0SFR.length, H4kbpS = [], GuAi6X = 0, xvTZmMN = 0, soWOYp = -1;
      for (QMiAQPP = 0; QMiAQPP < _O2l7c; QMiAQPP++) {
        var B_OCljc = J6j3GiF.indexOf(Gl0SFR[QMiAQPP]);
        if (B_OCljc === -1) continue;
        if (soWOYp < 0) {
          soWOYp = B_OCljc;
        } else {
          soWOYp += B_OCljc * 91, GuAi6X |= soWOYp << xvTZmMN, xvTZmMN += (soWOYp & 8191) > 88 ? 13 : 14;
          do {
            H4kbpS.push(GuAi6X & 255), GuAi6X >>= 8, xvTZmMN -= 8;
          } while (xvTZmMN > 7);
          soWOYp = -1;
        }
      }
      if (soWOYp > -1) {
        H4kbpS.push((GuAi6X | soWOYp << xvTZmMN) & 255);
      }
      return VjguGW4(H4kbpS);
    }
    function Gl0SFR(GxX6L_u, Gl0SFR) {
      return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
    }
    return OgOuob(GxX6L_u, "add");
  },
  MHD1hSx = GxX6L_u => {
    function J6j3GiF(GxX6L_u) {
      var J6j3GiF = "/9(^*u6nG!tb\"LC;5,P[m+4SHrEeRxKXfT&w}IVQ1d<~B`|JgO2NA@o.){#3F%7McjlZ?0kD>=iWhp]$:szaqYUy_v8",
        Gl0SFR,
        _O2l7c,
        H4kbpS,
        GuAi6X,
        xvTZmMN,
        soWOYp,
        QMiAQPP;
      Gl0SFR = "" + (GxX6L_u || ""), _O2l7c = Gl0SFR.length, H4kbpS = [], GuAi6X = 0, xvTZmMN = 0, soWOYp = -1;
      for (QMiAQPP = 0; QMiAQPP < _O2l7c; QMiAQPP++) {
        var B_OCljc = J6j3GiF.indexOf(Gl0SFR[QMiAQPP]);
        if (B_OCljc === -1) continue;
        if (soWOYp < 0) {
          soWOYp = B_OCljc;
        } else {
          soWOYp += B_OCljc * 91, GuAi6X |= soWOYp << xvTZmMN, xvTZmMN += (soWOYp & 8191) > 88 ? 13 : 14;
          do {
            H4kbpS.push(GuAi6X & 255), GuAi6X >>= 8, xvTZmMN -= 8;
          } while (xvTZmMN > 7);
          soWOYp = -1;
        }
      }
      if (soWOYp > -1) {
        H4kbpS.push((GuAi6X | soWOYp << xvTZmMN) & 255);
      }
      return VjguGW4(H4kbpS);
    }
    function Gl0SFR(GxX6L_u, Gl0SFR) {
      return J6j3GiF(_O2l7c.slice(GxX6L_u, GxX6L_u + Gl0SFR));
    }
    return OgOuob(GxX6L_u, "remove");
  },
  XHv5g70 = _O2l7c => {
    return OgOuob(_O2l7c, "replace");
  };
function APUcA4() {
  APUcA4 = function () {};
}
module.exports = {
  updateEnv: ZVUPBZ,
  updateEnvSudo: OgOuob,
  addEnvSudo: HDyWzgp,
  removeEnvSudo: MHD1hSx,
  replaceEnvSudo: XHv5g70,
  getEnvValue: bzJC6W,
  envExists: XkW_52B,
  listEnvKeys: vwOyJN7
};