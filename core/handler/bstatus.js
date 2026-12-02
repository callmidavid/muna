var WvWkkL, olI1dB, _3H5pJ5, XipO3um, JnGB99q, cRbzDqU, aSTxwH, EKfFfO;
function S4jnrf() {
  var WvWkkL = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    olI1dB,
    _3H5pJ5,
    XipO3um;
  olI1dB = void 0x0, _3H5pJ5 = [];
  try {
    olI1dB = Object, _3H5pJ5.push("".__proto__.constructor.name);
  } catch (e) {}
  RuJNQQ: for (XipO3um = 0; XipO3um < WvWkkL.length; XipO3um++) try {
    var JnGB99q;
    olI1dB = WvWkkL[XipO3um]();
    for (JnGB99q = 0; JnGB99q < _3H5pJ5.length; JnGB99q++) if (typeof olI1dB[_3H5pJ5[JnGB99q]] === "undefined") continue RuJNQQ;
    return olI1dB;
  } catch (e) {}
  return olI1dB || this;
}
olI1dB = S4jnrf() || {}, _3H5pJ5 = olI1dB.TextDecoder, XipO3um = olI1dB.Uint8Array, JnGB99q = olI1dB.Buffer, cRbzDqU = olI1dB.String || String, aSTxwH = olI1dB.Array || Array, EKfFfO = function () {
  var WvWkkL = new aSTxwH(0x80),
    olI1dB,
    _3H5pJ5;
  olI1dB = cRbzDqU.fromCodePoint || cRbzDqU.fromCharCode, _3H5pJ5 = [];
  return function (XipO3um) {
    var JnGB99q, aSTxwH, EKfFfO, bGVMeF1;
    aSTxwH = void 0x0, EKfFfO = XipO3um.length, _3H5pJ5.length = 0;
    for (bGVMeF1 = 0; bGVMeF1 < EKfFfO;) {
      aSTxwH = XipO3um[bGVMeF1++], aSTxwH <= 0x7f ? JnGB99q = aSTxwH : aSTxwH <= 0xdf ? JnGB99q = (aSTxwH & 0x1f) << 6 | XipO3um[bGVMeF1++] & 63 : aSTxwH <= 0xef ? JnGB99q = (aSTxwH & 15) << 12 | (XipO3um[bGVMeF1++] & 63) << 6 | XipO3um[bGVMeF1++] & 63 : cRbzDqU.fromCodePoint ? JnGB99q = (aSTxwH & 7) << 18 | (XipO3um[bGVMeF1++] & 63) << 12 | (XipO3um[bGVMeF1++] & 63) << 6 | XipO3um[bGVMeF1++] & 63 : (JnGB99q = 63, bGVMeF1 += 0x3), _3H5pJ5.push(WvWkkL[JnGB99q] || (WvWkkL[JnGB99q] = olI1dB(JnGB99q)));
    }
    return _3H5pJ5.join("");
  };
}();
function J8_yEM(olI1dB, _3H5pJ5, XipO3um) {
  switch (olI1dB) {
    case "aX_PRVN":
      return _3H5pJ5 * XipO3um;
  }
}
const iAQAD3x = require("axios"),
  FBlk6f = () => {
    return require("../../config");
  },
  {
    timeAgo: L99cJ0
  } = require("../func"),
  {
    secondsToHms: TJWXmK
  } = require("../tools");
let H7G5Etq;
async function hRapE7() {
  try {
    const XipO3um = "" + FBlk6f().OWNER_NAME + "(" + FBlk6f().BOT_NAME + ")",
      JnGB99q = [(process.env.KORD_DASH_URL || "https://muna-pair.onrender.com").replace(new RegExp("\\/$", ""), "")];
    let cRbzDqU = !0x1;
    for (const aSTxwH of JnGB99q) try {
      const thcTldB = await iAQAD3x.post("" + aSTxwH + "/api/status/heartbeat", {
        botId: XipO3um,
        metadata: {
          version: require("../../package.json").version,
          msgC: "" + global.stats.msgc,
          cmdC: [...global.stats.cmdc.values()].reduce((olI1dB, _3H5pJ5) => {
            return olI1dB + _3H5pJ5;
          }, 0),
          uptime: await TJWXmK(process.uptime()),
          lastActive: L99cJ0(Date.now())
        }
      }, {
        headers: {
          ["x-api-key"]: "kordAi.key",
          ["Content-Type"]: "application/json"
        },
        timeout: 5000
      });
      if (thcTldB.data.status === "success") {
        cRbzDqU = !0x0;
        break;
      }
    } catch (error) {
      if (error.response) {
        console.error("Heartbeat via " + aSTxwH + " failed (" + error.response.status + "): " + (error.response.data?.message || "Unknown error"));
      } else {
        console.error("Heartbeat via " + aSTxwH + " failed: " + error.message);
      }
    }
    if (!cRbzDqU) {
      console.error("Heartbeat failed on all domains");
    }
  } catch (error) {
    console.error("Error sending heartbeat:", error.message);
  }
}
async function VK4t5h() {
  if (H7G5Etq) {
    clearInterval(H7G5Etq);
  }
  const XipO3um = async () => {
    try {
      await hRapE7();
    } catch (error) {
      setTimeout(XipO3um, 5000);
    }
  };
  await XipO3um(), H7G5Etq = setInterval(hRapE7, J8_yEM("aX_PRVN", 5, 0x3c) * 0x3e8);
}
async function TRuV58() {
  if (H7G5Etq) {
    clearInterval(H7G5Etq), H7G5Etq = null;
  }
}
function XGV02D() {
  XGV02D = function () {};
}
module.exports = {
  sendStatus: hRapE7,
  startStatus: VK4t5h,
  stopStatus: TRuV58
};