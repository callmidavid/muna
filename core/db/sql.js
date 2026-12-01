var NVXj4g, wFrMuf, P71TOu, LHNx9B, ed_dUT7, kMXnZDh, ckL0qjf, iTEZeL;
function aQaqVPJ() {
  var NVXj4g = [function () {
      return globalThis;
    }, function () {
      return global;
    }, function () {
      return window;
    }, function () {
      return new Function("return this")();
    }],
    wFrMuf,
    P71TOu,
    LHNx9B;
  wFrMuf = void 0x0, P71TOu = [];
  try {
    wFrMuf = Object, P71TOu.push("".__proto__.constructor.name);
  } catch (e) {}
  H5Mqgy: for (LHNx9B = 0; LHNx9B < NVXj4g.length; LHNx9B++) try {
    var ed_dUT7;
    wFrMuf = NVXj4g[LHNx9B]();
    for (ed_dUT7 = 0; ed_dUT7 < P71TOu.length; ed_dUT7++) if (typeof wFrMuf[P71TOu[ed_dUT7]] === "undefined") continue H5Mqgy;
    return wFrMuf;
  } catch (e) {}
  return wFrMuf || this;
}
wFrMuf = aQaqVPJ() || {}, P71TOu = wFrMuf.TextDecoder, LHNx9B = wFrMuf.Uint8Array, ed_dUT7 = wFrMuf.Buffer, kMXnZDh = wFrMuf.String || String, ckL0qjf = wFrMuf.Array || Array, iTEZeL = function () {
  var NVXj4g = new ckL0qjf(0x80),
    wFrMuf,
    P71TOu;
  wFrMuf = kMXnZDh.fromCodePoint || kMXnZDh.fromCharCode, P71TOu = [];
  return function (LHNx9B) {
    var ed_dUT7, ckL0qjf, iTEZeL, w2ZNyqu;
    ckL0qjf = void 0x0, iTEZeL = LHNx9B.length, P71TOu.length = 0;
    for (w2ZNyqu = 0; w2ZNyqu < iTEZeL;) {
      ckL0qjf = LHNx9B[w2ZNyqu++], ckL0qjf <= 0x7f ? ed_dUT7 = ckL0qjf : ckL0qjf <= 223 ? ed_dUT7 = (ckL0qjf & 31) << 6 | LHNx9B[w2ZNyqu++] & 63 : ckL0qjf <= 0xef ? ed_dUT7 = (ckL0qjf & 15) << 12 | (LHNx9B[w2ZNyqu++] & 63) << 6 | LHNx9B[w2ZNyqu++] & 63 : kMXnZDh.fromCodePoint ? ed_dUT7 = (ckL0qjf & 7) << 18 | (LHNx9B[w2ZNyqu++] & 63) << 12 | (LHNx9B[w2ZNyqu++] & 63) << 6 | LHNx9B[w2ZNyqu++] & 63 : (ed_dUT7 = 63, w2ZNyqu += 3), P71TOu.push(NVXj4g[ed_dUT7] || (NVXj4g[ed_dUT7] = wFrMuf(ed_dUT7)));
    }
    return P71TOu.join("");
  };
}();
function M4nCwO(NVXj4g, wFrMuf, P71TOu) {
  switch (NVXj4g) {
    case "TzN1MgM":
      return wFrMuf * P71TOu;
  }
}
const b3r0Db = require("sqlite3"),
  {
    open: VUCWFo
  } = require("sqlite"),
  wZtCb2 = require("path"),
  AgKm9Kp = require("chalk"),
  {
    normalizeJid: XoAN3A,
    isPerson: J6dMFyr,
    senderJids: U0wei2,
    displayName: EGbEex
  } = require("./names");
class cjWjym {
  static async ["createSchema"](wFrMuf) {
    await wFrMuf.exec("PRAGMA journal_mode = WAL"), await wFrMuf.exec("PRAGMA synchronous = NORMAL"), await wFrMuf.exec("\n            CREATE TABLE IF NOT EXISTS messages (\n                id TEXT,\n                remoteJid TEXT,\n                message TEXT,\n                timestamp INTEGER,\n                pushName TEXT,\n                participant TEXT,\n                messageType TEXT,\n                PRIMARY KEY (id, remoteJid)\n            )\n        "), await wFrMuf.exec("\n            CREATE TABLE IF NOT EXISTS push_names (\n                jid TEXT PRIMARY KEY,\n                push_name TEXT,\n                last_updated INTEGER\n            )\n        "), await wFrMuf.exec("\n            CREATE INDEX IF NOT EXISTS idx_remoteJid \n            ON messages (remoteJid)\n        "), await wFrMuf.exec("\n            CREATE INDEX IF NOT EXISTS idx_remoteJid_timestamp \n            ON messages (remoteJid, timestamp DESC)\n        "), await wFrMuf.exec("\n            UPDATE messages\n            SET participant = json_extract(CASE WHEN json_valid(message) THEN message ELSE '{}' END, '$.key.participant')\n            WHERE participant IS NULL\n              AND json_type(CASE WHEN json_valid(message) THEN message ELSE '{}' END, '$.key.participant') = 'text'\n        "), await wFrMuf.exec("\n            CREATE INDEX IF NOT EXISTS idx_participant_timestamp\n            ON messages (participant, timestamp DESC)\n        ");
  }
  static async ["optimizeDatabase"](wFrMuf) {
    await wFrMuf.exec("\n            PRAGMA optimize\n            PRAGMA wal_checkpoint(TRUNCATE)\n        ");
  }
}
class xdcSnnM {
  constructor(wFrMuf) {
    this.logger = wFrMuf, this.db = null, this.queueProcessor = null, this.processedMessages = new Set(), this.nameCache = new Map(), this.nameVersion = 0, this.nameAliases = new Map(), this.socket = null;
  }
  async ["initialize"]() {
    try {
      this.db = await VUCWFo({
        filename: wZtCb2.join(__dirname, "..", "store", "database.db"),
        driver: b3r0Db.Database
      }), await cjWjym.createSchema(this.db), this.queueProcessor = new SzMiSy(this.db), console.log(AgKm9Kp.green("."));
    } catch (error) {
      console.error(AgKm9Kp.red("Error initializing SQLite store:", error));
      throw error;
    }
  }
  async ["writeMessage"](wFrMuf) {
    const ed_dUT7 = "" + wFrMuf.key.id + "_" + wFrMuf.key.remoteJid;
    if (this.processedMessages.has(ed_dUT7)) {
      return;
    }
    const w2ZNyqu = this.sanitizeForJson(wFrMuf),
      aQaqVPJ = this._rememberAliases(U0wei2(w2ZNyqu)),
      M4nCwO = EGbEex(wFrMuf.pushName),
      rAdH8fN = Number(wFrMuf.messageTimestamp?.low ?? wFrMuf.messageTimestamp);
    if (M4nCwO) {
      for (const b3r0Db of aQaqVPJ) {
        this._cacheName(b3r0Db, M4nCwO, Number.isFinite(rAdH8fN) ? rAdH8fN : Date.now() / 1000);
      }
    }
    this.queueProcessor.addToQueue(w2ZNyqu), this.processedMessages.add(ed_dUT7);
    if (this.processedMessages.size > 10000) {
      this.processedMessages.clear();
    }
    for (const b3r0Db of aQaqVPJ) if (M4nCwO) {
      this.queueProcessor.addPushNameToQueue(b3r0Db, this.nameCache.get(b3r0Db)?.name || M4nCwO);
    }
  }
  ["sanitizeForJson"](wFrMuf) {
    const ed_dUT7 = new WeakSet();
    return JSON.parse(JSON.stringify(wFrMuf, (wFrMuf, P71TOu) => {
      if (wFrMuf === "_events" || wFrMuf === "_eventsCount" || wFrMuf === "_idleNext" || wFrMuf === "_idlePrev" || wFrMuf === "_idleTimeout" || wFrMuf === "_onTimeout") {
        return undefined;
      }
      if (typeof P71TOu === "object" && P71TOu !== null) {
        if (ed_dUT7.has(P71TOu)) {
          return "[Circular]";
        }
        ed_dUT7.add(P71TOu);
      }
      return P71TOu;
    }));
  }
  ["_cleanJid"](NVXj4g) {
    return XoAN3A(NVXj4g);
  }
  ["_cacheName"](wFrMuf, P71TOu, LHNx9B = Date.now() / 1000) {
    const iTEZeL = this.nameCache.get(wFrMuf);
    if (iTEZeL && iTEZeL.updatedAt > LHNx9B) {
      return;
    }
    this.nameCache.delete(wFrMuf), this.nameCache.set(wFrMuf, {
      name: P71TOu,
      updatedAt: LHNx9B,
      version: ++this.nameVersion
    });
    if (this.nameCache.size > 5000) {
      this.nameCache.delete(this.nameCache.keys().next().value);
    }
  }
  ["_rememberAliases"](wFrMuf) {
    const P71TOu = new Set(wFrMuf.map(XoAN3A).filter(J6dMFyr));
    for (const LHNx9B of [...P71TOu]) {
      function ckL0qjf() {
        function wFrMuf(wFrMuf) {
          return wFrMuf[1] * 67108864 + (wFrMuf[0] < 0 ? 33554432 | wFrMuf[0] : wFrMuf[0]);
        }
        function P71TOu(wFrMuf) {
          switch (((wFrMuf & 33554432) !== 0) * 1 + (wFrMuf < 0) * 2) {
            case 0:
              return [wFrMuf % 33554432, Math.trunc(wFrMuf / 67108864)];
            case 1:
              return [wFrMuf % 33554432 - 33554432, Math.trunc(wFrMuf / 67108864) + 1];
            case 2:
              return [((wFrMuf + 33554432) % 33554432 + 33554432) % 33554432, Math.round(wFrMuf / 67108864)];
            case 3:
              return [wFrMuf % 33554432, Math.trunc(wFrMuf / 67108864)];
          }
        }
        let LHNx9B = wFrMuf([2, 4]),
          ed_dUT7 = wFrMuf([1, 2]),
          kMXnZDh = LHNx9B + ed_dUT7,
          ckL0qjf = kMXnZDh - ed_dUT7,
          iTEZeL = ckL0qjf * 2,
          w2ZNyqu = iTEZeL / 2;
        console.log(P71TOu(kMXnZDh)), console.log(P71TOu(ckL0qjf)), console.log(P71TOu(iTEZeL)), console.log(P71TOu(w2ZNyqu));
      }
      for (const iTEZeL of this.nameAliases.get(LHNx9B) || []) P71TOu.add(iTEZeL);
    }
    if (this.nameAliases.size > 10000) {
      this.nameAliases.clear();
    }
    for (const LHNx9B of P71TOu) {
      this.nameAliases.set(LHNx9B, P71TOu);
    }
    return [...P71TOu];
  }
  async ["_nameJids"](wFrMuf, P71TOu = []) {
    let kMXnZDh = this._rememberAliases([wFrMuf, ...P71TOu]);
    const ckL0qjf = this.socket;
    try {
      const aQaqVPJ = kMXnZDh.find(wFrMuf => {
          return wFrMuf.endsWith("@lid");
        }),
        M4nCwO = kMXnZDh.find(wFrMuf => {
          return wFrMuf.endsWith("@s.whatsapp.net");
        });
      if (aQaqVPJ && !M4nCwO && ckL0qjf?.signalRepository?.lidMapping?.getPNForLID) {
        const b3r0Db = await ckL0qjf.signalRepository.lidMapping.getPNForLID(aQaqVPJ);
        if (b3r0Db) {
          kMXnZDh = this._rememberAliases([...kMXnZDh, b3r0Db]);
        }
      } else {
        if (M4nCwO && !aQaqVPJ && ckL0qjf?.authState?.keys?.get) {
          const AgKm9Kp = M4nCwO.split("@")[0],
            XoAN3A = await ckL0qjf.authState.keys.get("lid-mapping", [AgKm9Kp]),
            J6dMFyr = XoAN3A?.[AgKm9Kp];
          if (typeof J6dMFyr === "string" && new RegExp("^\\d+$", "").test(J6dMFyr)) {
            kMXnZDh = this._rememberAliases([...kMXnZDh, "" + J6dMFyr + "@lid"]);
          }
        }
      }
    } catch {}
    return kMXnZDh;
  }
  async ["getname"](wFrMuf, P71TOu = {}) {
    const kMXnZDh = XoAN3A(wFrMuf),
      ckL0qjf = EGbEex(P71TOu?.fallback) || kMXnZDh.split("@")[0] || "User";
    if (!J6dMFyr(kMXnZDh)) {
      return EGbEex(P71TOu?.fallback) || "User";
    }
    try {
      const aQaqVPJ = Array.isArray(P71TOu?.aliases) ? P71TOu.aliases : [],
        M4nCwO = await this._nameJids(kMXnZDh, aQaqVPJ),
        rAdH8fN = M4nCwO.map(wFrMuf => {
          return this.nameCache.get(wFrMuf);
        }).filter(Boolean).sort((wFrMuf, P71TOu) => {
          return P71TOu.updatedAt - wFrMuf.updatedAt || P71TOu.version - wFrMuf.version;
        });
      if (rAdH8fN.length) {
        return rAdH8fN[0].name;
      }
      const b3r0Db = M4nCwO.map(() => {
          return "?";
        }).join(", "),
        VUCWFo = "CASE WHEN json_valid(message) THEN message ELSE '{}' END",
        wZtCb2 = await this.db.get("\n                SELECT pushName, timestamp FROM messages\n                WHERE (remoteJid IN (" + b3r0Db + ") OR participant IN (" + b3r0Db + "))\n                AND COALESCE(json_extract(" + VUCWFo + ", '$.key.fromMe'), 0) = 0\n                AND json_valid(message)\n                AND TRIM(COALESCE(pushName, '')) != ''\n                ORDER BY timestamp DESC\n                LIMIT 1\n            ", [...M4nCwO, ...M4nCwO]);
      let AgKm9Kp = EGbEex(wZtCb2?.pushName),
        U0wei2 = Number(wZtCb2?.timestamp) || 0;
      if (!AgKm9Kp) {
        const SzMiSy = await this.db.get("\n                    SELECT push_name, last_updated FROM push_names\n                    WHERE jid IN (" + b3r0Db + ") AND TRIM(COALESCE(push_name, '')) != ''\n                    ORDER BY last_updated DESC LIMIT 1\n                ", M4nCwO);
        AgKm9Kp = EGbEex(SzMiSy?.push_name), U0wei2 = Number(SzMiSy?.last_updated) || 0;
        if (AgKm9Kp) {
          const O8fjao9 = await this.db.get("\n                        SELECT 1 FROM messages\n                        WHERE remoteJid IN (" + b3r0Db + ") AND TRIM(pushName) = ?\n                        AND COALESCE(json_extract(" + VUCWFo + ", '$.key.fromMe'), 0) = 1\n                        LIMIT 1\n                    ", [...M4nCwO, AgKm9Kp]);
          if (O8fjao9) {
            AgKm9Kp = "";
          }
        }
      }
      if (AgKm9Kp) {
        for (const JDXehs of M4nCwO) {
          this._cacheName(JDXehs, AgKm9Kp, U0wei2);
          if (wZtCb2) {
            function icxmdY6() {
              function wFrMuf(wFrMuf) {
                const P71TOu = {};
                for (let LHNx9B of wFrMuf.replace(/[^w]/g, "").toLowerCase()) P71TOu[LHNx9B] = P71TOu[LHNx9B] + 1 || 1;
                return P71TOu;
              }
              function P71TOu(wFrMuf, P71TOu) {
                const LHNx9B = buildCharMap(wFrMuf),
                  ed_dUT7 = buildCharMap(P71TOu);
                for (let kMXnZDh in LHNx9B) if (LHNx9B[kMXnZDh] !== ed_dUT7[kMXnZDh]) {
                  return false;
                }
                if (Object.keys(LHNx9B).length !== Object.keys(ed_dUT7).length) {
                  return false;
                }
                return true;
              }
              function LHNx9B(wFrMuf) {
                const P71TOu = ed_dUT7(wFrMuf);
                return P71TOu !== 0x1 / 0x0;
              }
              function ed_dUT7(wFrMuf) {
                if (!wFrMuf) {
                  return -1;
                }
                const P71TOu = ed_dUT7(wFrMuf.left),
                  LHNx9B = ed_dUT7(wFrMuf.right),
                  kMXnZDh = Math.abs(P71TOu - LHNx9B);
                if (P71TOu === 0x1 / 0x0 || LHNx9B === 0x1 / 0x0 || kMXnZDh > 1) {
                  return 0x1 / 0x0;
                }
                const ckL0qjf = Math.max(P71TOu, LHNx9B) + 1;
                return ckL0qjf;
              }
              window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: wFrMuf,
                isAnagrams: P71TOu,
                isBalanced: LHNx9B,
                getHeightBalanced: ed_dUT7
              };
            }
            this.queueProcessor?.addPushNameToQueue(JDXehs, AgKm9Kp);
          }
        }
        return AgKm9Kp;
      }
      const ZSrOGW = [this.socket?.user?.id, this.socket?.user?.lid].map(XoAN3A);
      return M4nCwO.some(wFrMuf => {
        return ZSrOGW.includes(wFrMuf);
      }) ? EGbEex(this.socket?.user?.name) || ckL0qjf : ckL0qjf;
    } catch (error) {
      console.error("Error getting pushName:", error.code || "name lookup failed");
      return ckL0qjf;
    }
  }
  async ["checkStr"]() {
    try {
      const LHNx9B = await this.db.all("\n                SELECT \n                    id,\n                    timestamp,\n                    TYPEOF(timestamp) as timestamp_type\n                FROM messages \n                LIMIT 5\n            "),
        ed_dUT7 = await this.db.get("\n                SELECT \n                    COUNT(*) as total_count,\n                    TYPEOF(MIN(timestamp)) as min_timestamp_type,\n                    TYPEOF(MAX(timestamp)) as max_timestamp_type\n                FROM messages\n            ");
      return {
        messageCount: ed_dUT7.total_count,
        timestampTypes: {
          min: ed_dUT7.min_timestamp_type,
          max: ed_dUT7.max_timestamp_type
        },
        samples: LHNx9B
      };
    } catch (error) {
      console.error("Error checking message stats:", error);
      throw error;
    }
  }
  async ["loadMessage"](NVXj4g, wFrMuf) {
    try {
      const P71TOu = await this.db.get("SELECT message FROM messages WHERE remoteJid = ? AND id = ?", [NVXj4g, wFrMuf]);
      return P71TOu ? JSON.parse(P71TOu.message) : undefined;
    } catch (error) {
      console.error(AgKm9Kp.red("Error loading message:", error));
      return undefined;
    }
  }
  async ["findMsg"](wFrMuf) {
    try {
      const ed_dUT7 = await this.db.get("SELECT message FROM messages WHERE id = ?", [wFrMuf]);
      return ed_dUT7 ? JSON.parse(ed_dUT7.message) : undefined;
    } catch (error) {
      console.error(AgKm9Kp.red("Error finding message by ID:", error));
      return undefined;
    }
  }
  async ["chatHistory"](wFrMuf, P71TOu = 0x32) {
    try {
      return await this.db.all("SELECT message FROM messages WHERE remoteJid = ? ORDER BY timestamp DESC LIMIT ?", [wFrMuf, P71TOu]);
    } catch (error) {
      console.error(AgKm9Kp.red("Error getting chat history:", error));
      return [];
    }
  }
  async ["clearOld"](wFrMuf = 1, P71TOu = {}) {
    const {
      batchSize: LHNx9B = 1000,
      maxAttempts: ed_dUT7 = 3,
      vacuumThreshold: kMXnZDh = 5000,
      timeout: ckL0qjf = 0x7530
    } = P71TOu;
    let iTEZeL = 0,
      w2ZNyqu = 0;
    const aQaqVPJ = Date.now();
    while (iTEZeL < ed_dUT7) try {
      await this.db.run("PRAGMA busy_timeout = " + ckL0qjf);
      const M4nCwO = Math.floor(Date.now() / 1000) - wFrMuf * 24 * 60 * 60;
      let DrPs81;
      do {
        const rAdH8fN = await this.db.run("\n                        WITH messages_to_delete AS (\n                            SELECT id\n                            FROM messages \n                            WHERE timestamp < ?\n                            LIMIT ?\n                        )\n                        DELETE FROM messages \n                        WHERE id IN (SELECT id FROM messages_to_delete)\n                    ", [M4nCwO, LHNx9B]);
        DrPs81 = rAdH8fN.changes, w2ZNyqu += DrPs81;
        if (DrPs81 > 0) {
          console.log(AgKm9Kp.blue("Batch deleted " + DrPs81 + " messages. Total: " + w2ZNyqu));
        }
        if (Date.now() - aQaqVPJ > ckL0qjf) {
          console.log(AgKm9Kp.yellow("Operation timeout reached. Will resume in next run."));
          break;
        }
        await new Promise(wFrMuf => {
          return setTimeout(wFrMuf, 100);
        });
      } while (DrPs81 === LHNx9B);
      if (w2ZNyqu >= kMXnZDh) {
        try {
          console.log(AgKm9Kp.blue("Running database optimization...")), await this.db.run("COMMIT"), await cjWjym.optimizeDatabase(this.db);
          try {
            await this.db.run("VACUUM"), console.log(AgKm9Kp.green("Database vacuum completed successfully"));
          } catch (vacuumError) {
            console.warn(AgKm9Kp.yellow("VACUUM operation failed:", vacuumError));
          }
        } catch (optimizeError) {
          console.warn(AgKm9Kp.yellow("Database optimization failed:", optimizeError));
        }
      }
      console.log(AgKm9Kp.green("Successfully cleared " + w2ZNyqu + " old messages"));
      return {
        success: true,
        messagesDeleted: w2ZNyqu,
        attempts: iTEZeL + 1
      };
    } catch (error) {
      iTEZeL++, console.error(AgKm9Kp.red("Cleanup attempt " + iTEZeL + " failed:", error));
      if (iTEZeL >= ed_dUT7) {
        throw new Error("Failed to clear messages after " + ed_dUT7 + " attempts: " + error.message);
      }
      await new Promise(wFrMuf => {
        return setTimeout(wFrMuf, Math.min(1000 * Math.pow(2, iTEZeL), 10000));
      });
    }
  }
  async ["dbhealth"]() {
    try {
      await this.db.get("SELECT 1");
      const LHNx9B = await this.db.get("PRAGMA integrity_check");
      if (LHNx9B.integrity_check !== "ok") {
        throw new Error("Database integrity check failed");
      }
      const ed_dUT7 = await this.db.get("PRAGMA page_count"),
        kMXnZDh = await this.db.get("PRAGMA page_size"),
        ckL0qjf = ed_dUT7.page_count * kMXnZDh.page_size / M4nCwO("TzN1MgM", 1024, 1024);
      return {
        status: "healthy",
        sizeInMB: ckL0qjf.toFixed(2),
        lastChecked: new Date().toISOString()
      };
    } catch (error) {
      console.error(AgKm9Kp.red("Database health check failed:", error));
      throw error;
    }
  }
  async ["bind"](wFrMuf, P71TOu) {
    this.socket = P71TOu || this.socket, wFrMuf.on("messages.upsert", async ({
      messages: wFrMuf
    }) => {
      for (const P71TOu of wFrMuf) await this.writeMessage(P71TOu);
    });
  }
  async ["close"]() {
    try {
      if (this.db) {
        await this.db.close(), console.log(AgKm9Kp.green("Database connection closed successfully"));
      }
    } catch (error) {
      console.error(AgKm9Kp.red("Error closing database connection:", error));
    }
  }
}
class SzMiSy {
  constructor(wFrMuf) {
    this.db = wFrMuf, this.writeQueue = [], this.pushNameQueue = [], this.isProcessingQueue = false, this.failedBatches = [], this.retryCount = 0, this.maxRetries = 3;
  }
  async ["processQueue"]() {
    if (this.isProcessingQueue || this.writeQueue.length === 0 && this.pushNameQueue.length === 0) {
      return;
    }
    this.isProcessingQueue = true;
    const LHNx9B = [...this.writeQueue],
      ed_dUT7 = [...this.pushNameQueue];
    this.writeQueue = [], this.pushNameQueue = [];
    try {
      await this.db.run("BEGIN TRANSACTION");
      const w2ZNyqu = await this.db.prepare("\n                INSERT OR IGNORE INTO messages \n                (id, remoteJid, message, timestamp, pushName, participant, messageType) \n                VALUES (?, ?, ?, ?, ?, ?, ?)\n            "),
        aQaqVPJ = await this.db.prepare("\n                INSERT OR REPLACE INTO push_names \n                (jid, push_name, last_updated) \n                VALUES (?, ?, ?)\n            ");
      for (const M4nCwO of LHNx9B) {
        const {
          key: VUCWFo,
          messageTimestamp: J6dMFyr,
          pushName: U0wei2,
          participant: EGbEex,
          type: cjWjym
        } = M4nCwO;
        await w2ZNyqu.run(VUCWFo.id, VUCWFo.remoteJid, JSON.stringify(M4nCwO), J6dMFyr, U0wei2, XoAN3A(VUCWFo.participant || EGbEex) || null, cjWjym);
      }
      for (const {
        jid: xdcSnnM,
        pushName: U0wei2
      } of ed_dUT7) await aQaqVPJ.run(xdcSnnM, U0wei2, Math.floor(Date.now() / 1000));
      await w2ZNyqu.finalize(), await aQaqVPJ.finalize(), await this.db.run("COMMIT"), this.retryCount = 0;
    } catch (error) {
      console.error(AgKm9Kp.red("Error processing write queue:", error)), await this.db.run("ROLLBACK");
      if (this.retryCount < this.maxRetries) {
        this.failedBatches.push({
          writeQueue: LHNx9B,
          pushNameQueue: ed_dUT7
        }), this.retryCount++, setTimeout(() => {
          this.retryFailedBatches();
        }, 1000 * Math.pow(2, this.retryCount));
      } else {
        console.error(AgKm9Kp.red("Max retries exceeded, dropping " + LHNx9B.length + " messages")), this.retryCount = 0;
      }
    } finally {
      this.isProcessingQueue = false;
      if (this.writeQueue.length > 0 || this.pushNameQueue.length > 0) {
        setTimeout(() => {
          return this.processQueue();
        }, 100);
      }
    }
  }
  async ["retryFailedBatches"]() {
    if (this.failedBatches.length === 0) {
      return;
    }
    const LHNx9B = this.failedBatches.shift();
    this.writeQueue.unshift(...LHNx9B.writeQueue), this.pushNameQueue.unshift(...LHNx9B.pushNameQueue), await this.processQueue();
  }
  ["addToQueue"](NVXj4g) {
    this.writeQueue.push(NVXj4g);
    if (!this.isProcessingQueue) {
      this.processQueue();
    }
  }
  ["addPushNameToQueue"](wFrMuf, P71TOu) {
    this.pushNameQueue.push({
      jid: wFrMuf,
      pushName: P71TOu
    });
    if (!this.isProcessingQueue) {
      this.processQueue();
    }
  }
}
module.exports = xdcSnnM;
function t53EgJ() {
  t53EgJ = function () {};
}
module.exports.dbmanager = cjWjym;