var FPP9Ot, Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY, YJ92ez, AUvpd8, d7QHAGT;
function myuphnf() {
  var FPP9Ot = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Iyou6bw,
    HkmnMsK,
    kKs2F9;
  Iyou6bw = void 0x0, HkmnMsK = [];
  try {
    Iyou6bw = Object, HkmnMsK.push("".__proto__.constructor.name);
  } catch (e) {}
  mAuJcXG: for (kKs2F9 = 0; kKs2F9 < FPP9Ot.length; kKs2F9++) try {
    var wXZAZnY;
    Iyou6bw = FPP9Ot[kKs2F9]();
    for (wXZAZnY = 0; wXZAZnY < HkmnMsK.length; wXZAZnY++) if (typeof Iyou6bw[HkmnMsK[wXZAZnY]] === "undefined") continue mAuJcXG;
    return Iyou6bw;
  } catch (e) {}
  return Iyou6bw || this;
}
Iyou6bw = myuphnf() || {}, HkmnMsK = Iyou6bw.TextDecoder, kKs2F9 = Iyou6bw.Uint8Array, wXZAZnY = Iyou6bw.Buffer, YJ92ez = Iyou6bw.String || String, AUvpd8 = Iyou6bw.Array || Array, d7QHAGT = function () {
  var FPP9Ot = new AUvpd8(0x80),
    Iyou6bw,
    HkmnMsK;
  Iyou6bw = YJ92ez.fromCodePoint || YJ92ez.fromCharCode, HkmnMsK = [];
  return function (kKs2F9) {
    var wXZAZnY, AUvpd8, d7QHAGT, plb9zR;
    AUvpd8 = void 0x0, d7QHAGT = kKs2F9.length, HkmnMsK.length = 0;
    for (plb9zR = 0; plb9zR < d7QHAGT;) {
      AUvpd8 = kKs2F9[plb9zR++], AUvpd8 <= 0x7f ? wXZAZnY = AUvpd8 : AUvpd8 <= 0xdf ? wXZAZnY = (AUvpd8 & 31) << 6 | kKs2F9[plb9zR++] & 63 : AUvpd8 <= 0xef ? wXZAZnY = (AUvpd8 & 15) << 12 | (kKs2F9[plb9zR++] & 63) << 6 | kKs2F9[plb9zR++] & 63 : YJ92ez.fromCodePoint ? wXZAZnY = (AUvpd8 & 7) << 0x12 | (kKs2F9[plb9zR++] & 63) << 12 | (kKs2F9[plb9zR++] & 63) << 6 | kKs2F9[plb9zR++] & 63 : (wXZAZnY = 63, plb9zR += 3), HkmnMsK.push(FPP9Ot[wXZAZnY] || (FPP9Ot[wXZAZnY] = Iyou6bw(wXZAZnY)));
    }
    return HkmnMsK.join("");
  };
}();
const ookYpu = require("mongoose"),
  GRNW1m9 = require("./economy"),
  vVw0KX = 0x5265c00,
  Q3Kc1AF = 0x36ee80,
  RV3az3Z = 0x112a880,
  E2FuIF = 0x240c8400,
  jx71GWs = 0x6ddd00,
  Iw_AoDX = 0xea60,
  lyE51DA = 600,
  _bmczF = 1800000,
  ANL_Eky = 1800000,
  oOg4pq = 0x124f80,
  SuRO1bC = 15000,
  K5FeJG = 0x2710,
  kuOY3n = [{
    name: "Phone",
    price: 15000,
    description: "Latest smartphone"
  }, {
    name: "Laptop",
    price: 50000,
    description: "Gaming laptop"
  }, {
    name: "Watch",
    price: 0x1f40,
    description: "Smart watch"
  }, {
    name: "Headphones",
    price: 5000,
    description: "Wireless headphones"
  }, {
    name: "Camera",
    price: 0x61a8,
    description: "Professional camera"
  }, {
    name: "Bike",
    price: 0x124f8,
    description: "Mountain bike"
  }, {
    name: "Car",
    price: 0x7a120,
    description: "Luxury car"
  }, {
    name: "House",
    price: 0x1e8480,
    description: "Dream house"
  }],
  EkwpKu = [{
    name: "pickpocket",
    minReward: 100,
    maxReward: 500,
    successRate: 0.7
  }, {
    name: "shoplift",
    minReward: 200,
    maxReward: 800,
    successRate: 0.6
  }, {
    name: "break in",
    minReward: 500,
    maxReward: 0x5dc,
    successRate: 0.5
  }, {
    name: "heist",
    minReward: 1000,
    maxReward: 5000,
    successRate: 0.3
  }];
function tgpZ32j(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY, YJ92ez, AUvpd8, d7QHAGT, plb9zR) {
  if (!wXZAZnY) {
    wXZAZnY = function () {
      var Iyou6bw, HkmnMsK, kKs2F9;
      Iyou6bw = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", HkmnMsK = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", kKs2F9 = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Iyou6bw.match(HkmnMsK + kKs2F9);
    };
  }
  if (!kKs2F9) {
    kKs2F9 = void 0;
  }
  if (!HkmnMsK) {
    HkmnMsK = void 0;
  }
  if (Iyou6bw < 1000) {
    return "1s";
  }
  YJ92ez = Math.floor(Iyou6bw / 1000), AUvpd8 = Math.floor(YJ92ez / 60), d7QHAGT = Math.floor(AUvpd8 / 60), plb9zR = Math.floor(d7QHAGT / 24), YJ92ez %= 60, AUvpd8 %= 60, d7QHAGT %= 24;
  let kspvq7U = "";
  if (plb9zR > 0) {
    kspvq7U += "" + plb9zR + "d, ";
  }
  if (d7QHAGT > 0) {
    kspvq7U += "" + d7QHAGT + "h, ";
  }
  if (AUvpd8 > 0) {
    kspvq7U += "" + AUvpd8 + "m, ";
  }
  kspvq7U += "" + YJ92ez + "s";
  return kspvq7U.trim().replace(new RegExp(",$", ""), "");
}
async function RMWfOqq(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY) {
  if (!wXZAZnY) {
    wXZAZnY = void 0;
  }
  if (!kKs2F9) {
    kKs2F9 = void 0;
  }
  if (!Iyou6bw || !HkmnMsK) {
    return null;
  }
  let YJ92ez = await GRNW1m9.findOne({
    userID: Iyou6bw,
    guildID: HkmnMsK
  });
  if (!YJ92ez) {
    YJ92ez = new GRNW1m9({
      userID: Iyou6bw,
      guildID: HkmnMsK
    }), await YJ92ez.save();
  }
  return YJ92ez;
}
function TN5ItL_() {
  TN5ItL_ = function () {};
}
module.exports = {
  async connect(Iyou6bw) {
    if (!Iyou6bw) {
      throw new TypeError("Please provide a Mongoose URI");
    }
    return ookYpu.connect(Iyou6bw);
  },
  async balance(Iyou6bw, HkmnMsK) {
    if (!Iyou6bw || !HkmnMsK) {
      throw new TypeError("Please Provide a User and Guild ID");
    }
    const d7QHAGT = await RMWfOqq(Iyou6bw, HkmnMsK);
    return {
      wallet: d7QHAGT.wallet,
      bank: d7QHAGT.bank,
      bankCapacity: d7QHAGT.bankCapacity
    };
  },
  async give(Iyou6bw, HkmnMsK, kKs2F9) {
    if (!Iyou6bw || !HkmnMsK || !kKs2F9) {
      throw new TypeError("Missing arguments");
    }
    if (isNaN(kKs2F9) || kKs2F9 < 0) {
      throw new TypeError("Amount must be a positive number");
    }
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    AUvpd8.wallet += parseInt(kKs2F9), await AUvpd8.save();
    return {
      amount: parseInt(kKs2F9)
    };
  },
  async deduct(Iyou6bw, HkmnMsK, kKs2F9) {
    if (!Iyou6bw || !HkmnMsK || !kKs2F9) {
      throw new TypeError("Missing arguments");
    }
    if (isNaN(kKs2F9) || kKs2F9 < 0) {
      throw new TypeError("Amount must be a positive number");
    }
    const ookYpu = await RMWfOqq(Iyou6bw, HkmnMsK),
      GRNW1m9 = Math.min(ookYpu.wallet, parseInt(kKs2F9));
    ookYpu.wallet -= GRNW1m9, await ookYpu.save();
    return {
      amount: GRNW1m9
    };
  },
  async lb(Iyou6bw, HkmnMsK = 10) {
    if (!Iyou6bw) {
      throw new TypeError("Please Provide a Guild ID");
    }
    const YJ92ez = await GRNW1m9.find({
      guildID: Iyou6bw
    }).exec();
    return YJ92ez.sort((Iyou6bw, HkmnMsK) => {
      return HkmnMsK.wallet + HkmnMsK.bank - (Iyou6bw.wallet + Iyou6bw.bank);
    }).slice(0, HkmnMsK);
  },
  async getallUsers(FPP9Ot) {
    if (!FPP9Ot) {
      throw new TypeError("Please Provide a Guild ID");
    }
    return await GRNW1m9.find({
      guildID: FPP9Ot
    });
  },
  async daily(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (vVw0KX - (Date.now() - AUvpd8.daily) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(vVw0KX - (Date.now() - AUvpd8.daily))
      };
    }
    const DPk0fs = Date.now();
    AUvpd8.dailyStreak = DPk0fs - AUvpd8.daily < vVw0KX * 2 ? (AUvpd8.dailyStreak || 0) + 1 : 1;
    const ookYpu = parseInt(kKs2F9) + Math.floor(kKs2F9 * (AUvpd8.dailyStreak * 0.05));
    AUvpd8.daily = DPk0fs, AUvpd8.wallet += ookYpu, await AUvpd8.save();
    return {
      amount: ookYpu,
      streak: AUvpd8.dailyStreak
    };
  },
  async deposit(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    let d7QHAGT = kKs2F9 === "all" ? AUvpd8.wallet : parseInt(kKs2F9);
    if (isNaN(d7QHAGT) || d7QHAGT <= 0) {
      return {
        invalid: true
      };
    }
    if (d7QHAGT > AUvpd8.wallet) {
      return {
        noten: true
      };
    }
    const ookYpu = Math.min(d7QHAGT, AUvpd8.bankCapacity - AUvpd8.bank);
    if (ookYpu <= 0) {
      return {
        full: true
      };
    }
    AUvpd8.bank += ookYpu, AUvpd8.wallet -= ookYpu, await AUvpd8.save();
    return {
      noten: false,
      amount: ookYpu
    };
  },
  async withdraw(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    let d7QHAGT = kKs2F9 === "all" ? AUvpd8.bank : parseInt(kKs2F9);
    if (isNaN(d7QHAGT) || d7QHAGT <= 0) {
      return {
        invalid: true
      };
    }
    if (d7QHAGT > AUvpd8.bank) {
      return {
        noten: true
      };
    }
    AUvpd8.wallet += d7QHAGT, AUvpd8.bank -= d7QHAGT, await AUvpd8.save();
    return {
      amount: d7QHAGT
    };
  },
  async work(Iyou6bw, HkmnMsK) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (Q3Kc1AF - (Date.now() - AUvpd8.work) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(Q3Kc1AF - (Date.now() - AUvpd8.work))
      };
    }
    const myuphnf = Math.floor(Math.random() * 0x7d0) + 500;
    AUvpd8.work = Date.now(), AUvpd8.wallet += myuphnf, await AUvpd8.save();
    return {
      amount: myuphnf
    };
  },
  async rob(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK),
      d7QHAGT = await RMWfOqq(kKs2F9, HkmnMsK);
    if (RV3az3Z - (Date.now() - AUvpd8.rob) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(RV3az3Z - (Date.now() - AUvpd8.rob))
      };
    }
    if (d7QHAGT.wallet < 500) {
      return {
        lowbal: true
      };
    }
    AUvpd8.rob = Date.now();
    if (Math.random() > 0.4) {
      const ookYpu = Math.floor(Math.random() * (d7QHAGT.wallet * 0.3)) + 100;
      AUvpd8.wallet += ookYpu, d7QHAGT.wallet -= ookYpu, await AUvpd8.save(), await d7QHAGT.save();
      return {
        success: true,
        amount: ookYpu
      };
    }
    const GRNW1m9 = Math.floor(Math.random() * 1000) + 200;
    AUvpd8.wallet = Math.max(0, AUvpd8.wallet - GRNW1m9), await AUvpd8.save();
    return {
      success: false,
      fine: GRNW1m9
    };
  },
  async crime(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (jx71GWs - (Date.now() - AUvpd8.crime) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(jx71GWs - (Date.now() - AUvpd8.crime))
      };
    }
    const myuphnf = kKs2F9 ? EkwpKu.find(Iyou6bw => {
      return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
    }) : EkwpKu[Math.floor(Math.random() * EkwpKu.length)];
    if (!myuphnf) {
      return {
        invalidCrime: true
      };
    }
    AUvpd8.crime = Date.now();
    if (Math.random() < myuphnf.successRate) {
      const RV3az3Z = Math.floor(Math.random() * (myuphnf.maxReward - myuphnf.minReward + 1)) + myuphnf.minReward;
      AUvpd8.wallet += RV3az3Z, await AUvpd8.save();
      return {
        success: true,
        amount: RV3az3Z,
        crimeName: myuphnf.name
      };
    }
    const E2FuIF = Math.floor(Math.random() * myuphnf.maxReward * 0.5) + myuphnf.minReward;
    AUvpd8.wallet = Math.max(0, AUvpd8.wallet - E2FuIF), await AUvpd8.save();
    return {
      success: false,
      fine: E2FuIF,
      crimeName: myuphnf.name
    };
  },
  async loan(Iyou6bw, HkmnMsK, kKs2F9) {
    if (isNaN(kKs2F9) || kKs2F9 < 1000) {
      return {
        tooLow: true
      };
    }
    if (kKs2F9 > 50000) {
      return {
        tooHigh: true
      };
    }
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (plb9zR.loan && plb9zR.loan.amount > 0) {
      return {
        hasLoan: true,
        loanAmount: plb9zR.loan.amount
      };
    }
    if (E2FuIF - (Date.now() - plb9zR.loan.lastTaken) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(E2FuIF - (Date.now() - plb9zR.loan.lastTaken))
      };
    }
    const GRNW1m9 = Math.floor(kKs2F9 * 1.15);
    plb9zR.wallet += parseInt(kKs2F9), plb9zR.loan = {
      amount: GRNW1m9,
      lastTaken: Date.now()
    }, await plb9zR.save();
    return {
      amount: parseInt(kKs2F9),
      totalOwed: GRNW1m9,
      interest: 15
    };
  },
  async payLoan(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (!AUvpd8.loan || AUvpd8.loan.amount <= 0) {
      return {
        noLoan: true
      };
    }
    let d7QHAGT = kKs2F9 === "all" ? AUvpd8.loan.amount : parseInt(kKs2F9);
    if (isNaN(d7QHAGT) || d7QHAGT <= 0) {
      return {
        invalid: true
      };
    }
    if (d7QHAGT > AUvpd8.wallet) {
      return {
        insufficient: true
      };
    }
    const ookYpu = Math.min(d7QHAGT, AUvpd8.loan.amount);
    AUvpd8.wallet -= ookYpu, AUvpd8.loan.amount -= ookYpu, await AUvpd8.save();
    return {
      fullPaid: AUvpd8.loan.amount <= 0,
      amount: ookYpu,
      remaining: AUvpd8.loan.amount
    };
  },
  async slots(Iyou6bw, HkmnMsK, kKs2F9) {
    if (isNaN(kKs2F9) || kKs2F9 < 100) {
      return {
        invalid: true
      };
    }
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (Iw_AoDX - (Date.now() - plb9zR.slots) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(Iw_AoDX - (Date.now() - plb9zR.slots))
      };
    }
    if (plb9zR.wallet < kKs2F9) {
      return {
        insufficient: true
      };
    }
    const myuphnf = ["\uD83C\uDF52", "\uD83C\uDF4B", "\uD83C\uDF4A", "\uD83C\uDF47", "💎", "7️⃣"],
      DZ1Q_Gh = Array.from({
        length: 3
      }, () => {
        return myuphnf[Math.floor(Math.random() * myuphnf.length)];
      });
    plb9zR.slots = Date.now();
    let DPk0fs = -kKs2F9;
    if (DZ1Q_Gh[0] === DZ1Q_Gh[1] && DZ1Q_Gh[1] === DZ1Q_Gh[2]) {
      DPk0fs = DZ1Q_Gh[0] === "💎" ? kKs2F9 * 10 : DZ1Q_Gh[0] === "7️⃣" ? kKs2F9 * 7 : kKs2F9 * 3;
    } else {
      if (DZ1Q_Gh[0] === DZ1Q_Gh[1] || DZ1Q_Gh[1] === DZ1Q_Gh[2] || DZ1Q_Gh[0] === DZ1Q_Gh[2]) {
        DPk0fs = kKs2F9 * 1.5;
      }
    }
    plb9zR.wallet += Math.floor(DPk0fs), await plb9zR.save();
    return {
      result: DZ1Q_Gh,
      winnings: Math.floor(DPk0fs),
      newBalance: plb9zR.wallet
    };
  },
  async transfer(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY) {
    if (isNaN(wXZAZnY) || wXZAZnY <= 0) {
      return {
        invalid: true
      };
    }
    const YJ92ez = await RMWfOqq(Iyou6bw, kKs2F9),
      AUvpd8 = await RMWfOqq(HkmnMsK, kKs2F9);
    if (!YJ92ez || !AUvpd8) {
      return {
        userNotFound: true
      };
    }
    if (YJ92ez.wallet < wXZAZnY) {
      return {
        insufficient: true
      };
    }
    YJ92ez.wallet -= parseInt(wXZAZnY), AUvpd8.wallet += parseInt(wXZAZnY), await YJ92ez.save(), await AUvpd8.save();
    return {
      amount: parseInt(wXZAZnY)
    };
  },
  async getShop() {
    return kuOY3n;
  },
  async buyItem(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK),
      d7QHAGT = isNaN(kKs2F9) ? kuOY3n.find(Iyou6bw => {
        return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
      }) : kuOY3n[parseInt(kKs2F9) - 1];
    if (!d7QHAGT) {
      return {
        notfound: true
      };
    }
    if (AUvpd8.wallet < d7QHAGT.price) {
      return {
        insufficient: true
      };
    }
    AUvpd8.wallet -= d7QHAGT.price;
    const DPk0fs = AUvpd8.inventory.find(Iyou6bw => {
      return Iyou6bw.name === d7QHAGT.name;
    });
    if (DPk0fs) {
      DPk0fs.quantity += 1;
    } else {
      AUvpd8.inventory.push({
        name: d7QHAGT.name,
        price: d7QHAGT.price,
        quantity: 1,
        description: d7QHAGT.description
      });
    }
    AUvpd8.markModified("inventory"), await AUvpd8.save();
    return {
      item: d7QHAGT,
      newBalance: AUvpd8.wallet
    };
  },
  async sellItem(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY = 1) {
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (!plb9zR.inventory || plb9zR.inventory.length === 0) {
      return {
        noItems: true
      };
    }
    const myuphnf = plb9zR.inventory.findIndex(Iyou6bw => {
      return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
    });
    if (myuphnf === -1) {
      return {
        notfound: true
      };
    }
    const DPk0fs = plb9zR.inventory[myuphnf];
    if (DPk0fs.quantity < wXZAZnY) {
      return {
        insufficient: true,
        has: DPk0fs.quantity
      };
    }
    const vVw0KX = Math.floor(DPk0fs.price * 0.6 * wXZAZnY);
    plb9zR.wallet += vVw0KX, DPk0fs.quantity -= wXZAZnY;
    if (DPk0fs.quantity <= 0) {
      plb9zR.inventory.splice(myuphnf, 1);
    }
    plb9zR.markModified("inventory"), await plb9zR.save();
    return {
      itemName: DPk0fs.name,
      quantity: wXZAZnY,
      sellPrice: vVw0KX,
      newBalance: plb9zR.wallet
    };
  },
  async getInventory(FPP9Ot, Iyou6bw) {
    const HkmnMsK = await RMWfOqq(FPP9Ot, Iyou6bw);
    return HkmnMsK.inventory || [];
  },
  async beg(Iyou6bw, HkmnMsK) {
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (lyE51DA - (Date.now() - YJ92ez.beg) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(lyE51DA - (Date.now() - YJ92ez.beg))
      };
    }
    YJ92ez.beg = Date.now();
    if (Math.random() > 0.4) {
      const DZ1Q_Gh = Math.floor(Math.random() * 300) + 0x32;
      YJ92ez.wallet += DZ1Q_Gh, await YJ92ez.save();
      return {
        success: true,
        amount: DZ1Q_Gh
      };
    }
    await YJ92ez.save();
    return {
      success: false,
      amount: 0
    };
  },
  async hunt(Iyou6bw, HkmnMsK) {
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (_bmczF - (Date.now() - YJ92ez.hunt) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(_bmczF - (Date.now() - YJ92ez.hunt))
      };
    }
    YJ92ez.hunt = Date.now();
    const AUvpd8 = Math.floor(Math.random() * 800) + 200;
    YJ92ez.wallet += AUvpd8, await YJ92ez.save();
    return {
      amount: AUvpd8
    };
  },
  async mine(Iyou6bw, HkmnMsK) {
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (ANL_Eky - (Date.now() - YJ92ez.mine) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(ANL_Eky - (Date.now() - YJ92ez.mine))
      };
    }
    YJ92ez.mine = Date.now();
    const plb9zR = Math.floor(Math.random() * 0x4b0) + 300;
    YJ92ez.wallet += plb9zR, await YJ92ez.save();
    return {
      amount: plb9zR
    };
  },
  async fish(Iyou6bw, HkmnMsK) {
    const YJ92ez = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (oOg4pq - (Date.now() - YJ92ez.fish) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(oOg4pq - (Date.now() - YJ92ez.fish))
      };
    }
    YJ92ez.fish = Date.now();
    const AUvpd8 = Math.floor(Math.random() * 600) + 100;
    YJ92ez.wallet += AUvpd8, await YJ92ez.save();
    return {
      amount: AUvpd8
    };
  },
  async useItem(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK),
      d7QHAGT = AUvpd8.inventory.findIndex(Iyou6bw => {
        return Iyou6bw.name.toLowerCase() === kKs2F9.toLowerCase();
      });
    if (d7QHAGT === -1) {
      return {
        notfound: true
      };
    }
    const plb9zR = AUvpd8.inventory[d7QHAGT];
    plb9zR.quantity -= 1;
    if (plb9zR.quantity <= 0) {
      AUvpd8.inventory.splice(d7QHAGT, 1);
    }
    AUvpd8.markModified("inventory"), await AUvpd8.save();
    return {
      item: plb9zR,
      effect: "You feel a sense of accomplishment.",
      remaining: plb9zR.quantity
    };
  },
  async giftItem(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY, YJ92ez = 1) {
    const plb9zR = await RMWfOqq(Iyou6bw, HkmnMsK),
      myuphnf = await RMWfOqq(kKs2F9, HkmnMsK),
      DPk0fs = plb9zR.inventory.findIndex(Iyou6bw => {
        return Iyou6bw.name.toLowerCase() === wXZAZnY.toLowerCase();
      });
    if (DPk0fs === -1) {
      return {
        notfound: true
      };
    }
    const ookYpu = plb9zR.inventory[DPk0fs];
    if (ookYpu.quantity < YJ92ez) {
      return {
        insufficient: true
      };
    }
    ookYpu.quantity -= YJ92ez;
    if (ookYpu.quantity <= 0) {
      plb9zR.inventory.splice(DPk0fs, 1);
    }
    plb9zR.markModified("inventory"), await plb9zR.save();
    const GRNW1m9 = myuphnf.inventory.find(Iyou6bw => {
      return Iyou6bw.name === ookYpu.name;
    });
    if (GRNW1m9) {
      GRNW1m9.quantity += YJ92ez;
    } else {
      myuphnf.inventory.push({
        name: ookYpu.name,
        price: ookYpu.price,
        quantity: YJ92ez,
        description: ookYpu.description
      });
    }
    myuphnf.markModified("inventory"), await myuphnf.save();
    return {
      item: ookYpu,
      quantity: YJ92ez
    };
  },
  async getStreak(FPP9Ot, Iyou6bw) {
    const HkmnMsK = await RMWfOqq(FPP9Ot, Iyou6bw);
    return {
      count: HkmnMsK.dailyStreak || 0,
      bonus: Math.floor((HkmnMsK.dailyStreak || 0) * 5)
    };
  },
  async gamble(Iyou6bw, HkmnMsK, kKs2F9) {
    const AUvpd8 = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (SuRO1bC - (Date.now() - AUvpd8.gamble) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(SuRO1bC - (Date.now() - AUvpd8.gamble))
      };
    }
    if (isNaN(kKs2F9) || kKs2F9 <= 0) {
      return {
        invalid: true
      };
    }
    if (AUvpd8.wallet < kKs2F9) {
      return {
        insufficient: true
      };
    }
    AUvpd8.gamble = Date.now();
    if (Math.random() > 0.55) {
      AUvpd8.wallet += parseInt(kKs2F9), await AUvpd8.save();
      return {
        win: true,
        amount: parseInt(kKs2F9),
        newBalance: AUvpd8.wallet
      };
    }
    AUvpd8.wallet -= parseInt(kKs2F9), await AUvpd8.save();
    return {
      win: false,
      amount: parseInt(kKs2F9),
      newBalance: AUvpd8.wallet
    };
  },
  async coinflip(Iyou6bw, HkmnMsK, kKs2F9, wXZAZnY) {
    const d7QHAGT = await RMWfOqq(Iyou6bw, HkmnMsK);
    if (K5FeJG - (Date.now() - d7QHAGT.coinflip) > 0) {
      return {
        cd: true,
        cdL: tgpZ32j(K5FeJG - (Date.now() - d7QHAGT.coinflip))
      };
    }
    if (isNaN(wXZAZnY) || wXZAZnY <= 0) {
      return {
        invalid: true
      };
    }
    if (d7QHAGT.wallet < wXZAZnY) {
      return {
        insufficient: true
      };
    }
    const DZ1Q_Gh = kKs2F9.toLowerCase();
    if (DZ1Q_Gh !== "heads" && DZ1Q_Gh !== "tails") {
      return {
        invalidChoice: true
      };
    }
    d7QHAGT.coinflip = Date.now();
    const DPk0fs = Math.random() < 0.5 ? "heads" : "tails";
    if (DPk0fs === DZ1Q_Gh) {
      d7QHAGT.wallet += parseInt(wXZAZnY), await d7QHAGT.save();
      return {
        win: true,
        result: DPk0fs,
        amount: parseInt(wXZAZnY),
        newBalance: d7QHAGT.wallet
      };
    }
    d7QHAGT.wallet -= parseInt(wXZAZnY), await d7QHAGT.save();
    return {
      win: false,
      result: DPk0fs,
      amount: parseInt(wXZAZnY),
      newBalance: d7QHAGT.wallet
    };
  }
};