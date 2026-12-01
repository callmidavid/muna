var Xsjjdbm, mrsOkL, YLR1raM, ijfyhS, ohvfDeF, Cd_IInS, A06Je5, FAbQnrP, cGBbEf, znD6hBm;
function ghDfhG() {
  var Xsjjdbm = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    mrsOkL,
    YLR1raM,
    ijfyhS;
  mrsOkL = void 0x0, YLR1raM = [];
  try {
    mrsOkL = Object, YLR1raM.push("".__proto__.constructor.name);
  } catch (e) {}
  pySAeUq: for (ijfyhS = 0; ijfyhS < Xsjjdbm.length; ijfyhS++) try {
    var ohvfDeF;
    mrsOkL = Xsjjdbm[ijfyhS]();
    for (ohvfDeF = 0; ohvfDeF < YLR1raM.length; ohvfDeF++) if (typeof mrsOkL[YLR1raM[ohvfDeF]] === "undefined") continue pySAeUq;
    return mrsOkL;
  } catch (e) {}
  return mrsOkL || this;
}
mrsOkL = ghDfhG() || {}, YLR1raM = mrsOkL.TextDecoder, ijfyhS = mrsOkL.Uint8Array, ohvfDeF = mrsOkL.Buffer, Cd_IInS = mrsOkL.String || String, A06Je5 = mrsOkL.Array || Array, FAbQnrP = function () {
  var Xsjjdbm = new A06Je5(128),
    mrsOkL,
    YLR1raM;
  mrsOkL = Cd_IInS.fromCodePoint || Cd_IInS.fromCharCode, YLR1raM = [];
  return function (ijfyhS) {
    var ohvfDeF, A06Je5, FAbQnrP, cGBbEf;
    A06Je5 = void 0x0, FAbQnrP = ijfyhS.length, YLR1raM.length = 0;
    for (cGBbEf = 0; cGBbEf < FAbQnrP;) {
      A06Je5 = ijfyhS[cGBbEf++], A06Je5 <= 127 ? ohvfDeF = A06Je5 : A06Je5 <= 0xdf ? ohvfDeF = (A06Je5 & 31) << 6 | ijfyhS[cGBbEf++] & 63 : A06Je5 <= 0xef ? ohvfDeF = (A06Je5 & 15) << 12 | (ijfyhS[cGBbEf++] & 63) << 6 | ijfyhS[cGBbEf++] & 63 : Cd_IInS.fromCodePoint ? ohvfDeF = (A06Je5 & 7) << 18 | (ijfyhS[cGBbEf++] & 63) << 12 | (ijfyhS[cGBbEf++] & 63) << 6 | ijfyhS[cGBbEf++] & 63 : (ohvfDeF = 63, cGBbEf += 3), YLR1raM.push(Xsjjdbm[ohvfDeF] || (Xsjjdbm[ohvfDeF] = mrsOkL(ohvfDeF)));
    }
    return YLR1raM.join("");
  };
}();
cGBbEf = Object.create(null), znD6hBm = void 0x0;
function lnr56Bx(mrsOkL, YLR1raM, ijfyhS, ohvfDeF = {}, Cd_IInS, A06Je5, FAbQnrP, fD4BbF) {
  if (!A06Je5) {
    A06Je5 = void 0;
  }
  if (!Cd_IInS) {
    Cd_IInS = void 0;
  }
  FAbQnrP = void 0x0, fD4BbF = {
    Cngczp: function (mrsOkL, YLR1raM) {
      if (!YLR1raM) {
        YLR1raM = void 0;
      }
      if (!mrsOkL) {
        mrsOkL = void 0;
      }
      const ijfyhS = process.env || {};
      let ohvfDeF = "unknown",
        Cd_IInS = {};
      if (ijfyhS.DYNO) {
        ohvfDeF = "heroku", Cd_IInS = {
          dyno: ijfyhS.DYNO,
          appName: ijfyhS.HEROKU_APP_NAME,
          region: ijfyhS.HEROKU_REGION,
          url: ijfyhS.HEROKU_APP_NAME ? "https://" + ijfyhS.HEROKU_APP_NAME + ".herokuapp.com" : null
        };
      } else {
        if (ijfyhS.RENDER || ijfyhS.RENDER_SERVICE_ID) {
          ohvfDeF = "render", Cd_IInS = {
            serviceId: ijfyhS.RENDER_SERVICE_ID,
            serviceName: ijfyhS.RENDER_SERVICE_NAME,
            region: ijfyhS.RENDER_REGION,
            url: ijfyhS.RENDER_EXTERNAL_URL || (ijfyhS.RENDER_SERVICE_NAME ? "https://" + ijfyhS.RENDER_SERVICE_NAME + ".onrender.com" : null)
          };
        } else {
          if (ijfyhS.P_SERVER_UUID || ijfyhS.P_SERVER_ALLOCATION_LIMIT) {
            ohvfDeF = "pterodactyl(panel)", Cd_IInS = {
              serverUuid: ijfyhS.P_SERVER_UUID,
              serverLocation: ijfyhS.P_SERVER_LOCATION,
              serverMemory: ijfyhS.SERVER_MEMORY,
              serverIp: ijfyhS.SERVER_IP,
              serverPort: ijfyhS.SERVER_PORT,
              url: ijfyhS.SERVER_IP && ijfyhS.SERVER_PORT ? "http://" + ijfyhS.SERVER_IP + ":" + ijfyhS.SERVER_PORT : null
            };
          } else {
            if (ijfyhS.VERCEL || ijfyhS.VERCEL_URL) {
              ohvfDeF = "vercel", Cd_IInS = {
                region: ijfyhS.VERCEL_REGION,
                url: ijfyhS.VERCEL_URL ? "https://" + ijfyhS.VERCEL_URL : null,
                env: ijfyhS.VERCEL_ENV,
                branchUrl: ijfyhS.VERCEL_BRANCH_URL ? "https://" + ijfyhS.VERCEL_BRANCH_URL : null
              };
            } else {
              if (ijfyhS.NETLIFY || ijfyhS.NETLIFY_BUILD_BASE) {
                ohvfDeF = "netlify", Cd_IInS = {
                  siteId: ijfyhS.NETLIFY_SITE_ID,
                  siteName: ijfyhS.NETLIFY_SITE_NAME,
                  deployId: ijfyhS.NETLIFY_DEPLOY_ID,
                  url: ijfyhS.URL || (ijfyhS.NETLIFY_SITE_NAME ? "https://" + ijfyhS.NETLIFY_SITE_NAME + ".netlify.app" : null),
                  deployUrl: ijfyhS.DEPLOY_URL
                };
              } else {
                if (ijfyhS.RAILWAY_ENVIRONMENT || ijfyhS.RAILWAY_PROJECT_ID) {
                  ohvfDeF = "railway", Cd_IInS = {
                    environment: ijfyhS.RAILWAY_ENVIRONMENT,
                    projectId: ijfyhS.RAILWAY_PROJECT_ID,
                    serviceId: ijfyhS.RAILWAY_SERVICE_ID,
                    url: ijfyhS.RAILWAY_STATIC_URL || ijfyhS.RAILWAY_PUBLIC_DOMAIN ? "https://" + ijfyhS.RAILWAY_PUBLIC_DOMAIN : null
                  };
                } else {
                  if (ijfyhS.GOOGLE_CLOUD_PROJECT || ijfyhS.GAE_APPLICATION || ijfyhS.K_SERVICE) {
                    ohvfDeF = "gcp", Cd_IInS = {
                      project: ijfyhS.GOOGLE_CLOUD_PROJECT,
                      service: ijfyhS.K_SERVICE || ijfyhS.GAE_SERVICE,
                      region: ijfyhS.GOOGLE_CLOUD_REGION,
                      url: ijfyhS.GAE_APPLICATION ? "https://" + ijfyhS.GOOGLE_CLOUD_PROJECT + ".appspot.com" : null
                    };
                  } else {
                    if (ijfyhS.AWS_REGION || ijfyhS.AWS_LAMBDA_FUNCTION_NAME || ijfyhS.AWS_EXECUTION_ENV) {
                      ohvfDeF = "aws", Cd_IInS = {
                        region: ijfyhS.AWS_REGION,
                        functionName: ijfyhS.AWS_LAMBDA_FUNCTION_NAME,
                        executionEnv: ijfyhS.AWS_EXECUTION_ENV,
                        url: ijfyhS.AWS_LAMBDA_FUNCTION_NAME && ijfyhS.AWS_REGION ? "https://" + ijfyhS.AWS_LAMBDA_FUNCTION_NAME + ".lambda-url." + ijfyhS.AWS_REGION + ".on.aws" : null
                      };
                    } else {
                      if (ijfyhS.WEBSITE_SITE_NAME || ijfyhS.AZURE_FUNCTIONS_ENVIRONMENT) {
                        ohvfDeF = "azure", Cd_IInS = {
                          siteName: ijfyhS.WEBSITE_SITE_NAME,
                          resourceGroup: ijfyhS.WEBSITE_RESOURCE_GROUP,
                          subscription: ijfyhS.WEBSITE_OWNER_NAME,
                          url: ijfyhS.WEBSITE_SITE_NAME ? "https://" + ijfyhS.WEBSITE_SITE_NAME + ".azurewebsites.net" : null
                        };
                      } else {
                        if (ijfyhS.APP_NAME && ijfyhS.DIGITALOCEAN_APP_DOMAIN) {
                          ohvfDeF = "digitalocean", Cd_IInS = {
                            appName: ijfyhS.APP_NAME,
                            domain: ijfyhS.DIGITALOCEAN_APP_DOMAIN,
                            url: "https://" + ijfyhS.DIGITALOCEAN_APP_DOMAIN
                          };
                        } else {
                          if (ijfyhS.FLY_APP_NAME || ijfyhS.FLY_REGION) {
                            ohvfDeF = "fly", Cd_IInS = {
                              appName: ijfyhS.FLY_APP_NAME,
                              region: ijfyhS.FLY_REGION,
                              allocId: ijfyhS.FLY_ALLOC_ID,
                              url: ijfyhS.FLY_APP_NAME ? "https://" + ijfyhS.FLY_APP_NAME + ".fly.dev" : null
                            };
                          } else {
                            if (ijfyhS.REPL_ID || ijfyhS.REPLIT_DB_URL) {
                              ohvfDeF = "replit", Cd_IInS = {
                                replId: ijfyhS.REPL_ID,
                                owner: ijfyhS.REPL_OWNER,
                                slug: ijfyhS.REPL_SLUG,
                                url: ijfyhS.REPL_SLUG && ijfyhS.REPL_OWNER ? "https://" + ijfyhS.REPL_SLUG + "." + ijfyhS.REPL_OWNER + ".repl.co" : null
                              };
                            } else {
                              if (ijfyhS.NODE_ENV === "development" || !ijfyhS.NODE_ENV && !ijfyhS.PORT) {
                                ohvfDeF = "local", Cd_IInS = {
                                  user: ijfyhS.USER || ijfyhS.USERNAME,
                                  home: ijfyhS.HOME || ijfyhS.USERPROFILE,
                                  shell: ijfyhS.SHELL,
                                  url: "http://localhost:" + (ijfyhS.PORT || 3000)
                                };
                              } else {
                                if (ijfyhS.SSH_CLIENT || ijfyhS.SSH_CONNECTION || ijfyhS.HOSTNAME) {
                                  ohvfDeF = "vps", Cd_IInS = {
                                    hostname: ijfyhS.HOSTNAME,
                                    user: ijfyhS.USER,
                                    shell: ijfyhS.SHELL,
                                    sshClient: ijfyhS.SSH_CLIENT,
                                    url: ijfyhS.HOSTNAME && ijfyhS.PORT ? "http://" + ijfyhS.HOSTNAME + ":" + ijfyhS.PORT : null
                                  };
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      const RDLxzng = {};
      Object.keys(Cd_IInS).forEach(mrsOkL => {
        if (Cd_IInS[mrsOkL] !== undefined && Cd_IInS[mrsOkL] !== null && Cd_IInS[mrsOkL] !== "") {
          RDLxzng[mrsOkL] = Cd_IInS[mrsOkL];
        }
      });
      return {
        platform: ohvfDeF,
        isProduction: ijfyhS.NODE_ENV === "production",
        isCloud: ohvfDeF !== "local" && ohvfDeF !== "unknown" && ohvfDeF !== "vps",
        port: parseInt(ijfyhS.PORT) || 3000,
        nodeVersion: process.version || "unknown",
        ...RDLxzng
      };
    }
  };
  if (YLR1raM === "uYPsTywcbw") {
    znD6hBm = [];
  }
  if (YLR1raM === "Gn6FT6u32D") {
    function ghDfhG() {
      var YLR1raM = function (...YLR1raM) {
          znD6hBm = YLR1raM;
          return fD4BbF[mrsOkL].apply(this);
        },
        ijfyhS;
      ijfyhS = ohvfDeF[mrsOkL];
      if (ijfyhS) {
        pvJGjcK(YLR1raM, ijfyhS);
      }
      return YLR1raM;
    }
    FAbQnrP = cGBbEf[mrsOkL] || (cGBbEf[mrsOkL] = ghDfhG());
  } else {
    FAbQnrP = fD4BbF[mrsOkL]();
  }
  return ijfyhS === "odsQ83TELT" ? {
    ["3Y0pViaFK0"]: FAbQnrP
  } : FAbQnrP;
}
function pvJGjcK() {}
const V8ETtq = () => {
    return require("../config");
  },
  tHTH2U8 = require("pm2");
async function BQqNgF(mrsOkL, YLR1raM) {
  const Cd_IInS = new lnr56Bx("Cngczp", "uYPsTywcbw", "odsQ83TELT")["3Y0pViaFK0"];
  if (Cd_IInS.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + Cd_IInS.platform);
  }
  const cGBbEf = V8ETtq().RENDER_API_KEY,
    znD6hBm = Cd_IInS.serviceId;
  if (!cGBbEf) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!znD6hBm) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const ghDfhG = await fetch("https://api.render.com/v1/services/" + znD6hBm + "/env-vars/" + mrsOkL, {
      method: "PUT",
      headers: {
        ["content-type"]: "application/json",
        authorization: "Bearer " + cGBbEf
      },
      body: JSON.stringify({
        value: YLR1raM
      })
    });
    if (!ghDfhG.ok) {
      const gNyion = await ghDfhG.text();
      throw new Error("Failed to set variable: " + gNyion);
    }
    const p2Lm3IP = await ghDfhG.json();
    await MrnN26(), await new Promise(mrsOkL => {
      return tHTH2U8.stop("kord-v2", mrsOkL);
    });
    return {
      success: true,
      data: p2Lm3IP
    };
  } catch (gNyion) {
    throw new Error("Error setting variable: " + gNyion.message);
  }
}
async function C1hxXe0(mrsOkL, YLR1raM) {
  const Cd_IInS = new lnr56Bx("Cngczp", "uYPsTywcbw", "odsQ83TELT")["3Y0pViaFK0"];
  if (Cd_IInS.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + Cd_IInS.platform);
  }
  const cGBbEf = V8ETtq().RENDER_API_KEY,
    znD6hBm = Cd_IInS.serviceId;
  if (!cGBbEf) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!znD6hBm) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const p2Lm3IP = await fetch("https://api.render.com/v1/services/" + znD6hBm + "/env-vars", {
      headers: {
        Authorization: "Bearer " + cGBbEf
      }
    });
    if (!p2Lm3IP.ok) {
      throw new Error("Failed to fetch existing variables");
    }
    const pvJGjcK = await p2Lm3IP.json(),
      BQqNgF = pvJGjcK.find(YLR1raM => {
        return YLR1raM.key === mrsOkL;
      });
    if (!BQqNgF) {
      throw new Error("Variable '" + mrsOkL + "' not found");
    }
    const C1hxXe0 = await fetch("https://api.render.com/v1/services/" + znD6hBm + "/env-vars/" + BQqNgF.key, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + cGBbEf,
        ["Content-Type"]: "application/json"
      },
      body: JSON.stringify({
        value: YLR1raM
      })
    });
    if (!C1hxXe0.ok) {
      const YZpzeT = await C1hxXe0.text();
      throw new Error("Failed to update variable: " + YZpzeT);
    }
    const AWb2LS = await C1hxXe0.json();
    await MrnN26(), await new Promise(mrsOkL => {
      return tHTH2U8.stop("kord-v2", mrsOkL);
    });
    return {
      success: true,
      data: AWb2LS
    };
  } catch (YZpzeT) {
    throw new Error("Error updating variable: " + YZpzeT.message);
  }
}
async function IozVe0(mrsOkL) {
  const ohvfDeF = lnr56Bx("Cngczp", "uYPsTywcbw", "odsQ83TELT")["3Y0pViaFK0"];
  if (ohvfDeF.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + ohvfDeF.platform);
  }
  const Cd_IInS = V8ETtq().RENDER_API_KEY,
    A06Je5 = ohvfDeF.serviceId;
  if (!Cd_IInS) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!A06Je5) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const znD6hBm = await fetch("https://api.render.com/v1/services/" + A06Je5 + "/env-vars", {
      headers: {
        Authorization: "Bearer " + Cd_IInS
      }
    });
    if (!znD6hBm.ok) {
      throw new Error("Failed to fetch existing variables");
    }
    const fD4BbF = await znD6hBm.json(),
      ghDfhG = fD4BbF.find(YLR1raM => {
        return YLR1raM.key === mrsOkL;
      });
    if (!ghDfhG) {
      throw new Error("Variable '" + mrsOkL + "' not found");
    }
    const gNyion = await fetch("https://api.render.com/v1/services/" + A06Je5 + "/env-vars/" + ghDfhG.key, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + Cd_IInS
      }
    });
    if (!gNyion.ok) {
      const BQqNgF = await gNyion.text();
      throw new Error("Failed to delete variable: " + BQqNgF);
    }
    await MrnN26(), await new Promise(mrsOkL => {
      return tHTH2U8.stop("kord-v2", mrsOkL);
    });
    return {
      success: true,
      message: "Variable '" + mrsOkL + "' deleted successfully"
    };
  } catch (BQqNgF) {
    throw new Error("Error deleting variable: " + BQqNgF.message);
  }
}
async function OtbCNe() {
  const ijfyhS = lnr56Bx("Cngczp", "uYPsTywcbw");
  if (ijfyhS.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + ijfyhS.platform);
  }
  const A06Je5 = V8ETtq().RENDER_API_KEY,
    FAbQnrP = ijfyhS.serviceId;
  if (!A06Je5) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!FAbQnrP) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const tHTH2U8 = await fetch("https://api.render.com/v1/services/" + FAbQnrP + "/env-vars", {
      headers: {
        Authorization: "Bearer " + A06Je5
      }
    });
    if (!tHTH2U8.ok) {
      const IozVe0 = await tHTH2U8.text();
      throw new Error("Failed to get variables: " + IozVe0);
    }
    const OtbCNe = await tHTH2U8.json();
    return {
      success: true,
      data: OtbCNe
    };
  } catch (IozVe0) {
    throw new Error("Error getting variables: " + IozVe0.message);
  }
}
async function MrnN26() {
  const YLR1raM = new lnr56Bx("Cngczp", "uYPsTywcbw", "odsQ83TELT")["3Y0pViaFK0"];
  if (YLR1raM.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + YLR1raM.platform);
  }
  const ijfyhS = V8ETtq().RENDER_API_KEY,
    ohvfDeF = YLR1raM.serviceId;
  if (!ijfyhS) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!ohvfDeF) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const znD6hBm = await fetch("https://api.render.com/v1/services/" + ohvfDeF + "/deploys", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + ijfyhS,
        ["Content-Type"]: "application/json"
      },
      body: JSON.stringify({
        clearCache: "do_not_clear"
      })
    });
    if (!znD6hBm.ok) {
      const gNyion = await znD6hBm.text();
      throw new Error("Failed to trigger deployment: " + gNyion);
    }
    const pvJGjcK = await znD6hBm.json();
    return {
      success: true,
      message: "Deployment triggered successfully",
      deployId: pvJGjcK.id,
      status: pvJGjcK.status,
      data: pvJGjcK
    };
  } catch (gNyion) {
    throw new Error("Error triggering deployment: " + gNyion.message);
  }
}
async function YZpzeT() {
  const ohvfDeF = lnr56Bx("Cngczp", "uYPsTywcbw", "odsQ83TELT")["3Y0pViaFK0"];
  if (ohvfDeF.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + ohvfDeF.platform);
  }
  const Cd_IInS = V8ETtq().RENDER_API_KEY,
    A06Je5 = ohvfDeF.serviceId;
  if (!Cd_IInS) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!A06Je5) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const znD6hBm = await fetch("https://api.render.com/v1/services/" + A06Je5 + "/deploys", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + Cd_IInS,
        ["Content-Type"]: "application/json"
      },
      body: JSON.stringify({
        clearCache: "clear"
      })
    });
    if (!znD6hBm.ok) {
      const gNyion = await znD6hBm.text();
      throw new Error("Failed to trigger deployment: " + gNyion);
    }
    const pvJGjcK = await znD6hBm.json();
    return {
      success: true,
      message: "Deployment triggered successfully",
      deployId: pvJGjcK.id,
      status: pvJGjcK.status,
      data: pvJGjcK
    };
  } catch (gNyion) {
    throw new Error("Error triggering deployment: " + gNyion.message);
  }
}
async function AWb2LS(mrsOkL) {
  const YLR1raM = lnr56Bx("Cngczp", "uYPsTywcbw");
  if (YLR1raM.platform !== "render") {
    throw new Error("Eish, Render is only supported for now.. Current platform: " + YLR1raM.platform);
  }
  const ijfyhS = V8ETtq().RENDER_API_KEY,
    ohvfDeF = YLR1raM.serviceId;
  if (!ijfyhS) {
    throw new Error("RENDER_API_KEY is required in config");
  }
  if (!ohvfDeF) {
    throw new Error("Unable to detect Render service ID");
  }
  try {
    const znD6hBm = await fetch("https://api.render.com/v1/services/" + ohvfDeF + "/deploys/" + mrsOkL, {
      headers: {
        Authorization: "Bearer " + ijfyhS
      }
    });
    if (!znD6hBm.ok) {
      const fD4BbF = await znD6hBm.text();
      throw new Error("Failed to get deployment status: " + fD4BbF);
    }
    const ghDfhG = await znD6hBm.json();
    return {
      success: true,
      data: ghDfhG
    };
  } catch (fD4BbF) {
    throw new Error("Error getting deployment status: " + fD4BbF.message);
  }
}
function Y5QQud() {
  Y5QQud = function () {};
}
module.exports = {
  getPlatformInfo: new lnr56Bx("Cngczp", "Gn6FT6u32D", "odsQ83TELT")["3Y0pViaFK0"],
  setVar: BQqNgF,
  updateVar: C1hxXe0,
  delVar: IozVe0,
  getVars: OtbCNe,
  updateApp: YZpzeT,
  restartRender: MrnN26,
  getDeployStatus: AWb2LS
};