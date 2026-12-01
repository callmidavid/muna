var ilE3bz, mXA1A7f, Ji9Nsd8, iz9RL7, J0z_Ke, r13cL9, hXuBODS, oRu94K;
function _Tiw2hx() {
  var ilE3bz = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    mXA1A7f,
    Ji9Nsd8,
    iz9RL7;
  mXA1A7f = void 0x0, Ji9Nsd8 = [];
  try {
    mXA1A7f = Object, Ji9Nsd8.push("".__proto__.constructor.name);
  } catch (e) {}
  k7dm9V: for (iz9RL7 = 0; iz9RL7 < ilE3bz.length; iz9RL7++) try {
    var J0z_Ke;
    mXA1A7f = ilE3bz[iz9RL7]();
    for (J0z_Ke = 0; J0z_Ke < Ji9Nsd8.length; J0z_Ke++) if (typeof mXA1A7f[Ji9Nsd8[J0z_Ke]] === "undefined") continue k7dm9V;
    return mXA1A7f;
  } catch (e) {}
  return mXA1A7f || this;
}
mXA1A7f = _Tiw2hx() || {}, Ji9Nsd8 = mXA1A7f.TextDecoder, iz9RL7 = mXA1A7f.Uint8Array, J0z_Ke = mXA1A7f.Buffer, r13cL9 = mXA1A7f.String || String, hXuBODS = mXA1A7f.Array || Array, oRu94K = function () {
  var ilE3bz = new hXuBODS(0x80),
    mXA1A7f,
    Ji9Nsd8;
  mXA1A7f = r13cL9.fromCodePoint || r13cL9.fromCharCode, Ji9Nsd8 = [];
  return function (iz9RL7) {
    var J0z_Ke, hXuBODS, oRu94K, fMPsf3;
    hXuBODS = void 0x0, oRu94K = iz9RL7.length, Ji9Nsd8.length = 0;
    for (fMPsf3 = 0; fMPsf3 < oRu94K;) {
      hXuBODS = iz9RL7[fMPsf3++], hXuBODS <= 0x7f ? J0z_Ke = hXuBODS : hXuBODS <= 0xdf ? J0z_Ke = (hXuBODS & 31) << 6 | iz9RL7[fMPsf3++] & 63 : hXuBODS <= 0xef ? J0z_Ke = (hXuBODS & 15) << 12 | (iz9RL7[fMPsf3++] & 63) << 6 | iz9RL7[fMPsf3++] & 63 : r13cL9.fromCodePoint ? J0z_Ke = (hXuBODS & 7) << 18 | (iz9RL7[fMPsf3++] & 63) << 12 | (iz9RL7[fMPsf3++] & 63) << 6 | iz9RL7[fMPsf3++] & 63 : (J0z_Ke = 63, fMPsf3 += 0x3), Ji9Nsd8.push(ilE3bz[J0z_Ke] || (ilE3bz[J0z_Ke] = mXA1A7f(J0z_Ke)));
    }
    return Ji9Nsd8.join("");
  };
}();
const x7kVaaK = {};
class _t_B3o {
  constructor() {
    this.player1 = "", this.player2 = "", this.currentPlayer = "", this.previousWord = "", this.wordChain = "", this.wordsCount = 0, this.wordLength = 4, this.longestWordBy = "There's No Word yet", this.gameStatus = false, this.botPlayer = false, this.wrongAttempts = {}, this.maxAttempts = 5, this.turnTimeLimit = 45, this.turnStartTime = 0, this.currentRemTime = 45, this.turnIntervalId = null;
  }
  ["stopTurn"]() {
    clearInterval(this.turnIntervalId);
  }
  async ["wait"](mXA1A7f) {
    await new Promise(Ji9Nsd8 => {
      return setTimeout(Ji9Nsd8, mXA1A7f * 1000);
    }), this.botPlayer = false;
  }
  async ["startTurn"](mXA1A7f) {
    this.turnIntervalId = setInterval(async () => {
      const r13cL9 = Math.floor((Date.now() - this.turnStartTime) / 1000);
      this.currentRemTime = this.turnTimeLimit - r13cL9;
      if (this.currentRemTime === 0 && this.gameStatus) {
        this.botPlayer = true;
        if (this.wordsCount !== 0 && this.player1 && this.player2) {
          await mXA1A7f.send("*_Damn, Time's up!_*\n_@" + this.currentPlayer.split("@")[0] + " Lost Game..._", {
            mentions: [this.currentPlayer]
          }), this.currentPlayer = this.currentPlayer === this.player1 ? this.player2 : this.player1;
          let _Tiw2hx = "@" + this.currentPlayer.split("@")[0] + " Won The Game.\nWrong Attempt By Player: " + this.wrongAttempts[this.currentPlayer] + "\n\n*Game Information*\n\nTotal Chain Words: " + this.wordsCount + "\n" + this.longestWordBy + "\n*_Chain Started From:_* " + this.wordChain;
          await mXA1A7f.send(_Tiw2hx, {
            mentions: [this.currentPlayer]
          });
        } else {
          if (this.wordsCount === 0 && this.player1 && this.player2) {
            await mXA1A7f.bot.sendMessage(mXA1A7f.chat, {
              text: "*WCG Session Terminated,*\nPlayer1 @" + this.player1.split("@")[0] + " and Player2 @" + this.player2.split("@")[0] + " didn't make any move yet.",
              mentions: [this.player1, this.player2]
            });
          } else {
            await mXA1A7f.bot.sendMessage(mXA1A7f.chat, {
              text: "*WCG Session Expired,*\n_One Player Still Missing_"
            });
          }
        }
        this.stopTurn(), delete x7kVaaK[mXA1A7f.chat];
      } else {
        if (this.currentRemTime === 10) {
          this.botPlayer = true;
          if (this.player1 && this.player2) {
            let BmcuWV = "*Reminder: Game Terminates After " + this.currentRemTime + "s*\n\n@" + this.currentPlayer.split("@")[0] + "'s Turn\nMake sure your word starts with *" + this.previousWord.slice(-1) + "* and has at least *" + this.wordLength + "* letters\nYou still have *" + this.currentRemTime + "s*";
            await mXA1A7f.send(BmcuWV, {
              mentions: [this.currentPlayer]
            });
          }
          this.wait(1);
        }
      }
    }, 1000);
  }
}
function xFnGgeI() {
  xFnGgeI = function () {};
}
module.exports = {
  WordChainGame: _t_B3o,
  WCG: _t_B3o
};