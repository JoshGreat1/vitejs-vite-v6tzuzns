import { useState, useEffect, useRef } from "react";
import { save, load, remove } from "./storage";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');`;

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#0C0C0E;overscroll-behavior:none}
:root{
  --bg:#0C0C0E;--surface:#141416;--surface2:#1C1C1F;--surface3:#222225;
  --border:#262629;--border2:#2E2E32;
  --gold:#C9933A;--gold-light:#E8B96A;--gold-dim:rgba(201,147,58,0.12);--gold-dim2:rgba(201,147,58,0.06);
  --green:#3DAA6E;--green-dim:rgba(61,170,110,0.12);
  --red:#D95F5F;--red-dim:rgba(217,95,95,0.12);
  --blue:#5B8DEF;--blue-dim:rgba(91,141,239,0.12);
  --purple:#9B7EE8;--purple-dim:rgba(155,126,232,0.12);
  --orange:#E8763A;--orange-dim:rgba(232,118,58,0.12);
  --text:#EDEAE3;--text2:#9B9893;--text3:#5E5C59;
  --serif:'Fraunces',Georgia,serif;--sans:'DM Sans',sans-serif;--mono:'DM Mono',monospace;
}
.app{font-family:var(--sans);background:var(--bg);color:var(--text);min-height:100vh;max-width:420px;margin:0 auto;position:relative;overflow-x:hidden}
@media(min-width:800px){
  .app{max-width:860px;display:grid;grid-template-columns:240px 1fr;min-height:100vh}
  .bottom-nav{display:none!important}.sidebar{display:flex!important}
  .main-content{padding:36px 40px}.fab{bottom:32px;right:32px}
}

/* ONBOARDING */
.ob-wrap{min-height:100vh;display:flex;flex-direction:column;padding:44px 28px 52px;position:relative;overflow:hidden;background:var(--bg)}
.ob-wrap::before{content:'';position:absolute;top:-100px;right:-80px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(201,147,58,0.1),transparent 70%);pointer-events:none}
.ob-wrap::after{content:'';position:absolute;bottom:-80px;left:-60px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(61,170,110,0.07),transparent 70%);pointer-events:none}
.ob-dots{display:flex;gap:6px;margin-bottom:auto}
.ob-dot{width:6px;height:6px;border-radius:50%;background:var(--border2);transition:all 0.3s}
.ob-dot.active{width:22px;border-radius:99px;background:var(--gold)}
.ob-dot.done{background:var(--text3)}
.ob-body{flex:1;display:flex;flex-direction:column;justify-content:center;padding:36px 0 28px;animation:obIn 0.4s ease}
@keyframes obIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.ob-eye{font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
.ob-h{font-family:var(--serif);font-size:34px;font-weight:600;line-height:1.2;letter-spacing:-0.5px;margin-bottom:8px}
.ob-h em{font-style:italic;color:var(--gold)}
.ob-p{font-size:15px;color:var(--text2);line-height:1.65;margin-bottom:28px}
.ob-name{width:100%;background:transparent;border:none;border-bottom:2px solid var(--border2);padding:10px 0;font-size:30px;font-family:var(--serif);color:var(--text);outline:none;transition:border-color 0.2s}
.ob-name::placeholder{color:var(--text3)}
.ob-name:focus{border-bottom-color:var(--gold)}
.ob-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ob-card{padding:16px 14px;border-radius:14px;border:2px solid var(--border);background:var(--surface2);cursor:pointer;transition:all 0.2s;text-align:left;font-family:var(--sans);width:100%}
.ob-card:hover{border-color:var(--border2);background:var(--surface)}
.ob-card.sel{border-color:var(--gold);background:var(--gold-dim)}
.ob-card .ce{font-size:24px;margin-bottom:8px;display:block}
.ob-card .ct{font-size:14px;font-weight:600;color:var(--text);margin-bottom:3px}
.ob-card .cs{font-size:11px;color:var(--text3);line-height:1.4}
.ob-card.sel .cs{color:var(--text2)}
.ob-list{display:flex;flex-direction:column;gap:8px}
.ob-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:12px;border:2px solid var(--border);background:var(--surface2);cursor:pointer;transition:all 0.2s;font-family:var(--sans);text-align:left;width:100%}
.ob-row:hover{border-color:var(--border2)}
.ob-row.sel{border-color:var(--gold);background:var(--gold-dim)}
.ob-row .ri{font-size:20px;flex-shrink:0}
.ob-row .rt{font-size:14px;font-weight:600;color:var(--text)}
.ob-row .rs{font-size:12px;color:var(--text3);margin-top:2px}
.ob-row.sel .rs{color:var(--text2)}
.ob-btn{width:100%;padding:16px;border-radius:14px;border:none;background:var(--gold);color:#0C0C0E;font-size:15px;font-weight:700;font-family:var(--sans);cursor:pointer;transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:8px}
.ob-btn:hover{background:var(--gold-light)}
.ob-btn:disabled{opacity:0.35;cursor:not-allowed}
.ob-btn-ghost{background:transparent;color:var(--text2);border:1px solid var(--border);margin-top:10px;padding:12px}
.ob-welcome{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 28px;text-align:center;position:relative;overflow:hidden;background:var(--bg)}
.ob-welcome::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(201,147,58,0.09) 0%,transparent 60%);pointer-events:none}
.ob-logo{font-family:var(--serif);font-size:56px;font-weight:600;color:var(--gold);letter-spacing:-2px;margin-bottom:6px;animation:logoIn 0.8s ease both}
.ob-logo-s{font-family:var(--serif);font-style:italic;font-size:15px;color:var(--text3);margin-bottom:36px;animation:logoIn 0.8s 0.15s ease both}
.ob-tag{font-size:22px;font-family:var(--serif);font-weight:300;line-height:1.45;color:var(--text2);margin-bottom:10px;animation:logoIn 0.8s 0.3s ease both}
.ob-tag strong{color:var(--text);font-weight:600}
.ob-ws{font-size:14px;color:var(--text3);margin-bottom:44px;animation:logoIn 0.8s 0.45s ease both;line-height:1.6}
.ob-start{padding:18px 52px;border-radius:100px;border:none;background:var(--gold);color:#0C0C0E;font-size:16px;font-weight:700;font-family:var(--sans);cursor:pointer;transition:all 0.2s;animation:logoIn 0.8s 0.6s ease both;box-shadow:0 8px 32px rgba(201,147,58,0.3)}
.ob-start:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(201,147,58,0.4)}
@keyframes logoIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.ob-ready{text-align:center}
.ob-ready .ricon{font-size:56px;margin-bottom:18px;display:block;animation:pop 0.5s cubic-bezier(0.34,1.56,0.64,1)}
@keyframes pop{from{transform:scale(0.4);opacity:0}to{transform:scale(1);opacity:1}}

/* SIDEBAR */
.sidebar{display:none;flex-direction:column;padding:32px 20px;border-right:1px solid var(--border);background:var(--surface);gap:4px}
.s-brand{font-family:var(--serif);font-size:22px;font-weight:600;color:var(--gold);letter-spacing:-0.5px}
.s-brand span{font-style:italic;font-weight:300;color:var(--text3);font-size:12px;display:block;margin-bottom:24px}
.s-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;font-size:14px;font-weight:500;color:var(--text2);cursor:pointer;transition:all 0.2s;border:none;background:none;text-align:left;width:100%}
.s-item:hover{background:var(--surface2);color:var(--text)}
.s-item.active{background:var(--gold-dim);color:var(--gold)}
.s-item svg{width:18px;height:18px;flex-shrink:0}
.s-profile{margin-top:auto;padding:12px;border-radius:12px;background:var(--surface2);border:1px solid var(--border)}
.s-profile .spn{font-size:14px;font-weight:600}
.s-profile .spt{font-size:11px;color:var(--text3);margin-top:2px}

/* NAV */
.bottom-nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:420px;background:rgba(20,20,22,0.96);backdrop-filter:blur(20px);border-top:1px solid var(--border);display:flex;padding:8px 0 20px;z-index:100}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px;cursor:pointer;border:none;background:none;color:var(--text3);font-size:10px;font-weight:500;transition:color 0.2s;font-family:var(--sans)}
.nav-item svg{width:20px;height:20px}
.nav-item.active{color:var(--gold)}

/* LAYOUT */
.main-content{padding:24px 20px 100px}
.ph{margin-bottom:24px}
.ph .pt{font-family:var(--serif);font-size:28px;font-weight:600;letter-spacing:-0.5px;line-height:1.2}
.ph .pt em{font-style:italic;color:var(--gold)}
.ph .ps{font-size:13px;color:var(--text2);margin-top:4px}

/* CARDS */
.card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;margin-bottom:14px}
.card-sm{padding:14px 16px}
.card-gold{border-color:rgba(201,147,58,0.3);background:var(--gold-dim)}
.card-green{border-color:rgba(61,170,110,0.3);background:var(--green-dim)}
.card-red{border-color:rgba(217,95,95,0.3);background:var(--red-dim)}
.card-orange{border-color:rgba(232,118,58,0.3);background:var(--orange-dim)}
.lbl{font-size:11px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;color:var(--text3);margin-bottom:5px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.sc{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px}
.sc .v{font-family:var(--mono);font-size:20px;font-weight:500;margin-top:4px}
.sc .v.g{color:var(--green)}.sc .v.r{color:var(--red)}.sc .v.o{color:var(--gold)}
.pbar{height:6px;background:var(--border2);border-radius:99px;overflow:hidden;margin-top:8px}
.pfill{height:100%;border-radius:99px;transition:width 0.6s ease}
.sec{font-family:var(--serif);font-size:18px;font-weight:600;margin-bottom:14px;letter-spacing:-0.3px}
.divider{height:1px;background:var(--border);margin:18px 0}

/* AI INSIGHT */
.insight{background:var(--surface2);border:1px solid var(--border2);border-radius:14px;padding:16px;margin-bottom:12px}
.ins-hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.ai-dot{width:8px;height:8px;border-radius:50%;background:var(--gold);animation:pulse 2s infinite;flex-shrink:0}
.ai-lbl{font-size:11px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;color:var(--gold)}
.insight p{font-size:14px;line-height:1.65;color:var(--text2)}
.insight p strong{color:var(--text)}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}

/* TX */
.tx{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid var(--border)}
.tx:last-child{border-bottom:none}
.tx-ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.tx-in{flex:1;min-width:0}
.tx-in .tn{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-in .tm{font-size:12px;color:var(--text3);margin-top:1px}
.tx-am{font-family:var(--mono);font-size:15px;font-weight:500;text-align:right;flex-shrink:0}
.tx-am.debit{color:var(--red)}.tx-am.credit{color:var(--green)}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:all 0.2s;font-family:var(--sans)}
.btn-p{background:var(--gold);color:#0C0C0E}.btn-p:hover{background:var(--gold-light)}
.btn-s{background:var(--surface2);color:var(--text);border:1px solid var(--border2)}.btn-s:hover{border-color:var(--gold);color:var(--gold)}
.btn-d{background:var(--red-dim);color:var(--red);border:1px solid rgba(217,95,95,0.3)}.btn-d:hover{background:var(--red);color:#fff}
.btn-w{width:100%}.btn-sm{padding:8px 14px;font-size:13px;border-radius:8px}

/* INPUTS */
.inp{width:100%;background:var(--surface2);border:1px solid var(--border2);border-radius:10px;padding:12px 14px;color:var(--text);font-size:14px;font-family:var(--sans);outline:none;transition:border-color 0.2s}
.inp:focus{border-color:var(--gold)}
.inp::placeholder{color:var(--text3)}
.inp.ta{resize:vertical;min-height:88px;line-height:1.55}
.sel{width:100%;background:var(--surface2);border:1px solid var(--border2);border-radius:10px;padding:12px 14px;color:var(--text);font-size:14px;font-family:var(--sans);outline:none;appearance:none;cursor:pointer}
.sel:focus{border-color:var(--gold)}
.fg{margin-bottom:14px}
.fl{font-size:12px;font-weight:600;color:var(--text2);margin-bottom:5px;display:block;letter-spacing:0.3px}

/* CAT GRID */
.cg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:6px}
.cb{padding:10px 6px;border-radius:10px;border:1px solid var(--border2);background:var(--surface2);color:var(--text2);font-size:12px;font-weight:500;text-align:center;cursor:pointer;transition:all 0.15s;font-family:var(--sans);display:flex;flex-direction:column;align-items:center;gap:4px}
.cb:hover{border-color:var(--gold);color:var(--gold)}
.cb.sel{border-color:var(--gold);background:var(--gold-dim);color:var(--gold)}

/* PILLS */
.pill{display:inline-flex;align-items:center;gap:3px;padding:3px 9px;border-radius:99px;font-size:11px;font-weight:600}
.pg{background:var(--green-dim);color:var(--green)}
.pr{background:var(--red-dim);color:var(--red)}
.po{background:var(--gold-dim);color:var(--gold)}
.pb{background:var(--blue-dim);color:var(--blue)}
.pp{background:var(--purple-dim);color:var(--purple)}
.px{background:var(--orange-dim);color:var(--orange)}

/* MODAL */
.mo{position:fixed;inset:0;background:rgba(0,0,0,0.78);backdrop-filter:blur(6px);z-index:200;display:flex;align-items:flex-end;justify-content:center}
.md{background:var(--surface);border:1px solid var(--border2);border-radius:20px 20px 0 0;padding:22px 20px 40px;width:100%;max-width:420px;max-height:92vh;overflow-y:auto;animation:su 0.3s ease}
@media(min-width:800px){.mo{align-items:center}.md{border-radius:20px;max-height:84vh}}
@keyframes su{from{transform:translateY(36px);opacity:0}to{transform:translateY(0);opacity:1}}
.mh{width:38px;height:4px;background:var(--border2);border-radius:99px;margin:0 auto 18px}
.mt{font-family:var(--serif);font-size:22px;font-weight:600;margin-bottom:18px;letter-spacing:-0.4px}

/* ALLOC */
.ar{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.ar label{font-size:14px;font-weight:500;min-width:108px}
.ar .ap{font-family:var(--mono);font-size:14px;min-width:38px;text-align:right}
input[type=range]{flex:1;accent-color:var(--gold);cursor:pointer}

/* TABS */
.tabs{display:flex;gap:4px;background:var(--surface2);border-radius:12px;padding:4px;margin-bottom:18px}
.tb{flex:1;padding:8px;border-radius:8px;font-size:13px;font-weight:500;border:none;background:none;color:var(--text2);cursor:pointer;transition:all 0.2s;font-family:var(--sans)}
.tb.active{background:var(--surface);color:var(--text);box-shadow:0 1px 4px rgba(0,0,0,0.3)}

/* GOAL BAR */
.goal-row{margin-bottom:14px}
.goal-row .gr-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.goal-row .gr-name{font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px}
.goal-row .gr-amt{font-family:var(--mono);font-size:12px;color:var(--text2)}
.goal-row .gr-warn{font-size:11px;font-weight:600}

/* STREAK */
.streak{display:inline-flex;align-items:center;gap:6px;background:var(--gold-dim);border:1px solid rgba(201,147,58,0.3);color:var(--gold);border-radius:99px;padding:4px 12px 4px 8px;font-size:13px;font-weight:600}

/* COACH */
.cm{padding:14px 16px;border-radius:14px;margin-bottom:10px;border:1px solid var(--border2);background:var(--surface2)}
.cm.u{background:var(--gold-dim);border-color:rgba(201,147,58,0.3);margin-left:20px}
.cm p{font-size:14px;line-height:1.65;color:var(--text2)}
.cm.u p{color:var(--text)}
.ld span{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--gold);margin:0 2px;animation:db 1.2s infinite}
.ld span:nth-child(2){animation-delay:0.2s}.ld span:nth-child(3){animation-delay:0.4s}
@keyframes db{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}

/* FAB */
.fab{position:fixed;bottom:80px;right:20px;width:52px;height:52px;border-radius:50%;background:var(--gold);color:#0C0C0E;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:300;cursor:pointer;border:none;box-shadow:0 4px 24px rgba(201,147,58,0.4);transition:transform 0.2s;z-index:99}
.fab:hover{transform:scale(1.07)}

/* CAT BAR */
.cbr{display:flex;align-items:center;gap:10px;margin-bottom:11px}
.cbr .cn{font-size:13px;min-width:110px;color:var(--text2)}
.cbr .ca{font-family:var(--mono);font-size:12px;color:var(--text);text-align:right;min-width:76px}
.cbr .bw{flex:1;height:6px;background:var(--border2);border-radius:99px;overflow:hidden}

/* SETTINGS */
.set-row{display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--border)}
.set-row:last-child{border-bottom:none}
.set-row .sr-l{font-size:14px;font-weight:500}
.set-row .sr-s{font-size:12px;color:var(--text3);margin-top:2px}
.set-row .sr-r{font-size:13px;color:var(--text2);display:flex;align-items:center;gap:6px}

/* REPORT */
.rep-period{display:flex;gap:6px;margin-bottom:18px;overflow-x:auto;padding-bottom:4px}
.rp-btn{padding:7px 14px;border-radius:99px;border:1px solid var(--border2);background:var(--surface2);color:var(--text2);font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;font-family:var(--sans);transition:all 0.2s;flex-shrink:0}
.rp-btn.active{background:var(--gold-dim);border-color:rgba(201,147,58,0.4);color:var(--gold)}

.empty{text-align:center;padding:36px 20px;color:var(--text3)}
.empty .ei{font-size:38px;margin-bottom:10px}
.empty p{font-size:14px;line-height:1.6}

.it-badge{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:4px 10px;border-radius:99px;border:1px solid var(--border2);color:var(--text2);background:var(--surface2)}

/* LOADING SCREEN */
.loading-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg)}
.loading-screen .ls-logo{font-family:var(--serif);font-size:36px;color:var(--gold);animation:pulse 1.5s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
`;

/* ── CONSTANTS ─────────────────────────────────────────────────────────── */
const INCOME_TYPES = [
  { id:"salary",    emoji:"💼", title:"Fixed Salary",    sub:"Same amount every month",               color:"var(--blue)",   cycle:"monthly"    },
  { id:"freelance", emoji:"💻", title:"Freelance",        sub:"Payment per project or contract",       color:"var(--gold)",   cycle:"per-income" },
  { id:"business",  emoji:"🏪", title:"Business/Trade",   sub:"Daily, weekly or irregular revenue",    color:"var(--purple)", cycle:"weekly"     },
  { id:"mixed",     emoji:"🔀", title:"Mixed Income",     sub:"Salary + side hustle or multiple streams", color:"var(--green)", cycle:"monthly"  },
];
const CYCLES = [
  { id:"monthly",    icon:"📅", title:"Monthly",          sub:"Resets every calendar month"        },
  { id:"weekly",     icon:"🗓️", title:"Weekly",           sub:"Resets every 7 days"                },
  { id:"per-income", icon:"⚡", title:"Per income event", sub:"Resets every time you get paid"     },
  { id:"custom",     icon:"✏️", title:"Custom",           sub:"Set your own budget period"          },
];
const CATEGORIES = [
  { id:"food",          label:"Food & Dining",   emoji:"🍽️", color:"#E8963A" },
  { id:"transport",     label:"Transport",        emoji:"🚗", color:"#5B8DEF" },
  { id:"shopping",      label:"Shopping",         emoji:"🛍️", color:"#B05BE8" },
  { id:"people",        label:"Sent to People",   emoji:"👥", color:"#E85B8D" },
  { id:"bills",         label:"Bills & Subs",     emoji:"📱", color:"#5BE8B0" },
  { id:"health",        label:"Health",           emoji:"💊", color:"#E8D45B" },
  { id:"entertainment", label:"Fun",              emoji:"🎉", color:"#5BE8E8" },
  { id:"savings",       label:"Savings",          emoji:"🏦", color:"#3DAA6E" },
  { id:"other",         label:"Other",            emoji:"📌", color:"#9B9893" },
];

const fmt = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");
const today = () => new Date().toLocaleDateString("en-NG",{day:"numeric",month:"short"});
const timeNow = () => new Date().toLocaleTimeString("en-NG",{hour:"2-digit",minute:"2-digit"});

interface ParsedSMS {
  amount: number;
  type: string;
  merchant: string;
}

function parseSMS(text: string): ParsedSMS | null {
  const ps = [
    {re:/(?:debit|debited)[^\d]*(?:NGN|N|₦)?\s*([\d,]+(?:\.\d+)?)/i,type:"debit"},
    {re:/(?:credit|credited)[^\d]*(?:NGN|N|₦)?\s*([\d,]+(?:\.\d+)?)/i,type:"credit"},
    {re:/transfer[^\d]*(?:NGN|N|₦)?\s*([\d,]+(?:\.\d+)?)/i,type:"debit"},
  ];
  let amount=null,type="debit";
  for(const p of ps){const m=text.match(p.re);if(m){amount=parseFloat(m[1].replace(/,/g,""));type=p.type;break;}}
  let merchant="Transaction";
  const mm=text.match(/(?:at|to|from)\s+([A-Z][A-Za-z\s&]{2,28})(?:\s|,|\.|on)/);
  if(mm)merchant=mm[1].trim();
  return amount?{amount,type,merchant}:null;
}

/* ── ONBOARDING ─────────────────────────────────────────────────────────── */
interface Profile {
  name: string;
  incomeType: string;
  cycle: string;
}

interface OnboardingProps {
  onComplete: (profile: Profile) => void;
}

function Onboarding({ onComplete }: OnboardingProps) {
  const [screen, setScreen] = useState("welcome");
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [incomeType, setIncomeType] = useState<string | null>(null);
  const [cycle, setCycle] = useState<string | null>(null);

  const suggested = INCOME_TYPES.find(i=>i.id===incomeType)?.cycle;
  useEffect(()=>{ if(suggested && !cycle) setCycle(suggested); },[incomeType]);

  const canNext = [name.trim().length>1, !!incomeType, !!cycle][step];
  const next = () => step<2 ? setStep(s=>s+1) : setScreen("ready");

  if(screen==="welcome") return(
    <div className="ob-welcome">
      <div className="ob-logo">moni</div>
      <div className="ob-logo-s">your money religion</div>
      <div className="ob-tag">Track <strong>every naira.</strong><br/>Build <strong>real habits.</strong></div>
      <p className="ob-ws">For every type of earner —<br/>salary, freelance, business, or mixed.</p>
      <button className="ob-start" onClick={()=>setScreen("steps")}>Get started →</button>
    </div>
  );
  if(screen==="ready") return(
    <div className="ob-welcome">
      <div className="ob-ready">
        <span className="ricon">🎉</span>
        <div className="ob-h" style={{marginBottom:10}}>You're in,<br/><em>{name.trim()}</em></div>
        <p className="ob-p">Your <strong>{INCOME_TYPES.find(i=>i.id===incomeType)?.title}</strong> profile is ready. Moni will coach you in your rhythm.</p>
        <button className="ob-btn" style={{marginTop:12}} onClick={()=>onComplete({name:name.trim(),incomeType: incomeType || "salary", cycle: cycle || "monthly"})}>Open Moni →</button>
      </div>
    </div>
  );
  return(
    <div className="ob-wrap">
      <div className="ob-dots">{[0,1,2].map(i=><div key={i} className={`ob-dot${i===step?" active":i<step?" done":""}`}/>)}</div>
      <div className="ob-body" key={step}>
        {step===0&&<>
          <div className="ob-eye">Step 1 of 3</div>
          <div className="ob-h">What do we<br/>call <em>you?</em></div>
          <p className="ob-p">Moni is personal. Start with your name.</p>
          <input className="ob-name" placeholder="Your first name" value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&canNext&&next()} autoFocus/>
        </>}
        {step===1&&<>
          <div className="ob-eye">Step 2 of 3</div>
          <div className="ob-h">How do you<br/><em>earn?</em></div>
          <p className="ob-p">This shapes how Moni budgets and coaches you.</p>
          <div className="ob-grid">
            {INCOME_TYPES.map(it=>(
              <button key={it.id} className={`ob-card${incomeType===it.id?" sel":""}`} onClick={()=>setIncomeType(it.id)}>
                <span className="ce">{it.emoji}</span><div className="ct">{it.title}</div><div className="cs">{it.sub}</div>
              </button>
            ))}
          </div>
        </>}
        {step===2&&<>
          <div className="ob-eye">Step 3 of 3</div>
          <div className="ob-h">Your budget<br/><em>rhythm</em></div>
          <p className="ob-p">When should your budget reset? {suggested&&<span style={{color:"var(--gold)"}}>We suggest <strong>{CYCLES.find(c=>c.id===suggested)?.title}</strong> for your type.</span>}</p>
          <div className="ob-list">
            {CYCLES.map(c=>(
              <button key={c.id} className={`ob-row${cycle===c.id?" sel":""}`} onClick={()=>setCycle(c.id)}>
                <span className="ri">{c.icon}</span>
                <div><div className="rt">{c.title}</div><div className="rs">{c.sub}</div></div>
                {suggested===c.id&&<span className="pill po" style={{marginLeft:"auto",flexShrink:0}}>Suggested</span>}
              </button>
            ))}
          </div>
        </>}
      </div>
      <div>
        <button className="ob-btn" onClick={next} disabled={!canNext}>{step<2?"Continue →":"Finish Setup →"}</button>
        {step>0&&<button className="ob-btn ob-btn-ghost" onClick={()=>setStep(s=>s-1)}>← Back</button>}
      </div>
    </div>
  );
}

/* ── MAIN APP ────────────────────────────────────────────────────────────── */
interface Transaction {
  id: number;
  merchant: string;
  amount: number;
  type: string;
  category: string;
  note: string;
  date: string;
}

interface Income {
  id: number;
  source: string;
  amount: number;
  savings: number;
  obligations: number;
  spending: number;
  date: string;
}

interface CoachMessage {
  role: string;
  text: string;
}

interface FormData {
  merchant: string;
  amount: string;
  type: string;
  category: string;
  note: string;
  error?: boolean;
}

export default function App() {
  const [loading, setLoading]     = useState(true);
  const [profile, setProfile]     = useState<Profile | null>(null);
  const [view, setView]           = useState("dashboard");
  const [txs, setTxs]             = useState<Transaction[]>([]);
  const [incomes, setIncomes]     = useState<Income[]>([]);
  const [goals, setGoals]         = useState<Record<string, number>>({});
  const [modal, setModal]         = useState<string | null>(null);
  const [addTab, setAddTab]       = useState("manual");
  const [smsText, setSmsText]     = useState("");
  const [parsedSms, setParsedSms] = useState<(ParsedSMS & { error?: boolean }) | null>(null);
  const [form, setForm]           = useState<FormData>({merchant:"",amount:"",type:"debit",category:"food",note:""});
  const [incomeForm, setIncomeForm] = useState({source:"",amount:"",savings:30,obligations:20,spending:50});
  const [goalForm, setGoalForm]   = useState({category:"food",amount:""});
  const [coachMsgs, setCoachMsgs] = useState<CoachMessage[]>([]);
  const [coachInput, setCoachInput] = useState("");
  const [coachLoading, setCoachLoading] = useState(false);
  const [repPeriod, setRepPeriod] = useState("this-month");
  const [streak, setStreak]       = useState(0);
  const coachBottom               = useRef<HTMLDivElement>(null);

  /* ── LOAD FROM STORAGE ── */
  useEffect(()=>{
    (async()=>{
      const [p,t,inc,g,s] = await Promise.all([
        load<Profile | null>("moni-profile", null),
        load<Transaction[]>("moni-txs",[]),
        load<Income[]>("moni-incomes",[]),
        load<Record<string, number>>("moni-goals",{}),
        load<number>("moni-streak",0)
      ]);
      setProfile(p); setTxs(t); setIncomes(inc); setGoals(g); setStreak(s);
      setLoading(false);
    })();
    const style=document.createElement("style");
    style.textContent=FONTS+CSS; document.head.appendChild(style);
    return ()=>{
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  },[]);

  /* ── PERSIST ON CHANGE ── */
  useEffect(()=>{ if(!loading) save("moni-txs", txs); },[txs,loading]);
  useEffect(()=>{ if(!loading) save("moni-incomes", incomes); },[incomes,loading]);
  useEffect(()=>{ if(!loading) save("moni-goals", goals); },[goals,loading]);
  useEffect(()=>{ if(!loading && profile) save("moni-profile", profile); },[profile,loading]);
  useEffect(()=>{ if(coachBottom.current) coachBottom.current.scrollIntoView({behavior:"smooth"}); },[coachMsgs]);

  /* ── DERIVED ── */
  const totalIncome = incomes.reduce((s,i)=>s+i.amount,0);
  const totalSpent  = txs.filter(t=>t.type==="debit").reduce((s,t)=>s+t.amount,0);
  const remaining   = totalIncome - totalSpent;
  const spendPct    = totalIncome>0 ? Math.min((totalSpent/totalIncome)*100,100) : 0;
  const healthScore = Math.max(20, Math.round(100 - spendPct*0.7 + streak*1.5));

  const catTotals = CATEGORIES.map(c=>({
    ...c, total: txs.filter(t=>t.type==="debit"&&t.category===c.id).reduce((s,t)=>s+t.amount,0)
  })).filter(c=>c.total>0).sort((a,b)=>(b.total||0)-(a.total||0));
  const maxCat = catTotals[0]?.total||1;
  const itInfo = INCOME_TYPES.find(i=>i.id===profile?.incomeType);

  /* ── HANDLERS ── */
  const handleSMSParse = ()=>{
    const r=parseSMS(smsText);
    if(r){setParsedSms(r);setForm(f=>({...f,merchant:r.merchant,amount:String(r.amount),type:r.type}));}
    else setParsedSms({amount: 0, type: "debit", merchant: "Transaction", error:true});
  };

  const addTx = async ()=>{
    if(!form.merchant||!form.amount) return;
    const newTx={id:Date.now(),merchant:form.merchant,amount:parseFloat(form.amount),type:form.type,category:form.category,note:form.note,date:`${today()}, ${timeNow()}`};
    setTxs(t=>[newTx,...t]);
    const ns=streak+1;
    setStreak(ns);
    await save("moni-streak",ns);
    setModal(null);
    setForm({merchant:"",amount:"",type:"debit",category:"food",note:""});
    setSmsText("");
    setParsedSms(null);
  };

  const addIncome = async ()=>{
    if(!incomeForm.source||!incomeForm.amount) return;
    setIncomes(i=>[{id:Date.now(),...incomeForm,amount:parseFloat(incomeForm.amount),date:today()},...i]);
    setModal(null);
    setIncomeForm({source:"",amount:"",savings:30,obligations:20,spending:50});
  };

  const saveGoal = async ()=>{
    if(!goalForm.amount) return;
    setGoals(g=>({...g,[goalForm.category]:parseFloat(goalForm.amount)}));
    setModal(null);
    setGoalForm({category:"food",amount:""});
  };

  const setAlloc=(key: string, val: number)=>{
    const others=["savings","obligations","spending"].filter(k=>k!==key) as Array<"savings" | "obligations" | "spending">;
    const otherTotal=others.reduce((s,k)=>s+incomeForm[k],0);
    if(otherTotal-(val-incomeForm[key as "savings" | "obligations" | "spending"])<0) return;
    const nv={...incomeForm,[key]:val};
    let left=100-val;
    others.forEach((k,i)=>{
      if(i===others.length-1)nv[k]=left;
      else{const p=Math.round(incomeForm[k]/otherTotal*left);nv[k]=p;left-=p;}
    });
    const numericVals = [nv.savings, nv.obligations, nv.spending];
    if(numericVals.some(v=>v<0)) return;
    setIncomeForm(nv);
  };

  const handleOnboardComplete = async (p: Profile)=>{ setProfile(p); await save("moni-profile",p); };

  const resetApp = async ()=>{
    if(!window.confirm("Reset all data? This cannot be undone.")) return;
    await Promise.all([remove("moni-profile"),remove("moni-txs"),remove("moni-incomes"),remove("moni-goals"),remove("moni-streak")]);
    setProfile(null); setTxs([]); setIncomes([]); setGoals({}); setStreak(0); setCoachMsgs([]);
  };

  /* ── AI CONTEXT ── */
  const getCtx = ()=>{
    const cats=catTotals.slice(0,3).map(c=>`${c.label}: ${fmt(c.total)}`).join(", ");
    const gl=Object.entries(goals).map(([id,amt])=>{
      const cat=CATEGORIES.find(c=>c.id===id);
      const spent=txs.filter(t=>t.type==="debit"&&t.category===id).reduce((s,t)=>s+t.amount,0);
      return `${cat?.label}: goal ${fmt(amt)}, spent ${fmt(spent)} (${Math.round(spent/amt*100)}%)`;
    }).join("; ");
    return `User: ${profile?.name} | Income type: ${itInfo?.title} | Cycle: ${profile?.cycle}
Income: ${fmt(totalIncome)} | Spent: ${fmt(totalSpent)} | Remaining: ${fmt(remaining)} | Rate: ${Math.round(spendPct)}%
Top categories: ${cats||"none"}
Goals: ${gl||"none set"}
Health: ${healthScore}/100 | Streak: ${streak} days`;
  };

  const sendCoach = async ()=>{
    if(!coachInput.trim()||coachLoading) return;
    const msg=coachInput.trim(); setCoachInput("");
    setCoachMsgs(m=>[...m,{role:"user",text:msg}]); setCoachLoading(true);
    try{
      const hist=coachMsgs.map(m=>({role:m.role==="user"?"user":"assistant",content:m.text}));
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:1000,
          system:`You are Moni, a sharp, warm, balanced financial coach. You have the user's real data. Be honest but encouraging — like a financially smart friend. Use ₦. Keep responses to 2-4 sentences unless detail is requested. Reference real numbers. Tailor advice to income type: ${itInfo?.title}. Never be preachy.\n\n${getCtx()}`,
          messages:[...hist,{role:"user",content:msg}]
        })
      });
      const data=await res.json();
      setCoachMsgs(m=>[...m,{role:"assistant",text:data.content?.map((b: {text: string})=>b.text).join("")||"Try again."}]);
    }catch{setCoachMsgs(m=>[...m,{role:"assistant",text:"Connection issue — please retry."}]);}
    setCoachLoading(false);
  };

  /* ── REPORT FILTER ── */
  const getRepTxs = ()=>{
    if(repPeriod==="this-month") return txs;
    if(repPeriod==="last-7")    return txs.slice(0, Math.min(txs.length, 20));
    return txs;
  };
  const repTxs   = getRepTxs();
  const repSpent = repTxs.filter(t=>t.type==="debit").reduce((s,t)=>s+t.amount,0);
  const repIn    = repTxs.filter(t=>t.type==="credit").reduce((s,t)=>s+t.amount,0);
  const repCats  = CATEGORIES.map(c=>({...c,total:repTxs.filter(t=>t.type==="debit"&&t.category===c.id).reduce((s,t)=>s+t.amount,0)})).filter(c=>c.total>0).sort((a,b)=>b.total-a.total);
  const repMax   = repCats[0]?.total||1;

  /* ── VIEWS ─────────────────────────────────────────────────────────────── */

  const DashboardView = ()=>{
    const getDashMsg=()=>{
      if(!itInfo) return "Log your first transaction to unlock insights.";
      if(itInfo.id==="salary") return remaining>=0
        ? `You have ${fmt(remaining)} left this cycle. ${spendPct<50?"You're well ahead of pace 💪":"Stay disciplined for the rest of the period."}`
        : `You've overspent by ${fmt(Math.abs(remaining))}. Pause non-essentials now.`;
      if(itInfo.id==="freelance") return `Last payment: ${fmt(totalIncome)}. ${spendPct>60?"You're spending fast — protect the runway.":"Good pacing. Keep it consistent."}`;
      if(itInfo.id==="business") return `Business outflow: ${fmt(totalSpent)}. ${catTotals[0]?`Highest cost: ${catTotals[0].label}.`:"Keep tracking daily."}`;
      return `Across all streams: in ${fmt(totalIncome)}, spent ${fmt(totalSpent)}, remaining ${fmt(remaining)}.`;
    };
    const overGoals=Object.entries(goals).filter(([id,lim])=>{
      const spent=txs.filter(t=>t.type==="debit"&&t.category===id).reduce((s,t)=>s+t.amount,0);
      return spent>lim*0.8;
    });
    return(
      <div>
        <div className="ph">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div>
              <div className="pt">Hey, <em>{profile?.name}</em> 👋</div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginTop:6}}>
                <span className="it-badge">{itInfo?.emoji} {itInfo?.title}</span>
                <span style={{color:"var(--text3)"}}>·</span>
                <span style={{fontSize:12,color:"var(--text2)"}}>{CYCLES.find(c=>c.id===profile?.cycle)?.title}</span>
              </div>
            </div>
            <div className="streak">🔥 {streak}d</div>
          </div>
        </div>

        {/* Health */}
        <div className="card card-gold" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div className="lbl">Budget Health</div>
            <div style={{fontFamily:"var(--serif)",fontSize:50,fontWeight:300,lineHeight:1,color:"var(--gold)"}}>{healthScore}</div>
            <div style={{fontSize:13,color:"var(--text2)",marginTop:4}}>{healthScore>=75?"On track 💪":healthScore>=50?"Getting there":"Needs attention"}</div>
          </div>
          <svg width="76" height="76" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(201,147,58,0.2)" strokeWidth="8"/>
            <circle cx="40" cy="40" r="34" fill="none" stroke="#C9933A" strokeWidth="8"
              strokeDasharray={`${2*Math.PI*34*healthScore/100} ${2*Math.PI*34}`}
              strokeLinecap="round" transform="rotate(-90 40 40)" style={{transition:"stroke-dasharray 0.8s ease"}}/>
          </svg>
        </div>

        {/* Budget goal alerts */}
        {overGoals.length>0&&(
          <div className="card card-orange card-sm" style={{marginBottom:12}}>
            <div style={{fontWeight:600,fontSize:13,marginBottom:6}}>⚠️ Spending Alerts</div>
            {overGoals.map(([id,lim])=>{
              const cat=CATEGORIES.find(c=>c.id===id);
              const spent=txs.filter(t=>t.type==="debit"&&t.category===id).reduce((s,t)=>s+t.amount,0);
              const pct=Math.round(spent/lim*100);
              return <div key={id} style={{fontSize:13,color:"var(--text2)",marginTop:4}}>{cat?.emoji} {cat?.label}: {fmt(spent)} of {fmt(lim)} limit ({pct}%){pct>=100?" — Limit exceeded!":" — Almost at limit"}</div>;
            })}
          </div>
        )}

        <div className="grid2">
          <div className="sc"><div className="lbl">Total In</div><div className="v g">{fmt(totalIncome)}</div></div>
          <div className="sc"><div className="lbl">Spent</div><div className="v r">{fmt(totalSpent)}</div></div>
          <div className="sc"><div className="lbl">Remaining</div><div className={`v ${remaining>=0?"o":"r"}`}>{fmt(remaining)}</div></div>
          <div className="sc"><div className="lbl">Spend Rate</div><div className={`v ${spendPct>80?"r":spendPct>50?"o":"g"}`}>{Math.round(spendPct)}%</div></div>
        </div>

        <div className="card card-sm">
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
            <div className="lbl">Spending Pace</div>
            <div className="lbl">{fmt(totalSpent)} / {fmt(totalIncome)}</div>
          </div>
          <div className="pbar"><div className="pfill" style={{width:`${spendPct}%`,background:spendPct>80?"var(--red)":spendPct>60?"var(--gold)":"var(--green)"}}/></div>
        </div>

        <div className="insight">
          <div className="ins-hd"><div className="ai-dot"/><div className="ai-lbl">Moni's Read</div></div>
          <p>{getDashMsg()}</p>
          {catTotals[0]&&<p style={{marginTop:8}}>Biggest spend: <strong>{catTotals[0].label} — {fmt(catTotals[0].total)}</strong> ({Math.round(catTotals[0].total/Math.max(totalIncome,1)*100)}% of income).</p>}
        </div>

        <div className="sec">Spending Breakdown</div>
        {catTotals.length===0
          ?<div className="empty"><div className="ei">📊</div><p>No spending yet.</p></div>
          :catTotals.map(c=>{
            const goal=goals[c.id];
            const pct=goal?Math.min((c.total/goal)*100,100):((c.total/maxCat)*100);
            const over=goal&&c.total>goal;
            return(
              <div key={c.id} className="cbr" style={{flexDirection:"column",alignItems:"stretch",marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                  <span style={{fontSize:13,color:"var(--text2)"}}>{c.emoji} {c.label}</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:12,color:over?"var(--red)":"var(--text)"}}>
                    {fmt(c.total)}{goal?` / ${fmt(goal)}`:""}
                    {over&&<span style={{color:"var(--red)",marginLeft:4}}>OVER</span>}
                  </span>
                </div>
                <div className="bw" style={{height:6,borderRadius:99,background:"var(--border2)"}}>
                  <div style={{height:"100%",borderRadius:99,background:over?"var(--red)":c.color,width:`${pct}%`,transition:"width 0.5s"}}/>
                </div>
              </div>
            );
          })
        }

        <div className="divider"/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div className="sec" style={{marginBottom:0}}>Recent</div>
          <button className="btn btn-sm btn-s" onClick={()=>setView("transactions")}>See all</button>
        </div>
        <div className="card" style={{padding:"0 20px"}}>
          {txs.slice(0,4).map(tx=>{
            const cat=CATEGORIES.find(c=>c.id===tx.category);
            return(
              <div className="tx" key={tx.id}>
                <div className="tx-ic" style={{background:cat?.color+"22"}}>{cat?.emoji}</div>
                <div className="tx-in"><div className="tn">{tx.merchant}</div><div className="tm">{tx.date}</div></div>
                <div className={`tx-am ${tx.type}`}>{tx.type==="debit"?"−":"+"}{fmt(tx.amount)}</div>
              </div>
            );
          })}
          {txs.length===0&&<div className="empty" style={{padding:"24px 0"}}><p>No transactions yet. Tap + to add one.</p></div>}
        </div>
      </div>
    );
  };

  const TransactionsView = ()=>(
    <div>
      <div className="ph"><div className="pt">Transactions</div><div className="ps">{txs.length} records total</div></div>
      <div className="card" style={{padding:"0 20px"}}>
        {txs.length===0
          ?<div className="empty" style={{padding:"32px 0"}}><div className="ei">📋</div><p>No transactions. Tap + to log one.</p></div>
          :txs.map(tx=>{
            const cat=CATEGORIES.find(c=>c.id===tx.category);
            return(
              <div className="tx" key={tx.id}>
                <div className="tx-ic" style={{background:cat?.color+"22"}}>{cat?.emoji}</div>
                <div className="tx-in">
                  <div className="tn">{tx.merchant}</div>
                  <div className="tm">{tx.date}{tx.note&&` · ${tx.note}`}</div>
                  <span className="pill" style={{background:cat?.color+"22",color:cat?.color,marginTop:3}}>{cat?.label}</span>
                </div>
                <div className={`tx-am ${tx.type}`}>{tx.type==="debit"?"−":"+"}{fmt(tx.amount)}</div>
              </div>
            );
          })
        }
      </div>
    </div>
  );

  const BudgetView = ()=>(
    <div>
      <div className="ph"><div className="pt">Budget & <em>Goals</em></div><div className="ps">Allocate income. Set limits.</div></div>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        <button className="btn btn-p" style={{flex:1}} onClick={()=>setModal("addIncome")}>+ Log Income</button>
        <button className="btn btn-s" style={{flex:1}} onClick={()=>setModal("addGoal")}>🎯 Set Goal</button>
      </div>

      {/* Goals */}
      {Object.keys(goals).length>0&&(
        <>
          <div className="sec">Spending Goals</div>
          {Object.entries(goals).map(([id,lim])=>{
            const cat=CATEGORIES.find(c=>c.id===id);
            const spent=txs.filter(t=>t.type==="debit"&&t.category===id).reduce((s,t)=>s+t.amount,0);
            const pct=Math.min((spent/lim)*100,100); const over=spent>lim; const warn=spent>lim*0.8&&!over;
            return(
              <div key={id} className="goal-row">
                <div className="gr-hd">
                  <span className="gr-name">{cat?.emoji} {cat?.label}
                    {over&&<span className="pill pr">OVER</span>}
                    {warn&&<span className="pill px">Near limit</span>}
                  </span>
                  <span className="gr-amt">{fmt(spent)} / {fmt(lim)}</span>
                </div>
                <div className="pbar">
                  <div className="pfill" style={{width:`${pct}%`,background:over?"var(--red)":warn?"var(--orange)":cat?.color}}/>
                </div>
              </div>
            );
          })}
          <div className="divider"/>
        </>
      )}

      <div className="sec">Income Events</div>
      {incomes.length===0
        ?<div className="empty"><div className="ei">💰</div><p>No income logged yet.</p></div>
        :incomes.map(inc=>(
          <div key={inc.id} className="card" style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div><div style={{fontWeight:600,fontSize:15}}>{inc.source}</div><div style={{fontSize:12,color:"var(--text3)",marginTop:2}}>{inc.date}</div></div>
              <div style={{fontFamily:"var(--mono)",fontSize:18,color:"var(--green)"}}>{fmt(inc.amount)}</div>
            </div>
            <div style={{display:"flex",gap:2,borderRadius:8,overflow:"hidden",marginBottom:10}}>
              <div style={{flex:inc.savings,height:7,background:"var(--green)"}}/>
              <div style={{flex:inc.obligations,height:7,background:"var(--blue)"}}/>
              <div style={{flex:inc.spending,height:7,background:"var(--gold)"}}/>
            </div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              <span className="pill pg">💚 Save {inc.savings}% · {fmt(inc.amount*inc.savings/100)}</span>
              <span className="pill pb">🔵 Bills {inc.obligations}% · {fmt(inc.amount*inc.obligations/100)}</span>
              <span className="pill po">🟡 Spend {inc.spending}% · {fmt(inc.amount*inc.spending/100)}</span>
            </div>
          </div>
        ))
      }
    </div>
  );

  const ReportsView = ()=>(
    <div>
      <div className="ph"><div className="pt">Reports & <em>Trends</em></div><div className="ps">Patterns reveal the real you</div></div>
      <div className="rep-period">
        {[{id:"this-month",label:"This Period"},{id:"last-7",label:"Recent 20"},{id:"all",label:"All Time"}].map(p=>(
          <button key={p.id} className={`rp-btn${repPeriod===p.id?" active":""}`} onClick={()=>setRepPeriod(p.id)}>{p.label}</button>
        ))}
      </div>

      <div className="grid2">
        <div className="sc"><div className="lbl">Total In</div><div className="v g">{fmt(repIn+totalIncome)}</div></div>
        <div className="sc"><div className="lbl">Total Out</div><div className="v r">{fmt(repSpent)}</div></div>
        <div className="sc"><div className="lbl">Transactions</div><div className="v o">{repTxs.length}</div></div>
        <div className="sc"><div className="lbl">Avg Tx Size</div><div className="v o">{repTxs.filter(t=>t.type==="debit").length>0?fmt(repSpent/repTxs.filter(t=>t.type==="debit").length):"—"}</div></div>
      </div>

      <div className="insight">
        <div className="ins-hd"><div className="ai-dot"/><div className="ai-lbl">Pattern Analysis</div></div>
        {repCats.length>0?(
          <>
            <p>Your top 3 spending categories are <strong>{repCats.slice(0,3).map(c=>c.label).join(", ")}</strong>. Together they account for <strong>{Math.round(repCats.slice(0,3).reduce((s,c)=>s+c.total,0)/Math.max(repSpent,1)*100)}%</strong> of all spending.</p>
            {repCats[0]&&goals[repCats[0].id]&&(
              <p style={{marginTop:8}}>Your biggest category, <strong>{repCats[0].label}</strong>, has a goal of {fmt(goals[repCats[0].id])}. You've used {Math.round(repCats[0].total/goals[repCats[0].id]*100)}% of it.</p>
            )}
          </>
        ):<p>Not enough data yet. Log more transactions to see patterns.</p>}
      </div>

      <div className="sec">Category Breakdown</div>
      {repCats.length===0
        ?<div className="empty"><div className="ei">📊</div><p>No data for this period.</p></div>
        :repCats.map(c=>{
          const goal=goals[c.id];
          return(
            <div key={c.id} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span style={{fontSize:13,color:"var(--text2)"}}>{c.emoji} {c.label}</span>
                <span style={{fontFamily:"var(--mono)",fontSize:12,color:"var(--text)"}}>
                  {fmt(c.total)}{goal?<span style={{color:"var(--text3)"}}> / {fmt(goal)}</span>:null}
                  <span style={{color:"var(--text3)",marginLeft:6}}>{Math.round(c.total/Math.max(repSpent,1)*100)}%</span>
                </span>
              </div>
              <div className="bw" style={{height:7,borderRadius:99,background:"var(--border2)"}}>
                <div style={{height:"100%",borderRadius:99,background:c.color,width:`${(c.total/repMax)*100}%`,transition:"width 0.5s"}}/>
              </div>
            </div>
          );
        })
      }

      <div className="divider"/>
      <div className="sec">All Transactions</div>
      <div className="card" style={{padding:"0 20px"}}>
        {repTxs.slice(0,15).map(tx=>{
          const cat=CATEGORIES.find(c=>c.id===tx.category);
          return(
            <div className="tx" key={tx.id}>
              <div className="tx-ic" style={{background:cat?.color+"22"}}>{cat?.emoji}</div>
              <div className="tx-in"><div className="tn">{tx.merchant}</div><div className="tm">{tx.date}</div></div>
              <div className={`tx-am ${tx.type}`}>{tx.type==="debit"?"−":"+"}{fmt(tx.amount)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const CoachView = ()=>(
    <div>
      <div className="ph"><div className="pt">Moni <em>Coach</em></div><div className="ps">Your money, understood</div></div>
      {coachMsgs.length===0&&(
        <div className="insight" style={{marginBottom:18}}>
          <div className="ins-hd"><div className="ai-dot"/><div className="ai-lbl">Moni</div></div>
          <p>Hey <strong>{profile?.name}</strong>! I'm your {itInfo?.title} coach. I can see your real numbers, goals, and habits. Ask me anything.</p>
        </div>
      )}
      <div style={{marginBottom:16}}>
        {coachMsgs.map((m,i)=>(
          <div key={i} className={`cm${m.role==="user"?" u":""}`}><p>{m.text}</p></div>
        ))}
        {coachLoading&&<div className="cm"><div className="ld"><span/><span/><span/></div></div>}
        <div ref={coachBottom}/>
      </div>
      {coachMsgs.length===0&&(
        <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:16}}>
          {[
            "Am I on track this period?",
            "Where am I leaking the most money?",
            `What should a ${itInfo?.title||"earner"} focus on?`,
            "Give me a reality check on my habits."
          ].map(q=>(
            <button key={q} className="btn btn-s btn-sm" style={{justifyContent:"flex-start"}} onClick={()=>setCoachInput(q)}>{q}</button>
          ))}
        </div>
      )}
      <div style={{position:"sticky",bottom:90,background:"var(--bg)",paddingTop:8,paddingBottom:4}}>
        <div style={{display:"flex",gap:8}}>
          <input className="inp" placeholder="Ask Moni…" value={coachInput} onChange={e=>setCoachInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendCoach()} style={{flex:1}}/>
          <button className="btn btn-p" onClick={sendCoach} disabled={coachLoading} style={{padding:"12px 16px"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9-21-9v7l15 2-15 2v7z"/></svg>
          </button>
        </div>
      </div>
    </div>
  );

  const SettingsView = ()=>(
    <div>
      <div className="ph"><div className="pt">Settings</div><div className="ps">Manage your Moni profile</div></div>

      <div className="sec">Profile</div>
      <div className="card card-sm" style={{marginBottom:14}}>
        <div className="set-row">
          <div><div className="sr-l">Name</div><div className="sr-s">How Moni addresses you</div></div>
          <div className="sr-r">{profile?.name}</div>
        </div>
        <div className="set-row">
          <div><div className="sr-l">Income Type</div><div className="sr-s">Shapes your budget logic</div></div>
          <div className="sr-r">{itInfo?.emoji} {itInfo?.title}</div>
        </div>
        <div className="set-row">
          <div><div className="sr-l">Budget Cycle</div><div className="sr-s">When your budget resets</div></div>
          <div className="sr-r">{CYCLES.find(c=>c.id===profile?.cycle)?.title}</div>
        </div>
      </div>

      <button className="btn btn-s btn-w" style={{marginBottom:10}} onClick={()=>setModal("editProfile")}>✏️ Edit Profile</button>

      <div className="divider"/>
      <div className="sec">Budget Goals</div>
      <div className="card card-sm" style={{marginBottom:14}}>
        {Object.keys(goals).length===0
          ?<div style={{fontSize:14,color:"var(--text3)",padding:"8px 0"}}>No goals set yet. Set category limits in the Budget tab.</div>
          :Object.entries(goals).map(([id,lim])=>{
            const cat=CATEGORIES.find(c=>c.id===id);
            return(
              <div className="set-row" key={id}>
                <div><div className="sr-l">{cat?.emoji} {cat?.label}</div></div>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontFamily:"var(--mono)",fontSize:14,color:"var(--gold)"}}>{fmt(lim)}</span>
                  <button className="btn btn-sm btn-d" onClick={()=>setGoals(g=>{const n={...g};delete n[id];return n;})}>✕</button>
                </div>
              </div>
            );
          })
        }
      </div>

      <div className="divider"/>
      <div className="sec">Data</div>
      <div className="card card-sm" style={{marginBottom:14}}>
        <div className="set-row">
          <div><div className="sr-l">Transactions</div></div>
          <div className="sr-r">{txs.length} records</div>
        </div>
        <div className="set-row">
          <div><div className="sr-l">Income Events</div></div>
          <div className="sr-r">{incomes.length} records</div>
        </div>
        <div className="set-row">
          <div><div className="sr-l">Current Streak</div></div>
          <div className="sr-r">🔥 {streak} days</div>
        </div>
      </div>
      <button className="btn btn-d btn-w" onClick={resetApp}>🗑️ Reset All Data</button>
      <div style={{fontSize:12,color:"var(--text3)",textAlign:"center",marginTop:10}}>Your data is stored locally in your browser.</div>
    </div>
  );

  /* ── MODALS ─────────────────────────────────────────────────────────────── */
  const AddTxModal = ()=>(
    <div className="mo" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
      <div className="md">
        <div className="mh"/>
        <div className="mt">Log Transaction</div>
        <div className="tabs">
          <button className={`tb${addTab==="manual"?" active":""}`} onClick={()=>setAddTab("manual")}>✍️ Manual</button>
          <button className={`tb${addTab==="sms"?" active":""}`} onClick={()=>setAddTab("sms")}>📱 Paste SMS</button>
        </div>
        {addTab==="sms"&&(
          <div className="fg">
            <label className="fl">Paste your bank SMS alert</label>
            <textarea className="inp ta" placeholder="Your GTBank account was debited with NGN4,800.00 at Chicken Republic..." value={smsText} onChange={e=>setSmsText(e.target.value)} autoComplete="off"/>
            <button className="btn btn-s btn-sm btn-w" style={{marginTop:7}} onClick={handleSMSParse}>Parse Alert</button>
            {parsedSms&&!parsedSms.error&&<div className="card card-green card-sm" style={{marginTop:9}}>✓ Detected: <strong>{parsedSms.type==="debit"?"Debit":"Credit"}</strong> of <strong>{fmt(parsedSms.amount)}</strong>{parsedSms.merchant!=="Transaction"?` at ${parsedSms.merchant}`:""}</div>}
            {parsedSms?.error&&<div className="card card-red card-sm" style={{marginTop:9}}>Couldn't parse — fill in manually below.</div>}
          </div>
        )}
        <div className="fg"><label className="fl">Merchant / Description</label><input className="inp" placeholder="e.g. Chicken Republic" value={form.merchant} onChange={e=>setForm(f=>({...f,merchant:e.target.value}))} autoComplete="off"/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <div className="fg"><label className="fl">Amount (₦)</label><input className="inp" inputMode="decimal" placeholder="0" value={form.amount} onChange={e=>setForm(f=>({...f,amount:e.target.value}))} autoComplete="off"/></div>
          <div className="fg"><label className="fl">Type</label>
            <select className="sel" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
              <option value="debit">💸 Debit</option><option value="credit">💰 Credit</option>
            </select>
          </div>
        </div>
        <div className="fg">
          <label className="fl">Category</label>
          <div className="cg">{CATEGORIES.map(c=>(
            <button key={c.id} className={`cb${form.category===c.id?" sel":""}`} onClick={()=>setForm(f=>({...f,category:c.id}))}>
              <span>{c.emoji}</span><span style={{fontSize:10}}>{c.label}</span>
            </button>
          ))}</div>
        </div>
        <div className="fg"><label className="fl">Note (optional)</label><input className="inp" placeholder="Any context…" value={form.note} onChange={e=>setForm(f=>({...f,note:e.target.value}))} autoComplete="off"/></div>
        <button className="btn btn-p btn-w" onClick={addTx}>Save Transaction</button>
        <button className="btn btn-s btn-w" style={{marginTop:8}} onClick={()=>setModal(null)}>Cancel</button>
      </div>
    </div>
  );

  const AddIncomeModal = ()=>(
    <div className="mo" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
      <div className="md">
        <div className="mh"/>
        <div className="mt">Log Income & Allocate</div>
        <div className="fg"><label className="fl">Source</label><input className="inp" placeholder={itInfo?.id==="salary"?"e.g. February Salary":itInfo?.id==="freelance"?"e.g. Client — Logo project":"e.g. Sales revenue, Bonus…"} value={incomeForm.source} onChange={e=>setIncomeForm(f=>({...f,source:e.target.value}))} autoComplete="off"/></div>
        <div className="fg"><label className="fl">Amount (₦)</label><input className="inp" inputMode="decimal" placeholder="0" value={incomeForm.amount} onChange={e=>setIncomeForm(f=>({...f,amount:e.target.value}))} autoComplete="off"/></div>
        <div className="divider"/>
        <div style={{fontFamily:"var(--serif)",fontSize:16,fontWeight:600,marginBottom:3}}>Allocate This Money</div>
        <div style={{fontSize:12,color:"var(--text3)",marginBottom:14}}>Decide where it goes before you spend it.</div>
        {[{key:"savings" as const,label:"💚 Savings",color:"var(--green)"},{key:"obligations" as const,label:"🔵 Obligations",color:"var(--blue)"},{key:"spending" as const,label:"🟡 Spending",color:"var(--gold)"}].map(({key,label,color})=>(
          <div className="ar" key={key}>
            <label>{label}</label>
            <input type="range" min="0" max="80" value={incomeForm[key]} onChange={e=>setAlloc(key,parseInt(e.target.value))} style={{accentColor:color}}/>
            <div className="ap" style={{color}}>{incomeForm[key]}%</div>
          </div>
        ))}
        {incomeForm.amount&&(
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
            <span className="pill pg">Save: {fmt(parseFloat(incomeForm.amount)*incomeForm.savings/100)}</span>
            <span className="pill pb">Bills: {fmt(parseFloat(incomeForm.amount)*incomeForm.obligations/100)}</span>
            <span className="pill po">Spend: {fmt(parseFloat(incomeForm.amount)*incomeForm.spending/100)}</span>
          </div>
        )}
        <button className="btn btn-p btn-w" onClick={addIncome}>Allocate & Save</button>
        <button className="btn btn-s btn-w" style={{marginTop:8}} onClick={()=>setModal(null)}>Cancel</button>
      </div>
    </div>
  );

  const AddGoalModal = ()=>(
    <div className="mo" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
      <div className="md">
        <div className="mh"/>
        <div className="mt">Set Spending Goal</div>
        <p style={{fontSize:14,color:"var(--text2)",marginBottom:18,lineHeight:1.6}}>Set a maximum spend limit for a category. Moni will warn you when you're approaching or over it.</p>
        <div className="fg">
          <label className="fl">Category</label>
          <div className="cg">{CATEGORIES.filter(c=>c.id!=="savings").map(c=>(
            <button key={c.id} className={`cb${goalForm.category===c.id?" sel":""}`} onClick={()=>setGoalForm(f=>({...f,category:c.id}))}>
              <span>{c.emoji}</span><span style={{fontSize:10}}>{c.label}</span>
            </button>
          ))}</div>
        </div>
        <div className="fg">
          <label className="fl">Monthly Limit (₦)</label>
          <input className="inp" inputMode="decimal" placeholder="e.g. 20000" value={goalForm.amount} onChange={e=>setGoalForm(f=>({...f,amount:e.target.value}))} autoComplete="off"/>
          {goalForm.amount&&goalForm.category&&(
            <div style={{fontSize:12,color:"var(--text3)",marginTop:6}}>
              Current spend on {CATEGORIES.find(c=>c.id===goalForm.category)?.label}: <strong style={{color:"var(--text)"}}>{fmt(txs.filter(t=>t.type==="debit"&&t.category===goalForm.category).reduce((s,t)=>s+t.amount,0))}</strong>
            </div>
          )}
        </div>
        <button className="btn btn-p btn-w" onClick={saveGoal}>Save Goal</button>
        <button className="btn btn-s btn-w" style={{marginTop:8}} onClick={()=>setModal(null)}>Cancel</button>
      </div>
    </div>
  );

  const EditProfileModal = ()=>{
    const [n, setN] = useState(profile?.name||"");
    const [it, setIt] = useState(profile?.incomeType||"salary");
    const [cy, setCy] = useState(profile?.cycle||"monthly");
    const save_ = async ()=>{ const p={name:n,incomeType:it,cycle:cy}; setProfile(p); await save("moni-profile",p); setModal(null); };
    return(
      <div className="mo" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
        <div className="md">
          <div className="mh"/>
          <div className="mt">Edit Profile</div>
          <div className="fg"><label className="fl">Your Name</label><input className="inp" value={n} onChange={e=>setN(e.target.value)} autoComplete="off"/></div>
          <div className="fg">
            <label className="fl">Income Type</label>
            <div className="ob-grid" style={{marginTop:6}}>
              {INCOME_TYPES.map(i=>(
                <button key={i.id} className={`ob-card${it===i.id?" sel":""}`} onClick={()=>setIt(i.id)}>
                  <span className="ce">{i.emoji}</span><div className="ct">{i.title}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="fg">
            <label className="fl">Budget Cycle</label>
            {CYCLES.map(c=>(
              <button key={c.id} className={`ob-row${cy===c.id?" sel":""}`} style={{marginBottom:7}} onClick={()=>setCy(c.id)}>
                <span className="ri">{c.icon}</span><div><div className="rt">{c.title}</div></div>
              </button>
            ))}
          </div>
          <button className="btn btn-p btn-w" onClick={save_}>Save Changes</button>
          <button className="btn btn-s btn-w" style={{marginTop:8}} onClick={()=>setModal(null)}>Cancel</button>
        </div>
      </div>
    );
  };

  /* ── NAV ── */
  const NAV=[
    {id:"dashboard",   label:"Home",     icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>},
    {id:"transactions",label:"Txns",     icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>},
    {id:"budget",      label:"Budget",   icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>},
    {id:"reports",     label:"Reports",  icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>},
    {id:"coach",       label:"Moni AI",  icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>},
    {id:"settings",    label:"Settings", icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>},
  ];

  if(loading) return <div className="loading-screen"><div className="ls-logo">moni</div></div>;
  if(!profile) return <div className="app" style={{display:"block",maxWidth:420}}><Onboarding onComplete={handleOnboardComplete}/></div>;

  return(
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="s-brand">moni<span>your money religion</span></div>
        {NAV.map(n=>(
          <button key={n.id} className={`s-item${view===n.id?" active":""}`} onClick={()=>setView(n.id)}>{n.icon} {n.label}</button>
        ))}
        <div style={{flex:1}}/>
        <button className="btn btn-p btn-w btn-sm" onClick={()=>setModal("addTx")}>+ Log Transaction</button>
        <button className="btn btn-s btn-w btn-sm" style={{marginTop:7}} onClick={()=>setModal("addIncome")}>+ Log Income</button>
        <div className="s-profile" style={{marginTop:10}}>
          <div className="spn">{profile.name}</div>
          <div className="spt">{itInfo?.emoji} {itInfo?.title} · {CYCLES.find(c=>c.id===profile.cycle)?.title}</div>
        </div>
      </div>

      {/* Main */}
      <div className="main-content">
        {view==="dashboard"    &&<DashboardView/>}
        {view==="transactions" &&<TransactionsView/>}
        {view==="budget"       &&<BudgetView/>}
        {view==="reports"      &&<ReportsView/>}
        {view==="coach"        &&<CoachView/>}
        {view==="settings"     &&<SettingsView/>}
      </div>

      <button className="fab" onClick={()=>setModal("addTx")}>+</button>

      <nav className="bottom-nav">
        {NAV.map(n=>(
          <button key={n.id} className={`nav-item${view===n.id?" active":""}`} onClick={()=>setView(n.id)}>
            {n.icon}<span>{n.label}</span>
          </button>
        ))}
      </nav>

      {modal==="addTx"       &&<AddTxModal/>}
      {modal==="addIncome"   &&<AddIncomeModal/>}
      {modal==="addGoal"     &&<AddGoalModal/>}
      {modal==="editProfile" &&<EditProfileModal/>}
    </div>
  );
}