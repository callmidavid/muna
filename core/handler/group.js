var TV_8ro, zf_aev, HMDUJrK, DM1saen, NeHpQny, lr_x5qD, tZ94Zqx, aAWLUg;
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
    return zf_aev.replace(new RegExp("@user", "g"), "@" + HMDUJrK.user).replace(new RegExp("&user", "g"), "@" + HMDUJrK.user).replace(new RegExp("@gname", "g"), HMDUJrK.gname).replace(new RegExp("&gname", "g"), HMDUJrK.gname).replace(new RegExp("@gdesc", "g"), HMDUJrK.gdesc).replace(new RegExp("&gdesc", "g"), HMDUJrK.gdesc).replace(new RegExp("@desc", "g"), HMDUJrK.gdesc).replace(new RegExp("&desc", "g"), HMDUJrK.gdesc).replace(new RegExp("@memcount", "g"), HMDUJrK.count).replace(new RegExp("&memcount", "g"), HMDUJrK.count).replace(new RegExp("@count", "g"), HMDUJrK.count).replace(new RegExp("&count", "g"), HMDUJrK.count).replace(new RegExp("@time", "g"), HMDUJrK.time).replace(new RegExp("&time", "g"), HMDUJrK.time);
  },
  WucPDj = async (zf_aev, HMDUJrK, DM1saen, NeHpQny, lr_x5qD) => {
    const gVL7VTb = DM1saen.split("@")[0],
      pCj3nj = await zf_aev.profilePictureUrl(DM1saen, "image").catch(() => {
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
          return gVL7VTb.participants.filter(zf_aev => {
            return zf_aev.admin;
          }).map(zf_aev => {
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
        Yk_oWb = (await yzJFIa("lidJids")) || {}, VsR3tyA = false;
        for (let Z2oGd8e of gVL7VTb.participants) {
          if (Z2oGd8e.id && Z2oGd8e.jid && !Yk_oWb[Z2oGd8e.id]) {
            Yk_oWb[Z2oGd8e.id] = Z2oGd8e.jid, VsR3tyA = true;
          }
        }
        if (VsR3tyA) {
          await vA69xF("lidJids", Yk_oWb);
        }
        EVCWpZ = (await yzJFIa("akick")) || [];
        for (let N0xAoe of pCj3nj) {
          N0xAoe = await rFA9NJ(HMDUJrK, zf_aev.id, N0xAoe.phoneNumber || N0xAoe.id);
          if (EVCWpZ.includes(N0xAoe)) {
            await HMDUJrK.sendMessage(zf_aev.id, {
              text: "```Auto Kicking @" + N0xAoe.split("@")[0] + "..```",
              mentions: [N0xAoe]
            }), await HMDUJrK.groupParticipantsUpdate(zf_aev.id, [N0xAoe], "remove");
            continue;
          }
          if (DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].add !== false) {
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
        if (zf_aev.action === "remove" && DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].remove !== false) {
          for (let N0xAoe of pCj3nj) {
            N0xAoe = await rFA9NJ(HMDUJrK, zf_aev.id, N0xAoe.phoneNumber || N0xAoe.id);
            const J9kAYS = await WucPDj(HMDUJrK, DM1saen[zf_aev.id].goodbye, N0xAoe, gVL7VTb, "❲ GOODBYE!! ❳");
            await HMDUJrK.sendMessage(zf_aev.id, J9kAYS);
          }
        } else {
          if (zf_aev.action === "demote" && DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].demote !== false) {
            if (!zf_aev.author) {
              return;
            }
            for (let Z2oGd8e of pCj3nj) {
              var YJNv1br;
              Z2oGd8e = await rFA9NJ(HMDUJrK, zf_aev.id, Z2oGd8e.phoneNumber || Z2oGd8e.id), zf_aev.author = await rFA9NJ(HMDUJrK, zf_aev.id, zf_aev.author), YJNv1br = "❐ *@" + Z2oGd8e.split("@")[0] + "* _demoted from admin by_ *@" + zf_aev.author.split("@")[0] + "*", await HMDUJrK.sendMessage(zf_aev.id, {
                text: YJNv1br,
                contextInfo: {
                  mentionedJid: [zf_aev.author, Z2oGd8e]
                }
              }), await CWMJ1Tv(500);
              const EN78id = Z2oGd8e === pljE4R || Z2oGd8e === ZSIv_FB || Z2oGd8e === SukUmpZ;
              if (DM1saen[zf_aev.id].antidemote !== false && !EN78id && zf_aev.author !== SukUmpZ && zf_aev.author !== pljE4R && zf_aev.author !== ZSIv_FB && tg00qGV(pljE4R) && tg00qGV(zf_aev.author)) {
                var sAZ1Fb;
                sAZ1Fb = "❐ @" + zf_aev.author.split("@")[0] + ", You shouldn't demote @" + Z2oGd8e.split("@")[0], await HMDUJrK.sendMessage(zf_aev.id, {
                  text: sAZ1Fb,
                  contextInfo: {
                    mentionedJid: [zf_aev.author, Z2oGd8e]
                  }
                }), await HMDUJrK.groupParticipantsUpdate(zf_aev.id, [Z2oGd8e], "promote");
              }
            }
          } else {
            if (zf_aev.action === "promote" && DM1saen[zf_aev.id].events !== false && DM1saen[zf_aev.id].promote !== false) {
              if (!zf_aev.author) {
                return;
              }
              for (let Z2oGd8e of pCj3nj) {
                var E1R6t11;
                Z2oGd8e = await rFA9NJ(HMDUJrK, zf_aev.id, Z2oGd8e.phoneNumber || Z2oGd8e.id), zf_aev.author = await rFA9NJ(HMDUJrK, zf_aev.id, zf_aev.author), E1R6t11 = "❐ *@" + Z2oGd8e.split("@")[0] + "* _promoted to admin by_ *@" + zf_aev.author.split("@")[0] + "*", await HMDUJrK.sendMessage(zf_aev.id, {
                  text: E1R6t11,
                  contextInfo: {
                    mentionedJid: [zf_aev.author, Z2oGd8e]
                  }
                }), await CWMJ1Tv(500);
                const EN78id = Z2oGd8e === pljE4R || Z2oGd8e === ZSIv_FB || Z2oGd8e === SukUmpZ;
                if (DM1saen[zf_aev.id].antipromote !== false && !EN78id && zf_aev.author !== SukUmpZ && zf_aev.author !== pljE4R && zf_aev.author !== ZSIv_FB && tg00qGV(pljE4R) && tg00qGV(zf_aev.author)) {
                  var WD_k1m;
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
      console.error("Error in group event handler:", err);
    }
  };
function VbnmiL() {
  VbnmiL = function () {};
}
module.exports = {
  handle: EVCWpZ
};