var K6yn_x, fFfvKj, EAgP4nl, TeorAg, qFtZYN, MgV0Nia, mhhBR3z, JFRHcW;
function Mkr9AU() {
  var K6yn_x = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    fFfvKj,
    EAgP4nl,
    TeorAg;
  fFfvKj = void 0x0, EAgP4nl = [];
  try {
    fFfvKj = Object, EAgP4nl.push("".__proto__.constructor.name);
  } catch (e) {}
  XuPmkn: for (TeorAg = 0; TeorAg < K6yn_x.length; TeorAg++) try {
    var qFtZYN;
    fFfvKj = K6yn_x[TeorAg]();
    for (qFtZYN = 0; qFtZYN < EAgP4nl.length; qFtZYN++) if (typeof fFfvKj[EAgP4nl[qFtZYN]] === "undefined") continue XuPmkn;
    return fFfvKj;
  } catch (e) {}
  return fFfvKj || this;
}
fFfvKj = Mkr9AU() || {}, EAgP4nl = fFfvKj.TextDecoder, TeorAg = fFfvKj.Uint8Array, qFtZYN = fFfvKj.Buffer, MgV0Nia = fFfvKj.String || String, mhhBR3z = fFfvKj.Array || Array, JFRHcW = function () {
  var K6yn_x = new mhhBR3z(0x80),
    fFfvKj,
    EAgP4nl;
  fFfvKj = MgV0Nia.fromCodePoint || MgV0Nia.fromCharCode, EAgP4nl = [];
  return function (TeorAg) {
    var qFtZYN, mhhBR3z, JFRHcW, kSMQuBU;
    mhhBR3z = void 0x0, JFRHcW = TeorAg.length, EAgP4nl.length = 0;
    for (kSMQuBU = 0; kSMQuBU < JFRHcW;) {
      mhhBR3z = TeorAg[kSMQuBU++], mhhBR3z <= 0x7f ? qFtZYN = mhhBR3z : mhhBR3z <= 0xdf ? qFtZYN = (mhhBR3z & 0x1f) << 6 | TeorAg[kSMQuBU++] & 63 : mhhBR3z <= 0xef ? qFtZYN = (mhhBR3z & 15) << 12 | (TeorAg[kSMQuBU++] & 63) << 6 | TeorAg[kSMQuBU++] & 63 : MgV0Nia.fromCodePoint ? qFtZYN = (mhhBR3z & 7) << 18 | (TeorAg[kSMQuBU++] & 63) << 12 | (TeorAg[kSMQuBU++] & 63) << 6 | TeorAg[kSMQuBU++] & 63 : (qFtZYN = 63, kSMQuBU += 0x3), EAgP4nl.push(K6yn_x[qFtZYN] || (K6yn_x[qFtZYN] = fFfvKj(qFtZYN)));
    }
    return EAgP4nl.join("");
  };
}();
const {
    smsg: dlnTUQF
  } = require("../message"),
  {
    Baileys: ckz3zN
  } = require("../func"),
  {
    getData: KmByvC7,
    storeData: ob0C2Ap
  } = require("../db"),
  {
    createHash: ENah0m
  } = require("crypto");
let AxPMjk = Promise.resolve();
async function KqAzLOY(fFfvKj, EAgP4nl, TeorAg, qFtZYN) {
  let mhhBR3z;
  try {
    const Mkr9AU = fFfvKj?.messages?.[0];
    if (!Mkr9AU) {
      return null;
    }
    const {
        normalizeMessageContent: EdvNTc,
        jidNormalizedUser: KqAzLOY,
        decryptPollVote: H23Rbk
      } = await ckz3zN(),
      yU2aPvH = EdvNTc(Mkr9AU.message);
    if (!yU2aPvH?.pollUpdateMessage) {
      return await dlnTUQF(EAgP4nl, Mkr9AU, TeorAg);
    }
    const sOK_h7 = AxPMjk;
    AxPMjk = new Promise(fFfvKj => {
      mhhBR3z = fFfvKj;
    }), await sOK_h7;
    const JtncQvq = yU2aPvH.pollUpdateMessage,
      Sr3ged = JtncQvq.pollCreationMessageKey;
    if (!Sr3ged?.id || !JtncQvq.vote || Sr3ged.remoteJid !== Mkr9AU.key?.remoteJid) {
      return null;
    }
    const DC1O7eL = JSON.parse(JSON.stringify((await KmByvC7("poll_message")) || null)),
      rMw8RU = DC1O7eL?.message?.find(fFfvKj => {
        return Object.prototype.hasOwnProperty.call(fFfvKj, Sr3ged.id);
      }),
      ECad5B = rMw8RU?.[Sr3ged.id];
    if (!ECad5B || !Array.isArray(ECad5B.values)) {
      return null;
    }
    const cmQBg_f = fFfvKj => {
        let MgV0Nia;
        if (fFfvKj.fromMe) {
          const kSMQuBU = EAgP4nl.authState.creds.me,
            Mkr9AU = fFfvKj.addressingMode === "lid" || (fFfvKj.participant || fFfvKj.remoteJid)?.endsWith("@lid");
          MgV0Nia = Mkr9AU ? [kSMQuBU.lid, kSMQuBU.id] : [kSMQuBU.id, kSMQuBU.lid];
        } else {
          MgV0Nia = fFfvKj.participant ? [fFfvKj.participant, fFfvKj.participantAlt] : !fFfvKj.remoteJid?.endsWith("@g.us") ? [fFfvKj.remoteJid, fFfvKj.remoteJidAlt] : [];
        }
        return [...new Set(MgV0Nia.filter(fFfvKj => {
          return typeof fFfvKj === "string";
        }).map(KqAzLOY))];
      },
      AX00V1 = cmQBg_f(Mkr9AU.key);
    if (!Array.isArray(ECad5B.participates) || ECad5B.participates.length && !ECad5B.participates.some(fFfvKj => {
      return AX00V1.includes(KqAzLOY(fFfvKj));
    })) {
      return null;
    }
    if (!Mkr9AU.key.id || !AX00V1.length) {
      return null;
    }
    if (ECad5B.onlyOnce && (ECad5B.votes || []).some(fFfvKj => {
      return AX00V1.includes(KqAzLOY(fFfvKj));
    })) {
      return null;
    }
    const Ctw0Jid = AX00V1.map(fFfvKj => {
      return JSON.stringify([Mkr9AU.key.remoteJid, fFfvKj, Mkr9AU.key.id]);
    });
    if (Ctw0Jid.some(fFfvKj => {
      return (ECad5B.processedVotes || []).includes(fFfvKj);
    })) {
      return null;
    }
    const YemvEBb = [...new Set([Sr3ged.remoteJid, ...(!Sr3ged.remoteJid.endsWith("@g.us") ? [Mkr9AU.key.remoteJidAlt] : [])].filter(fFfvKj => {
      return typeof fFfvKj === "string" && fFfvKj;
    }))];
    let WBj6XNh;
    for (const xGay5Tj of YemvEBb) {
      WBj6XNh = await TeorAg?.loadMessage?.(xGay5Tj, Sr3ged.id);
      if (!WBj6XNh && global.store !== TeorAg) {
        WBj6XNh = await global.store?.loadMessage?.(xGay5Tj, Sr3ged.id);
      }
      if (WBj6XNh) {
        break;
      }
    }
    const X1oIjiB = EdvNTc(WBj6XNh?.message),
      VoHnig = X1oIjiB?.messageContextInfo?.messageSecret || X1oIjiB?.pollCreationMessage?.encKey || X1oIjiB?.pollCreationMessageV3?.encKey;
    if (!VoHnig) {
      return null;
    }
    const bMtoyQs = {
      encPayload: Buffer.from(JtncQvq.vote.encPayload, "base64"),
      encIv: Buffer.from(JtncQvq.vote.encIv, "base64")
    };
    let P8_rd1c;
    const MmW5yiw = {
        ...Sr3ged,
        ...WBj6XNh?.key
      },
      ajppcM9 = [...new Set([WBj6XNh?.key?.participant, WBj6XNh?.key?.participantAlt, ...cmQBg_f(MmW5yiw)].filter(fFfvKj => {
        return typeof fFfvKj === "string";
      }).map(KqAzLOY))];
    emGO5_6: for (const vb5gGoU of ajppcM9) for (const RDwHup of AX00V1) try {
      P8_rd1c = H23Rbk(bMtoyQs, {
        pollEncKey: Buffer.from(VoHnig, "base64"),
        pollCreatorJid: vb5gGoU,
        pollMsgId: Sr3ged.id,
        voterJid: RDwHup
      });
      break emGO5_6;
    } catch (error) {}
    if (P8_rd1c?.selectedOptions?.length !== 1) {
      return null;
    }
    const ID4wT3 = Buffer.from(P8_rd1c.selectedOptions[0]),
      mFEsXhv = ECad5B.values.find(fFfvKj => {
        return ENah0m("sha256").update(fFfvKj.name).digest().equals(ID4wT3);
      });
    if (!mFEsXhv || typeof mFEsXhv.id !== "string" || !mFEsXhv.id.trim()) {
      return null;
    }
    const CEiN6N = (ECad5B.withPrefix ? qFtZYN : "") + mFEsXhv.id,
      MP66MwL = await dlnTUQF(EAgP4nl, {
        ...Mkr9AU,
        key: {
          ...Mkr9AU.key
        },
        message: {
          conversation: CEiN6N
        }
      }, TeorAg);
    if (!MP66MwL) {
      return null;
    }
    ECad5B.votes = [...new Set([...(ECad5B.votes || []), ...AX00V1])], ECad5B.processedVotes = [...(ECad5B.processedVotes || []), ...Ctw0Jid];
    if ((await ob0C2Ap("poll_message", DC1O7eL)) === false) {
      return null;
    }
    MP66MwL.isPollVote = true;
    return MP66MwL;
  } catch (error) {
    return null;
  } finally {
    mhhBR3z?.();
  }
}
function ZnlVEd() {
  ZnlVEd = function () {};
}
module.exports = {
  handle: KqAzLOY
};