var hQTXZtX, tSXqyg, FQqnspK, cq0T8_x, wYDHE7, _vMskgC, dhQdLhN, ng4E8y;
const qKVQpZ = [0x0, 0x1, 0x8, 0xff, "length", 0x3f, 0x6, "fromCodePoint", 0x7, 0xc, "push", "undefined", 0x5b, 0x1fff, 0x58, 0xd, 0xe, "slice", 0x4, !0x1, 0x9, 0x1a2, 0x185, !0x0, 0xb];
function eDXNJr(hQTXZtX) {
  var tSXqyg = "\"n1=b,@O!jR>x`YI/c$C{_PTly|^pAHL~Wo)VeQr*XD;:5zfGtJ(dS9%83s4]i7akqvm&KZu[F}#EBh.02+w<g6NUM?",
    FQqnspK,
    cq0T8_x,
    wYDHE7,
    _vMskgC,
    dhQdLhN,
    ng4E8y,
    eDXNJr;
  FQqnspK = "" + (hQTXZtX || ""), cq0T8_x = FQqnspK.length, wYDHE7 = [], _vMskgC = 0, dhQdLhN = 0, ng4E8y = -1;
  for (eDXNJr = 0; eDXNJr < cq0T8_x; eDXNJr++) {
    var HWvuwQ9 = tSXqyg.indexOf(FQqnspK[eDXNJr]);
    if (HWvuwQ9 === -1) continue;
    if (ng4E8y < 0) {
      ng4E8y = HWvuwQ9;
    } else {
      ng4E8y += HWvuwQ9 * 91, _vMskgC |= ng4E8y << dhQdLhN, dhQdLhN += (ng4E8y & 8191) > 88 ? 13 : 14;
      do {
        wYDHE7.push(_vMskgC & 255), _vMskgC >>= 8, dhQdLhN -= 8;
      } while (dhQdLhN > 7);
      ng4E8y = -1;
    }
  }
  if (ng4E8y > -1) {
    wYDHE7.push((_vMskgC | ng4E8y << dhQdLhN) & 255);
  }
  return rfKaMva(wYDHE7);
}
function HWvuwQ9(tSXqyg, FQqnspK) {
  return eDXNJr(hQTXZtX.slice(tSXqyg, tSXqyg + FQqnspK));
}
hQTXZtX = "CfhiGY.2Re>gQzIa*D(<8*^ceGy,h`sR!9]W<|z)bi2O,(p,DwwWU>{ZXl+?]FxP<52LH14m/XG<eSsO`KMdU,QH[a{yDg|N)@Wm%wk(c$p0!SO2LYWW}ZV.$j`nP$_xNL:5^Zvf&cik3`4y*=]/bqq!4J8W<Qxx=I}}GRb!3^a1@Y$qd*)f{LxlV<#7/~r9*yBYs48cr;M>+@9x*|Z:=y>LF?&_o{gjY4S3X~1lYuULsTB,/s!Jb;v+tXx4!$Yz_L^n2%8e{B*#[7`t|Bz.u]+]K&88j`bsJ=8%HEgFIUDbOywi3b3b&Il^2TS19G>gn6)_OsRh!!#988)_p8y&:4L8C/@u]E##|/6)_59%x@uGBf)2(tknM`;v|mYO7d5h*OkkwYnfee{U^8#de:w<cU9CCw/#Io=A&0_J\"Y8I9@);!j4r~xII`R50OSOL}T<SLu\"i5/x45P)\"^`rL%el*E^3hV3x3&VB;0rCO7=?NG3F9Lu>O;qG_G3lO$I_Re&/!@0>VXx{$Im~xE0ljc,fnII=~h2vljc,fn9)B(2u6vWIZ1Sh9RjLxWPiphQBOW2sPznEosmIYjrXvubTDkFMHPVfk3GM4UUQ6pb1oyNNc0TSvmMGpySBJfXtBrmIDZFeqzNaCxEC2dlTLC2A9SfwtagS1lVcGT07Z5aaQH58QPGTfFWiZqLivr8dnkuuTB77YiXJDIDwmx7f8fpOskmkZ2Ua4QRbJjuuWWddejWnlHdPOIuVJ8AJ5roedfabYMFSKb";
function nzvdY8Z() {
  var hQTXZtX = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    tSXqyg,
    FQqnspK,
    cq0T8_x;
  tSXqyg = void 0x0, FQqnspK = [];
  try {
    tSXqyg = Object, FQqnspK.push("".__proto__.constructor.name);
  } catch (e) {}
  Wj6gwCN: for (cq0T8_x = 0; cq0T8_x < hQTXZtX.length; cq0T8_x++) try {
    var wYDHE7;
    tSXqyg = hQTXZtX[cq0T8_x]();
    for (wYDHE7 = 0; wYDHE7 < FQqnspK.length; wYDHE7++) if (typeof tSXqyg[FQqnspK[wYDHE7]] === "undefined") continue Wj6gwCN;
    return tSXqyg;
  } catch (e) {}
  return tSXqyg || this;
}
tSXqyg = nzvdY8Z() || {}, FQqnspK = tSXqyg.TextDecoder, cq0T8_x = tSXqyg.Uint8Array, wYDHE7 = tSXqyg.Buffer, _vMskgC = tSXqyg.String || String, dhQdLhN = tSXqyg.Array || Array, ng4E8y = function () {
  var hQTXZtX = new dhQdLhN(0x80),
    tSXqyg,
    FQqnspK;
  tSXqyg = _vMskgC.fromCodePoint || _vMskgC.fromCharCode, FQqnspK = [];
  return function (cq0T8_x) {
    var wYDHE7, dhQdLhN, ng4E8y, eDXNJr;
    dhQdLhN = void 0x0, ng4E8y = cq0T8_x.length, FQqnspK.length = 0;
    for (eDXNJr = 0; eDXNJr < ng4E8y;) {
      dhQdLhN = cq0T8_x[eDXNJr++], dhQdLhN <= 0x7f ? wYDHE7 = dhQdLhN : dhQdLhN <= 0xdf ? wYDHE7 = (dhQdLhN & 0x1f) << 6 | cq0T8_x[eDXNJr++] & 63 : dhQdLhN <= 0xef ? wYDHE7 = (dhQdLhN & 0xf) << 12 | (cq0T8_x[eDXNJr++] & 63) << 6 | cq0T8_x[eDXNJr++] & 63 : _vMskgC.fromCodePoint ? wYDHE7 = (dhQdLhN & 7) << 0x12 | (cq0T8_x[eDXNJr++] & 63) << 12 | (cq0T8_x[eDXNJr++] & 63) << 6 | cq0T8_x[eDXNJr++] & 63 : (wYDHE7 = 63, eDXNJr += 0x3), FQqnspK.push(hQTXZtX[wYDHE7] || (hQTXZtX[wYDHE7] = tSXqyg(wYDHE7)));
    }
    return FQqnspK.join("");
  };
}();
function rfKaMva(hQTXZtX) {
  return typeof FQqnspK !== "undefined" && FQqnspK ? new FQqnspK().decode(new cq0T8_x(hQTXZtX)) : typeof wYDHE7 !== "undefined" && wYDHE7 ? wYDHE7.from(hQTXZtX).toString("utf-8") : ng4E8y(hQTXZtX);
}
function OHaah8() {}
const {
  mdb: k9y7gP
} = require("./db");
async function GGTj1yf(tSXqyg, FQqnspK) {
  try {
    function cq0T8_x(tSXqyg) {
      var FQqnspK = "`F*&K9T1vf]r[N<.hkQ)|\"zw7PDnp_iL85G:AR$SoeZO;x2VsCB=g(Yb#JX%Uu@IyM,t?d0j+4>^WHcl{~E/m!6a}3q",
        cq0T8_x,
        wYDHE7,
        _vMskgC,
        dhQdLhN,
        hQTXZtX,
        ng4E8y,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], dhQdLhN = 0, hQTXZtX = 0, ng4E8y = -1;
      for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (ng4E8y < 0) {
          ng4E8y = HWvuwQ9;
        } else {
          ng4E8y += HWvuwQ9 * 91, dhQdLhN |= ng4E8y << hQTXZtX, hQTXZtX += (ng4E8y & 8191) > 88 ? 13 : 14;
          do {
            _vMskgC.push(dhQdLhN & 255), dhQdLhN >>= 8, hQTXZtX -= 8;
          } while (hQTXZtX > 7);
          ng4E8y = -1;
        }
      }
      if (ng4E8y > -1) {
        _vMskgC.push((dhQdLhN | ng4E8y << hQTXZtX) & 255);
      }
      return rfKaMva(_vMskgC);
    }
    function wYDHE7(tSXqyg, FQqnspK) {
      return cq0T8_x(hQTXZtX.slice(tSXqyg, tSXqyg + FQqnspK));
    }
    await k9y7gP.upsert({
      key: tSXqyg,
      value: JSON.stringify(FQqnspK)
    });
    return true;
  } catch (e) {
    function _vMskgC(tSXqyg) {
      var FQqnspK = "~j7RhQ1}wim_AKL3(%$ME?+uY[onqS,VrJlOCFNk=W.yTf>H{]#&!g)|<UX5:tG9PD@4I8bvxd\"^;Z2zscp/*Be`06a",
        cq0T8_x,
        wYDHE7,
        _vMskgC,
        dhQdLhN,
        hQTXZtX,
        ng4E8y,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], dhQdLhN = 0, hQTXZtX = 0, ng4E8y = -1;
      for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (ng4E8y < 0) {
          ng4E8y = HWvuwQ9;
        } else {
          ng4E8y += HWvuwQ9 * 91, dhQdLhN |= ng4E8y << hQTXZtX, hQTXZtX += (ng4E8y & 8191) > 88 ? 13 : 14;
          do {
            _vMskgC.push(dhQdLhN & 255), dhQdLhN >>= 8, hQTXZtX -= 8;
          } while (hQTXZtX > 7);
          ng4E8y = -1;
        }
      }
      if (ng4E8y > -1) {
        _vMskgC.push((dhQdLhN | ng4E8y << hQTXZtX) & 255);
      }
      return rfKaMva(_vMskgC);
    }
    function dhQdLhN(tSXqyg, FQqnspK) {
      return _vMskgC(hQTXZtX.slice(tSXqyg, tSXqyg + FQqnspK));
    }
    console.log(e);
    return false;
  }
}
async function MTWQkx(tSXqyg) {
  try {
    function FQqnspK(tSXqyg) {
      var FQqnspK = "_qu9#FSpAI!.BP=Ret\"Jj{s>@ib71+T68mN$X?;<3[(,%M}~:Y2L|nW^x4yCVh`H&KfwUzo)D]GOl/kd0QErgZv*5ac",
        cq0T8_x,
        wYDHE7,
        _vMskgC,
        dhQdLhN,
        ng4E8y,
        hQTXZtX,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], dhQdLhN = 0, ng4E8y = 0, hQTXZtX = -1;
      for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (hQTXZtX < 0) {
          hQTXZtX = HWvuwQ9;
        } else {
          hQTXZtX += HWvuwQ9 * 91, dhQdLhN |= hQTXZtX << ng4E8y, ng4E8y += (hQTXZtX & 8191) > 88 ? 13 : 14;
          do {
            _vMskgC.push(dhQdLhN & 255), dhQdLhN >>= 8, ng4E8y -= 8;
          } while (ng4E8y > 7);
          hQTXZtX = -1;
        }
      }
      if (hQTXZtX > -1) {
        _vMskgC.push((dhQdLhN | hQTXZtX << ng4E8y) & 255);
      }
      return rfKaMva(_vMskgC);
    }
    function cq0T8_x(tSXqyg, cq0T8_x) {
      return FQqnspK(hQTXZtX.slice(tSXqyg, tSXqyg + cq0T8_x));
    }
    const wYDHE7 = await k9y7gP.findOne({
      where: {
        key: tSXqyg
      }
    });
    if (!wYDHE7) {
      return null;
    }
    let _vMskgC = wYDHE7.value;
    while (typeof _vMskgC === "string") try {
      _vMskgC = JSON.parse(_vMskgC);
    } catch {
      break;
    }
    return _vMskgC;
  } catch (e) {
    function dhQdLhN(tSXqyg) {
      var FQqnspK = "<ZP9}cmVGBb36~FwOxs]oQCTJ5hnr+/>aL1@?UqM*jSuA[$0N_.f{%E7\"t82Yvl!dk:y`K#I,|(H^z&W;RXeg=p)D4i",
        cq0T8_x,
        wYDHE7,
        _vMskgC,
        dhQdLhN,
        ng4E8y,
        hQTXZtX,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], dhQdLhN = 0, ng4E8y = 0, hQTXZtX = -1;
      for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (hQTXZtX < 0) {
          hQTXZtX = HWvuwQ9;
        } else {
          hQTXZtX += HWvuwQ9 * 91, dhQdLhN |= hQTXZtX << ng4E8y, ng4E8y += (hQTXZtX & 8191) > 88 ? 13 : 14;
          do {
            _vMskgC.push(dhQdLhN & 255), dhQdLhN >>= 8, ng4E8y -= 8;
          } while (ng4E8y > 7);
          hQTXZtX = -1;
        }
      }
      if (hQTXZtX > -1) {
        _vMskgC.push((dhQdLhN | hQTXZtX << ng4E8y) & 255);
      }
      return rfKaMva(_vMskgC);
    }
    function ng4E8y(tSXqyg, FQqnspK) {
      return dhQdLhN(hQTXZtX.slice(tSXqyg, tSXqyg + FQqnspK));
    }
    console.log(e);
    return false;
  }
}
async function v_WLyfQ() {
  try {
    function tSXqyg(tSXqyg) {
      var FQqnspK = "$hSf*zv]NkKJi:aCLx0>&6Fd|l(%+V^4E8pDg}<,2BARPM\"rQom@.G17WUq=Y!jutce_w;/)?bTZ5X#~O`9{sI[3yHn",
        cq0T8_x,
        hQTXZtX,
        wYDHE7,
        _vMskgC,
        dhQdLhN,
        ng4E8y,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), hQTXZtX = cq0T8_x.length, wYDHE7 = [], _vMskgC = 0, dhQdLhN = 0, ng4E8y = -1;
      for (eDXNJr = 0; eDXNJr < hQTXZtX; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (ng4E8y < 0) {
          ng4E8y = HWvuwQ9;
        } else {
          ng4E8y += HWvuwQ9 * 91, _vMskgC |= ng4E8y << dhQdLhN, dhQdLhN += (ng4E8y & 8191) > 88 ? 13 : 14;
          do {
            wYDHE7.push(_vMskgC & 255), _vMskgC >>= 8, dhQdLhN -= 8;
          } while (dhQdLhN > 7);
          ng4E8y = -1;
        }
      }
      if (ng4E8y > -1) {
        wYDHE7.push((_vMskgC | ng4E8y << dhQdLhN) & 255);
      }
      return rfKaMva(wYDHE7);
    }
    function FQqnspK(FQqnspK, cq0T8_x) {
      return tSXqyg(hQTXZtX.slice(FQqnspK, FQqnspK + cq0T8_x));
    }
    const cq0T8_x = await k9y7gP.findAll();
    return cq0T8_x.map(tSXqyg => {
      function FQqnspK(tSXqyg) {
        var FQqnspK = "U]cfn~a>k$YZG/?J}[X1)+_3<rt.=N(he^DI0!Viz&jL,qSx8COd9A|ol#R:M\"p*us6yE54{v@mP2w7Hg`QbBWT;%FK",
          cq0T8_x,
          wYDHE7,
          _vMskgC,
          dhQdLhN,
          hQTXZtX,
          ng4E8y,
          eDXNJr;
        cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], dhQdLhN = 0, hQTXZtX = 0, ng4E8y = -1;
        for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
          var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
          if (HWvuwQ9 === -1) continue;
          if (ng4E8y < 0) {
            ng4E8y = HWvuwQ9;
          } else {
            ng4E8y += HWvuwQ9 * 91, dhQdLhN |= ng4E8y << hQTXZtX, hQTXZtX += (ng4E8y & 8191) > 88 ? 13 : 14;
            do {
              _vMskgC.push(dhQdLhN & 255), dhQdLhN >>= 8, hQTXZtX -= 8;
            } while (hQTXZtX > 7);
            ng4E8y = -1;
          }
        }
        if (ng4E8y > -1) {
          _vMskgC.push((dhQdLhN | ng4E8y << hQTXZtX) & 255);
        }
        return rfKaMva(_vMskgC);
      }
      function cq0T8_x(tSXqyg, cq0T8_x) {
        return FQqnspK(hQTXZtX.slice(tSXqyg, tSXqyg + cq0T8_x));
      }
      let wYDHE7 = tSXqyg.value;
      while (typeof wYDHE7 === "string") try {
        function _vMskgC(tSXqyg) {
          var FQqnspK = "o_lrCJy^S|:s<b@EW9jMx86,df.n[*4#$(~At2g}D=e17OukzmFhwP5L)3%;HKNaYQ&c{G]I`TZVi/v+B\"UX0!q>?Rp",
            cq0T8_x,
            wYDHE7,
            _vMskgC,
            dhQdLhN,
            hQTXZtX,
            ng4E8y,
            eDXNJr;
          cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], dhQdLhN = 0, hQTXZtX = 0, ng4E8y = -1;
          for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
            var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
            if (HWvuwQ9 === -1) continue;
            if (ng4E8y < 0) {
              ng4E8y = HWvuwQ9;
            } else {
              ng4E8y += HWvuwQ9 * 91, dhQdLhN |= ng4E8y << hQTXZtX, hQTXZtX += (ng4E8y & 8191) > 88 ? 13 : 14;
              do {
                _vMskgC.push(dhQdLhN & 255), dhQdLhN >>= 8, hQTXZtX -= 8;
              } while (hQTXZtX > 7);
              ng4E8y = -1;
            }
          }
          if (ng4E8y > -1) {
            _vMskgC.push((dhQdLhN | ng4E8y << hQTXZtX) & 255);
          }
          return rfKaMva(_vMskgC);
        }
        function dhQdLhN(tSXqyg, FQqnspK) {
          return _vMskgC(hQTXZtX.slice(tSXqyg, tSXqyg + FQqnspK));
        }
        wYDHE7 = JSON.parse(wYDHE7);
      } catch {
        break;
      }
      return {
        key: tSXqyg.key,
        value: wYDHE7
      };
    });
  } catch (e) {
    console.log(e);
    return false;
  }
}
async function IRsQb8(tSXqyg) {
  try {
    function FQqnspK(tSXqyg) {
      var FQqnspK = "S8nQ?Zl4[K\"Y*d]P#tqmW.57&GVMbkwFhuB~g=<OjDE}c%^RJvNCi/sXU9|@_)1T,$oeLz2I;a:Hr!A(`{y+0x6>3fp",
        cq0T8_x,
        wYDHE7,
        _vMskgC,
        hQTXZtX,
        dhQdLhN,
        ng4E8y,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], hQTXZtX = 0, dhQdLhN = 0, ng4E8y = -1;
      for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (ng4E8y < 0) {
          ng4E8y = HWvuwQ9;
        } else {
          ng4E8y += HWvuwQ9 * 91, hQTXZtX |= ng4E8y << dhQdLhN, dhQdLhN += (ng4E8y & 8191) > 88 ? 13 : 14;
          do {
            _vMskgC.push(hQTXZtX & 255), hQTXZtX >>= 8, dhQdLhN -= 8;
          } while (dhQdLhN > 7);
          ng4E8y = -1;
        }
      }
      if (ng4E8y > -1) {
        _vMskgC.push((hQTXZtX | ng4E8y << dhQdLhN) & 255);
      }
      return rfKaMva(_vMskgC);
    }
    function cq0T8_x(tSXqyg, cq0T8_x) {
      return FQqnspK(hQTXZtX.slice(tSXqyg, tSXqyg + cq0T8_x));
    }
    await k9y7gP.destroy({
      where: {
        key: tSXqyg
      }
    });
    return true;
  } catch (e) {
    function wYDHE7(tSXqyg) {
      var FQqnspK = "d8PZMHE:l*,b=\"&}y+;_FJ)<0ocu]#U3`~(%{CisgG7expXzB1R@hDnt6wjvI$Y29!?m^[.A5fkLVOQ|KSqa/T>Nr4W",
        cq0T8_x,
        wYDHE7,
        _vMskgC,
        hQTXZtX,
        dhQdLhN,
        ng4E8y,
        eDXNJr;
      cq0T8_x = "" + (tSXqyg || ""), wYDHE7 = cq0T8_x.length, _vMskgC = [], hQTXZtX = 0, dhQdLhN = 0, ng4E8y = -1;
      for (eDXNJr = 0; eDXNJr < wYDHE7; eDXNJr++) {
        var HWvuwQ9 = FQqnspK.indexOf(cq0T8_x[eDXNJr]);
        if (HWvuwQ9 === -1) continue;
        if (ng4E8y < 0) {
          ng4E8y = HWvuwQ9;
        } else {
          ng4E8y += HWvuwQ9 * 91, hQTXZtX |= ng4E8y << dhQdLhN, dhQdLhN += (ng4E8y & 8191) > 88 ? 13 : 14;
          do {
            _vMskgC.push(hQTXZtX & 255), hQTXZtX >>= 8, dhQdLhN -= 8;
          } while (dhQdLhN > 7);
          ng4E8y = -1;
        }
      }
      if (ng4E8y > -1) {
        _vMskgC.push((hQTXZtX | ng4E8y << dhQdLhN) & 255);
      }
      return rfKaMva(_vMskgC);
    }
    function _vMskgC(tSXqyg, FQqnspK) {
      return wYDHE7(hQTXZtX.slice(tSXqyg, tSXqyg + FQqnspK));
    }
    console.log(e);
    return false;
  }
}
function rLLanOj() {
  rLLanOj = function () {};
}
module.exports = {
  storeData: GGTj1yf,
  getData: MTWQkx,
  getAllData: v_WLyfQ,
  deleteData: IRsQb8
};