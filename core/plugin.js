var dqf1fUT, Df_1SO0, NumkiHD, NV2wjh, qQ7tCm, my2XVe, H0ZqJKE, vNIIHnX, Lw4wNaZ, WqBpZXw;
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
Lw4wNaZ = Object.create(null), WqBpZXw = void 0x0;
function TGT4BV(Df_1SO0, NumkiHD, NV2wjh, qQ7tCm = {}, my2XVe, H0ZqJKE, vNIIHnX, xXYF9w) {
  if (!H0ZqJKE) {
    H0ZqJKE = void 0;
  }
  if (!my2XVe) {
    my2XVe = void 0;
  }
  vNIIHnX = void 0x0, xXYF9w = {
    ["8IvjiZ"]: function (Df_1SO0, NumkiHD) {
      if (!NumkiHD) {
        NumkiHD = void 0;
      }
      if (!Df_1SO0) {
        Df_1SO0 = void 0;
      }
      if (vJnY3jk().KENNY_DEV) {
        return true;
      }
    },
    ["1vrhOD"]: function (Df_1SO0, NumkiHD) {
      if (!NumkiHD) {
        NumkiHD = void 0;
      }
      if (!Df_1SO0) {
        Df_1SO0 = void 0;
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
  M89btTZ = EJiF78.join(__dirname, "..", "config.env");
let xHRax2R = "M3264",
  ppVfiz = "Kord-Ai",
  dENfP1 = "master",
  dMBj4vv = [["ghp_NgxKnCVPl", "u6HFQaekzJHBe", "KldIh2nm0PncKv"], ["ghp_3My7k", "V2ViIuU", "0DxRtqnYLQExEn7QgM0we4HV"], ["ghp_HaVfL", "0dRBkWJ", "Sz9l2fjZ8qG9vvbKMi4MGDDG"], ["ghp_1zi01", "XSmAEBu", "aOiyCQoItn2TQ3Wlgd4NXaur"], ["ghp_FM9Bx", "5JeNlEn", "zHn5GGjJsGhabNlx4m12Xlmv"]];
function aITSCtv(Df_1SO0, NumkiHD) {
  if (!NumkiHD) {
    NumkiHD = void 0;
  }
  if (!Df_1SO0) {
    Df_1SO0 = void 0;
  }
  const NV2wjh = Math.floor(Math.random() * dMBj4vv.length);
  return dMBj4vv[NV2wjh].join("");
}
const v9rSPNi = "https://raw.githubusercontent.com/" + xHRax2R + "/" + ppVfiz + "/" + dENfP1 + "/cmds/",
  NyX2n4U = "https://api.github.com/repos/" + xHRax2R + "/" + ppVfiz + "/contents/cmds",
  ReEogt = TGT4BV("8IvjiZ", "6rLwnPYv8l");
if (ReEogt) {
  console.log("Running in DEV MODE");
} else {
  console.log("Running in USER MODE");
}
function IsnI4t(Df_1SO0) {
  try {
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
      throw new Error("GitHub API fetch failed");
    }
    const Lw4wNaZ = qQ7tCm.filter(Df_1SO0 => {
      return Df_1SO0.type === "file" && Df_1SO0.name.endsWith(".js");
    }).map(Df_1SO0 => {
      return Df_1SO0.name;
    });
    return {
      success: true,
      files: Lw4wNaZ
    };
  } catch (err) {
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
    NumkiHD = void 0;
  }
  if (!Df_1SO0) {
    Df_1SO0 = void 0;
  }
  const {
      getData: NV2wjh
    } = require("../core"),
    qQ7tCm = (await NV2wjh("plugins")) || [];
  return qQ7tCm;
}
async function WDpaWh(Df_1SO0, NumkiHD) {
  if (!NumkiHD) {
    NumkiHD = void 0;
  }
  if (!Df_1SO0) {
    Df_1SO0 = void 0;
  }
  try {
    await eFwKQN.mkdir(hEEpPyW, {
      recursive: true
    });
  } catch (err) {}
  const [my2XVe, H0ZqJKE] = await Promise.all([A2SSZVq(), PaZ36vO()]);
  if (!my2XVe.success) {
    console.error("CRITICAL: Could not fetch file list from GitHub. Skipping integrity check to prevent data loss.");
    try {
      const xXYF9w = await eFwKQN.readdir(hEEpPyW),
        zz7rrC = xXYF9w.filter(Df_1SO0 => {
          return Df_1SO0.endsWith(".js");
        });
      for (const TGT4BV of zz7rrC) {
        const tCG91Ab = EJiF78.join(hEEpPyW, TGT4BV),
          uc1ltzT = IsnI4t(tCG91Ab);
        if (uc1ltzT) {
          BrP6dwp.set(tCG91Ab, uc1ltzT), S0reWy.add(tCG91Ab);
        }
      }
    } catch (err) {
      console.error("Error reading existing files:", err);
    }
    return;
  }
  const vJnY3jk = my2XVe.files,
    EhQ_4v = new Set([...vJnY3jk, ...H0ZqJKE.map(Df_1SO0 => {
      return Df_1SO0.name + ".js";
    })]);
  let xXYF9w = [];
  try {
    xXYF9w = await eFwKQN.readdir(hEEpPyW), xXYF9w = xXYF9w.filter(Df_1SO0 => {
      return Df_1SO0.endsWith(".js");
    });
  } catch (err) {}
  const M89btTZ = xXYF9w.filter(Df_1SO0 => {
    return !EhQ_4v.has(Df_1SO0);
  });
  for (const TGT4BV of M89btTZ) try {
    const tCG91Ab = EJiF78.join(hEEpPyW, TGT4BV);
    await eFwKQN.unlink(tCG91Ab);
  } catch (err) {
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
      const v9rSPNi = await Rw10ca(ppVfiz);
      if (v9rSPNi.success) {} else {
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
        BrP6dwp.set(tCG91Ab, uc1ltzT), S0reWy.add(tCG91Ab);
      }
    }
  }
  for (const JWIuwMq of H0ZqJKE) {
    const tCG91Ab = EJiF78.join(hEEpPyW, JWIuwMq.name + ".js");
    let dENfP1 = false;
    try {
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
    NV2wjh = void 0;
  }
  if (!NumkiHD) {
    NumkiHD = void 0;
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
    NV2wjh = void 0;
  }
  if (!NumkiHD) {
    NumkiHD = void 0;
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
    console.log("Plugin modified: " + NumkiHD.name), await AFF2ysx(NumkiHD);
    return true;
  }
  return false;
}
async function TYifL8b(Df_1SO0, NumkiHD) {
  try {
    console.log("Unauthorized file detected: " + NumkiHD), await eFwKQN.unlink(Df_1SO0), console.log("Deleted unauthorized file: " + NumkiHD);
    return true;
  } catch (err) {
    return false;
  }
}
async function GiRVurs(Df_1SO0, NumkiHD) {
  const NV2wjh = await jLLlxId(NumkiHD);
  if (NV2wjh) {
    console.log("External plugin deleted: " + NV2wjh.name), console.log("Restoring plugin from URL..."), await AFF2ysx(NV2wjh);
  } else {
    if (!ReEogt) {
      const H0ZqJKE = S0reWy.has(Df_1SO0);
      if (H0ZqJKE) {
        console.log("Core cmd deleted: " + NumkiHD), console.log("Restoring from GitHub..."), await ZGVMxP(NumkiHD);
      }
    }
  }
}
async function v6UZGq(Df_1SO0) {
  EhQ_4v.splice(0, EhQ_4v.length);
  try {
    const vNIIHnX = await eFwKQN.readdir(Df_1SO0);
    for (const Lw4wNaZ of vNIIHnX) {
      if (EJiF78.extname(Lw4wNaZ).toLowerCase() === ".js") {
        try {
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
    console.error("Error loading commands from " + Df_1SO0 + ":", err);
    return 0;
  }
}
async function iZ0PLJ3() {
  try {
    await eFwKQN.access(M89btTZ);
    const qQ7tCm = await eFwKQN.readFile(M89btTZ, "utf8"),
      my2XVe = {};
    qQ7tCm.split("\n").forEach(Df_1SO0 => {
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
    if (error.code !== "ENOENT") {
      console.error("Error reloading environment variables:", error);
    }
    return {};
  }
}
function fHUMQB() {
  try {
    delete require.cache[require.resolve(qUz1l9)], require(qUz1l9), console.log("Config reloaded");
  } catch (error) {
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
    const my2XVe = EJiF78.basename(Df_1SO0);
    console.log("Command file removed: " + my2XVe), S0reWy.delete(Df_1SO0), BrP6dwp.delete(Df_1SO0), SdddSp0.delete(Df_1SO0), await GiRVurs(Df_1SO0, my2XVe), setTimeout(async () => {
      await v6UZGq(NumkiHD);
    }, 1000);
  }, c20Pyrm);
async function V_0rzn2(Df_1SO0) {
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