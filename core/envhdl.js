var _O2l7c, GxX6L_u, J6j3GiF, Gl0SFR, H4kbpS, GuAi6X, xvTZmMN, soWOYp;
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
const ZVUPBZ = async (GxX6L_u, J6j3GiF, Gl0SFR = {}) => {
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
      OroY0Gx = await xvTZmMN.readFile(idheMo, "utf8"), ZVUPBZ = true;
    } catch (err) {
      if (!B_OCljc && err.code === "ENOENT") {
        throw new Error("config.env file not found and create option is false");
      }
      if (err.code !== "ENOENT") {
        throw new Error("Read error: " + err.message);
      }
    }
    const P6y9Ef = GxX6L_u => {
        if (GxX6L_u === null || GxX6L_u === undefined) {
          return "";
        }
        if (typeof GxX6L_u === "string" && (GxX6L_u.includes(" ") || GxX6L_u.includes("#") || GxX6L_u.includes("\""))) {
          return "\"" + GxX6L_u.replace(new RegExp("\"", "g"), "\\\"") + "\"";
        }
        return GxX6L_u.toString();
      },
      DR5BdA = OroY0Gx.split("\n"),
      DyIX01l = DR5BdA.findIndex(J6j3GiF => {
        const GuAi6X = J6j3GiF.trim();
        return GuAi6X.startsWith("" + GxX6L_u + "=") && !GuAi6X.startsWith("#");
      });
    if (QMiAQPP) {
      if (DyIX01l !== -1) {
        DR5BdA.splice(DyIX01l, 1);
      }
    } else {
      const S7nLXn = P6y9Ef(J6j3GiF),
        Ovd7z6G = "" + GxX6L_u + "=" + S7nLXn;
      if (DyIX01l !== -1) {
        DR5BdA[DyIX01l] = Ovd7z6G;
      } else {
        const XbPv_n = DR5BdA.findLastIndex(GxX6L_u => {
          return GxX6L_u.trim() !== "";
        });
        if (XbPv_n !== -1) {
          DR5BdA.splice(XbPv_n + 1, 0, Ovd7z6G);
        } else {
          DR5BdA.unshift(Ovd7z6G);
        }
      }
    }
    const CgQUwq6 = DR5BdA.join("\n").replace(new RegExp("\\n\\n\\n+", "g"), "\n\n").replace(new RegExp("^\\n+", ""), "").replace(new RegExp("\\n+$", ""), "\n");
    try {
      await xvTZmMN.writeFile(idheMo, CgQUwq6, "utf8");
      if (!QMiAQPP) {
        process.env[GxX6L_u] = J6j3GiF?.toString();
      } else {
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
      throw new Error("Write error: " + err.message);
    }
  },
  OgOuob = async (GxX6L_u, J6j3GiF = "add") => {
    const GuAi6X = process.env.SUDO || "",
      xvTZmMN = GuAi6X ? GuAi6X.split(",").map(GxX6L_u => {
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
      await ZVUPBZ("SUDO", OgOuob);
      return {
        success: true,
        action: J6j3GiF,
        number: GxX6L_u,
        oldValue: GuAi6X,
        newValue: OgOuob
      };
    } catch (err) {
      throw new Error("Failed to update SUDO: " + err.message);
    }
  },
  bzJC6W = GxX6L_u => {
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
    const Gl0SFR = require("fs/promises"),
      H4kbpS = require("path"),
      GuAi6X = H4kbpS.join(__dirname, "../config.env");
    try {
      const QMiAQPP = await Gl0SFR.readFile(GuAi6X, "utf8"),
        B_OCljc = QMiAQPP.split("\n").map(GxX6L_u => {
          return GxX6L_u.trim();
        }).filter(GxX6L_u => {
          return GxX6L_u && !GxX6L_u.startsWith("#") && GxX6L_u.includes("=");
        }).map(GxX6L_u => {
          return GxX6L_u.split("=")[0];
        });
      return B_OCljc;
    } catch (err) {
      throw new Error("Failed to read env file: " + err.message);
    }
  },
  HDyWzgp = GxX6L_u => {
    return OgOuob(GxX6L_u, "add");
  },
  MHD1hSx = GxX6L_u => {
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