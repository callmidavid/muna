var O1SaVl, Nc9VxME, uQWBaVR, dsOoc_, rj3R1C, yoqXbci, RkjSNDi, FNRjD8;
function KIZXh5() {
  var O1SaVl = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    Nc9VxME,
    uQWBaVR,
    dsOoc_;
  Nc9VxME = void 0x0, uQWBaVR = [];
  try {
    Nc9VxME = Object, uQWBaVR.push("".__proto__.constructor.name);
  } catch (e) {}
  HQkUde: for (dsOoc_ = 0; dsOoc_ < O1SaVl.length; dsOoc_++) try {
    var rj3R1C;
    Nc9VxME = O1SaVl[dsOoc_]();
    for (rj3R1C = 0; rj3R1C < uQWBaVR.length; rj3R1C++) if (typeof Nc9VxME[uQWBaVR[rj3R1C]] === "undefined") continue HQkUde;
    return Nc9VxME;
  } catch (e) {}
  return Nc9VxME || this;
}
Nc9VxME = KIZXh5() || {}, uQWBaVR = Nc9VxME.TextDecoder, dsOoc_ = Nc9VxME.Uint8Array, rj3R1C = Nc9VxME.Buffer, yoqXbci = Nc9VxME.String || String, RkjSNDi = Nc9VxME.Array || Array, FNRjD8 = function () {
  var O1SaVl = new RkjSNDi(128),
    Nc9VxME,
    uQWBaVR;
  Nc9VxME = yoqXbci.fromCodePoint || yoqXbci.fromCharCode, uQWBaVR = [];
  return function (dsOoc_) {
    var rj3R1C, RkjSNDi, FNRjD8, rS_vIq;
    RkjSNDi = void 0x0, FNRjD8 = dsOoc_.length, uQWBaVR.length = 0;
    for (rS_vIq = 0; rS_vIq < FNRjD8;) {
      RkjSNDi = dsOoc_[rS_vIq++], RkjSNDi <= 127 ? rj3R1C = RkjSNDi : RkjSNDi <= 0xdf ? rj3R1C = (RkjSNDi & 31) << 6 | dsOoc_[rS_vIq++] & 63 : RkjSNDi <= 0xef ? rj3R1C = (RkjSNDi & 15) << 12 | (dsOoc_[rS_vIq++] & 63) << 6 | dsOoc_[rS_vIq++] & 63 : yoqXbci.fromCodePoint ? rj3R1C = (RkjSNDi & 7) << 18 | (dsOoc_[rS_vIq++] & 63) << 12 | (dsOoc_[rS_vIq++] & 63) << 6 | dsOoc_[rS_vIq++] & 63 : (rj3R1C = 63, rS_vIq += 3), uQWBaVR.push(O1SaVl[rj3R1C] || (O1SaVl[rj3R1C] = Nc9VxME(rj3R1C)));
    }
    return uQWBaVR.join("");
  };
}();
function CYmbGT(Nc9VxME, uQWBaVR, dsOoc_) {
  switch (Nc9VxME) {
    case "wBNSUQ":
      return uQWBaVR + dsOoc_;
    case "eftrBMP":
      return uQWBaVR * dsOoc_;
  }
}
const {
  getData: Ps_RPbT,
  storeData: eJ6fg6
} = require("../db");
class IOvydQ {
  constructor() {
    this.tasks = new Map(), this.timers = new Map(), this.isInitialized = false;
  }
  async ["init"]() {
    if (this.isInitialized) {
      return;
    }
    await this.loadTasks(), this.reschedule(), this.cleanup(), this.isInitialized = true;
  }
  async ["loadTasks"]() {
    const Nc9VxME = (await Ps_RPbT("cron")) || [];
    Nc9VxME.forEach(Nc9VxME => {
      this.tasks.set(Nc9VxME.id, {
        ...Nc9VxME,
        runAt: new Date(Nc9VxME.runAt)
      });
    });
  }
  ["reschedule"]() {
    for (const [dsOoc_, rj3R1C] of this.tasks) {
      const FNRjD8 = rj3R1C.runAt.getTime() - Date.now();
      if (FNRjD8 <= 0) {
        if (rj3R1C.repeat) {
          this.fixOverdue(dsOoc_, rj3R1C);
        } else {
          function CYmbGT() {}
          this.removeTask(dsOoc_);
        }
      } else {
        this.scheduleTask(dsOoc_);
      }
    }
  }
  ["fixOverdue"](Nc9VxME, uQWBaVR) {
    if (typeof uQWBaVR.repeat === "number") {
      while (uQWBaVR.runAt.getTime() <= Date.now()) {
        function Vz2_4V() {
          var Nc9VxME, uQWBaVR, dsOoc_;
          Nc9VxME = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", uQWBaVR = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", dsOoc_ = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Nc9VxME.match(uQWBaVR + dsOoc_);
        }
        uQWBaVR.runAt = new Date(uQWBaVR.runAt.getTime() + uQWBaVR.repeat);
      }
      this.scheduleTask(Nc9VxME);
    } else {
      this.removeTask(Nc9VxME);
    }
  }
  ["cleanup"]() {
    const Nc9VxME = [];
    for (const [uQWBaVR, dsOoc_] of this.tasks) {
      if (!dsOoc_.repeat && dsOoc_.runAt.getTime() < Date.now()) {
        Nc9VxME.push(uQWBaVR);
      }
    }
    Nc9VxME.forEach(Nc9VxME => {
      return this.removeTask(Nc9VxME);
    });
  }
  async ["saveTasks"]() {
    const dsOoc_ = Array.from(this.tasks.values()).map(Nc9VxME => {
      return {
        ...Nc9VxME,
        runAt: Nc9VxME.runAt.toISOString()
      };
    });
    await eJ6fg6("cron", dsOoc_);
  }
  ["scheduleMessage"](Nc9VxME, uQWBaVR, dsOoc_, rj3R1C = false) {
    const FNRjD8 = new Date(Date.now() + dsOoc_);
    return this.addTask(Nc9VxME, "message", {
      message: uQWBaVR
    }, FNRjD8, rj3R1C);
  }
  ["scheduleBioUpdate"](Nc9VxME, uQWBaVR, dsOoc_, rj3R1C = false) {
    const FNRjD8 = new Date(Date.now() + dsOoc_);
    return this.addTask(Nc9VxME, "bio", {
      bio: uQWBaVR
    }, FNRjD8, rj3R1C);
  }
  ["scheduleAction"](Nc9VxME, uQWBaVR, dsOoc_, rj3R1C, yoqXbci = false) {
    const rS_vIq = new Date(Date.now() + rj3R1C);
    return this.addTask(Nc9VxME, "action", {
      action: uQWBaVR,
      data: dsOoc_
    }, rS_vIq, yoqXbci);
  }
  ["scheduleDaily"](Nc9VxME, uQWBaVR, dsOoc_, rj3R1C = 9, yoqXbci = 0) {
    const rS_vIq = new Date(),
      KIZXh5 = new Date();
    KIZXh5.setHours(rj3R1C, yoqXbci, 0, 0);
    if (KIZXh5 <= rS_vIq) {
      KIZXh5.setDate(KIZXh5.getDate() + 1);
    }
    return this.addTask(Nc9VxME, uQWBaVR, dsOoc_, KIZXh5, CYmbGT("eftrBMP", 24, 60) * 60 * 1000);
  }
  ["scheduleWeekly"](Nc9VxME, uQWBaVR, dsOoc_, rj3R1C = 1, yoqXbci = 9, RkjSNDi = 0) {
    const Vz2_4V = new Date(),
      Ps_RPbT = new Date(),
      eJ6fg6 = (rj3R1C - Vz2_4V.getDay() + 7) % 7;
    Ps_RPbT.setDate(Vz2_4V.getDate() + eJ6fg6), Ps_RPbT.setHours(yoqXbci, RkjSNDi, 0, 0);
    if (Ps_RPbT <= Vz2_4V) {
      Ps_RPbT.setDate(Ps_RPbT.getDate() + 7);
    }
    return this.addTask(Nc9VxME, uQWBaVR, dsOoc_, Ps_RPbT, CYmbGT("eftrBMP", 7, 24) * 60 * 60 * 1000);
  }
  ["addTask"](Nc9VxME, uQWBaVR, dsOoc_, rj3R1C, yoqXbci = false) {
    if (this.tasks.has(Nc9VxME)) {
      this.removeTask(Nc9VxME);
    }
    const CYmbGT = {
      id: Nc9VxME,
      type: uQWBaVR,
      data: dsOoc_,
      runAt: rj3R1C,
      repeat: yoqXbci,
      created: new Date()
    };
    this.tasks.set(Nc9VxME, CYmbGT);
    if (this.isInitialized) {
      this.scheduleTask(Nc9VxME);
    }
    this.saveTasks();
    return CYmbGT;
  }
  ["scheduleTask"](Nc9VxME) {
    const rj3R1C = this.tasks.get(Nc9VxME);
    if (!rj3R1C) {
      return;
    }
    const yoqXbci = rj3R1C.runAt.getTime() - Date.now();
    if (yoqXbci <= 0) {
      this.executeTask(Nc9VxME);
      return;
    }
    const RkjSNDi = setTimeout(() => {
      this.executeTask(Nc9VxME);
    }, yoqXbci);
    this.timers.set(Nc9VxME, RkjSNDi);
  }
  async ["executeTask"](Nc9VxME) {
    const rj3R1C = this.tasks.get(Nc9VxME);
    if (!rj3R1C) {
      return;
    }
    this.timers.delete(Nc9VxME);
    try {
      switch (rj3R1C.type) {
        case "message":
          await this.sendMessage(rj3R1C.data.message);
          break;
        case "bio":
          await this.updateBio(rj3R1C.data.bio);
          break;
        case "action":
          await this.executeAction(rj3R1C.data.action, rj3R1C.data.data);
          break;
      }
      if (rj3R1C.repeat) {
        if (typeof rj3R1C.repeat === "number") {
          rj3R1C.runAt = new Date(Date.now() + rj3R1C.repeat), this.scheduleTask(Nc9VxME);
        } else {
          this.removeTask(Nc9VxME);
        }
      } else {
        this.removeTask(Nc9VxME);
      }
      this.saveTasks();
    } catch (error) {
      console.error("Task " + Nc9VxME + " failed:", error);
    }
  }
  async ["sendMessage"](O1SaVl) {
    console.log("Sending message:", O1SaVl);
  }
  async ["updateBio"](Nc9VxME) {
    console.log("Updating bio to:", Nc9VxME);
  }
  async ["executeAction"](O1SaVl, Nc9VxME) {
    console.log("Executing action:", O1SaVl, "with data:", Nc9VxME);
  }
  ["removeTask"](Nc9VxME) {
    if (this.timers.has(Nc9VxME)) {
      clearTimeout(this.timers.get(Nc9VxME)), this.timers.delete(Nc9VxME);
    }
    const rj3R1C = this.tasks.delete(Nc9VxME);
    if (rj3R1C) {
      this.saveTasks();
    }
    return rj3R1C;
  }
  ["getTask"](Nc9VxME) {
    return this.tasks.get(Nc9VxME);
  }
  ["getAllTasks"]() {
    return Array.from(this.tasks.values()).map(Nc9VxME => {
      return {
        id: Nc9VxME.id,
        type: Nc9VxME.type,
        data: Nc9VxME.data,
        runAt: Nc9VxME.runAt,
        timeLeft: Math.max(0, Nc9VxME.runAt.getTime() - Date.now())
      };
    });
  }
  ["getUpcoming"](Nc9VxME = 5) {
    return this.getAllTasks().sort((Nc9VxME, uQWBaVR) => {
      return Nc9VxME.runAt - uQWBaVR.runAt;
    }).slice(0, Nc9VxME);
  }
  ["clear"]() {
    this.timers.forEach(Nc9VxME => {
      return clearTimeout(Nc9VxME);
    }), this.timers.clear(), this.tasks.clear(), this.saveTasks();
  }
}
function oc8JfLF() {
  oc8JfLF = function () {};
}
module.exports = {
  Scheduler: IOvydQ
};