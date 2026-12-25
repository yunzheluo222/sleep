/* Built by scripts/build.mjs — do not edit by hand. */
window.__ModuleLoader__.load({
  id: "@dsh-local/view-5eab93de-0087-4b04-b20e-8ae616200e0b",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  SleepCycleIcon: () => SleepCycleIcon,
  SleepCyclePage: () => SleepCyclePage,
  SleepCyclePanel: () => SleepCyclePanel,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react3 = require("react");

// src/app.jsx
var import_react = require("react");

// src/styles.css
var styles_default = `.sc-page {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  scrollbar-gutter: stable;
  color-scheme: light;
  /* The host ships a neutral grayscale palette. Keep this plugin's warm paper
     and deep-green identity local to its own page; dialogs inherit from here. */
  --dsw-alias-bg-base: #faf8f3;
  --dsw-alias-bg-layer-1: #fffdf8;
  --dsw-alias-bg-layer-2: #f4f0e7;
  --dsw-alias-bg-overlay: #fffdf8;
  --dsw-alias-border-l1: #e7e1d5;
  --dsw-alias-border-l2: #d6cec0;
  --dsw-alias-brand-primary: #276449;
  --dsw-alias-label-primary: #24362d;
  --dsw-alias-label-secondary: #666d63;
  --dsw-alias-state-error-primary: #b55347;
  --dsw-alias-state-idle-primary: #6f766e;
  --dsw-alias-state-success-primary: #2f7b56;
  --dsw-alias-state-warn-primary: #8c6024;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  font-size: 14px;
  line-height: 1.6;
}

body[data-ds-dark-theme] .sc-page {
  color-scheme: dark;
  --dsw-alias-bg-base: #0f1714;
  --dsw-alias-bg-layer-1: #16221d;
  --dsw-alias-bg-layer-2: #1d2e27;
  --dsw-alias-bg-overlay: #17241f;
  --dsw-alias-border-l1: #2b4036;
  --dsw-alias-border-l2: #456554;
  --dsw-alias-brand-primary: #82c2a0;
  --dsw-alias-label-primary: #e7f1eb;
  --dsw-alias-label-secondary: #a2b6aa;
  --dsw-alias-state-error-primary: #ee9388;
  --dsw-alias-state-idle-primary: #8c9d93;
  --dsw-alias-state-success-primary: #7bc79a;
  --dsw-alias-state-warn-primary: #dfb36a;
}

.sc-page *,
.sc-page *::before,
.sc-page *::after {
  box-sizing: border-box;
}

.sc-srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.sc-pageLocked {
  overflow: hidden;
}

.sc-canvas {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 48px) 56px;
}

.sc-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  padding-top: 28px;
  padding-bottom: 18px;
}

[data-platform='darwin'] .sc-header {
  padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));
}

.sc-heading {
  min-width: 0;
}

.sc-title {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
  letter-spacing: 0.01em;
}

.sc-headerActions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.sc-pointsMenu {
  position: relative;
  display: inline-flex;
}

.sc-pointsTrigger {
  cursor: help;
  user-select: none;
}

.sc-pointsTrigger:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.sc-pointsPopover {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 30;
  width: min(310px, calc(100vw - 40px));
  padding-top: 8px;
  text-align: left;
}

.sc-pointsMenu:hover .sc-pointsPopover,
.sc-pointsMenu:focus-within .sc-pointsPopover {
  display: block;
}

.sc-pointsPopover .sc-pointsCard {
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 14px 34px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
}

.sc-sections {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Buttons */

.sc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 6px 12px;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}

.sc-btn:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, var(--dsw-alias-bg-layer-1));
}

.sc-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.sc-btnPrimary {
  color: var(--dsw-alias-bg-base);
  background: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
}

.sc-btnPrimary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 86%, var(--dsw-alias-label-primary));
}

.sc-btnDangerSolid {
  color: var(--dsw-alias-bg-base);
  background: var(--dsw-alias-state-error-primary);
  border-color: var(--dsw-alias-state-error-primary);
}

.sc-btnDangerSolid:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 86%, var(--dsw-alias-label-primary));
}

.sc-link {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  font-size: 12px;
  color: var(--dsw-alias-brand-primary);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
}

.sc-iconBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

.sc-iconBtn:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}

.sc-iconBtn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.sc-iconBtnDanger:hover:not(:disabled) {
  color: var(--dsw-alias-state-error-primary);
}

.sc-page button:focus-visible,
.sc-page a:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.sc-page input:focus-visible,
.sc-page textarea:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent);
  outline-offset: 1px;
}

/* Badges and notices */

.sc-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}

.sc-badgeBrand {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent);
}

.sc-badgeOK {
  color: var(--dsw-alias-state-success-primary);
}

.sc-badgePoints {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.sc-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
  flex: none;
}

.sc-banner {
  margin-bottom: 16px;
  padding: 10px 14px;
  border: 1px solid var(--dsw-alias-state-error-primary);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent);
  color: var(--dsw-alias-state-error-primary);
  font-size: 13px;
  line-height: 20px;
}

.sc-muted {
  color: var(--dsw-alias-label-secondary);
}

.sc-help {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.sc-help + .sc-help {
  margin-top: 4px;
}

.sc-footnote {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.sc-notice {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

/* Today: date */

.sc-today {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.55fr);
  align-items: center;
  column-gap: clamp(22px, 3vw, 38px);
  padding: 22px 26px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, var(--dsw-alias-border-l1));
  border-radius: 16px;
  background:
    radial-gradient(120% 180% at 100% 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent), transparent 55%),
    linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-bg-layer-1) 70%);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}

.sc-todayDate {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

.sc-todayEyebrow {
  color: var(--dsw-alias-brand-primary);
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.13em;
}

.sc-todayDateRow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 2px;
}

.sc-todayDay {
  flex: none;
  color: var(--dsw-alias-label-primary);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(54px, 6vw, 70px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.sc-todayDateMeta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.sc-todayMonth {
  font-size: 15px;
  line-height: 22px;
  font-weight: 600;
}

.sc-todayWeekday {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.sc-todayTune {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding-left: clamp(22px, 3vw, 38px);
  border-left: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
}

.sc-todayTuneLabel {
  align-self: flex-start;
  margin-bottom: 7px;
  color: var(--dsw-alias-brand-primary);
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.13em;
}

.sc-todayTuneText {
  max-width: 34em;
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-family: "Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", serif;
  font-size: clamp(21px, 2.1vw, 27px);
  line-height: 1.55;
  font-weight: 500;
  letter-spacing: 0.01em;
  text-wrap: balance;
}

.sc-todayEggBtn {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, var(--dsw-alias-border-l1));
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, transform 0.12s ease;
}

.sc-todayEggBtn:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 46%, var(--dsw-alias-border-l1));
}

.sc-todayEggBtn:active {
  transform: translateY(1px);
}

/* Cards and overview */

.sc-card {
  min-width: 0;
  padding: 20px 22px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}

.sc-overviewTop {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px 14px;
  margin-bottom: 16px;
}

.sc-weekSwitch {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.sc-weekInfo {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sc-weekKickerRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.sc-weekKicker {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.sc-weekRange {
  font-size: 18px;
  line-height: 26px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.sc-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

@media (min-width: 621px) {
  .sc-stage .sc-metrics {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.sc-metric {
  position: relative;
  min-width: 0;
  padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}

.sc-metricLabel {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.sc-metricValueRow {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 5px;
  width: fit-content;
  max-width: 100%;
  margin-top: 2px;
  border-radius: 6px;
}

.sc-metricValueRow[tabindex] {
  cursor: default;
}

.sc-metricValueRow:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 3px;
}

.sc-metricValue {
  font-size: 26px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}

.sc-metricUnit {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

.sc-metricAiBtn {
  position: relative;
  display: none;
  align-self: center;
  align-items: center;
  gap: 2px;
  min-width: 30px;
  min-height: 24px;
  padding: 2px 6px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1));
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 10px;
  line-height: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.sc-metricAiBtn::after {
  content: '';
  position: absolute;
  inset: -10px -7px;
  border-radius: inherit;
}

.sc-metricAiBtn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.sc-metricAiSparkle {
  font-size: 10px;
  line-height: 1;
}

.sc-metricNote {
  position: absolute;
  top: calc(100% + 7px);
  left: 0;
  z-index: 20;
  width: max-content;
  max-width: min(250px, calc(100vw - 64px));
  margin: 0;
  padding: 7px 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 8px 22px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
  font-size: 11px;
  line-height: 17px;
  color: var(--dsw-alias-label-secondary);
  white-space: normal;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-2px);
  transition: opacity 0.14s ease, transform 0.14s ease;
}

.sc-metricNote::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 18px;
  width: 8px;
  height: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  border-left: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-overlay);
  transform: rotate(45deg);
}

.sc-metric:last-child .sc-metricNote {
  right: 0;
  left: auto;
}

.sc-metric:last-child .sc-metricNote::before {
  right: 18px;
  left: auto;
}

.sc-metricValueRow:focus-visible ~ .sc-metricNote,
.sc-metricNoteOpen .sc-metricNote {
  visibility: visible;
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

@media (hover: hover) and (pointer: fine) {
  .sc-metric:hover .sc-metricNote {
    visibility: visible;
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }
}

@media (hover: none), (pointer: coarse) {
  .sc-metricAiBtn {
    display: inline-flex;
  }
}

.sc-progress {
  overflow: hidden;
  height: 8px;
  margin-top: 16px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
}

.sc-progressFill {
  height: 100%;
  border-radius: inherit;
  background: var(--dsw-alias-brand-primary);
  transition: width 0.2s ease;
}

.sc-progressScale {
  position: relative;
  height: 25px;
  margin-top: 4px;
}

.sc-progressMark {
  position: absolute;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateX(-50%);
}

.sc-progressMarkTick {
  width: 2px;
  height: 6px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
}

.sc-progressMarkLabel {
  margin-top: 1px;
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.sc-overviewFoot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 10px;
}

.sc-inlineNotice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
}

.sc-inlineNotice .sc-link {
  flex: none;
}

.sc-draftNotice {
  margin: 0 0 12px;
  padding: 8px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}

/* Sleep wisdom \u2014 one daily footnote teaser, full list in a dialog */

.sc-wisdomTeaser {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  margin: 10px 0 0;
  padding: 12px 0 0;
  border: 0;
  border-top: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 72%, transparent);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
}

.sc-wisdomTeaser:hover .sc-wisdomTeaserMore,
.sc-wisdomTeaser:focus-visible .sc-wisdomTeaserMore {
  color: var(--dsw-alias-brand-primary);
}

.sc-wisdomTeaser:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 4px;
  border-radius: 4px;
}

.sc-wisdomTeaserCopy {
  flex: 1;
  min-width: 0;
}

.sc-wisdomTeaserMore {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  color: var(--dsw-alias-brand-primary);
  font-size: 11px;
  line-height: 18px;
  white-space: nowrap;
}

.sc-wisdomDialog {
  width: min(860px, calc(100vw - 32px));
}

.sc-wisdomDialogBody {
  padding-top: 0;
}

.sc-wisdomDialogIntro {
  margin: 0 0 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 19px;
}

.sc-wisdomGroups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.sc-wisdomGroup {
  min-width: 0;
  padding: 12px 14px 4px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 78%, transparent);
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
}

.sc-wisdomGroupTitle {
  margin: 0 0 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  font-weight: 600;
}

.sc-wisdomList {
  margin: 0;
  padding: 0;
  list-style: none;
}

.sc-wisdomItem {
  position: relative;
  display: flex;
  gap: 8px;
  padding: 8px 0;
  border-top: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 55%, transparent);
}

.sc-wisdomItem:first-child {
  padding-top: 2px;
  border-top: 0;
}

.sc-wisdomNum {
  flex: none;
  width: 1.5em;
  padding-top: 1px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  opacity: 0.75;
}

.sc-wisdomBody {
  flex: 1;
  min-width: 0;
}

.sc-wisdomItemHead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.sc-wisdomItemTitle {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 17px;
  font-weight: 600;
}

.sc-wisdomToday {
  flex: none;
  padding: 0 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
  color: var(--dsw-alias-brand-primary);
  font-size: 10px;
  line-height: 17px;
}

.sc-wisdomText {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

/* Sections and records */

.sc-sectionHead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.sc-sectionHeading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
}

.sc-sectionTitle {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}

.sc-subTitle {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
}

.sc-records {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sc-record {
  padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}

.sc-recordTop {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px 20px;
}

.sc-dateBlock {
  flex: 0 0 auto;
  min-width: 76px;
}

.sc-dateMain {
  font-size: 15px;
  line-height: 22px;
  font-weight: 600;
}

.sc-dateSub {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.sc-recordGrid {
  display: grid;
  flex: 1 1 360px;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px 18px;
  min-width: 0;
}

.sc-mini {
  min-width: 0;
}

.sc-miniLabel {
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-secondary);
}

.sc-miniValue {
  font-size: 14px;
  line-height: 22px;
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}

.sc-sleepCycles {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-top: 1px;
  line-height: 26px;
  font-variant-numeric: tabular-nums;
}

.sc-sleepCyclesValue {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.sc-sleepCyclesUnit {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

.sc-sleepHours {
  margin-top: 1px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.sc-recordActions {
  display: flex;
  flex: none;
  gap: 2px;
  margin-left: auto;
}

.sc-recordMeta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  margin-top: 4px;
}

.sc-recordMeta .sc-miniLabel {
  flex: none;
}

.sc-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.sc-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
}

.sc-chipAccent {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}

.sc-recordDetails {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-recordDetailsToggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  cursor: pointer;
}

.sc-recordDetailsToggle::after {
  content: '';
  position: absolute;
  inset: -10px -6px;
}

.sc-recordDetailsToggle:hover {
  text-decoration: underline;
}

.sc-recordDetailsBody {
  margin-top: 2px;
}

.sc-recordNote {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 19px;
  color: var(--dsw-alias-label-secondary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.sc-recordNoteLabel {
  margin-right: 8px;
  font-size: 11px;
}

.sc-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 18px 28px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 12px;
  text-align: center;
}

.sc-emptyIcon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: 10px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  color: var(--dsw-alias-brand-primary);
}

.sc-emptyTitle {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
}

.sc-emptyBody {
  max-width: 440px;
  margin: 6px 0 14px;
  font-size: 12px;
  line-height: 19px;
  color: var(--dsw-alias-label-secondary);
}

.sc-stageEmpty {
  margin-top: 14px;
}

.sc-stageEmpty .sc-emptyBody {
  margin-bottom: 0;
}

/* Reports */

.sc-reportText {
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.65;
}

.sc-stageWeeks {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-stageWeekList {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.sc-stageWeek {
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}

.sc-stageWeekHead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 8px;
}

.sc-stageWeekName {
  font-size: 12px;
  line-height: 18px;
  font-weight: 600;
}

.sc-stageWeekRange {
  margin-top: 2px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
}

.sc-stageWeekNumbers {
  margin-top: 5px;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.sc-weeklyNotes {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
}

.sc-weeklyNote {
  padding: 8px 10px;
  border-left: 2px solid var(--dsw-alias-brand-primary);
  border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, transparent);
}

.sc-weeklyNote p {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 19px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.sc-factor {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-factorRules {
  margin-top: 2px;
}

.sc-factorCount {
  margin: 8px 0 0;
  font-size: 11px;
}

.sc-factorGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 8px;
}

.sc-factorCol {
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}

.sc-factorColHead {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 600;
}

.sc-factorDot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}

.sc-factorCol[data-status='favorable'] .sc-factorDot {
  background: var(--dsw-alias-state-success-primary);
}

.sc-factorCol[data-status='unfavorable'] .sc-factorDot {
  background: var(--dsw-alias-state-warn-primary);
}

.sc-factorCountBubble {
  margin-left: auto;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 400;
}

.sc-factorNone {
  margin: 8px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.sc-factorItem {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-factorName {
  font-size: 12px;
  line-height: 18px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.sc-factorLine {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
}

.sc-factorDelta {
  margin-top: 2px;
  font-size: 11px;
  line-height: 17px;
  font-variant-numeric: tabular-nums;
}

.sc-factorInsufficient {
  margin-top: 10px;
}

.sc-factorSmallTitle {
  margin-bottom: 5px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}

.sc-caveat {
  margin: 10px 0 0;
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.sc-caveat + .sc-caveat {
  margin-top: 6px;
}

/* DeepSeek observation */

.sc-eyebrow {
  margin-bottom: 2px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-brand-primary);
}

.sc-aiCard {
  margin-top: 16px;
  padding: 16px 18px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, var(--dsw-alias-border-l1));
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 4%, var(--dsw-alias-bg-layer-1));
}

.sc-aiHead {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px 12px;
}

.sc-aiFields {
  display: grid;
  gap: 12px;
  margin-top: 14px;
}

.sc-aiField {
  padding-left: 11px;
  border-left: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent);
}

.sc-aiFieldLabel {
  margin-bottom: 2px;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  color: var(--dsw-alias-brand-primary);
}

.sc-aiFieldText {
  margin: 0;
  font-size: 13px;
  line-height: 21px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.sc-aiStale {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 12px 0 0;
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 19px;
}

.sc-aiFoot {
  margin: 12px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
}

.sc-aiWaiting,
.sc-aiError {
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 21px;
}

.sc-aiWaiting {
  color: var(--dsw-alias-label-secondary);
}

.sc-aiWaiting span {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  line-height: 19px;
}

.sc-aiError {
  color: var(--dsw-alias-state-error-primary);
  overflow-wrap: anywhere;
}

.sc-aiError .sc-btn,
.sc-aiStale .sc-btn {
  margin-left: 4px;
  font-size: 12px;
}

.sc-aiEnable {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 12px;
}

.sc-aiEnable .sc-help {
  flex: 1 1 260px;
  margin: 0;
}

.sc-btnSmall {
  min-height: 28px;
  padding: 3px 9px;
  border-radius: 7px;
  font-size: 12px;
  line-height: 18px;
}

.sc-consentList {
  display: grid;
  gap: 6px;
  margin: 12px 0 0;
  padding-left: 20px;
  font-size: 13px;
  line-height: 1.7;
}

/* Reviews */

.sc-review {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-reviewHead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.sc-reviewNote {
  margin: 0;
  padding: 10px 12px;
  border-left: 2px solid var(--dsw-alias-brand-primary);
  border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, transparent);
  font-size: 13px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.sc-reviewFoot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-top: 10px;
}

.sc-reviewButtons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-left: auto;
}

.sc-pointsHint {
  margin-left: 4px;
  font-size: 12px;
  opacity: 0.85;
}

/* Quote and points cards */

.sc-quoteEmptyDialog {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}

.sc-quoteEmptyIcon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 38px;
  height: 38px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1));
  border-radius: 999px;
}

.sc-quoteEmptyDialog .sc-help {
  padding-top: 2px;
  font-size: 13px;
  line-height: 20px;
}

.sc-quoteSource {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
}

.sc-quoteSource a {
  color: var(--dsw-alias-brand-primary);
  text-decoration: none;
}

.sc-quoteSource a:hover {
  text-decoration: underline;
}

.sc-pointsCard {
  display: flex;
  flex-direction: column;
}

.sc-pointsTop {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.sc-pointsTotal {
  color: var(--dsw-alias-brand-primary);
  font-size: 32px;
  line-height: 36px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.sc-pointsList {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin: 10px 0 8px;
  padding: 0;
  list-style: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.sc-pointsList li {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.sc-pointsList li > span:last-child {
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}

/* Import placeholder */

.sc-importGrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.sc-importRow {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}

.sc-importRow > div {
  min-width: 0;
}

.sc-importName {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
}

.sc-importReserved {
  background: transparent;
}

.sc-importRow .sc-btn {
  flex: none;
  max-width: 230px;
  white-space: normal;
  text-align: left;
}

/* Footer */

.sc-footer {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 22px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 18px;
}

.sc-footer p {
  margin: 0;
}

.sc-footerLinks {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
  margin-bottom: 8px;
}

.sc-footerLink {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 12px;
  line-height: 20px;
  text-decoration: none;
  cursor: pointer;
}

.sc-footerLink:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Dialogs */

.sc-dialog {
  width: min(680px, calc(100vw - 32px));
  max-width: none;
  max-height: min(88vh, 920px);
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 16px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 18px 48px color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent);
}

.sc-dialog::backdrop {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);
}

.sc-dialogWide {
  width: min(640px, calc(100vw - 32px));
}

.sc-supportDialog {
  width: min(420px, calc(100vw - 32px));
}

.sc-supportBody {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.sc-supportIntro {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 22px;
}

.sc-supportQr {
  display: block;
  align-self: center;
  width: min(256px, 68vw);
  height: auto;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: #fff;
}

.sc-supportScan {
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
  text-align: center;
}

.sc-supportNote {
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  text-align: center;
}

.sc-guideDialog {
  width: min(620px, calc(100vw - 32px));
}

.sc-guideIntro {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 22px;
}

.sc-guideSections {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sc-guideSection {
  padding-top: 14px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-guideSectionTitle {
  margin: 0 0 4px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
}

.sc-guideText {
  margin: 0 0 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 21px;
}

.sc-guideText:last-child {
  margin-bottom: 0;
}

.sc-dialogInner {
  display: flex;
  flex-direction: column;
  max-height: min(88vh, 920px);
}

.sc-dialogHead {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 22px 14px;
}

.sc-dialogTitle {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}

.sc-dialogForm {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}

.sc-dialogBody {
  min-height: 0;
  padding: 0 22px 20px;
  overflow-y: auto;
}

.sc-dialogActions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 14px 22px 18px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-dialogActionsInBody {
  margin: 16px -22px -20px;
  padding: 14px 22px 18px;
}

.sc-confirmText {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
}

/* Form fields */

.sc-formGrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 16px;
}

.sc-fieldWide {
  grid-column: 1 / -1;
}

.sc-quickFill {
  margin: 0 0 14px;
}

.sc-quickFillInput {
  min-height: 96px;
  max-height: 176px;
  resize: none;
  overflow-y: hidden;
}

.sc-quickFillRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.sc-btn.sc-quickFillApply {
  min-height: 42px;
  padding: 9px 20px;
  font-size: 14px;
  font-weight: 600;
}

.sc-quickFillStatus {
  margin: 6px 0 0;
  color: var(--dsw-alias-brand-primary);
  font-size: 12px;
  line-height: 18px;
}

.sc-quickFillError {
  display: block;
  margin-top: 6px;
}

.sc-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.sc-label {
  font-size: 12px;
  line-height: 18px;
  font-weight: 600;
}

.sc-input,
.sc-textarea {
  width: 100%;
  min-width: 0;
  padding: 7px 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
}

textarea.sc-textarea {
  min-height: 72px;
  resize: vertical;
}

.sc-input::placeholder,
.sc-textarea::placeholder {
  color: var(--dsw-alias-label-secondary);
  opacity: 0.65;
}

.sc-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.sc-input:focus-visible,
.sc-textarea:focus-visible {
  border-color: var(--dsw-alias-brand-primary);
}

.sc-input[aria-invalid='true'],
.sc-textarea[aria-invalid='true'] {
  border-color: var(--dsw-alias-state-error-primary);
}

.sc-inputWithUnit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.sc-inputWithUnit .sc-input {
  flex: 1;
}

.sc-cycleStepper {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
}

.sc-cycleStepper .sc-input {
  flex: 1;
  width: 100%;
  min-height: 50px;
  padding-right: 42px;
  appearance: textfield;
  -moz-appearance: textfield;
}

.sc-cycleStepper .sc-input::-webkit-outer-spin-button,
.sc-cycleStepper .sc-input::-webkit-inner-spin-button {
  margin: 0;
  -webkit-appearance: none;
}

.sc-stepperBtns {
  position: absolute;
  top: 1px;
  right: 1px;
  bottom: 1px;
  display: flex;
  flex-direction: column;
  width: 32px;
  overflow: hidden;
  border-left: 1px solid var(--dsw-alias-border-l1);
  border-radius: 0 7px 7px 0;
  background: var(--dsw-alias-bg-layer-1);
}

.sc-stepBtn {
  display: inline-flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

.sc-stepBtn + .sc-stepBtn {
  border-top: 1px solid var(--dsw-alias-border-l1);
}

.sc-stepBtn:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-layer-1));
}

.sc-stepBtn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.sc-page .sc-stepBtn:focus-visible {
  outline-offset: -2px;
  z-index: 1;
}

.sc-unitLabel {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.sc-sleepPreviewInline {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}

.sc-hintText {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}

.sc-hintAccent {
  color: var(--dsw-alias-brand-primary);
}

.sc-recalcBtn {
  align-self: flex-start;
}

.sc-windowPreview {
  margin-top: -7px;
}

.sc-errorText {
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 17px;
}

.sc-choiceGrid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.sc-choice,
.sc-factorToggle {
  min-height: 30px;
  padding: 5px 11px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
}

.sc-choice:hover,
.sc-factorToggle:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, var(--dsw-alias-bg-base));
}

.sc-choice[aria-checked='true'],
.sc-factorToggle[aria-pressed='true'] {
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
  color: var(--dsw-alias-brand-primary);
}

.sc-customChips {
  margin-top: 2px;
}

.sc-chipRemove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.sc-customRow {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.sc-customRow .sc-input {
  flex: 1;
}

/* Quote dialog */

.sc-quoteDialog {
  margin: 0;
  padding: 16px 16px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-base);
}

.sc-quoteLarge {
  margin: 0 0 12px;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

/* Share dialog */

.sc-shareDialog {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sc-shareLayout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.sc-sharePreview {
  width: min(100%, 360px);
  min-width: 0;
  margin-inline: auto;
}

.sc-shareCanvas {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: #f7ebdc;
  box-shadow: 0 10px 28px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
}

.sc-shareHint {
  margin-top: 7px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
  text-align: center;
}

.sc-shareSide {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.sc-shareActions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.sc-shareFeedback {
  margin: 0;
  color: var(--dsw-alias-state-success-primary);
  font-size: 12px;
  line-height: 18px;
  text-align: center;
}

.sc-shareFeedbackError {
  color: var(--dsw-alias-state-error-primary);
}

/* Toast */

.sc-toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 50;
  max-width: min(520px, calc(100vw - 32px));
  padding: 8px 14px;
  transform: translateX(-50%);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  box-shadow: 0 8px 24px color-mix(in srgb, var(--dsw-alias-label-primary) 20%, transparent);
}

/* Responsive */

@media (max-width: 860px) {
  .sc-wisdomGroups {
    grid-template-columns: minmax(0, 1fr);
  }

  .sc-factorGrid {
    grid-template-columns: minmax(0, 1fr);
  }

  .sc-stageWeekList {
    grid-template-columns: minmax(0, 1fr);
  }

  .sc-importGrid {
    grid-template-columns: minmax(0, 1fr);
  }

}

@media (max-width: 700px) {
  .sc-sharePreview {
    width: min(100%, 300px);
  }
}

@media (max-width: 620px) {
  .sc-canvas {
    padding-inline: 16px;
  }

  .sc-pointsPopover {
    right: auto;
    left: 50%;
    transform: translateX(-50%);
  }

  .sc-header {
    padding-top: 20px;
    padding-bottom: 14px;
  }

  [data-platform='darwin'] .sc-header {
    padding-top: calc(20px + var(--dsh-frame-top-clearance, 0px));
  }

  .sc-card {
    padding: 16px;
  }

  .sc-wisdomGroup {
    padding: 10px 12px 4px;
  }

  .sc-wisdomTeaser {
    flex-wrap: wrap;
  }

  .sc-today {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 14px;
    padding: 18px;
  }

  .sc-todayTune {
    padding-top: 14px;
    padding-left: 0;
    border-top: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
    border-left: 0;
  }

  .sc-todayTuneText {
    font-size: clamp(20px, 5.7vw, 24px);
  }

  .sc-todayEggBtn {
    top: 14px;
    right: 14px;
    width: 44px;
    height: 44px;
  }

  .sc-formGrid {
    grid-template-columns: minmax(0, 1fr);
  }

  .sc-recordGrid {
    flex-basis: 100%;
  }

  .sc-recordActions {
    margin-left: 0;
  }

  .sc-dialog {
    width: calc(100vw - 20px);
    max-height: min(92vh, 920px);
  }

  .sc-dialogInner {
    max-height: min(92vh, 920px);
  }

  .sc-dialogHead {
    padding: 16px 16px 12px;
  }

  .sc-dialogBody {
    padding: 0 16px 16px;
  }

  .sc-dialogActions {
    padding: 12px 16px 14px;
  }

  .sc-dialogActionsInBody {
    margin: 14px -16px -16px;
    padding: 12px 16px 14px;
  }

  .sc-quoteLarge {
    font-size: 16px;
  }

  .sc-pointsTotal {
    font-size: 28px;
  }

  .sc-btn {
    min-height: 38px;
  }

  .sc-iconBtn {
    width: 38px;
    height: 38px;
  }

  .sc-choice,
  .sc-factorToggle {
    min-height: 36px;
    padding: 7px 12px;
  }

  .sc-customRow {
    flex-wrap: wrap;
  }

  .sc-weekSwitch {
    gap: 6px;
  }

  .sc-weekRange {
    font-size: 16px;
    line-height: 24px;
  }

  .sc-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sc-metric:nth-child(odd) .sc-metricNote {
    right: auto;
    left: 0;
  }

  .sc-metric:nth-child(even) .sc-metricNote {
    right: 0;
    left: auto;
  }

  .sc-metric:nth-child(odd) .sc-metricNote::before {
    right: auto;
    left: 18px;
  }

  .sc-metric:nth-child(even) .sc-metricNote::before {
    right: 18px;
    left: auto;
  }

  .sc-cycleStepper .sc-input {
    min-height: 56px;
    padding-right: 52px;
    font-size: 16px;
  }

  .sc-stepperBtns {
    width: 44px;
  }
}

@media (max-width: 420px) {
  .sc-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sc-metricValue {
    font-size: 22px;
  }

  .sc-importRow {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 360px) {
  .sc-overview .sc-metrics {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sc-btn,
  .sc-todayEggBtn,
  .sc-progressFill,
  .sc-metricNote {
    transition: none;
  }
}

/* Backup toolbar and dialog, shared with the standalone web app. The host
   page only mounts these controls when a host supplies the storage helpers. */

.sc-webbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: -6px 0 16px;
}

.sc-webbarBtn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 4px 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}

.sc-webbarBtn:hover {
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}

.sc-webbarBtn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.web-dialog {
  width: min(560px, calc(100vw - 32px));
}

.web-intro {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}

.web-hint {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.web-note {
  margin: 12px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 19px;
}

.web-testResult {
  margin: 12px 0 0;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
}

.web-testErr {
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent);
}

.web-dialogActions {
  align-items: center;
  margin-top: 16px;
}

.web-actionSpacer {
  flex: 1 1 auto;
}

.web-backupActions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 14px 0 2px;
}

.web-fileInput {
  display: none;
}

.web-backupPreview {
  display: grid;
  gap: 8px;
  margin-top: 14px;
  padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
}

.web-backupFile {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.web-backupStats {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.web-warning {
  margin: 0;
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 19px;
}

.web-backupConfirm {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 2px;
}

@media (max-width: 420px) {
  .web-dialogActions {
    row-gap: 8px;
  }
}
`;

// src/model.js
var STORAGE_KEY = "dsh:sleep-cycle:5eab93de-0087-4b04-b20e-8ae616200e0b:v1";
var STATE_VERSION = 1;
var CYCLE_MINUTES = 90;
var HALF_CYCLE_MINUTES = CYCLE_MINUTES / 2;
var MAX_SLEEP_CYCLES = 16;
var WEEKLY_TARGET_CYCLES = 35;
var WEEKLY_PROGRESS_MARKS = Object.freeze([30, WEEKLY_TARGET_CYCLES]);
var WEEKLY_PROGRESS_HEADROOM_CYCLES = 5;
var WEEKS_PER_STAGE = 3;
var STAGE_TARGET_CYCLES = WEEKLY_TARGET_CYCLES * WEEKS_PER_STAGE;
var STAGE_REPORT_MIN_RECORDED_WEEKS = 2;
function weeklyProgressMax(totalCycles) {
  const value = Number.isFinite(totalCycles) ? Math.max(0, totalCycles) : 0;
  const rounded = Math.ceil(value / WEEKLY_PROGRESS_HEADROOM_CYCLES) * WEEKLY_PROGRESS_HEADROOM_CYCLES;
  return Math.max(WEEKLY_TARGET_CYCLES + WEEKLY_PROGRESS_HEADROOM_CYCLES, rounded);
}
var MIN_FACTOR_NIGHTS = 6;
var MIN_FACTOR_GROUP_NIGHTS = 3;
var FACTOR_DIFFERENCE_THRESHOLD = 0.5;
var POINTS = Object.freeze({
  record: 10,
  weekReview: 20,
  stageReview: 30
});
var STATE_IDS = Object.freeze(["energized", "steady", "tired", "foggy", "tense", "low"]);
var FACTOR_IDS = Object.freeze([
  "caffeine",
  "alcohol",
  "lateMeal",
  "screens",
  "hardExercise",
  "stress",
  "nap",
  "regularRoutine",
  "reading",
  "windDown",
  "calmRoom",
  "daylight"
]);
var CUSTOM_FACTOR_PREFIX = "custom:";
var MAX_CUSTOM_FACTOR_LENGTH = 24;
var MAX_LOG_LENGTH = 500;
var MS_PER_DAY = 24 * 60 * 60 * 1e3;
var STAGE_ANCHOR_MS = Date.UTC(1970, 0, 5);
function pad2(value) {
  return String(value).padStart(2, "0");
}
function formatLocalDate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function todayISO(now = /* @__PURE__ */ new Date()) {
  return formatLocalDate(now);
}
function parseISODate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}
function isValidISODate(value) {
  return parseISODate(value) !== null;
}
function isValidTime(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}
function nightWindow(bedtime, waketime) {
  if (!isValidTime(bedtime) || !isValidTime(waketime)) return null;
  const [bedHour, bedMinute] = bedtime.split(":").map(Number);
  const [wakeHour, wakeMinute] = waketime.split(":").map(Number);
  const bed = bedHour * 60 + bedMinute;
  const wake = wakeHour * 60 + wakeMinute;
  const crossesMidnight = wake < bed;
  return {
    crossesMidnight,
    durationMinutes: crossesMidnight ? 1440 - bed + wake : wake - bed
  };
}
function defaultSleepCycles(bedtime, waketime) {
  const window2 = nightWindow(bedtime, waketime);
  if (!window2 || window2.durationMinutes <= 0) return null;
  const cycles = Math.round(window2.durationMinutes / HALF_CYCLE_MINUTES) / 2;
  return Math.min(MAX_SLEEP_CYCLES, Math.max(0.5, cycles));
}
function maxSleepCyclesForWindow(bedtime, waketime) {
  const window2 = nightWindow(bedtime, waketime);
  if (!window2 || window2.durationMinutes <= 0) return null;
  const cycles = Math.min(MAX_SLEEP_CYCLES, Math.ceil(window2.durationMinutes / HALF_CYCLE_MINUTES) / 2);
  return Math.max(0.5, cycles);
}
function normalizeSleepMinutes(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return null;
  const cycles = Math.min(MAX_SLEEP_CYCLES, Math.max(0.5, Math.round(minutes / HALF_CYCLE_MINUTES) / 2));
  return cycles * CYCLE_MINUTES;
}
function addDays(value, amount) {
  const date = parseISODate(value);
  if (!date || !Number.isInteger(amount)) return null;
  date.setDate(date.getDate() + amount);
  return formatLocalDate(date);
}
function weekdayIndex(value) {
  const date = parseISODate(value);
  if (!date) return null;
  return (date.getDay() + 6) % 7;
}
function weekStartOf(value) {
  const index = weekdayIndex(value);
  if (index === null) return null;
  return addDays(value, -index);
}
function weekDates(weekStart) {
  return Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
}
function isoWeekNumber(value) {
  const date = parseISODate(value);
  if (!date) return null;
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  return Math.ceil(((utc.getTime() - yearStart.getTime()) / MS_PER_DAY + 1) / 7);
}
function isoFromUTCDate(date) {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
}
function stageForWeek(value) {
  const weekStart = weekStartOf(value);
  if (!weekStart) return null;
  const date = parseISODate(weekStart);
  const utcMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const weeksSinceAnchor = Math.floor((utcMs - STAGE_ANCHOR_MS) / (7 * MS_PER_DAY));
  const stageIndex = Math.floor(weeksSinceAnchor / WEEKS_PER_STAGE);
  const startMs = STAGE_ANCHOR_MS + stageIndex * WEEKS_PER_STAGE * 7 * MS_PER_DAY;
  const start = isoFromUTCDate(new Date(startMs));
  const weeks = Array.from({ length: WEEKS_PER_STAGE }, (_, index) => addDays(start, index * 7));
  return { start, end: addDays(start, WEEKS_PER_STAGE * 7 - 1), weeks };
}
function weekReviewKey(weekStart) {
  return `week:${weekStart}`;
}
function stageReviewKey(stageStart) {
  return `stage:${stageStart}`;
}
function emptyAiSettings() {
  return { enabled: false, consentedAt: 0 };
}
function emptyWisdomSettings() {
  return { startedOn: "" };
}
function emptyState() {
  return {
    version: STATE_VERSION,
    records: {},
    reviews: {},
    quotes: {},
    ai: emptyAiSettings(),
    analyses: {},
    wisdom: emptyWisdomSettings(),
    guideSeen: false
  };
}
function ensureWisdomStarted(state, today = todayISO()) {
  if (state && state.wisdom && isValidISODate(state.wisdom.startedOn)) return state;
  const fallback = todayISO();
  return { ...state, wisdom: { startedOn: isValidISODate(today) ? today : fallback } };
}
function cycleOf(record) {
  if (!record || typeof record.sleepMinutes !== "number" || !Number.isFinite(record.sleepMinutes) || record.sleepMinutes <= 0) return null;
  return record.sleepMinutes / CYCLE_MINUTES;
}
function summarizeRecords(records, target) {
  const list = Array.isArray(records) ? records : [];
  const withCycles = list.filter((record) => cycleOf(record) !== null);
  const totalMinutes = withCycles.reduce((sum, record) => sum + record.sleepMinutes, 0);
  const totalCycles = totalMinutes / CYCLE_MINUTES;
  const averageCycles = withCycles.length > 0 ? totalCycles / withCycles.length : null;
  const gap = Math.max(0, target - totalCycles);
  return {
    recordDays: list.length,
    cycleDays: withCycles.length,
    totalMinutes,
    totalCycles,
    averageCycles,
    target,
    gap,
    surplus: Math.max(0, totalCycles - target),
    met: totalCycles >= target,
    ratio: target > 0 ? totalCycles / target : 0,
    progressPercent: target > 0 ? Math.min(100, totalCycles / target * 100) : 0
  };
}
function weekSummary(state, value) {
  const weekStart = weekStartOf(value);
  if (!weekStart) return null;
  const dates = weekDates(weekStart);
  const records = dates.map((date) => state.records[date]).filter(Boolean).sort((a, b) => a.date.localeCompare(b.date));
  return {
    weekStart,
    weekEnd: dates[6],
    dates,
    weekNumber: isoWeekNumber(weekStart),
    records,
    stats: summarizeRecords(records, WEEKLY_TARGET_CYCLES)
  };
}
function stageSummary(state, value) {
  const stage = stageForWeek(value);
  if (!stage) return null;
  const dates = Array.from({ length: WEEKS_PER_STAGE * 7 }, (_, index) => addDays(stage.start, index));
  const records = dates.map((date) => state.records[date]).filter(Boolean).sort((a, b) => a.date.localeCompare(b.date));
  const weeks = stage.weeks.map((weekStart) => {
    const week = weekSummary(state, weekStart);
    return {
      weekStart,
      weekEnd: week.weekEnd,
      recordDays: week.stats.recordDays,
      cycleDays: week.stats.cycleDays,
      totalCycles: week.stats.totalCycles,
      hasRecord: week.stats.recordDays > 0,
      reviewed: Boolean(state.reviews[weekReviewKey(weekStart)])
    };
  });
  return {
    ...stage,
    dates,
    records,
    weeks,
    reviewedWeeks: weeks.filter((week) => week.reviewed).length,
    recordedWeeks: weeks.filter((week) => week.hasRecord).length,
    stats: summarizeRecords(records, STAGE_TARGET_CYCLES)
  };
}
function stageReportReady(stage) {
  return Number(stage?.recordedWeeks) >= STAGE_REPORT_MIN_RECORDED_WEEKS;
}
function analyzeFactors(records) {
  const cycleRecords = (Array.isArray(records) ? records : []).filter((record) => cycleOf(record) !== null);
  const nights = cycleRecords;
  const byFactor = /* @__PURE__ */ new Map();
  for (const record of nights) {
    const cycle = cycleOf(record);
    const seen = new Set(Array.isArray(record.factors) ? record.factors.filter((key) => typeof key === "string" && key.length > 0) : []);
    for (const key of seen) {
      const entry = byFactor.get(key) ?? { key, withN: 0, withSum: 0 };
      entry.withN += 1;
      entry.withSum += cycle;
      byFactor.set(key, entry);
    }
  }
  const total = nights.length;
  const items = [...byFactor.values()].map((entry) => {
    const withoutN = total - entry.withN;
    const withAvg = entry.withN > 0 ? entry.withSum / entry.withN : null;
    const withoutAvg = withoutN > 0 ? (nights.reduce((sum, record) => sum + cycleOf(record), 0) - entry.withSum) / withoutN : null;
    const diff = withAvg !== null && withoutAvg !== null ? withAvg - withoutAvg : null;
    const sufficient = total >= MIN_FACTOR_NIGHTS && entry.withN >= MIN_FACTOR_GROUP_NIGHTS && withoutN >= MIN_FACTOR_GROUP_NIGHTS;
    let status = "insufficient";
    if (sufficient) {
      if (diff >= FACTOR_DIFFERENCE_THRESHOLD) status = "favorable";
      else if (diff <= -FACTOR_DIFFERENCE_THRESHOLD) status = "unfavorable";
      else status = "unclear";
    }
    return {
      key: entry.key,
      withN: entry.withN,
      withoutN,
      withAvg,
      withoutAvg,
      diff,
      sufficient,
      status
    };
  });
  return {
    totalNights: total,
    cycleDays: total,
    cycleNights: cycleRecords.length,
    hasEnoughNights: total >= MIN_FACTOR_NIGHTS,
    thresholds: {
      total: MIN_FACTOR_NIGHTS,
      perGroup: MIN_FACTOR_GROUP_NIGHTS,
      difference: FACTOR_DIFFERENCE_THRESHOLD
    },
    items,
    favorable: items.filter((item) => item.status === "favorable").sort((a, b) => b.diff - a.diff),
    unfavorable: items.filter((item) => item.status === "unfavorable").sort((a, b) => a.diff - b.diff),
    unclear: items.filter((item) => item.status === "unclear").sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff)),
    insufficient: items.filter((item) => item.status === "insufficient").sort((a, b) => b.withN - a.withN)
  };
}
function pointsSummary(state) {
  const recordCount = Object.keys(state.records).length;
  const reviewKeys = Object.keys(state.reviews);
  const weekReviewCount = reviewKeys.filter((key) => key.startsWith("week:")).length;
  const stageReviewCount = reviewKeys.filter((key) => key.startsWith("stage:")).length;
  return {
    recordCount,
    weekReviewCount,
    stageReviewCount,
    recordPoints: recordCount * POINTS.record,
    weekReviewPoints: weekReviewCount * POINTS.weekReview,
    stageReviewPoints: stageReviewCount * POINTS.stageReview,
    total: recordCount * POINTS.record + weekReviewCount * POINTS.weekReview + stageReviewCount * POINTS.stageReview
  };
}
function sanitizeReview(review) {
  if (!review || typeof review !== "object") return null;
  return {
    note: typeof review.note === "string" ? review.note.slice(0, 1e3) : "",
    doneAt: Number.isFinite(review.doneAt) ? review.doneAt : 0
  };
}
function sanitizeState(value) {
  const state = emptyState();
  if (!value || typeof value !== "object" || value.version !== STATE_VERSION) return state;
  if (value.records && typeof value.records === "object" && !Array.isArray(value.records)) {
    for (const [date, record] of Object.entries(value.records)) {
      if (!isValidISODate(date) || !record || typeof record !== "object") continue;
      if (!isValidTime(record.bedtime) || !isValidTime(record.waketime)) continue;
      const rawSleep = record.sleepMinutes;
      const sleepMinutes = rawSleep === null || rawSleep === void 0 ? null : Number.isInteger(rawSleep) && rawSleep > 0 && rawSleep <= 1440 ? normalizeSleepMinutes(rawSleep) : null;
      const factors = Array.isArray(record.factors) ? [...new Set(record.factors.filter((key) => typeof key === "string" && key.length > 0 && key.length <= 64 && (key.startsWith(CUSTOM_FACTOR_PREFIX) ? key.length > CUSTOM_FACTOR_PREFIX.length : true)))].slice(0, 40) : [];
      state.records[date] = {
        date,
        bedtime: record.bedtime,
        waketime: record.waketime,
        sleepMinutes,
        state: typeof record.state === "string" ? record.state : "",
        factors,
        sleepLog: typeof record.sleepLog === "string" ? record.sleepLog.slice(0, MAX_LOG_LENGTH) : "",
        dreamLog: typeof record.dreamLog === "string" ? record.dreamLog.slice(0, MAX_LOG_LENGTH) : "",
        successLog: typeof record.successLog === "string" ? record.successLog.slice(0, MAX_LOG_LENGTH) : "",
        gratitudeLog: typeof record.gratitudeLog === "string" ? record.gratitudeLog.slice(0, MAX_LOG_LENGTH) : "",
        note: typeof record.note === "string" ? record.note.slice(0, 300) : "",
        createdAt: Number.isFinite(record.createdAt) ? record.createdAt : 0,
        updatedAt: Number.isFinite(record.updatedAt) ? record.updatedAt : 0
      };
    }
  }
  if (value.reviews && typeof value.reviews === "object" && !Array.isArray(value.reviews)) {
    for (const [key, review] of Object.entries(value.reviews)) {
      if (!key.startsWith("week:") && !key.startsWith("stage:")) continue;
      const clean = sanitizeReview(review);
      if (clean) state.reviews[key] = clean;
    }
  }
  if (value.quotes && typeof value.quotes === "object" && !Array.isArray(value.quotes)) {
    for (const [date, quoteId] of Object.entries(value.quotes)) {
      if (isValidISODate(date) && typeof quoteId === "string" && quoteId.length > 0) state.quotes[date] = quoteId;
    }
  }
  if (value.wisdom && typeof value.wisdom === "object" && !Array.isArray(value.wisdom) && isValidISODate(value.wisdom.startedOn)) {
    state.wisdom = { startedOn: value.wisdom.startedOn };
  }
  if (value.guideSeen === true) state.guideSeen = true;
  if (value.ai && typeof value.ai === "object" && !Array.isArray(value.ai)) {
    const consentedAt = Number.isFinite(value.ai.consentedAt) && value.ai.consentedAt > 0 ? value.ai.consentedAt : 0;
    state.ai = { enabled: value.ai.enabled === true && consentedAt > 0, consentedAt };
  }
  if (value.analyses && typeof value.analyses === "object" && !Array.isArray(value.analyses)) {
    for (const [key, entry] of Object.entries(value.analyses)) {
      if (!/^(week|stage):\d{4}-\d{2}-\d{2}$/.test(key)) continue;
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      if (!Number.isInteger(entry.version) || entry.version <= 0) continue;
      const fingerprint = typeof entry.fingerprint === "string" ? entry.fingerprint.slice(0, 80) : "";
      const seen = typeof entry.seen === "string" ? entry.seen.slice(0, 500) : "";
      const observation = typeof entry.observation === "string" ? entry.observation.slice(0, 2e3) : "";
      const suggestion = typeof entry.suggestion === "string" ? entry.suggestion.slice(0, 1e3) : "";
      const closing = typeof entry.closing === "string" ? entry.closing.slice(0, 500) : "";
      if (!fingerprint || !seen || !observation || !suggestion || !closing) continue;
      state.analyses[key] = {
        version: entry.version,
        fingerprint,
        seen,
        observation,
        suggestion,
        closing,
        generatedAt: Number.isFinite(entry.generatedAt) ? entry.generatedAt : 0,
        provider: typeof entry.provider === "string" ? entry.provider.slice(0, 100) : "",
        model: typeof entry.model === "string" ? entry.model.slice(0, 200) : ""
      };
    }
  }
  return state;
}
function latestQuoteDate(state) {
  const dates = Object.keys(state.quotes).filter((date) => isValidISODate(date) && state.records && state.records[date]).sort();
  return dates.length ? dates[dates.length - 1] : null;
}

// src/quotes.js
var QUOTES = Object.freeze([
  {
    id: "liji-zaji-xia",
    kind: "awareness",
    text: "\u5F20\u800C\u4E0D\u5F1B\uFF0C\u6587\u6B66\u5F17\u80FD\u4E5F\uFF1B\u5F1B\u800C\u4E0D\u5F20\uFF0C\u6587\u6B66\u5F17\u4E3A\u4E5F\uFF1B\u4E00\u5F20\u4E00\u5F1B\uFF0C\u6587\u6B66\u4E4B\u9053\u4E5F\u3002",
    source: "\u300A\u793C\u8BB0\xB7\u6742\u8BB0\u4E0B\u300B",
    url: "https://zh.wikisource.org/wiki/\u79AE\u8A18/\u96DC\u8A18\u4E0B"
  },
  {
    id: "liji-daxue",
    kind: "awareness",
    text: "\u77E5\u6B62\u800C\u540E\u6709\u5B9A\uFF0C\u5B9A\u800C\u540E\u80FD\u9759\uFF0C\u9759\u800C\u540E\u80FD\u5B89\uFF0C\u5B89\u800C\u540E\u80FD\u8651\uFF0C\u8651\u800C\u540E\u80FD\u5F97\u3002",
    source: "\u300A\u793C\u8BB0\xB7\u5927\u5B66\u300B",
    url: "https://zh.wikisource.org/wiki/\u79AE\u8A18\u8A3B\u758F/\u5927\u5B78"
  },
  {
    id: "zhuangzi-rangwang",
    kind: "awareness",
    text: "\u65E5\u51FA\u800C\u4F5C\uFF0C\u65E5\u5165\u800C\u606F\uFF0C\u900D\u9065\u4E8E\u5929\u5730\u4E4B\u95F4\uFF0C\u800C\u5FC3\u610F\u81EA\u5F97\u3002",
    source: "\u300A\u5E84\u5B50\xB7\u8BA9\u738B\u300B"
  },
  {
    id: "daodejing-23",
    kind: "awareness",
    text: "\u98D8\u98CE\u4E0D\u7EC8\u671D\uFF0C\u9AA4\u96E8\u4E0D\u7EC8\u65E5\u3002",
    source: "\u300A\u8001\u5B50\u300B\u7B2C\u4E8C\u5341\u4E09\u7AE0",
    url: "https://zh.wikisource.org/wiki/\u9053\u5FB7\u7D93"
  },
  {
    id: "daodejing-16",
    kind: "awareness",
    text: "\u81F4\u865A\u6781\uFF0C\u5B88\u9759\u7B03\u3002",
    source: "\u300A\u8001\u5B50\u300B\u7B2C\u5341\u516D\u7AE0",
    url: "https://zh.wikisource.org/wiki/\u9053\u5FB7\u7D93"
  },
  {
    id: "wangwei-zhongnan",
    kind: "awareness",
    text: "\u884C\u5230\u6C34\u7A77\u5904\uFF0C\u5750\u770B\u4E91\u8D77\u65F6\u3002",
    source: "\u738B\u7EF4\u300A\u7EC8\u5357\u522B\u4E1A\u300B",
    url: "https://zh.wikisource.org/wiki/\u7D42\u5357\u5225\u696D"
  },
  {
    id: "wangwei-niaomingjian",
    kind: "awareness",
    text: "\u4EBA\u95F2\u6842\u82B1\u843D\uFF0C\u591C\u9759\u6625\u5C71\u7A7A\u3002",
    source: "\u738B\u7EF4\u300A\u9E1F\u9E23\u6DA7\u300B"
  },
  {
    id: "sushi-dingfengbo",
    kind: "awareness",
    text: "\u56DE\u9996\u5411\u6765\u8427\u745F\u5904\uFF0C\u5F52\u53BB\uFF0C\u4E5F\u65E0\u98CE\u96E8\u4E5F\u65E0\u6674\u3002",
    source: "\u82CF\u8F7C\u300A\u5B9A\u98CE\u6CE2\xB7\u83AB\u542C\u7A7F\u6797\u6253\u53F6\u58F0\u300B",
    url: "https://zh.wikisource.org/wiki/\u5B9A\u98A8\u6CE2_(\u83AB\u807D\u7A7F\u6797\u6253\u8449\u8072)"
  },
  {
    id: "sushi-huanxisha",
    kind: "energy",
    text: "\u4EBA\u95F4\u6709\u5473\u662F\u6E05\u6B22\u3002",
    source: "\u82CF\u8F7C\u300A\u6D63\u6EAA\u6C99\xB7\u7EC6\u96E8\u659C\u98CE\u4F5C\u6653\u5BD2\u300B"
  },
  {
    id: "sushi-nanhai",
    kind: "awareness",
    text: "\u6B64\u5FC3\u5B89\u5904\u662F\u543E\u4E61\u3002",
    source: "\u82CF\u8F7C\u300A\u5B9A\u98CE\u6CE2\xB7\u5357\u6D77\u5F52\u8D60\u738B\u5B9A\u56FD\u4F8D\u4EBA\u5BD3\u5A18\u300B"
  },
  {
    id: "tao-yinjiu",
    kind: "awareness",
    text: "\u91C7\u83CA\u4E1C\u7BF1\u4E0B\uFF0C\u60A0\u7136\u89C1\u5357\u5C71\u3002",
    source: "\u9676\u6E0A\u660E\u300A\u996E\u9152\xB7\u5176\u4E94\u300B"
  },
  {
    id: "luyou-youshanxicun",
    kind: "energy",
    text: "\u5C71\u91CD\u6C34\u590D\u7591\u65E0\u8DEF\uFF0C\u67F3\u6697\u82B1\u660E\u53C8\u4E00\u6751\u3002",
    source: "\u9646\u6E38\u300A\u6E38\u5C71\u897F\u6751\u300B"
  },
  {
    id: "marcus-meditations-7-8",
    kind: "awareness",
    text: "\u4E0D\u8981\u8BA9\u672A\u6765\u6270\u4E71\u4F60\u3002\u82E5\u5FC5\u987B\u9762\u5BF9\u5B83\uFF0C\u4F60\u4F1A\u7528\u4ECA\u5929\u7528\u6765\u62B5\u5FA1\u73B0\u5728\u7684\u540C\u6837\u7406\u6027\u6765\u9762\u5BF9\u5B83\u3002",
    source: "\u9A6C\u53EF\xB7\u5965\u52D2\u7559\u300A\u6C89\u601D\u5F55\u300B\u7B2C\u4E03\u5377 \xA78\uFF08George Long \u82F1\u8BD1\uFF0C\u672C\u7AD9\u4E2D\u8BD1\uFF09",
    url: "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm"
  },
  {
    id: "seneca-letter-13",
    kind: "awareness",
    text: "\u6211\u4EEC\u5E38\u5E38\u662F\u53D7\u60CA\u591A\u4E8E\u53D7\u4F24\uFF1B\u60F3\u8C61\u5E26\u7ED9\u6211\u4EEC\u7684\u75DB\u82E6\uFF0C\u591A\u4E8E\u73B0\u5B9E\u3002",
    source: "\u585E\u6D85\u5361\u300A\u81F4\u5362\u897F\u5229\u4E4C\u65AF\u9053\u5FB7\u4E66\u7B80\u300B\u7B2C 13 \u5C01\uFF08Richard Mott Gummere \u82F1\u8BD1\uFF0C\u672C\u7AD9\u4E2D\u8BD1\uFF09",
    url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_13"
  },
  {
    id: "original-rest-not-reward",
    kind: "energy",
    text: "\u4F11\u606F\u4E0D\u662F\u5956\u52B1\uFF0C\u662F\u4F60\u672C\u6765\u5C31\u9700\u8981\u7684\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-enough-today",
    kind: "energy",
    text: "\u4ECA\u5929\u5DF2\u7ECF\u591F\u957F\u4E86\u3002\u73B0\u5728\uFF0C\u628A\u529B\u6C14\u7559\u7ED9\u4F11\u606F\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-not-a-verdict",
    kind: "energy",
    text: "\u7761\u5F97\u5C11\uFF0C\u4E0D\u7B49\u4E8E\u4F60\u505A\u5F97\u4E0D\u591F\u3002\u4ECA\u665A\u5148\u7167\u987E\u597D\u81EA\u5DF1\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-not-perfect-week",
    kind: "energy",
    text: "\u4F60\u4E0D\u9700\u8981\u7528\u5B8C\u7F8E\u7684\u4E00\u5468\uFF0C\u6765\u8BC1\u660E\u81EA\u5DF1\u503C\u5F97\u88AB\u7167\u987E\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-just-one-breath",
    kind: "awareness",
    text: "\u5982\u679C\u4ECA\u665A\u5F88\u96BE\u5165\u7761\uFF0C\u5148\u53EA\u7559\u610F\u4E00\u6B21\u547C\u5438\u7684\u8FDB\u51FA\uFF0C\u4E0D\u5FC5\u8981\u6C42\u81EA\u5DF1\u9A6C\u4E0A\u7761\u7740\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-leave-tomorrow",
    kind: "awareness",
    text: "\u4E0D\u5FC5\u4ECA\u665A\u5C31\u60F3\u660E\u767D\u6240\u6709\u4E8B\u3002\u628A\u660E\u5929\u7559\u7ED9\u660E\u5929\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-record-to-see",
    kind: "awareness",
    text: "\u8BB0\u5F55\u662F\u4E3A\u4E86\u770B\u89C1\uFF0C\u800C\u4E0D\u662F\u4E3A\u4E86\u5BA1\u5224\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-allow-now",
    kind: "awareness",
    text: "\u4F60\u53EF\u4EE5\u5148\u4E0D\u653E\u677E\u3002\u5141\u8BB8\u81EA\u5DF1\u6309\u73B0\u5728\u7684\u6837\u5B50\u5F85\u4E00\u4F1A\u513F\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-no-chase-sleep",
    kind: "awareness",
    text: "\u4E0D\u5FC5\u8FFD\u8D76\u7761\u610F\u3002\u8BA9\u8EAB\u4F53\u6309\u81EA\u5DF1\u7684\u901F\u5EA6\u6162\u4E0B\u6765\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-already-caring",
    kind: "energy",
    text: "\u4ECA\u665A\u80FD\u8BB0\u4E0B\u8FD9\u4E00\u665A\uFF0C\u5C31\u5DF2\u7ECF\u662F\u5728\u7167\u987E\u81EA\u5DF1\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "hanh-waiting-day",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u4F60\u4E00\u76F4\u5728\u7B49\u5F85\u7684\u90A3\u5929\u5C31\u662F\u4ECA\u5929\uFF1B\u4F60\u4E00\u76F4\u5728\u7B49\u5F85\u7684\u65F6\u523B\u5C31\u662F\u6B64\u523B\u3002",
    source: "\u4E00\u884C\u7985\u5E08\u300A\u600E\u4E48\u4E13\u6CE8\u300B\uFF5C\u5927\u5757\u6587\u5316\u4E66\u6458\uFF08\u7E41\u8F6C\u7B80\uFF09",
    url: "https://www.locuspublishing.com/news/detail/239"
  },
  {
    id: "hanh-now-find",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u5728\u5F53\u4E0B\uFF0C\u4F60\u4F1A\u627E\u5230\u4E00\u76F4\u5BFB\u627E\u7684\u4E8B\u7269\u3002",
    source: "\u4E00\u884C\u7985\u5E08\u300A\u600E\u4E48\u4E13\u6CE8\u300B\uFF5C\u5927\u5757\u6587\u5316\u4E66\u6458\uFF08\u7E41\u8F6C\u7B80\uFF09",
    url: "https://www.locuspublishing.com/news/detail/239"
  },
  {
    id: "hanh-breath-free",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u5F53\u6211\u4EEC\u5438\u6C14\u4E0E\u547C\u6C14\uFF0C\u4ECE\u5934\u5230\u5C3E\u8DDF\u968F\u81EA\u5DF1\u7684\u547C\u5438\uFF0C\u5C31\u5F97\u5230\u4E86\u81EA\u7531\uFF0C\u4E0D\u518D\u88AB\u7126\u8651\u548C\u6E34\u671B\u6240\u652F\u914D\u3002",
    source: "\u4E00\u884C\u7985\u5E08\u300A\u600E\u4E48\u4E13\u6CE8\u300B\uFF5C\u5927\u5757\u6587\u5316\u4E66\u6458\uFF08\u7E41\u8F6C\u7B80\uFF09",
    url: "https://www.locuspublishing.com/news/detail/239"
  },
  {
    id: "hanh-breath-whole",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u6211\u4EEC\u4EE5\u6B63\u5FF5\u547C\u5438\uFF0C\u56DE\u5230\u81EA\u5DF1\uFF0C\u6062\u590D\u8EAB\u5FC3\u5408\u4E00\uFF0C\u518D\u6B21\u53D8\u5F97\u5B8C\u6574\u3002",
    source: "\u4E00\u884C\u7985\u5E08\u300A\u600E\u4E48\u4E13\u6CE8\u300B\uFF5C\u5927\u5757\u6587\u5316\u4E66\u6458\uFF08\u7E41\u8F6C\u7B80\uFF09",
    url: "https://www.locuspublishing.com/news/detail/239"
  },
  {
    id: "hanh-wake-smile",
    kind: "energy",
    collection: "mindful",
    morning: true,
    text: "\u4ECA\u6668\u9192\u6765\uFF0C\u6211\u5FAE\u7B11\u3002\u5D2D\u65B0\u7684\u4E00\u5929\uFF0C\u4E8C\u5341\u56DB\u5C0F\u65F6\u90FD\u5728\u773C\u524D\u3002\u6211\u613F\u6D3B\u5728\u6BCF\u4E00\u4E2A\u5F53\u4E0B\uFF0C\u4EE5\u6148\u60B2\u7684\u773C\u5149\u770B\u5F85\u4E00\u5207\u3002",
    source: "\u4E00\u884C\u7985\u5E08\u6668\u8D77\u5048\uFF5C\u6885\u6751\uFF08\u672C\u7AD9\u8BD1\uFF09",
    url: "https://plumvillage.org/zh-hant/%e6%a2%85%e6%9d%91%e5%9f%ba%e6%9c%ac%e4%bf%ae%e7%bf%92"
  },
  {
    id: "kabatzinn-definition",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u6B63\u5FF5\u610F\u5473\u7740\u4EE5\u4E00\u79CD\u7279\u6B8A\u7684\u65B9\u5F0F\u96C6\u4E2D\u6CE8\u610F\u529B\uFF1A\u6709\u610F\u8BC6\u5730\u3001\u4E0D\u4E88\u8BC4\u5224\u5730\u4E13\u6CE8\u5F53\u4E0B\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "kabatzinn-clarity",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u8FD9\u79CD\u4E13\u6CE8\u4F7F\u6211\u4EEC\u5BF9\u5F53\u4E0B\u7684\u73B0\u5B9E\u66F4\u81EA\u89C9\u3001\u66F4\u6E05\u660E\u3001\u66F4\u63A5\u7EB3\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "kabatzinn-now",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u65F6\u65F6\u63D0\u9192\u81EA\u5DF1\uFF1A\u5F53\u4E0B\u5373\u662F\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "kabatzinn-pause",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u5728\u4E00\u5929\u4E2D\uFF0C\u4E0D\u65F6\u62BD\u65F6\u95F4\u505C\u4E0B\u6765\uFF0C\u5750\u4E0B\uFF0C\u611F\u53D7\u81EA\u5DF1\u7684\u547C\u5438\u3002\u4F60\u53EF\u4EE5\u62BD5\u5206\u949F\uFF0C\u6216\u751A\u81F3\u51E0\u79D2\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "kabatzinn-kind",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u6B63\u5FF5\u4FEE\u4E60\u7684\u5168\u90E8\u8981\u65E8\u5728\u4E8E\u6E29\u548C\u3001\u6B23\u8D4F\u548C\u6ECB\u517B\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "kabatzinn-river",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u51A5\u60F3\u610F\u5473\u7740\u5B66\u4E60\u5982\u4F55\u4ECE\u8FD9\u6D2A\u6D41\u4E2D\u8131\u8EAB\uFF0C\u5750\u5728\u601D\u60F3\u4E4B\u6CB3\u7684\u5CB8\u8FB9\uFF0C\u8046\u542C\u5B83\u7684\u58F0\u97F3\uFF0C\u4ECE\u4E2D\u5B66\u4E60\uFF0C\u7136\u540E\u8BA9\u5B83\u7684\u529B\u91CF\u6307\u5F15\u800C\u4E0D\u662F\u5974\u5F79\u6211\u4EEC\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "kabatzinn-special",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u6BCF\u4E00\u4E2A\u65F6\u523B\u90FD\u662F\u7279\u6B8A\u7684\u3002",
    source: "\u4E54\xB7\u5361\u5DF4\u91D1\u300A\u6B63\u5FF5\uFF1A\u6B64\u523B\u662F\u4E00\u679D\u82B1\u300B\uFF5C\u673A\u68B0\u5DE5\u4E1A\u51FA\u7248\u793E\uFF0C2015",
    url: "https://www.sohu.com/a/430828108_286132"
  },
  {
    id: "pema-sky",
    kind: "awareness",
    collection: "mindful",
    morning: true,
    text: "\u4F60\u662F\u5929\u7A7A\uFF0C\u5176\u4F59\u4E00\u5207\u90FD\u53EA\u662F\u5929\u6C14\u3002",
    source: "\u4F69\u739B\xB7\u4E18\u5353\uFF5CGoodreads \u6536\u5F55\uFF08\u672C\u7AD9\u8BD1\uFF09",
    url: "https://www.goodreads.com/author/quotes/8052.Pema_Ch_dr_n"
  },
  {
    id: "lixinpin-feeling-frequency",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u4F60\u7684\u5FC3\u60C5\u5C31\u662F\u6700\u597D\u7684\u521B\u9020\u9891\u7387\uFF0C\u8FD9\u9891\u7387\u4F1A\u50CF\u6D9F\u6F2A\u822C\u6269\u6563\uFF0C\u4E0E\u8FD9\u9891\u7387\u76F8\u5BF9\u5E94\u7684\u4EBA\u4E8B\u7269\uFF0C\u4F1A\u81EA\u52A8\u8FDB\u5230\u8FD9\u9891\u7387\u6CE2\u4E2D\uFF0C\u52A0\u5927\u8FD9\u9891\u7387\u6CE2\u7684\u663E\u5316\u529B\u91CF\u4E0E\u901F\u5EA6\uFF01",
    source: "\u674E\u6B23\u9891\u300A\u79D8\u5BC6\u526F\u4F5C\u7528\u300B\uFF5C\u4E8C\u624B\u4E66\u6458\uFF08\u53EF\u80FD\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://xinli.neepu.edu.cn/info/1098/1273.htm"
  },
  {
    id: "lixinpin-today-version",
    kind: "awareness",
    collection: "frequency",
    morning: true,
    text: "\u4ECA\u5929\u5438\u5F15\u4E86\u4EC0\u4E48\uFF1F\u8FD9\u5C31\u662F\u6211\u6240\u9009\u5B9A\u7684\u7248\u672C\uFF01",
    source: "\u674E\u6B23\u9891\u300A\u79D8\u5BC6\u526F\u4F5C\u7528\u300B\uFF5C\u4E8C\u624B\u4E66\u6458\uFF08\u53EF\u80FD\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://xinli.neepu.edu.cn/info/1098/1273.htm"
  },
  {
    id: "lixinpin-feel-not-think",
    kind: "awareness",
    collection: "frequency",
    morning: true,
    text: "\u771F\u6B63\u542F\u52A8\u2018\u5F26\u80FD\u91CF\u7EBF\u2019\u7684\uFF0C\u5E76\u975E\u4F60\u5728\u60F3\u4EC0\u4E48\uFF0C\u800C\u662F\u4F60\u5728\u611F\u89C9\u4EC0\u4E48\u3002",
    source: "\u674E\u6B23\u9891\u300A\u79D8\u5BC6\u526F\u4F5C\u7528\u300B\uFF5C\u4E8C\u624B\u4E66\u6458\uFF08\u53EF\u80FD\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://xinli.neepu.edu.cn/info/1098/1273.htm"
  },
  {
    id: "lixinpin-neutral",
    kind: "awareness",
    collection: "frequency",
    morning: true,
    text: "\u6CA1\u6709\u6240\u8C13\u2018\u6B63\u9762\u2019\u7684\u4EBA\u4E8B\u7269\uFF0C\u6240\u6709\u7684\u4EBA\u4E8B\u7269\u90FD\u662F\u4E2D\u6027\u7684\u3001\u672A\u88AB\u6807\u7B7E\u5316\u7684\uFF0C\u4F60\u5FC3\u60C5\u4E0D\u540C\u89E3\u8BFB\u4E5F\u4F1A\u4E0D\u540C\u3002",
    source: "\u674E\u6B23\u9891\u300A\u79D8\u5BC6\u526F\u4F5C\u7528\u300B\uFF5C\u4E8C\u624B\u4E66\u6458\uFF08\u53EF\u80FD\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://xinli.neepu.edu.cn/info/1098/1273.htm"
  },
  {
    id: "lixinpin-observer",
    kind: "awareness",
    collection: "frequency",
    morning: true,
    text: "\u89C2\u5BDF\u8005\u51B3\u5B9A\u89C2\u5BDF\u7ED3\u679C\u3002",
    source: "\u674E\u6B23\u9891 2015 \u6F14\u8BB2\uFF5C\u4E8C\u624B\u7B14\u8BB0\uFF08\u7B14\u8BB0\u4FA0\u6574\u7406\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.digitaling.com/articles/19362.html"
  },
  {
    id: "lixinpin-adjust-first",
    kind: "awareness",
    collection: "frequency",
    morning: true,
    text: "\u6E05\u695A\u6240\u5904\u7684\u9891\u7387\u5E26\u4E4B\u540E\uFF0C\u4F60\u8981\u8C03\u6574\u81EA\u5DF1\u7684\u9891\u7387\u5E26\uFF0C\u518D\u5F00\u59CB\u8BF4\u8BDD\u3001\u5199\u5B57\uFF0C\u90A3\u4E2A\u65F6\u5019\u7684\u72B6\u6001\u624D\u4F1A\u5B8C\u5168\u4E0D\u540C\u3002",
    source: "\u674E\u6B23\u9891 2015 \u6F14\u8BB2\uFF5C\u4E8C\u624B\u7B14\u8BB0\uFF08\u7B14\u8BB0\u4FA0\u6574\u7406\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.digitaling.com/articles/19362.html"
  },
  {
    id: "lixinpin-stop",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u5B81\u80AF\u505C\u4E0B\u6765\u82B1\u70B9\u65F6\u95F4\u8C03\u6574\u60C5\u7EEA\uFF0C\u8C03\u6574\u9891\u7387\u3002",
    source: "\u674E\u6B23\u9891 2015 \u6F14\u8BB2\uFF5C\u4E8C\u624B\u7B14\u8BB0\uFF08\u7B14\u8BB0\u4FA0\u6574\u7406\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.digitaling.com/articles/19362.html"
  },
  {
    id: "lixinpin-no-expect",
    kind: "awareness",
    collection: "frequency",
    morning: true,
    text: "\u4E0D\u8981\u671F\u5F85\uFF0C\u671F\u5F85\u4F1A\u628A\u4F60\u5E26\u79BB\u5F53\u4E0B\uFF0C\u628A\u81EA\u5DF1\u653E\u5728\u6B63\u5728\u8FDB\u884C\u7684\u9891\u7387\u72B6\u6001\u4E2D\u3002",
    source: "\u674E\u6B23\u9891 2015 \u6F14\u8BB2\uFF5C\u4E8C\u624B\u7B14\u8BB0\uFF08\u7B14\u8BB0\u4FA0\u6574\u7406\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.digitaling.com/articles/19362.html"
  },
  {
    id: "lixinpin-write-date",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u5199\u4E0B\u7684\u90A3\u4E00\u523B\uFF0C\u6211\u77E5\u9053\u4ECA\u5929\u5C5E\u4E8E\u6211\u81EA\u5DF1\uFF0C\u6211\u5E0C\u671B\u4ECA\u5929\u5904\u5728\u4EC0\u4E48\u6837\u7684\u72B6\u6001\uFF0C\u6211\u5E0C\u671B\u8FD9\u4E00\u5929\u7684\u6240\u6709\u5168\u90E8\u90FD\u5C5E\u4E8E\u6211\uFF0C\u56E0\u4E3A\u8FD9\u4E2A\u65E5\u671F\u662F\u6211\u5199\u4E0B\u6765\u7684\u3002",
    source: "\u674E\u6B23\u9891 2015 \u6F14\u8BB2\uFF5C\u4E8C\u624B\u7B14\u8BB0\uFF08\u7B14\u8BB0\u4FA0\u6574\u7406\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.digitaling.com/articles/19362.html"
  },
  {
    id: "lixinpin-destination",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u5F53\u4F60\u786E\u5B9A\u628A\u9891\u7387\u8C03\u5230\u76EE\u7684\u5730\uFF0C\u4F60\u5C31\u5DF2\u7ECF\u5230\u76EE\u7684\u5730\u4E86\u3002",
    source: "\u674E\u6B23\u9891 2015 \u6F14\u8BB2\uFF5C\u4E8C\u624B\u7B14\u8BB0\uFF08\u7B14\u8BB0\u4FA0\u6574\u7406\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.digitaling.com/articles/19362.html"
  },
  {
    id: "lixinpin-tune-first",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u5148\u8C03\u9891\uFF0C\u518D\u505A\u4E8B\u3002",
    source: "\u674E\u6B23\u9891\u300A\u91CF\u5B50\u5929\u547D\u300B\uFF5C\u4E8C\u624B\u8BFB\u8005\u6458\u8BB0\uFF08\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://book.douban.com/people/221442582/annotation/35444388/"
  },
  {
    id: "lixinpin-morning-eyes",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u65E9\u4E0A\u8D77\u6765\u7B2C\u4E00\u7741\u773C\u5C31\u51B3\u5B9A\u4F60\u7684\u9891\u7387\uFF0C\u9009\u4E00\u4E2A\u8BA9\u81EA\u5DF1\u5F00\u5FC3\u80FD\u591F\u8D77\u5E8A\u7684\u97F3\u4E50\u3002",
    source: "\u674E\u6B23\u9891\u5206\u4EAB\uFF5C\u4E8C\u624B\u8BFB\u8005\u7B14\u8BB0\uFF08\u7B80\u4E66\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.jianshu.com/p/59ce95840e79"
  },
  {
    id: "lixinpin-pick-channel",
    kind: "energy",
    collection: "frequency",
    morning: true,
    text: "\u6211\u4EEC\u4ECA\u5929\u53EF\u4EE5\u50CF\u9009\u7535\u89C6\u53F0\u4E00\u6837\uFF0C\u9009\u4E00\u4E2A\u81EA\u5DF1\u7684\u9891\u9053\u3002\u51B3\u5B9A\u6211\u4ECA\u5929\u8981\u7528\u4EC0\u4E48\u6837\u7684\u65B9\u5F0F\u8FC7\u4ECA\u5929\u3002",
    source: "\u674E\u6B23\u9891\u5206\u4EAB\uFF5C\u4E8C\u624B\u8BFB\u8005\u7B14\u8BB0\uFF08\u7B80\u4E66\uFF0C\u975E\u9010\u5B57\u7A3F\uFF09",
    url: "https://www.jianshu.com/p/59ce95840e79"
  },
  {
    id: "original-morning-one-breath",
    kind: "energy",
    collection: "original",
    morning: true,
    text: "\u65B0\u7684\u4E00\u5929\uFF0C\u4E0D\u9700\u8981\u4ECE\u6EE1\u5206\u5F00\u59CB\u3002\u5148\u4ECE\u4E00\u547C\u4E00\u5438\u5F00\u59CB\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-morning-meet",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u9192\u6765\u4E0D\u662F\u8D77\u8DD1\u7EBF\uFF0C\u662F\u91CD\u65B0\u548C\u81EA\u5DF1\u89C1\u9762\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "original-morning-presence",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\u4E0D\u5FC5\u8D62\u8FC7\u8C01\uFF0C\u5148\u597D\u597D\u5728\u573A\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-01",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u5141\u8BB8\u81EA\u5DF1\u7761\u4E0D\u597D\u2014\u2014\u8FD9\u4EF6\u4E8B\uFF0C\u4ECE\u6765\u4E0D\u662F\u4F60\u7684\u9519\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-02",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u53EF\u4EE5\u60F3\u7761\u4E2A\u597D\u89C9\uFF0C\u4E5F\u53EF\u4EE5\u5141\u8BB8\u4ECA\u665A\u4E0D\u5B8C\u7F8E\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-03",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u7761\u5C11\u4E86\uFF0C\u4E0D\u7B49\u4E8E\u6211\u505A\u5F97\u4E0D\u591F\u597D\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-04",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u665A\u6CA1\u7761\u597D\uFF0C\u4ECA\u5929\u6211\u4F9D\u7136\u53EF\u4EE5\u5BF9\u81EA\u5DF1\u6E29\u67D4\u4E00\u70B9\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-05",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u4E0D\u5FC5\u7528\u201C\u7761\u5F97\u597D\u201D\u6765\u8BC1\u660E\u81EA\u5DF1\u591F\u52AA\u529B\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-06",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u60C5\u7EEA\u6765\u4E86\uFF0C\u5C31\u8BA9\u5B83\u5F85\u4E00\u4F1A\u513F\uFF1B\u6211\u4E0D\u5FC5\u7ACB\u523B\u628A\u5B83\u8D76\u8D70\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-07",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4E0D\u5F3A\u8FEB\u3001\u4E0D\u5185\u759A\u3002\u6211\u5148\u63A5\u4F4F\u6B64\u523B\u7684\u81EA\u5DF1\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-08",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4E00\u4E2A\u665A\u4E0A\u53EA\u662F\u4E00\u4E2A\u6570\u636E\u70B9\uFF0C\u4E0D\u662F\u5BF9\u6211\u7684\u5224\u51B3\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-09",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u53EF\u4EE5\u653E\u4E0B\u4ECA\u5929\u7684\u5931\u8BEF\uFF0C\u5B83\u4EEC\u4E0D\u5B9A\u4E49\u6211\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-10",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\u8FD8\u6CA1\u505A\u5230\u7684\u4E8B\uFF0C\u4E0D\u59A8\u788D\u6211\u503C\u5F97\u88AB\u5584\u5F85\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-11",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u5FF5\u5934\u98D8\u8D70\u4E86\uFF0C\u5C31\u53D1\u73B0\u5B83\uFF0C\u518D\u8F7B\u8F7B\u56DE\u5230\u4E00\u547C\u4E00\u5438\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-12",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6B64\u523B\uFF0C\u6211\u53EA\u9700\u8981\u7167\u987E\u597D\u8FD9\u4E00\u6B21\u547C\u5438\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-13",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u60F3\u6CD5\u662F\u60F3\u6CD5\uFF0C\u5B83\u4E0D\u4E00\u5B9A\u662F\u4E8B\u5B9E\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-14",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u770B\u89C1\u81EA\u5DF1\u6B63\u5728\u62C5\u5FC3\u2014\u2014\u770B\u89C1\uFF0C\u5C31\u5DF2\u7ECF\u5728\u56DE\u5230\u5F53\u4E0B\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-15",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\uFF0C\u628A\u6CE8\u610F\u529B\u653E\u5728\u6B63\u5728\u505A\u7684\u8FD9\u4E00\u4EF6\u4E8B\u4E0A\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-16",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u8EAB\u4F53\u54EA\u91CC\u7D27\u7740\uFF1F\u5148\u770B\u89C1\u5B83\uFF0C\u518D\u5141\u8BB8\u5B83\u677E\u4E00\u70B9\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-17",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u4E0D\u5FC5\u60F3\u6E05\u695A\u6240\u6709\u4E8B\uFF0C\u624D\u914D\u62E5\u6709\u8FD9\u4E00\u523B\u7684\u5E73\u9759\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-18",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u770B\u89C1\u4F60\u4E86\u3002\u6211\u5141\u8BB8\u8FD9\u4E9B\u53D1\u751F\uFF0C\u4E5F\u7ED9\u4F60\u652F\u6301\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-19",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u9519\u8FC7\u4E86\u4E00\u4E2A\u7761\u7720\u7A97\u53E3\uFF0C\u8FD8\u6709\u4E0B\u4E00\u4E2A 90 \u5206\u949F\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-20",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u56F0\u610F\u6765\u7684\u65F6\u5019\uFF0C\u6211\u5C31\u53BB\u63A5\u4F4F\u5B83\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-21",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u770B\u5468\u5E73\u5747\uFF0C\u4E0D\u7EA0\u7ED3\u67D0\u4E00\u665A\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-22",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4E0D\u8981\u4E00\u4E0B\u5B50\u53D8\u597D\uFF0C\u6211\u4EEC\u5148\u5B66\u4F1A\u7A33\u5B9A\u4E0B\u6765\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B\uFF5C\u7B2C\u4E00\u671F\u7761\u7720\u966A\u4F34\u8425\u8D44\u6599\u5305"
  },
  {
    id: "kernel-morning-23",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u5148\u56FA\u5B9A\u8D77\u5E8A\u65F6\u95F4\uFF0C\u518D\u8BA9\u8EAB\u4F53\u6162\u6162\u627E\u5230\u8282\u5F8B\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-24",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u7761\u524D\u534A\u5C0F\u65F6\u653E\u4E0B\u624B\u673A\uFF0C\u662F\u7ED9\u4ECA\u665A\u7559\u4E00\u76CF\u6697\u4E0B\u6765\u7684\u706F\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-25",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u7761\u591A\u7761\u5C11\uFF0C\u90FD\u4ECE\u63A5\u7EB3\u5F00\u59CB\u8C03\u6574\uFF1B\u4E0D\u8FFD\u6C42\u4E00\u6B65\u5230\u4F4D\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-26",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u9192\u6765\u540E\u7684\u7B2C\u4E00\u4E2A 90 \u5206\u949F\uFF0C\u7559\u7ED9\u91CD\u8981\u4E14\u4E0D\u7D27\u6025\u7684\u4E8B\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-27",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u767D\u5929\u56F0\u4E86\uFF0C\u4E5F\u53EF\u4EE5\u5B89\u5FC3\u4F11\u606F\u4E00\u4F1A\u513F\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-28",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u65E5\u51FA\u800C\u4F5C\uFF0C\u65E5\u843D\u800C\u606F\uFF1B\u6211\u6162\u6162\u627E\u56DE\u81EA\u5DF1\u7684\u8282\u5F8B\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-29",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\u9192\u6765\uFF0C\u5148\u5BF9\u81EA\u5DF1\u8BF4\u4E00\u58F0\uFF1A\u8F9B\u82E6\u4E86\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-30",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u65E9\u8D77\u7684\u9EC4\u91D1\u4E00\u5C0F\u65F6\uFF0C\u7559\u7ED9\u771F\u6B63\u60F3\u53BB\u505A\u7684\u4E8B\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-31",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\u5148\u628A\u6700\u91CD\u8981\u7684\u4E00\u4EF6\u4E8B\uFF0C\u653E\u8FDB\u9EC4\u91D1\u4E00\u5C0F\u65F6\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-32",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\u6709\u4E09\u4EF6\u503C\u5F97\u611F\u8C22\u7684\u5C0F\u4E8B\uFF0C\u54EA\u6015\u90FD\u5F88\u5C0F\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-33",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4ECA\u5929\u6211\u505A\u6210\u7684\u90A3\u4E00\u70B9\uFF0C\u4E5F\u503C\u5F97\u5199\u8FDB\u6210\u529F\u65E5\u8BB0\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-34",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u4E0D\u7528\u7B49\u5230\u53D8\u597D\uFF0C\u624D\u914D\u8BB0\u4E0B\u81EA\u5DF1\u7684\u8FDB\u6B65\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-35",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u4E5F\u8C22\u8C22\u4ECA\u5929\u52AA\u529B\u6491\u8FC7\u6765\u7684\u81EA\u5DF1\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-36",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4E09\u5206\u949F\uFF0C\u5199\u4E0B\u6211\u60F3\u53BB\u7684\u672A\u6765\uFF0C\u7136\u540E\u505A\u4ECA\u5929\u80FD\u505A\u7684\u4E00\u6B65\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-37",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u60F3\u6210\u4E3A\u7684\u6837\u5B50\uFF0C\u85CF\u5728\u4ECA\u5929\u8FD9\u4E00\u5C0F\u6B65\u91CC\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-38",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u6211\u5141\u8BB8\u81EA\u5DF1\u5411\u5F80\u66F4\u597D\u7684\u751F\u6D3B\uFF0C\u4E5F\u5141\u8BB8\u5B83\u6162\u6162\u6765\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-39",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u5148\u8C03\u9891\uFF0C\u518D\u505A\u4E8B\uFF1A\u505A\u4E4B\u524D\uFF0C\u5148\u6DF1\u547C\u5438\u4E09\u6B21\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  },
  {
    id: "kernel-morning-40",
    kind: "awareness",
    collection: "original",
    morning: true,
    text: "\u4F4E\u8C37\u662F\u6B64\u523B\u7684\u4F4D\u7F6E\uFF0C\u4E0D\u662F\u6211\u4E00\u751F\u7684\u6837\u5B50\u3002",
    source: "\u7761\u7720\u7597\u6108\u539F\u521B"
  }
]);
var MORNING_QUOTES = Object.freeze(QUOTES.filter((quote) => quote.morning === true));
var AFTER_SAVE_QUOTES = Object.freeze(MORNING_QUOTES.filter((quote) => quoteCollection(quote) !== "frequency"));
var DAILY_TUNING_LINES = Object.freeze([
  "\u4ECA\u5929\uFF0C\u6211\u5148\u628A\u6CE8\u610F\u529B\u8C03\u5230\u81EA\u5DF1\u60F3\u53BB\u7684\u65B9\u5411\u3002",
  "\u6211\u60F3\u8981\u7684\u9891\u7387\uFF0C\u4E0D\u5FC5\u7B49\u51C6\u5907\u597D\u4E86\u624D\u5F00\u59CB\u3002",
  "\u628A\u6CE8\u610F\u529B\u6536\u56DE\u4ECA\u5929\uFF0C\u6211\u8981\u7684\u7B54\u6848\u6B63\u5728\u8DEF\u4E0A\u3002",
  "\u5148\u628A\u81EA\u5DF1\u8C03\u5230\u559C\u6B22\u7684\u9891\u9053\uFF0C\u518D\u8FCE\u63A5\u4ECA\u5929\u3002",
  "\u4ECA\u5929\u7684\u597D\u8FD0\uFF0C\u4ECE\u6211\u613F\u610F\u76F8\u4FE1\u7684\u90A3\u4E00\u523B\u5F00\u59CB\u3002",
  "\u6211\u4E0D\u7B49\u72B6\u6001\u53D8\u597D\uFF0C\u6211\u5148\u53D1\u51FA\u597D\u72B6\u6001\u7684\u9891\u7387\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u9009\u62E9\u8BA9\u81EA\u5DF1\u53D1\u5149\uFF0C\u4E5F\u5141\u8BB8\u522B\u4EBA\u770B\u89C1\u3002",
  "\u628A\u5FC3\u8C03\u5230\u70ED\u7231\u4E0A\uFF0C\u4ECA\u5929\u4F1A\u9047\u89C1\u540C\u9891\u7684\u4EBA\u548C\u4E8B\u3002",
  "\u6211\u503C\u5F97\u7684\u90A3\u4E9B\u597D\u4E8B\uFF0C\u6B63\u5728\u5411\u6211\u7684\u9891\u7387\u9760\u8FD1\u3002",
  "\u6B64\u523B\u7684\u6211\uFF0C\u5C31\u5DF2\u7ECF\u8DB3\u591F\u5F00\u542F\u95EA\u95EA\u53D1\u5149\u7684\u4E00\u5929\u3002",
  "\u6211\u505A\u56DE\u81EA\u5DF1\uFF0C\u4E16\u754C\u4F1A\u4E3A\u8FD9\u4E2A\u9891\u7387\u8BA9\u8DEF\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u613F\u610F\u628A\u65F6\u95F4\u7528\u5728\u8BA9\u6211\u773C\u775B\u53D1\u4EAE\u7684\u4E8B\u60C5\u4E0A\u3002",
  "\u6211\u60F3\u9047\u89C1\u600E\u6837\u7684\u4E16\u754C\uFF0C\u5C31\u5148\u628A\u81EA\u5DF1\u6D3B\u6210\u90A3\u9053\u98CE\u666F\u3002",
  "\u4ECA\u5929\u7684\u6211\uFF0C\u4E0D\u8FFD\u7740\u597D\u8FD0\u8DD1\uFF0C\u6211\u8BA9\u81EA\u5DF1\u6210\u4E3A\u597D\u78C1\u573A\u3002",
  "\u8BA9\u597D\u4E8B\u4E0D\u6309\u6211\u7684\u65F6\u95F4\u8868\uFF0C\u5374\u6309\u6211\u7684\u5FC3\u610F\u62B5\u8FBE\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u628A\u80FD\u91CF\u653E\u5728\u53EF\u80FD\u6027\u4E0A\uFF0C\u800C\u4E0D\u662F\u62C5\u5FC3\u4E0A\u3002",
  "\u6211\u8F7B\u8F7B\u4E00\u8F6C\u5FF5\uFF0C\u4ECA\u5929\u5C31\u6709\u4E86\u65B0\u7684\u65B9\u5411\u3002",
  "\u6211\u4E0D\u662F\u5728\u7B49\u7075\u611F\uFF0C\u6211\u6B63\u6D3B\u6210\u7075\u611F\u672C\u8EAB\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u5141\u8BB8\u81EA\u5DF1\u5FEB\u4E50\uFF0C\u4E5F\u5141\u8BB8\u5FEB\u4E50\u4E0D\u8BF7\u81EA\u6765\u3002",
  "\u6211\u9009\u62E9\u770B\u89C1\u4E30\u76DB\uFF0C\u4E8E\u662F\u4E30\u76DB\u5F00\u59CB\u5411\u6211\u663E\u5F62\u3002",
  "\u628A\u559C\u6B22\u7684\u4E00\u5929\uFF0C\u4ECE\u5FC3\u91CC\u5148\u8FC7\u8D77\u6765\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u8981\u628A\u6700\u597D\u5947\u7684\u90A3\u9897\u5FC3\uFF0C\u5E26\u5230\u6BCF\u4E00\u4EF6\u4E8B\u91CC\u3002",
  "\u6211\u8D8A\u6E05\u695A\u81EA\u5DF1\u8981\u4EC0\u4E48\uFF0C\u4ECA\u5929\u5C31\u8D8A\u613F\u610F\u4E3A\u6211\u5F00\u95E8\u3002",
  "\u6211\u4E0D\u9700\u8981\u8BA8\u597D\u4E16\u754C\uFF0C\u6211\u53EA\u9700\u8981\u628A\u81EA\u5DF1\u7684\u9891\u7387\u8C03\u51C6\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u9009\u62E9\u5168\u5FC3\u6295\u5165\uFF0C\u4E0D\u7740\u6025\uFF0C\u4F46\u4E00\u76F4\u5411\u524D\u3002",
  "\u6211\u5148\u70B9\u4EAE\u81EA\u5DF1\uFF0C\u518D\u8BA9\u4ECA\u5929\u770B\u89C1\u6211\u3002",
  "\u6211\u7684\u4E0B\u4E00\u4E2A\u597D\u6D88\u606F\uFF0C\u6B63\u5728\u548C\u6211\u5BF9\u9891\u3002",
  "\u4ECA\u5929\uFF0C\u6211\u613F\u610F\u4E3A\u70ED\u7231\u7559\u51FA\u4F4D\u7F6E\uFF0C\u70ED\u7231\u5C31\u4F1A\u56DE\u5E94\u6211\u3002",
  "\u6211\u628A\u76F8\u4FE1\u653E\u5728\u524D\u9762\uFF0C\u628A\u987E\u8651\u8F7B\u8F7B\u653E\u597D\u3002",
  "\u6211\u6B64\u523B\u7684\u9009\u62E9\uFF0C\u6B63\u5728\u4E3A\u4ECA\u5929\u5199\u51FA\u65B0\u7684\u5267\u672C\u3002"
]);
function dailyTuningLine(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date ?? ""));
  if (!match) return DAILY_TUNING_LINES[0];
  const [, year, month, day] = match;
  const stamp = Date.UTC(Number(year), Number(month) - 1, Number(day));
  const canonical = new Date(stamp).toISOString().slice(0, 10);
  if (canonical !== date) return DAILY_TUNING_LINES[0];
  const dayNumber2 = Math.floor(stamp / 864e5);
  return DAILY_TUNING_LINES[(dayNumber2 % DAILY_TUNING_LINES.length + DAILY_TUNING_LINES.length) % DAILY_TUNING_LINES.length];
}
function quoteById(id) {
  return QUOTES.find((quote) => quote.id === id) ?? null;
}
function quoteSourceLabel(quote) {
  let label = String(quote?.source ?? "").split("\uFF5C")[0].trim();
  for (; ; ) {
    const next = label.replace(/\s*（[^（）]*）\s*$/u, "").trim();
    if (next === label) break;
    label = next;
  }
  const book = label.match(/^(.*?《[^》]+》)/u);
  if (book) return book[1].trim();
  return label.replace(/\s*(?:(?:19|20)\d{2}\s*年?\s*)?(?:分享|演讲|开示|访谈|讲座|晨起偈)$/u, "").trim();
}
function quoteCollection(quote) {
  if (quote?.collection) return quote.collection;
  if (typeof quote?.source === "string" && quote.source.includes("\u539F\u521B")) return "original";
  return "classic";
}
function pickQuote(quotesByDate, random = Math.random) {
  const used = new Set(Object.values(quotesByDate || {}));
  const unused = AFTER_SAVE_QUOTES.filter((quote) => !used.has(quote.id));
  const pool = unused.length > 0 ? unused : AFTER_SAVE_QUOTES;
  const index = Math.max(0, Math.min(pool.length - 1, Math.floor(random() * pool.length)));
  return pool[index];
}

// src/analysis.js
var ANALYSIS_ENDPOINT = "/sleep-healing/analysis";
var ANALYSIS_VERSION = 1;
var ANALYSIS_MIN_RECORD_DAYS = 1;
var ANALYSIS_LIMITS = Object.freeze({
  seen: 240,
  observation: 1400,
  suggestion: 600,
  closing: 240
});
var STATE_LABELS = Object.freeze({
  energized: "\u7CBE\u529B\u5145\u6C9B",
  steady: "\u5E73\u7A33",
  tired: "\u6709\u4E9B\u75B2\u60EB",
  foggy: "\u660F\u6C89",
  tense: "\u7D27\u7EF7",
  low: "\u4F4E\u843D"
});
var FACTOR_LABELS = Object.freeze({
  caffeine: "\u5496\u5561\u56E0\uFF08\u4E0B\u5348\u6216\u665A\u4E0A\uFF09",
  alcohol: "\u9152\u7CBE",
  lateMeal: "\u7761\u524D\u5403\u5F97\u592A\u9971\u6216\u592A\u665A",
  screens: "\u7761\u524D\u5C4F\u5E55\u6216\u5F3A\u5149",
  hardExercise: "\u7761\u524D\u5267\u70C8\u8FD0\u52A8",
  stress: "\u538B\u529B\u6216\u53CD\u590D\u601D\u8651",
  nap: "\u767D\u5929\u5C0F\u7761",
  regularRoutine: "\u89C4\u5F8B\u4F5C\u606F",
  reading: "\u7761\u524D\u9605\u8BFB",
  windDown: "\u653E\u677E\u7EC3\u4E60\uFF08\u547C\u5438\u3001\u51A5\u60F3\u7B49\uFF09",
  calmRoom: "\u5B89\u9759\u3001\u660F\u6697\u7684\u73AF\u5883",
  daylight: "\u767D\u5929\u6237\u5916\u5149\u7167"
});
function normalizeAnalysisLanguage(locale) {
  return String(locale ?? "").toLowerCase().startsWith("en") ? "en" : "zh";
}
function round(value, digits = 2) {
  if (value === null || value === void 0 || !Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}
function stringHash(value) {
  const text = String(value ?? "");
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}
function analysisKey(kind, start) {
  return `${kind}:${start}`;
}
function analysisFingerprint(payload) {
  const text = JSON.stringify(payload);
  return `${stringHash(text)}-${text.length}`;
}
function analysisEntryFresh(entry, fingerprint) {
  return Boolean(
    entry && fingerprint && entry.version === ANALYSIS_VERSION && entry.fingerprint === fingerprint && typeof entry.seen === "string" && entry.seen.trim().length > 0 && typeof entry.observation === "string" && entry.observation.trim().length > 0 && typeof entry.suggestion === "string" && entry.suggestion.trim().length > 0 && typeof entry.closing === "string" && entry.closing.trim().length > 0
  );
}
function factorText(key) {
  if (typeof key !== "string") return "";
  if (key.startsWith(CUSTOM_FACTOR_PREFIX)) return key.slice(CUSTOM_FACTOR_PREFIX.length);
  return FACTOR_LABELS[key] ?? key;
}
function statsForAnalysis(stats) {
  return {
    recordDays: stats.recordDays,
    cycleDays: stats.cycleDays,
    totalMinutes: stats.totalMinutes,
    totalCycles: round(stats.totalCycles),
    averageCycles: round(stats.averageCycles),
    targetCycles: stats.target,
    gapCycles: round(stats.gap),
    surplusCycles: round(stats.surplus),
    met: stats.met,
    ratio: round(stats.ratio, 3),
    progressPercent: round(stats.progressPercent, 1)
  };
}
function factorObservation(records) {
  const analysis = analyzeFactors(records);
  return {
    totalNights: analysis.totalNights,
    hasEnoughNights: analysis.hasEnoughNights,
    thresholds: analysis.thresholds,
    items: analysis.items.map((item) => ({
      factor: factorText(item.key),
      withN: item.withN,
      withoutN: item.withoutN,
      withAvgCycles: round(item.withAvg),
      withoutAvgCycles: round(item.withoutAvg),
      diffCycles: round(item.diff),
      sufficient: item.sufficient,
      status: item.status
    })).sort((left, right) => right.withN - left.withN)
  };
}
function recordForAnalysis(state, record) {
  const cycles = cycleOf(record);
  const quote = quoteById(state.quotes?.[record.date] ?? "");
  return {
    date: record.date,
    bedtime: record.bedtime,
    waketime: record.waketime,
    sleepMinutes: Number.isFinite(record.sleepMinutes) ? record.sleepMinutes : null,
    sleepCycles: round(cycles),
    feeling: STATE_LABELS[record.state] ?? record.state ?? "",
    factors: (Array.isArray(record.factors) ? record.factors : []).map(factorText),
    sleepLog: record.sleepLog ?? "",
    dreamLog: record.dreamLog ?? "",
    awareness: record.note ?? "",
    successDiary: record.successLog ?? "",
    gratitudeDiary: record.gratitudeLog ?? "",
    afterSaveQuote: quote?.text ?? "",
    tuneInLine: dailyTuningLine(record.date)
  };
}
function buildAnalysisPayload(state, kind, start, locale = "zh-CN") {
  const language = normalizeAnalysisLanguage(locale);
  if (kind === "week") {
    const week = weekSummary(state, start);
    if (!week || week.weekStart !== start) return null;
    const review = state.reviews?.[weekReviewKey(start)];
    return {
      analysisVersion: ANALYSIS_VERSION,
      kind: "week",
      language,
      period: {
        start: week.weekStart,
        end: week.weekEnd,
        weekNumber: week.weekNumber
      },
      stats: statsForAnalysis(week.stats),
      factorObservation: factorObservation(week.records),
      records: week.records.map((record) => recordForAnalysis(state, record)),
      weeklyReview: review?.note ?? ""
    };
  }
  if (kind === "stage") {
    const stage = stageSummary(state, start);
    if (!stage || stage.start !== start) return null;
    const review = state.reviews?.[stageReviewKey(start)];
    return {
      analysisVersion: ANALYSIS_VERSION,
      kind: "stage",
      language,
      period: {
        start: stage.start,
        end: stage.end,
        weekStarts: stage.weeks.map((week) => week.weekStart)
      },
      stats: statsForAnalysis(stage.stats),
      factorObservation: factorObservation(stage.records),
      weeks: stage.weeks.map((week, index) => {
        const weekReview = state.reviews?.[weekReviewKey(week.weekStart)];
        return {
          label: `\u7B2C ${index + 1} \u5468`,
          weekStart: week.weekStart,
          weekEnd: week.weekEnd,
          recordDays: week.recordDays,
          cycleDays: week.cycleDays,
          totalCycles: round(week.totalCycles),
          hasRecord: week.hasRecord,
          reviewed: week.reviewed,
          weeklyReview: weekReview?.note ?? ""
        };
      }),
      records: stage.records.map((record) => recordForAnalysis(state, record)),
      stageReview: review?.note ?? ""
    };
  }
  return null;
}
function buildAnalysisRequestState(state, kind, start) {
  if (!state || kind !== "week" && kind !== "stage") return null;
  const period = kind === "week" ? weekSummary(state, start) : stageSummary(state, start);
  if (!period) return null;
  const records = {};
  const quotes = {};
  for (const record of period.records) {
    records[record.date] = record;
    if (state.quotes?.[record.date]) quotes[record.date] = state.quotes[record.date];
  }
  const reviews = {};
  if (kind === "week") {
    const review = state.reviews?.[weekReviewKey(start)];
    if (review) reviews[weekReviewKey(start)] = review;
  } else {
    const review = state.reviews?.[stageReviewKey(start)];
    if (review) reviews[stageReviewKey(start)] = review;
    for (const week of period.weeks) {
      const weekly = state.reviews?.[weekReviewKey(week.weekStart)];
      if (weekly) reviews[weekReviewKey(week.weekStart)] = weekly;
    }
  }
  return {
    version: state.version,
    records,
    reviews,
    quotes,
    ai: { enabled: true, consentedAt: state.ai?.consentedAt || 1 },
    analyses: {}
  };
}
function analysisEligible(state, kind, start) {
  if (!state || kind !== "week" && kind !== "stage") return false;
  if (kind === "week") {
    const week = weekSummary(state, start);
    return Boolean(week) && week.stats.recordDays >= ANALYSIS_MIN_RECORD_DAYS;
  }
  const stage = stageSummary(state, start);
  return Boolean(stage) && stageReportReady(stage);
}

// src/quickFill.js
var CN = "[\u96F6\u3007\u25CB\u4E00\u4E8C\u4E24\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341]+";
var CN_DIGITS = {
  "\u96F6": 0,
  "\u3007": 0,
  "\u25CB": 0,
  "\u4E00": 1,
  "\u4E8C": 2,
  "\u4E24": 2,
  "\u4E09": 3,
  "\u56DB": 4,
  "\u4E94": 5,
  "\u516D": 6,
  "\u4E03": 7,
  "\u516B": 8,
  "\u4E5D": 9
};
var DIARY_KEYS = ["sleepLog", "dreamLog", "successLog", "gratitudeLog", "note"];
var DREAM_SENTENCE_PATTERNS = [
  /梦(?:见|到|里|中|境)/,
  /做(?:了|过)?(?:一?个|什么)?梦/,
  /(?:噩梦|恶梦|美梦)/,
  /(?:没有?|不怎么|很少|不记得|不太记得).{0,4}梦/,
  /\b(?:dream|dreamt|dreamed|nightmare)\b/i
];
var SECTION_ALIASES = [
  ["sleepData", ["\u7761\u7720\u6570\u636E", "\u7761\u7720\u6570\u636E\u8BB0\u5F55", "\u7761\u7720\u60C5\u51B5", "\u7761\u7720\u4FE1\u606F", "sleep data", "sleep summary"]],
  ["sleepLog", ["\u7761\u7720\u8BB0\u5F55", "\u7761\u7720\u65E5\u8BB0", "\u7761\u7720\u60C5\u51B5\u8BB0\u5F55", "sleep notes", "sleep note", "sleep log"]],
  ["dreamLog", ["\u68A6\u5883\u8BB0\u5F55", "\u68A6\u5883\u65E5\u8BB0", "\u68A6\u7684\u8BB0\u5F55", "dream notes", "dream note", "dream log"]],
  ["successLog", ["\u6210\u529F\u65E5\u8BB0", "\u6210\u529F\u8BB0\u5F55", "\u4ECA\u65E5\u6210\u529F", "\u6210\u529F\u5C0F\u4E8B", "success diary", "success log"]],
  ["gratitudeLog", ["\u611F\u6069\u65E5\u8BB0", "\u611F\u6069\u8BB0\u5F55", "\u4ECA\u65E5\u611F\u6069", "\u611F\u8C22\u65E5\u8BB0", "gratitude diary", "gratitude log"]],
  ["note", ["\u5F53\u4E0B\u89C9\u5BDF", "\u6B64\u523B\u89C9\u5BDF", "\u6B64\u65F6\u89C9\u5BDF", "\u5F53\u4E0B\u5BDF\u89C9", "\u6B64\u523B\u5BDF\u89C9", "\u6B64\u65F6\u5BDF\u89C9", "\u5F53\u4E0B\u611F\u89C9", "\u6B64\u523B\u611F\u89C9", "\u6B64\u65F6\u611F\u89C9", "\u5F53\u4E0B\u611F\u53D7", "\u6B64\u523B\u611F\u53D7", "\u6B64\u65F6\u611F\u53D7", "\u5F53\u4E0B\u4F53\u4F1A", "\u6B64\u523B\u4F53\u4F1A", "\u5F53\u4E0B\u60F3\u6CD5", "\u6B64\u523B\u60F3\u6CD5", "\u5F53\u4E0B\u8BB0\u5F55", "\u6B64\u523B\u8BB0\u5F55", "present awareness", "reflection"]]
];
var ALL_ALIASES = SECTION_ALIASES.flatMap(([key, aliases]) => aliases.map((alias) => ({ key, alias }))).sort((a, b) => b.alias.length - a.alias.length);
var FACTOR_MATCHERS = [
  { id: "caffeine", words: ["\u5496\u5561\u56E0", "\u5496\u5561", "\u62FF\u94C1", "\u7F8E\u5F0F", "\u6D53\u8336", "\u5976\u8336", "\u80FD\u91CF\u996E\u6599", "\u529F\u80FD\u6027\u996E\u6599"] },
  { id: "alcohol", words: ["\u559D\u9152", "\u996E\u9152", "\u9152\u7CBE", "\u5564\u9152", "\u7EA2\u9152", "\u767D\u9152", "\u9E21\u5C3E\u9152", "\u5A01\u58EB\u5FCC", "\u4F0F\u7279\u52A0", "\u7C73\u9152", "\u6885\u5B50\u9152"] },
  { id: "lateMeal", words: ["\u5BB5\u591C", "\u591C\u5BB5", "\u5403\u5F97\u592A\u9971", "\u5403\u592A\u9971", "\u5403\u5F97\u5F88\u9971", "\u5403\u5F97\u8FC7\u9971", "\u5403\u6491", "\u7761\u524D\u5403\u4E1C\u897F", "\u665A\u996D\u592A\u665A", "\u665A\u996D\u5403\u5F97\u592A\u665A"] },
  {
    id: "screens",
    words: ["\u5237\u624B\u673A", "\u73A9\u624B\u673A", "\u770B\u624B\u673A", "\u5237\u89C6\u9891", "\u5237\u77ED\u89C6\u9891", "\u8FFD\u5267", "\u6253\u6E38\u620F", "\u73A9\u6E38\u620F", "\u770B\u5C4F\u5E55", "\u5F3A\u5149", "\u5C4F\u5E55"],
    patterns: [
      /刷[^。\n]{0,5}手机/,
      /玩[^。\n]{0,5}手机/,
      /看[^。\n]{0,5}手机/,
      /刷[^。\n]{0,5}(?:视频|短视频)/,
      /玩[^。\n]{0,5}游戏/
    ]
  },
  { id: "hardExercise", words: ["\u5267\u70C8\u8FD0\u52A8", "\u9AD8\u5F3A\u5EA6\u8FD0\u52A8", "\u64B8\u94C1", "\u529B\u91CF\u8BAD\u7EC3", "HIIT", "\u591C\u8DD1", "\u7761\u524D\u8DD1\u6B65", "\u7761\u524D\u5065\u8EAB"] },
  { id: "stress", words: ["\u538B\u529B\u5927", "\u538B\u529B\u5F88\u5927", "\u6709\u538B\u529B", "\u7126\u8651", "\u60F3\u592A\u591A", "\u80E1\u601D\u4E71\u60F3", "\u53CD\u590D\u601D\u8651", "\u5FC3\u4E8B", "\u5FC3\u70E6", "\u7D27\u5F20"] },
  { id: "nap", words: ["\u5348\u7761", "\u5348\u4F11", "\u5348\u89C9", "\u5C0F\u7761", "\u6253\u76F9", "\u6253\u778C\u7761", "\u767D\u5929\u7761"] },
  { id: "regularRoutine", words: ["\u89C4\u5F8B\u4F5C\u606F", "\u4F5C\u606F\u89C4\u5F8B", "\u5B9A\u65F6\u7761", "\u6309\u65F6\u7761", "\u6309\u65F6\u7761\u89C9", "\u56FA\u5B9A\u65F6\u95F4\u7761"] },
  { id: "reading", words: ["\u7761\u524D\u9605\u8BFB"], patterns: [/睡前[^。\n]{0,8}(?:看书|读书|阅读|翻书)/] },
  { id: "windDown", words: ["\u653E\u677E\u7EC3\u4E60", "\u547C\u5438\u7EC3\u4E60", "\u6DF1\u547C\u5438", "\u51A5\u60F3", "\u6B63\u5FF5", "\u62C9\u4F38", "\u6CE1\u811A", "\u745C\u4F3D", "\u542C\u8F7B\u97F3\u4E50"] },
  { id: "calmRoom", words: ["\u73AF\u5883\u5B89\u9759", "\u5F88\u5B89\u9759", "\u5B89\u9759", "\u660F\u6697", "\u906E\u5149", "\u9694\u97F3", "\u9ED1\u6697", "\u623F\u95F4\u5F88\u9ED1"] },
  { id: "daylight", words: ["\u6652\u592A\u9633", "\u767D\u5929\u6237\u5916", "\u6237\u5916\u6D3B\u52A8", "\u767D\u5929\u51FA\u95E8", "\u65E5\u7167", "\u9633\u5149"] }
];
var STATE_MATCHERS = [
  ["energized", ["\u7CBE\u529B\u5145\u6C9B", "\u7CBE\u795E\u9971\u6EE1", "\u7CBE\u529B\u5F88\u597D", "\u7CBE\u529B\u4E0D\u9519", "\u5143\u6C14\u6EE1\u6EE1", "\u795E\u6E05\u6C14\u723D", "\u5145\u6EE1\u6D3B\u529B", "\u72B6\u6001\u5F88\u597D", "\u72B6\u6001\u4E0D\u9519", "\u7761\u5F97\u5F88\u597D", "\u7761\u5F97\u4E0D\u9519", "\u4F11\u606F\u597D\u4E86", "\u4F11\u606F\u5F97\u5F88\u597D", "\u6062\u590D\u5F97\u4E0D\u9519", "\u795E\u91C7\u5955\u5955"]],
  ["steady", ["\u5E73\u7A33", "\u5E73\u9759", "\u653E\u677E", "\u72B6\u6001\u8FD8\u597D", "\u72B6\u6001\u4E00\u822C", "\u8FD8\u53EF\u4EE5", "\u633A\u597D", "\u6B63\u5E38", "\u8E0F\u5B9E", "\u81EA\u5728"]],
  ["tired", ["\u6709\u4E9B\u75B2\u60EB", "\u5F88\u75B2\u60EB", "\u75B2\u60EB", "\u6709\u70B9\u7D2F", "\u5F88\u7D2F", "\u597D\u7D2F", "\u7D2F\u4E86", "\u72AF\u56F0", "\u56F0\u5026", "\u6CA1\u7CBE\u795E", "\u6CA1\u6709\u7CBE\u795E", "\u4E4F\u529B", "\u63D0\u4E0D\u8D77\u52B2"]],
  ["foggy", ["\u660F\u6C89", "\u660F\u660F\u6C89\u6C89", "\u8111\u5B50\u53D1\u6C89", "\u8111\u96FE", "\u8FF7\u8FF7\u7CCA\u7CCA", "\u660F\u660F\u6B32\u7761", "\u5934\u660F", "\u8111\u5B50\u4E0D\u6E05"]],
  ["tense", ["\u7D27\u7EF7", "\u7D27\u5F20", "\u7126\u8651", "\u538B\u529B\u5927", "\u538B\u529B\u5F88\u5927", "\u4E0D\u5B89", "\u5FD0\u5FD1", "\u5FC3\u70E6"]],
  ["low", ["\u4F4E\u843D", "\u6CAE\u4E27", "\u96BE\u8FC7", "\u5FC3\u60C5\u4E0D\u597D", "\u4F24\u5FC3", "\u5931\u843D"]]
];
function cnToInt(text) {
  if (!text) return NaN;
  if (/^\d+$/.test(text)) return Number(text);
  let total = 0;
  let current = 0;
  for (const ch of text) {
    if (ch === "\u5341") {
      total += (current || 1) * 10;
      current = 0;
    } else if (Object.prototype.hasOwnProperty.call(CN_DIGITS, ch)) {
      current = CN_DIGITS[ch];
    } else {
      return NaN;
    }
  }
  return total + current;
}
function pad22(value) {
  return String(value).padStart(2, "0");
}
function normalizeForParsing(text) {
  let s = text.replace(/\r\n?/g, "\n");
  s = s.replace(/[０-９]/g, (ch) => String.fromCharCode(ch.codePointAt(0) - 65248));
  s = s.replace(/：/g, ":");
  s = s.replace(new RegExp(`(${CN})\\s*\u70B9\\s*\u534A`, "g"), (match, hour) => {
    const h = cnToInt(hour);
    return Number.isFinite(h) ? `${h}:30` : match;
  });
  s = s.replace(new RegExp(`(${CN})\\s*\u70B9\\s*(?:\u4E00\u523B)`, "g"), (match, hour) => {
    const h = cnToInt(hour);
    return Number.isFinite(h) ? `${h}:15` : match;
  });
  s = s.replace(new RegExp(`(${CN})\\s*\u70B9\\s*(?:\u4E09\u523B)`, "g"), (match, hour) => {
    const h = cnToInt(hour);
    return Number.isFinite(h) ? `${h}:45` : match;
  });
  s = s.replace(new RegExp(`(${CN})\\s*\u70B9\\s*(${CN})\\s*\u5206?`, "g"), (match, hour, minute) => {
    const h = cnToInt(hour);
    const m = cnToInt(minute);
    return Number.isFinite(h) && Number.isFinite(m) && m < 60 ? `${h}:${pad22(m)}` : match;
  });
  s = s.replace(new RegExp(`(${CN})\\s*\u70B9`, "g"), (match, hour) => {
    const h = cnToInt(hour);
    return Number.isFinite(h) ? `${h}:00` : match;
  });
  s = s.replace(/(\d{1,2})\s*[点时]\s*(\d{1,2})\s*分?/g, (match, hour, minute) => {
    const h = Number(hour);
    const m = Number(minute);
    return h <= 23 && m < 60 ? `${h}:${pad22(m)}` : match;
  });
  s = s.replace(/(\d{1,2})\s*[点时]\s*半/g, (match, hour) => {
    const h = Number(hour);
    return h <= 23 ? `${h}:30` : match;
  });
  s = s.replace(/(\d{1,2})\s*[点时]\s*整?/g, (match, hour) => {
    const h = Number(hour);
    return h <= 23 ? `${h}:00` : match;
  });
  s = s.replace(/(\d{1,2})\s*:\s*(\d{1,2})/g, (match, hour, minute) => {
    const h = Number(hour);
    const m = Number(minute);
    return h <= 23 && m < 60 ? `${h}:${pad22(m)}` : match;
  });
  s = s.replace(new RegExp(`\u534A\u4E2A\\s*(\u5C0F\u65F6|\u949F\u5934)`, "g"), "0.5\u4E2A$1");
  s = s.replace(new RegExp(`(${CN})\\s*\u4E2A\\s*\u534A\\s*(\u5C0F\u65F6|\u949F\u5934)`, "g"), (match, n, unit) => {
    const value = cnToInt(n);
    return Number.isFinite(value) ? `${value}\u4E2A\u534A${unit}` : match;
  });
  s = s.replace(new RegExp(`(${CN})\\s*\u4E2A?\\s*(\u5C0F\u65F6|\u949F\u5934|\u5206\u949F|\u5468\u671F)`, "g"), (match, n, unit) => {
    const value = cnToInt(n);
    return Number.isFinite(value) ? `${value}${unit}` : match;
  });
  s = s.replace(new RegExp(`((?:\u7761\u7720)?\u5468\u671F(?:\u6570)?\\s*(?:\u662F|\u4E3A|\u6709|\u7EA6|\u5927\u7EA6|\u5927\u6982|:)?\\s*)(${CN})(?=\\s*\u4E2A?(?:\\s*\u5468\u671F|\\s*\u534A)?)`, "g"), (match, prefix, n) => {
    const value = cnToInt(n);
    return Number.isFinite(value) ? `${prefix}${value}` : match;
  });
  return s;
}
function cleanSectionText(text) {
  let value = String(text ?? "").replace(/\r\n?/g, "\n").trim();
  value = value.replace(/^[：:]\s*/, "").replace(/\s*】\s*$/, "").trim();
  return value;
}
function cleanPreamble(text) {
  let value = String(text ?? "").replace(/\r\n?/g, "\n").trim();
  value = value.replace(/^[【\[（(]\s*/, "").replace(/\s*[】\]）)]$/, "").trim();
  if (!value || !/[A-Za-z0-9\u4e00-\u9fff]/.test(value)) return "";
  return value;
}
function splitDreamSentences(text) {
  const parts = String(text ?? "").match(/[^。！？!?\n]+[。！？!?]*|\n/g) || [];
  const kept = [];
  const dream = [];
  for (const part of parts) {
    if (part === "\n") {
      kept.push(part);
    } else if (DREAM_SENTENCE_PATTERNS.some((pattern) => pattern.test(part))) {
      dream.push(part);
    } else {
      kept.push(part);
    }
  }
  return { sleep: kept.join("").trim(), dream: dream.join("").trim() };
}
function appendSection(sections, key, value) {
  if (!DIARY_KEYS.includes(key)) return;
  const clean = cleanSectionText(value);
  if (!clean) return;
  sections[key] = sections[key] ? `${sections[key]}
${clean}` : clean;
}
function findInlineHeadings(text) {
  const matches = [];
  const lowerText = text.toLowerCase();
  for (const { key, alias } of ALL_ALIASES) {
    const needle = alias.toLowerCase();
    let from = 0;
    while (from <= lowerText.length - needle.length) {
      const index = lowerText.indexOf(needle, from);
      if (index === -1) break;
      const before = text.slice(Math.max(0, index - 4), index);
      const atBoundary = index === 0 || /[\s。！？!?；;，,、:：>#*\-\]）)】]$/.test(before);
      if (atBoundary) {
        let start = index;
        const lineStart = text.lastIndexOf("\n", index - 1) + 1;
        const prefix = text.slice(lineStart, index);
        if (/^[ \t]*(?:(?:#{1,6}[ \t]+)|(?:[-*+•][ \t]+)|(?:\d+[ \t]*[.、．)）][ \t]*)|(?:[（(]\d+[)）][ \t]*))$/.test(prefix)) {
          start = lineStart;
        }
        matches.push({ key, start, end: index + alias.length });
      }
      from = index + needle.length;
    }
  }
  matches.sort((a, b) => a.start - b.start || b.end - a.end);
  const headings = [];
  for (const match of matches) {
    if (headings.length && match.start < headings[headings.length - 1].end) continue;
    headings.push(match);
  }
  return headings;
}
function splitByInlineHeadings(text) {
  const headings = findInlineHeadings(text);
  if (!headings.length) return null;
  const sections = {};
  const blocks = [];
  for (let i = 0; i < headings.length; i += 1) {
    const heading = headings[i];
    const next = headings[i + 1];
    let body = text.slice(heading.end, next ? next.start : text.length);
    for (; ; ) {
      const nextBody = body.replace(/^\s+/, "").replace(/^[:：\-—,，、.。;；!！?？…]+/, "").replace(/^的话\s*/, "");
      if (nextBody === body) break;
      body = nextBody;
    }
    const content = cleanSectionText(body);
    blocks.push({ key: heading.key, content });
    appendSection(sections, heading.key, content);
  }
  const preamble = cleanPreamble(text.slice(0, headings[0].start));
  const sleepData = blocks.filter((block) => block.key === "sleepData").map((block) => block.content).join("\n");
  const dataText = [preamble, sleepData].filter((part) => part.trim()).join("\n");
  return { sections, dataText, preamble };
}
function isNegatedAt(text, index, length) {
  const before = text.slice(Math.max(0, index - 10), index);
  const clause = before.split(/[。！？!?；;，,\n]/).pop() || "";
  if (/(?:并没有|没有|没|不|未|无|并非|不是|不太|不怎么|不够|并不)[^，。！？；;\n]{0,3}$/.test(clause)) return true;
  const after = text.slice(index + length, index + length + 3);
  return /^(?:没|没有|未)/.test(after);
}
function hasAffirmedWord(text, word) {
  let from = 0;
  while (from <= text.length - word.length) {
    const index = text.indexOf(word, from);
    if (index === -1) break;
    if (!isNegatedAt(text, index, word.length)) return true;
    from = index + word.length;
  }
  return false;
}
function hasAffirmedPattern(text, pattern) {
  const copy = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`);
  let match;
  while ((match = copy.exec(text)) !== null) {
    if (!/没有|没|不|未|无/.test(match[0]) && !isNegatedAt(text, match.index, match[0].length)) return true;
    if (match[0].length === 0) copy.lastIndex += 1;
  }
  return false;
}
function findFactors(text) {
  const found = [];
  for (const matcher of FACTOR_MATCHERS) {
    if (!FACTOR_IDS.includes(matcher.id)) continue;
    const hit = (matcher.words || []).some((word) => hasAffirmedWord(text, word)) || (matcher.patterns || []).some((pattern) => hasAffirmedPattern(text, pattern));
    if (hit) found.push(matcher.id);
  }
  return FACTOR_IDS.filter((id) => found.includes(id));
}
function findState(text) {
  let best = null;
  for (const stateId of STATE_IDS) {
    const words = STATE_MATCHERS.find(([id]) => id === stateId)?.[1] || [];
    let index = Infinity;
    for (const word of words) {
      let from = 0;
      while (from <= text.length - word.length) {
        const at = text.indexOf(word, from);
        if (at === -1) break;
        if (!isNegatedAt(text, at, word.length)) {
          index = Math.min(index, at);
          break;
        }
        from = at + word.length;
      }
    }
    if (index !== Infinity && (!best || index < best.index)) best = { state: stateId, index };
  }
  return best?.state;
}
var TIME = "(\\d{1,2}):([0-5]\\d)";
var MORNING = /(?:早上|早晨|上午|清晨|今早|今晨)/;
var EVENING = /(?:昨晚|昨夜|晚上|夜间|夜里|今晚|睡前)/;
var AFTERNOON = /(?:下午|傍晚|中午)/;
var EARLY = /凌晨/;
var DAY_PART = "(?:\u65E9\u4E0A|\u65E9\u6668|\u4E0A\u5348|\u6E05\u6668|\u4ECA\u65E9|\u4ECA\u6668|\u51CC\u6668|\u4E0B\u5348|\u508D\u665A|\u4E2D\u5348|\u665A\u4E0A|\u591C\u95F4|\u591C\u91CC|\u6628\u665A|\u6628\u591C|\u4ECA\u665A)";
var TIME_FILLER = "(?:\u5927\u6982|\u5927\u7EA6|\u5DEE\u4E0D\u591A|\u5E94\u8BE5|\u7EA6|\u53EF\u80FD|\u597D\u50CF)";
var TIME_PREFIX = `\\s*(?:\u662F|\u4E3A|\u5728|:)?\\s*(?:${TIME_FILLER})?\\s*(?:\u662F|\u4E3A|\u5728)?\\s*(?:${DAY_PART})?\\s*`;
function normalizeMeridiem(hour, minute, kind, before) {
  if (hour > 23 || minute > 59) return null;
  const clause = before.split(/[。！？!?；;\n]/).pop() || before;
  const lastClause = clause.split(/[，,]/).pop() || clause;
  if (EARLY.test(lastClause)) return hour === 12 ? 0 : hour;
  if (MORNING.test(lastClause)) return hour === 12 ? 0 : hour;
  if (AFTERNOON.test(lastClause)) return hour < 12 ? hour + 12 : hour;
  if (EVENING.test(lastClause)) {
    if (hour === 12) return 0;
    if (hour >= 6 && hour < 12) return hour + 12;
    return hour;
  }
  if (kind === "bedtime") {
    if (hour === 12) return 0;
    if (hour >= 6 && hour < 12) return hour + 12;
  }
  return hour;
}
function extractTime(text, kind) {
  const rules = kind === "bedtime" ? [
    new RegExp(`(?:\u5165\u7761\u65F6\u95F4|\u5165\u7761\u65F6\u523B|\u4E0A\u5E8A\u65F6\u95F4|\u4E0A\u5E8A\u65F6\u523B|\u7761\u89C9\u65F6\u95F4|\u7761\u89C9\u65F6\u523B|\u8EBA\u4E0B\u65F6\u95F4|\u8EBA\u4E0B\u65F6\u523B|\u5165\u7761|\u4E0A\u5E8A|\u8EBA\u4E0B|\u7761\u7740(?:\u65F6\u95F4|\u65F6\u523B)?)\\s*${TIME_PREFIX}${TIME}`),
    new RegExp(`${TIME}\\s*(?:\u5DE6\u53F3|\u524D\u540E|\u4E0A\u4E0B)?\\s*(?:\u5C31|\u624D|\u4FBF|\u5DF2\u7ECF)?\\s*(?:\u5165\u7761|\u4E0A\u5E8A|\u7761\u7740|\u7761\u89C9|\u7761)`)
  ] : [
    new RegExp(`(?:\u8D77\u5E8A\u65F6\u95F4|\u8D77\u5E8A\u65F6\u523B|\u9192\u6765\u65F6\u95F4|\u9192\u6765\u65F6\u523B|\u9192\u7684\u65F6\u95F4|\u8D77\u5E8A|\u9192\u6765|\u9192\u4E86|\u9192\u8FC7\u6765|\u9192)\\s*${TIME_PREFIX}${TIME}`),
    new RegExp(`${TIME}\\s*(?:\u5DE6\u53F3|\u524D\u540E|\u4E0A\u4E0B)?\\s*(?:\u5C31|\u624D|\u4FBF|\u5DF2\u7ECF)?\\s*(?:\u8D77\u5E8A|\u8D77\u6765|\u9192\u6765|\u9192\u4E86|\u9192\u8FC7\u6765|\u9192\u7684|\u9192)`)
  ];
  for (const rule of rules) {
    const match = rule.exec(text);
    if (!match) continue;
    const rawHour = Number(match[1]);
    const minute = Number(match[2]);
    const before = text.slice(Math.max(0, match.index - 18), match.index + match[0].length);
    const hour = normalizeMeridiem(rawHour, minute, kind, before);
    if (hour === null) continue;
    return `${pad22(hour)}:${pad22(minute)}`;
  }
  return void 0;
}
function normalizeCycles(value) {
  if (!Number.isFinite(value)) return null;
  const cycles = Math.round(value * 2) / 2;
  if (cycles < 0.5 || cycles > MAX_SLEEP_CYCLES) return null;
  return cycles * CYCLE_MINUTES;
}
function extractSleepMinutes(text) {
  const cycleRules = [
    new RegExp(`(?:\u7761\u7720\u5468\u671F|\u7761\u7720\u5FAA\u73AF|\u5468\u671F\u6570|\u5468\u671F)\\s*(?:\u662F|\u4E3A|\u6709|\u7EA6|\u5927\u7EA6|\u5927\u6982|:)?\\s*(\\d+(?:\\.\\d+)?)\\s*\u4E2A?(?:\\s*\u5468\u671F)?`),
    /(?:睡了|睡眠)\s*(?:约|大约|大概)?\s*(\d+(?:\.\d+)?)\s*个?\s*周期/,
    /(\d+(?:\.\d+)?)\s*个?\s*周期/
  ];
  for (const rule of cycleRules) {
    const match = rule.exec(text);
    if (!match) continue;
    return normalizeCycles(Number(match[1])) ?? void 0;
  }
  const hourRules = [
    new RegExp(`(?:\u5B9E\u9645\u7761\u7720(?:\u65F6\u957F|\u65F6\u95F4)?|\u7761\u7720\u65F6\u957F|\u603B\u7761\u7720|\u603B\u5171\u7761(?:\u4E86)?|\u4E00\u5171\u7761(?:\u4E86)?|\u7761\u7720\u65F6\u95F4)\\s*(?:\u662F|\u4E3A|\u6709|\u7EA6|\u5927\u7EA6|\u5927\u6982|:)?\\s*(\\d+(?:\\.\\d+)?)\\s*\u4E2A?\\s*(\u534A)?\\s*(?:\u5C0F\u65F6|\u949F\u5934|h)\\s*(?:(\\d+)\\s*(?:\u5206\u949F|\u5206))?`, "i"),
    new RegExp(`\u7761(?:\u4E86|\u7740|\u5F97|\u8DB3)?\\s*(?:\u7EA6|\u5927\u7EA6|\u5927\u6982|\u8DB3|\u6EE1)?\\s*(\\d+(?:\\.\\d+)?)\\s*\u4E2A?\\s*(\u534A)?\\s*(?:\u5C0F\u65F6|\u949F\u5934|h)\\s*(?:(\\d+)\\s*(?:\u5206\u949F|\u5206))?`, "i")
  ];
  for (const rule of hourRules) {
    const match = rule.exec(text);
    if (!match) continue;
    const hours = Number(match[1]) + (match[2] ? 0.5 : 0);
    const minutes = hours * 60 + (match[3] ? Number(match[3]) : 0);
    if (!Number.isFinite(minutes) || minutes <= 0) continue;
    const cycles = Math.round(minutes / HALF_CYCLE_MINUTES) / 2;
    return normalizeCycles(cycles) ?? void 0;
  }
  const minuteRule = new RegExp(`(?:\u5B9E\u9645\u7761\u7720(?:\u65F6\u957F|\u65F6\u95F4)?|\u7761\u7720\u65F6\u957F|\u603B\u7761\u7720|\u603B\u5171\u7761(?:\u4E86)?|\u7761(?:\u4E86)?)\\s*(?:\u662F|\u4E3A|\u6709|\u7EA6|\u5927\u7EA6|\u5927\u6982|:)?\\s*(\\d+)\\s*(?:\u5206\u949F|\u5206)`, "i");
  const minuteMatch = minuteRule.exec(text);
  if (minuteMatch) {
    const cycles = Math.round(Number(minuteMatch[1]) / HALF_CYCLE_MINUTES) / 2;
    return normalizeCycles(cycles) ?? void 0;
  }
  return void 0;
}
function parseRecordText(text) {
  const raw = String(text ?? "").replace(/\r\n?/g, "\n");
  if (!raw.trim()) return {};
  const split = splitByInlineHeadings(raw);
  const sections = split?.sections || {};
  const preamble = split ? split.preamble : cleanPreamble(raw);
  const dataText = split?.dataText || raw;
  const normalizedData = normalizeForParsing(dataText);
  if (preamble) {
    const { sleep, dream } = splitDreamSentences(preamble);
    if (!sections.sleepLog && sleep) sections.sleepLog = sleep;
    if (dream) sections.dreamLog = sections.dreamLog ? `${sections.dreamLog}
${dream}` : dream;
  }
  if (sections.sleepLog) {
    const { sleep, dream } = splitDreamSentences(sections.sleepLog);
    if (dream) {
      if (sleep) sections.sleepLog = sleep;
      else delete sections.sleepLog;
      sections.dreamLog = sections.dreamLog ? `${sections.dreamLog}
${dream}` : dream;
    }
  }
  const result = {};
  const bedtime = extractTime(normalizedData, "bedtime");
  const waketime = extractTime(normalizedData, "wake");
  const sleepMinutes = extractSleepMinutes(normalizedData);
  const state = findState(raw);
  const factors = findFactors(raw);
  if (bedtime) result.bedtime = bedtime;
  if (waketime) result.waketime = waketime;
  if (sleepMinutes !== void 0) result.sleepMinutes = sleepMinutes;
  if (state) result.state = state;
  if (factors.length) result.factors = factors;
  for (const key of DIARY_KEYS) {
    if (sections[key]) result[key] = sections[key];
  }
  return result;
}

// src/recordDraft.js
var STRING_FIELDS = [
  "date",
  "bedtime",
  "wakeTime",
  "sleepText",
  "sleepLog",
  "dreamLog",
  "successLog",
  "gratitudeLog",
  "note",
  "customText",
  "quickText"
];
function recordDraftKey(mode, anchorDate) {
  return `${STORAGE_KEY}:record-draft:${mode}:${anchorDate}`;
}
function buildRecordDraft(initial = {}, today = "") {
  const hasSleep = initial.sleepMinutes !== null && initial.sleepMinutes !== void 0;
  return {
    date: initial.date ?? today,
    bedtime: initial.bedtime ?? "",
    wakeTime: initial.waketime ?? "",
    sleepText: hasSleep ? (initial.sleepMinutes / CYCLE_MINUTES).toFixed(1) : "",
    sleepTouched: hasSleep,
    stateId: initial.state ?? "",
    factors: Array.isArray(initial.factors) ? [...initial.factors] : [],
    sleepLog: initial.sleepLog ?? "",
    dreamLog: initial.dreamLog ?? "",
    successLog: initial.successLog ?? "",
    gratitudeLog: initial.gratitudeLog ?? "",
    note: initial.note ?? "",
    customText: "",
    quickText: ""
  };
}
function sanitizeRecordDraft(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const draft = {};
  for (const field of STRING_FIELDS) {
    draft[field] = typeof raw[field] === "string" ? raw[field] : "";
  }
  draft.sleepTouched = raw.sleepTouched === true;
  draft.stateId = typeof raw.stateId === "string" && STATE_IDS.includes(raw.stateId) ? raw.stateId : "";
  const factors = Array.isArray(raw.factors) ? raw.factors : [];
  const cleanFactors = [];
  for (const key of factors) {
    if (typeof key !== "string" || cleanFactors.includes(key)) continue;
    const fixed = FACTOR_IDS.includes(key);
    const custom = key.startsWith(CUSTOM_FACTOR_PREFIX) && key.length > CUSTOM_FACTOR_PREFIX.length && key.length <= CUSTOM_FACTOR_PREFIX.length + MAX_CUSTOM_FACTOR_LENGTH;
    if (fixed || custom) cleanFactors.push(key);
  }
  draft.factors = cleanFactors;
  return draft;
}
function sameDraftValue(a, b) {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((value, index) => value === b[index]);
  }
  return a === b;
}
function recordDraftIsDirty(draft, base) {
  if (!draft || !base) return false;
  const keys = /* @__PURE__ */ new Set([...Object.keys(base), ...Object.keys(draft)]);
  for (const key of keys) {
    if (!sameDraftValue(draft[key], base[key])) return true;
  }
  return false;
}
function getStorage(storage) {
  if (storage) return storage;
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}
function loadRecordDraft(mode, anchorDate, storage) {
  const store = getStorage(storage);
  if (!store) return null;
  try {
    const raw = store.getItem(recordDraftKey(mode, anchorDate));
    if (!raw) return null;
    return sanitizeRecordDraft(JSON.parse(raw));
  } catch {
    return null;
  }
}
function saveRecordDraft(mode, anchorDate, draft, storage) {
  const store = getStorage(storage);
  if (!store) return false;
  try {
    store.setItem(recordDraftKey(mode, anchorDate), JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}
function clearRecordDraft(mode, anchorDate, storage) {
  const store = getStorage(storage);
  if (!store) return false;
  try {
    store.removeItem(recordDraftKey(mode, anchorDate));
    return true;
  } catch {
    return false;
  }
}

// src/shareCard.js
var SERIF_FONT = '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif';
var SANS_FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
var DISPLAY_FONT = 'Georgia, "Times New Roman", serif';
var SHARE_CARD_WIDTH = 1080;
var SHARE_CARD_HEIGHT = 1440;
var SHARE_QR_BOX = Object.freeze({ x: 794, y: 1104, size: 186, padding: 15 });
var NO_LINE_START = "\uFF0C\u3002\u3001\uFF1B\uFF1A\uFF01\uFF1F\uFF09\u300B\u300D\u300F\u201D\u2019\u2026\uFF0E,.!?;:)]}";
var NO_LINE_END = "\uFF08\u300A\u300C\u300E\u201C\u2018([{";
function loadShareImage(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      reject(new Error("Missing share image URL"));
      return;
    }
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Share image failed to load"));
    image.src = src;
  });
}
function wrapText(text, maxWidth, measure) {
  const lines = [];
  const paragraphs = String(text ?? "").replace(/\r\n?/g, "\n").split("\n");
  for (const paragraph of paragraphs) {
    if (!paragraph) {
      lines.push("");
      continue;
    }
    let line = "";
    for (const char of Array.from(paragraph)) {
      const candidate = line + char;
      if (line && measure(candidate) > maxWidth) {
        const chars = Array.from(line);
        const last = chars[chars.length - 1];
        if (chars.length > 1 && (NO_LINE_START.includes(char) || NO_LINE_END.includes(last))) {
          chars.pop();
          lines.push(chars.join(""));
          line = last + char;
        } else {
          lines.push(line);
          line = char;
        }
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}
function fitQuoteText(ctx, text, options = {}) {
  const maxWidth = options.maxWidth ?? 880;
  const maxHeight = options.maxHeight ?? 630;
  const maxSize = options.maxSize ?? 82;
  const minSize = options.minSize ?? 46;
  const step = options.step ?? 4;
  let chosen = null;
  for (let size = maxSize; size >= minSize; size -= step) {
    ctx.font = `500 ${size}px ${SERIF_FONT}`;
    const lines = wrapText(text, maxWidth, (value) => ctx.measureText(value).width);
    const lineHeight = Math.round(size * 1.62);
    chosen = { size, lineHeight, lines };
    const lastLine = Array.from(lines[lines.length - 1] ?? "");
    const lonelyTail = lines.length > 1 && lastLine.length < 3;
    if (lines.length * lineHeight <= maxHeight && !lonelyTail) return chosen;
  }
  return chosen ?? { size: minSize, lineHeight: Math.round(minSize * 1.62), lines: [] };
}
function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}
function fitSource(ctx, text, maxWidth) {
  let chosen = null;
  for (const size of [30, 28, 26, 24, 22]) {
    ctx.font = `400 ${size}px ${SANS_FONT}`;
    const lines = wrapText(text, maxWidth, (value) => ctx.measureText(value).width);
    chosen = { fontSize: size, lineHeight: Math.round(size * 1.5), lines };
    const lastLine = Array.from(lines[lines.length - 1] ?? "");
    const shortTail = lines.length === 2 && lastLine.length < 8;
    if (lines.length === 1 || lines.length === 2 && !shortTail) return chosen;
  }
  return chosen ?? { fontSize: 22, lineHeight: 33, lines: [] };
}
function drawMiniProgramCode(ctx, options = {}) {
  const box = SHARE_QR_BOX;
  const innerX = box.x + box.padding;
  const innerY = box.y + box.padding;
  const innerSize = box.size - box.padding * 2;
  const image = options.image ?? null;
  const label = String(options.label ?? "\u5C0F\u7A0B\u5E8F\u7801");
  const placeholder = String(options.placeholder ?? "\u5360\u4F4D");
  const hint = String((image ? options.caption : options.placeholderHint) ?? "");
  ctx.save();
  roundedRect(ctx, box.x, box.y, box.size, box.size, 18);
  ctx.fillStyle = "#fffdf8";
  ctx.fill();
  ctx.strokeStyle = "rgba(99, 77, 64, 0.20)";
  ctx.lineWidth = 2;
  ctx.stroke();
  if (image) {
    ctx.save();
    roundedRect(ctx, innerX, innerY, innerSize, innerSize, 8);
    ctx.clip();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(image, innerX, innerY, innerSize, innerSize);
    ctx.restore();
  } else {
    ctx.save();
    ctx.strokeStyle = "#c6ac97";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 7]);
    roundedRect(ctx, innerX, innerY, innerSize, innerSize, 8);
    ctx.stroke();
    ctx.setLineDash([]);
    const corner = 20;
    const inset = 9;
    ctx.strokeStyle = "#b28f77";
    ctx.lineWidth = 3;
    for (const [cx, cy, dx, dy] of [
      [innerX + inset, innerY + inset, 1, 1],
      [innerX + innerSize - inset, innerY + inset, -1, 1],
      [innerX + inset, innerY + innerSize - inset, 1, -1],
      [innerX + innerSize - inset, innerY + innerSize - inset, -1, -1]
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * corner);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * corner, cy);
      ctx.stroke();
    }
    ctx.fillStyle = "#66564f";
    ctx.font = `600 22px ${SANS_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, innerX + innerSize / 2, innerY + innerSize / 2 - 18);
    ctx.fillStyle = "#98715a";
    ctx.font = `500 18px ${SANS_FONT}`;
    ctx.fillText(placeholder, innerX + innerSize / 2, innerY + innerSize / 2 + 14);
    ctx.restore();
  }
  if (hint) {
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#75645c";
    ctx.font = `500 22px ${SANS_FONT}`;
    ctx.fillText(hint, box.x + box.size, box.y + box.size + 14);
  }
  ctx.restore();
}
function drawShareCard(canvas, data) {
  const width = SHARE_CARD_WIDTH;
  const height = SHARE_CARD_HEIGHT;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const quote = data?.quote ?? {};
  const dateText = String(data?.dateText ?? "");
  const weekdayText2 = String(data?.weekdayText ?? "");
  const yearText = String(data?.yearText ?? "");
  const brand = String(data?.brand ?? "");
  const tagline = String(data?.tagline ?? "");
  const miniProgram = data?.miniProgram ?? {};
  const background = ctx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#fffaf1");
  background.addColorStop(0.55, "#f7ebdc");
  background.addColorStop(1, "#e9e0e9");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);
  const sunrise = ctx.createRadialGradient(880, 190, 30, 880, 190, 420);
  sunrise.addColorStop(0, "rgba(255, 198, 139, 0.62)");
  sunrise.addColorStop(0.48, "rgba(255, 222, 176, 0.25)");
  sunrise.addColorStop(1, "rgba(255, 222, 176, 0)");
  ctx.fillStyle = sunrise;
  ctx.fillRect(0, 0, width, 760);
  const lowGlow = ctx.createRadialGradient(60, 1200, 10, 60, 1200, 520);
  lowGlow.addColorStop(0, "rgba(219, 184, 214, 0.35)");
  lowGlow.addColorStop(1, "rgba(219, 184, 214, 0)");
  ctx.fillStyle = lowGlow;
  ctx.fillRect(0, 700, 640, 740);
  ctx.save();
  ctx.strokeStyle = "rgba(146, 105, 80, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(1040, 1540, 610, Math.PI, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1040, 1540, 500, Math.PI, Math.PI * 1.5);
  ctx.stroke();
  ctx.restore();
  roundedRect(ctx, 40, 40, width - 80, height - 80, 28);
  ctx.strokeStyle = "rgba(99, 77, 64, 0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillStyle = "#906344";
  ctx.font = `600 32px ${SANS_FONT}`;
  ctx.fillText(brand, 100, 112);
  ctx.textAlign = "right";
  ctx.fillStyle = "#66564f";
  ctx.font = `500 32px ${SANS_FONT}`;
  ctx.fillText(dateText, 980, 98);
  ctx.fillStyle = "#908079";
  ctx.font = `400 26px ${SANS_FONT}`;
  ctx.fillText(weekdayText2, 980, 146);
  ctx.fillStyle = "#c1885f";
  roundedRect(ctx, 100, 230, 76, 5, 2.5);
  ctx.fill();
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(180, 120, 78, 0.26)";
  ctx.font = `400 142px ${DISPLAY_FONT}`;
  ctx.fillText("\u201C", 88, 270);
  const fitted = fitQuoteText(ctx, quote.text ?? "", { maxWidth: 880, maxHeight: 560, maxSize: 82, minSize: 46 });
  ctx.font = `500 ${fitted.size}px ${SERIF_FONT}`;
  ctx.fillStyle = "#2e292c";
  let y = 380;
  for (const line of fitted.lines) {
    ctx.fillText(line, 100, y);
    y += fitted.lineHeight;
  }
  const sourceLabel = quoteSourceLabel(quote);
  const sourceText = sourceLabel ? `\u2014\u2014 ${sourceLabel}` : "";
  if (sourceText) {
    const source = fitSource(ctx, sourceText, 820);
    ctx.font = `400 ${source.fontSize}px ${SANS_FONT}`;
    ctx.fillStyle = "#75645c";
    ctx.textAlign = "right";
    let sourceY = Math.min(1010, y + 54);
    for (const line of source.lines) {
      ctx.fillText(line, 980, sourceY);
      sourceY += source.lineHeight;
    }
    ctx.textAlign = "left";
  }
  ctx.strokeStyle = "rgba(106, 82, 68, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(100, 1090);
  ctx.lineTo(980, 1090);
  ctx.stroke();
  ctx.fillStyle = "#4d3d36";
  ctx.font = `500 32px ${SANS_FONT}`;
  ctx.fillText(tagline, 100, 1146);
  ctx.fillStyle = "#91827a";
  ctx.font = `400 26px ${SANS_FONT}`;
  ctx.fillText(yearText, 100, 1204);
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  drawMiniProgramCode(ctx, miniProgram);
  return canvas;
}

// src/miniProgram.js
var MINI_PROGRAM_CODE_URL = "data:image/png;base64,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";

// src/supportQr.js
var SUPPORT_QR_DATA_URL = "data:image/webp;base64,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";

// src/wisdom.js
var SLEEP_WISDOM_GROUPS = Object.freeze([
  { id: "type", key: "wisdom.group.type" },
  { id: "routine", key: "wisdom.group.routine" }
]);
var SLEEP_WISDOM = Object.freeze([
  {
    id: "wisdom-type-01",
    group: "type",
    label: "\u4E86\u89E3\u4F60\u7684\u7761\u7720\u7C7B\u578B",
    text: "\u4E86\u89E3\u4F60\u548C\u8EAB\u8FB9\u7684\u4EBA\u5C5E\u4E8E\u54EA\u79CD\u7761\u7720\u7C7B\u578B\u3002\u5982\u679C\u4E0D\u786E\u5B9A\uFF0C\u53EF\u4EE5\u505A\u4E00\u4E2A\u6155\u5C3C\u9ED1\u5927\u5B66\u7684\u7761\u7720\u7C7B\u578B\u95EE\u5377\u3002"
  },
  {
    id: "wisdom-type-02",
    group: "type",
    label: "\u5728\u72B6\u6001\u6700\u4F73\u65F6\u505A\u91CD\u8981\u7684\u4E8B",
    text: "\u5DE7\u5999\u89C4\u5212\u4F60\u7684\u4E00\u5929\uFF0C\u5728\u72B6\u6001\u6700\u4F73\u7684\u65F6\u5019\uFF0C\u53BB\u505A\u6700\u91CD\u8981\u7684\u5DE5\u4F5C\u3002"
  },
  {
    id: "wisdom-type-03",
    group: "type",
    label: "\u5496\u5561\u56E0\u662F\u589E\u5F3A\u5242\uFF0C\u4E0D\u662F\u4E60\u60EF",
    text: "\u628A\u5496\u5561\u56E0\u5F53\u4F5C\u9AD8\u6548\u8868\u73B0\u7684\u589E\u5F3A\u5242\uFF0C\u800C\u4E0D\u662F\u4E00\u79CD\u4E60\u60EF\u3002\u5065\u5EB7\u6210\u5E74\u4EBA\u4E00\u5929\u6444\u5165\u7684\u5496\u5561\u56E0\u6700\u597D\u4E0D\u8D85\u8FC7 400 \u6BEB\u514B\u3002"
  },
  {
    id: "wisdom-type-04",
    group: "type",
    label: "\u665A\u7761\u661F\u4EBA\uFF0C\u5468\u672B\u522B\u7761\u61D2\u89C9",
    text: "\u5982\u679C\u4F60\u662F\u300C\u665A\u7761\u661F\u4EBA\u300D\uFF0C\u53C8\u60F3\u514B\u670D\u793E\u4EA4\u65F6\u5DEE\uFF0C\u5468\u672B\u5C31\u4E0D\u8981\u7761\u61D2\u89C9\u3002"
  },
  {
    id: "wisdom-type-05",
    group: "type",
    label: "\u7ED9\u5DE5\u4F5C\u73AF\u5883\u591A\u4E00\u70B9\u65E5\u5149",
    text: "\u5728\u4F1A\u8BAE\u5BA4\u3001\u529E\u516C\u5BA4\u548C\u529E\u516C\u684C\u65C1\u914D\u7F6E\u65E5\u5149\u706F\uFF0C\u80FD\u63D0\u9AD8\u4F60\u7684\u7075\u654F\u5EA6\u3001\u5DE5\u4F5C\u6548\u7387\u548C\u60C5\u7EEA\u3002"
  },
  {
    id: "wisdom-type-06",
    group: "type",
    label: "\u77E5\u9053\u4F55\u65F6\u4E0A\u524D\uFF0C\u4F55\u65F6\u9000\u540E",
    text: "\u77E5\u9053\u4EC0\u4E48\u65F6\u5019\u8BE5\u4E0A\u524D\uFF0C\u4EC0\u4E48\u65F6\u5019\u8BE5\u9000\u540E\u2014\u2014\u6BD4\u5982\uFF0C\u65E9\u8D77\u578B\u7684\u4EBA\u8981\u4E0D\u8981\u81EA\u544A\u594B\u52C7\u53C2\u52A0\u6DF1\u591C\u70B9\u7403\u5927\u6218\uFF1F"
  },
  {
    id: "wisdom-type-07",
    group: "type",
    label: "\u4E0D\u540C\u7761\u7720\u7C7B\u578B\u7684\u4F34\u4FA3",
    text: "\u4E0D\u540C\u7761\u7720\u7C7B\u578B\u7684\u4F34\u4FA3\uFF0C\u8981\u5B66\u4F1A\u5F7C\u6B64\u534F\u8C03\u548C\u9002\u5E94\u3002"
  },
  {
    id: "wisdom-routine-01",
    group: "routine",
    label: "\u91CD\u89C6\u7761\u7720\u524D\u540E\u7684\u4F8B\u884C\u7A0B\u5E8F",
    text: "\u7761\u7720\u524D\u540E\u7684\u4F8B\u884C\u7A0B\u5E8F\u4F1A\u76F4\u63A5\u5F71\u54CD\u4F60\u7684\u7761\u7720\u8D28\u91CF\u548C\u6E05\u6668\u540E\u7684\u4E00\u5929\u3002\u91CD\u89C6\u5B83\u4EEC\uFF0C\u5168\u5929\u90FD\u4F1A\u66F4\u9AD8\u6548\u3002"
  },
  {
    id: "wisdom-routine-02",
    group: "routine",
    label: "\u5076\u5C14\u79BB\u5F00\u7535\u5B50\u8BBE\u5907",
    text: "\u767D\u5929\u5076\u5C14\u79BB\u5F00\u7535\u5B50\u8BBE\u5907\uFF0C\u628A\u5B83\u5F53\u4F5C\u5BF9\u81EA\u5DF1\u7684\u7292\u52B3\uFF0C\u4E5F\u5F53\u6210\u8BAD\u7EC3\u8EAB\u5FC3\u7684\u4E00\u6B21\u673A\u4F1A\u3002"
  },
  {
    id: "wisdom-routine-03",
    group: "routine",
    label: "\u665A\u7761\u661F\u4EBA\uFF0C\u522B\u653E\u5F03\u9192\u540E\u7A0B\u5E8F",
    text: "\u5BF9\u665A\u7761\u661F\u4EBA\u6765\u8BF4\uFF0C\u7761\u7720\u540E\u7684\u4F8B\u884C\u7A0B\u5E8F\u5C24\u5176\u91CD\u8981\uFF0C\u522B\u56E0\u4E3A\u8D2A\u604B\u8D2A\u7761\u6309\u94AE\u800C\u653E\u5F03\u3002"
  },
  {
    id: "wisdom-routine-04",
    group: "routine",
    label: "\u6E05\u9192\u4E00\u70B9\uFF0C\u518D\u62FF\u624B\u673A",
    text: "\u5982\u679C\u5934\u8111\u8FD8\u4E0D\u6E05\u9192\uFF0C\u5C31\u5148\u522B\u53D1\u6D88\u606F\u2014\u2014\u8BA9\u81EA\u5DF1\u6E05\u9192\u4E00\u70B9\uFF0C\u518D\u62FF\u624B\u673A\u3002"
  },
  {
    id: "wisdom-routine-05",
    group: "routine",
    label: "\u4ECE\u6E29\u6696\u8D70\u5411\u51C9\u723D",
    text: "\u8EAB\u4F53\u9700\u8981\u4ECE\u6E29\u6696\u5230\u51C9\u723D\u7684\u8FC7\u6E21\u3002\u6D17\u4E2A\u6E29\u6C34\u6FA1\uFF0C\u8BA9\u4F53\u6E29\u81EA\u7136\u4E0B\u964D\uFF0C\u518D\u9009\u62E9\u51C9\u723D\u7684\u7761\u7720\u73AF\u5883\u3002"
  },
  {
    id: "wisdom-routine-06",
    group: "routine",
    label: "\u7761\u524D\u300C\u4E0B\u8F7D\u300D\u4F60\u7684\u4E00\u5929",
    text: "\u7761\u524D\u6574\u7406\u4E00\u4E0B\u5367\u5BA4\uFF0C\u628A\u8111\u5B50\u91CC\u7684\u601D\u7EEA\u300C\u4E0B\u8F7D\u300D\u4E0B\u6765\uFF0C\u4F60\u7684\u4E00\u5929\u5C31\u653E\u4E0B\u4E86\u3002"
  },
  {
    id: "wisdom-routine-07",
    group: "routine",
    label: "\u7761\u524D\u540E\uFF0C\u53EA\u5C5E\u4E8E\u4F60\u7684\u65F6\u95F4",
    text: "\u7761\u524D\u7A0B\u5E8F\u7ED3\u675F\u8FC7\u53BB\u7684\u4E00\u5929\uFF0C\u9192\u540E\u7A0B\u5E8F\u5F00\u542F\u4E0D\u614C\u4E0D\u5FD9\u7684\u65B0\u4E00\u5929\u3002\u8FD9\u4E24\u6BB5\u65F6\u95F4\uFF0C\u53EA\u5C5E\u4E8E\u4F60\u3002"
  }
]);
var DAY_MS = 24 * 60 * 60 * 1e3;
function dayNumber(value) {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const time = Date.UTC(year, month - 1, day);
  const check = new Date(time);
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return null;
  return Math.floor(time / DAY_MS);
}
function wisdomDayState(startedOn, today) {
  const start = dayNumber(startedOn);
  const current = dayNumber(today);
  if (start === null || current === null) return null;
  const elapsedDays = Math.max(0, current - start);
  const total = SLEEP_WISDOM.length;
  const todayIndex = elapsedDays % total;
  return {
    elapsedDays,
    todayIndex,
    todayPoint: SLEEP_WISDOM[todayIndex],
    total
  };
}

// src/app.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var FEEDBACK_URL = "https://my.feishu.cn/share/base/form/shrcnq2oHo6vMJ3QStf7omevxxh";
var WEEKDAY_KEYS = ["weekday.mon", "weekday.tue", "weekday.wed", "weekday.thu", "weekday.fri", "weekday.sat", "weekday.sun"];
function shortDate(value, t) {
  const parts = value.split("-").map(Number);
  return t("date.md", { month: parts[1], day: parts[2] });
}
function fullDate(value, t) {
  const parts = value.split("-").map(Number);
  return t("date.ymd", { year: parts[0], month: parts[1], day: parts[2] });
}
function rangeText(start, end, t) {
  const startYear = start.slice(0, 4);
  const endYear = end.slice(0, 4);
  if (startYear === endYear) {
    return `${startYear} \xB7 ${t("week.dayRange", { start: shortDate(start, t), end: shortDate(end, t) })}`;
  }
  return t("week.dayRange", { start: fullDate(start, t), end: fullDate(end, t) });
}
function weekdayText(value, t) {
  const index = weekdayIndex(value);
  return index === null ? "" : t(WEEKDAY_KEYS[index]);
}
function monthDayText(value, t) {
  const parts = value.split("-").map(Number);
  return t("date.mdLong", { month: parts[1], day: parts[2] });
}
function monthYearText(value, t) {
  const parts = value.split("-").map(Number);
  try {
    return new Intl.DateTimeFormat(t("locale.code"), { year: "numeric", month: "long" }).format(new Date(parts[0], parts[1] - 1, 1));
  } catch {
    return `${parts[0]} \xB7 ${parts[1]}`;
  }
}
function stateText(value, t) {
  if (STATE_IDS.includes(value)) return t(`state.${value}`);
  return value || t("overview.none");
}
function factorText2(value, t) {
  if (FACTOR_IDS.includes(value)) return t(`factor.${value}`);
  if (value.startsWith(CUSTOM_FACTOR_PREFIX)) return value.slice(CUSTOM_FACTOR_PREFIX.length);
  return value;
}
function durationText(minutes, t) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours > 0) return t("duration.hoursMinutes", { h: hours, m: rest });
  return t("duration.minutes", { n: rest });
}
function sleepHoursText(minutes) {
  return String(Number((minutes / 60).toFixed(2)));
}
function signed(value) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}`;
}
function readStoredState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = ensureWisdomStarted(emptyState());
      writeStoredState(initial);
      return initial;
    }
    const clean = sanitizeState(JSON.parse(raw));
    const repaired = normalizeQuoteState(ensureWisdomStarted(clean));
    if (repaired !== clean) writeStoredState(repaired);
    return repaired;
  } catch {
    return ensureWisdomStarted(emptyState());
  }
}
function normalizeQuoteState(state) {
  const quotes = { ...state.quotes };
  let changed = false;
  for (const date of Object.keys(quotes)) {
    if (!state.records[date] || !quoteById(quotes[date])) {
      delete quotes[date];
      changed = true;
    }
  }
  for (const date of Object.keys(state.records).sort()) {
    if (!quotes[date]) {
      quotes[date] = pickQuote(quotes).id;
      changed = true;
    }
  }
  return changed ? { ...state, quotes } : state;
}
function writeStoredState(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}
function Icon({ name, size = 16 }) {
  const shape = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false"
  };
  if (name === "plus") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 5v14M5 12h14" }) });
  if (name === "chevronLeft") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 5l-7 7 7 7" }) });
  if (name === "chevronRight") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 5l7 7-7 7" }) });
  if (name === "chevronUp") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 15l7-7 7 7" }) });
  if (name === "chevronDown") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 9l7 7 7-7" }) });
  if (name === "x") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }) });
  if (name === "check") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 12.5l5 5 10-11" }) });
  if (name === "edit") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 20h4L18.5 9.5a2.12 2.12 0 0 0-3-3L5 17v3Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.5 6.5l4 4" })
  ] });
  if (name === "trash") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" }) });
  if (name === "moon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }) });
  if (name === "quote") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 7H5v5h4c0 3-1.7 4.6-4 5M19 7h-4v5h4c0 3-1.7 4.6-4 5" }) });
  if (name === "egg") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3.4C9 3.4 5 8.2 5 13.1 5 17.5 8 20.7 12 20.7s7-3.2 7-7.6c0-4.9-4-9.7-7-9.7Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.6 9.7l2.1-1.1 1.8 1.4 2-1.4 1.7 1.1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.6 .8l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z", fill: "currentColor", stroke: "none" })
  ] });
  if (name === "share") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" }) });
  if (name === "download") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4v11M8 11l4 4 4-4M5 20h14" }) });
  if (name === "copy") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" })
  ] });
  if (name === "settings") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "3.2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z" })
  ] });
  if (name === "globe") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" })
  ] });
  if (name === "sun") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
  ] });
  if (name === "upload") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 16V5M8 9l4-4 4 4M5 20h14" }) });
  if (name === "message") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 5h14v11H9l-4 3V5Z" }) });
  if (name === "info") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...shape, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 11v5M12 7.5h.01" })
  ] });
  if (name === "heart") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { ...shape, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 20S4 14.8 4 9.5A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20 9.5C20 14.8 12 20 12 20Z" }) });
  return null;
}
function SleepCycleIcon({ size = 20 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", style: { display: "block" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "17.9", cy: "18.1", r: "1.05", fill: "currentColor", opacity: ".5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "19.9", cy: "15.8", r: "1.25", fill: "currentColor", opacity: ".8" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "21.1", cy: "13.1", r: ".9", fill: "currentColor", opacity: ".5" })
  ] });
}
function Metric({ t, label, value, unit, note }) {
  const [noteOpen, setNoteOpen] = (0, import_react.useState)(false);
  const noteId = (0, import_react.useId)();
  const metricRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (!noteOpen) return void 0;
    function closeOnOutside(event) {
      if (metricRef.current && !metricRef.current.contains(event.target)) setNoteOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setNoteOpen(false);
        if (metricRef.current && metricRef.current.contains(document.activeElement) && typeof document.activeElement.blur === "function") {
          document.activeElement.blur();
        }
      }
    }
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [noteOpen]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: metricRef, className: `sc-metric${noteOpen ? " sc-metricNoteOpen" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-metricLabel", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: "sc-metricValueRow",
        tabIndex: note ? 0 : void 0,
        "aria-label": note ? `${label} ${value}${unit ? ` ${unit}` : ""}` : void 0,
        "aria-describedby": note ? noteId : void 0,
        onKeyDown: note ? (event) => {
          if (event.key === "Escape") {
            setNoteOpen(false);
            event.currentTarget.blur();
          }
        } : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-metricValue", children: value }),
          unit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-metricUnit", children: unit }) : null,
          note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              className: "sc-metricAiBtn",
              "aria-label": t("overview.noteToggle", { label }),
              "aria-expanded": noteOpen,
              "aria-controls": noteId,
              onClick: () => setNoteOpen((open) => !open),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-metricAiSparkle", "aria-hidden": "true", children: "\u2726" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", children: "AI" })
              ]
            }
          ) : null
        ]
      }
    ),
    note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: noteId, className: "sc-metricNote", role: "tooltip", children: note }) : null
  ] });
}
function Dialog({ t, title, onClose, className = "", closeOnBackdrop = true, children }) {
  const ref = (0, import_react.useRef)(null);
  const titleId = (0, import_react.useId)();
  (0, import_react.useEffect)(() => {
    const dialog = ref.current;
    if (!dialog) return void 0;
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);
  function handleBackdropClick(event) {
    if (!closeOnBackdrop) return;
    const dialog = ref.current;
    if (!dialog || event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) onClose();
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "dialog",
    {
      ref,
      className: `sc-dialog ${className}`.trim(),
      "aria-labelledby": titleId,
      onCancel: (event) => {
        event.preventDefault();
        onClose();
      },
      onClick: handleBackdropClick,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogInner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogHead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: titleId, className: "sc-dialogTitle", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-iconBtn", "aria-label": t("action.close"), onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "x", size: 18 }) })
        ] }),
        children
      ] })
    }
  );
}
function WisdomTeaser({ t, today, startedOn, onOpen }) {
  const day = wisdomDayState(startedOn, today) || wisdomDayState(today, today);
  if (!day) return null;
  const point = day.todayPoint;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-wisdomTeaser", onClick: onOpen, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-wisdomTeaserCopy", children: point.text }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-wisdomTeaserMore", children: [
      t("wisdom.viewAll"),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevronRight", size: 14 })
    ] })
  ] });
}
function WisdomDialog({ t, today, startedOn, onClose }) {
  const day = wisdomDayState(startedOn, today) || wisdomDayState(today, today);
  const todayIndex = day ? day.todayIndex : -1;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("wisdom.title"), onClose, className: "sc-wisdomDialog", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody sc-wisdomDialogBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-wisdomDialogIntro", children: t("wisdom.dialogIntro") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-wisdomGroups", children: SLEEP_WISDOM_GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-wisdomGroup", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-wisdomGroupTitle", children: t(group.key) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "sc-wisdomList", children: SLEEP_WISDOM.map((point, index) => {
        if (point.group !== group.id) return null;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "sc-wisdomItem", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-wisdomNum", "aria-hidden": "true", children: String(index + 1).padStart(2, "0") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-wisdomBody", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-wisdomItemHead", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-wisdomItemTitle", children: point.label }),
              index === todayIndex ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-wisdomToday", children: t("wisdom.today") }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-wisdomText", children: point.text })
          ] })
        ] }, point.id);
      }) })
    ] }, group.id)) })
  ] }) });
}
function WeekOverview({ t, week, currentWeek, onPrev, onNext, onThisWeek, onMissingSleep, today, wisdomStartedOn, onOpenWisdom }) {
  const stats = week.stats;
  const isCurrent = week.weekStart === currentWeek;
  const hasCycles = stats.cycleDays > 0;
  const totalText = hasCycles ? stats.totalCycles.toFixed(1) : t("overview.none");
  const averageText = stats.averageCycles === null ? t("overview.none") : stats.averageCycles.toFixed(1);
  const progressValue = stats.totalCycles.toFixed(1);
  const progressMax = weeklyProgressMax(stats.totalCycles);
  const progressPercent = progressMax > 0 ? Math.min(100, stats.totalCycles / progressMax * 100) : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-card sc-overview", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-overviewTop", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-weekSwitch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-iconBtn", "aria-label": t("week.previous"), onClick: onPrev, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevronLeft", size: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-weekInfo", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-weekKickerRow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-weekKicker", children: t("week.label", { n: week.weekNumber }) }),
            isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-badge sc-badgeBrand", children: t("week.thisWeek") }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-weekRange", children: rangeText(week.weekStart, week.weekEnd, t) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "sc-iconBtn",
            "aria-label": t("week.next"),
            disabled: week.weekStart >= currentWeek,
            onClick: onNext,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevronRight", size: 18 })
          }
        )
      ] }),
      !isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-link", onClick: onThisWeek, children: t("action.backThisWeek") }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-metrics", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, { t, label: t("overview.days"), value: String(stats.recordDays), unit: t("unit.days"), note: t("overview.daysNote", { n: stats.cycleDays }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, { t, label: t("overview.total"), value: totalText, unit: t("unit.cycles"), note: hasCycles ? t("overview.totalNote", { n: stats.cycleDays }) : void 0 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, { t, label: t("overview.avg"), value: averageText, unit: t("unit.cycles"), note: stats.averageCycles === null ? void 0 : t("overview.avgNote", { n: stats.cycleDays }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        className: "sc-progress",
        role: "progressbar",
        "aria-label": t("overview.progressAria", { value: progressValue, target: WEEKLY_TARGET_CYCLES }),
        "aria-valuemin": 0,
        "aria-valuemax": progressMax,
        "aria-valuenow": Number(progressValue),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-progressFill", style: { width: `${progressPercent}%` } })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-progressScale", "aria-hidden": "true", children: WEEKLY_PROGRESS_MARKS.map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "span",
      {
        className: "sc-progressMark",
        style: { left: `${mark / progressMax * 100}%` },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-progressMarkTick" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-progressMarkLabel", children: mark })
        ]
      },
      mark
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-overviewFoot", children: [
      stats.recordDays === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-notice", children: t("overview.empty") }) : null,
      stats.recordDays > 0 && stats.cycleDays === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-inlineNotice", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-notice", children: t("overview.noCycles", { n: stats.recordDays }) }),
        onMissingSleep ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-link", onClick: onMissingSleep, children: t("action.addMissingSleep") }) : null
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WisdomTeaser, { t, today, startedOn: wisdomStartedOn, onOpen: onOpenWisdom })
    ] })
  ] });
}
function TodayStrip({ t, today, onOpenNote }) {
  const day = Number(today.slice(8, 10));
  const tuneIn = dailyTuningLine(today);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-today", "aria-label": t("today.aria"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-todayDate", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-todayEyebrow", children: t("today.eyebrow") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-todayDateRow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-todayDay", "aria-hidden": "true", children: day }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-todayDateMeta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "time",
            {
              className: "sc-todayMonth",
              dateTime: today,
              "aria-label": `${fullDate(today, t)} ${weekdayText(today, t)}`,
              children: monthYearText(today, t)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-todayWeekday", children: weekdayText(today, t) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-todayTune", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-todayTuneLabel", children: t("today.tuneLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { className: "sc-todayTuneText", lang: "zh-CN", children: tuneIn })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        className: "sc-todayEggBtn",
        onClick: onOpenNote,
        "aria-label": t("quote.openAria"),
        "aria-haspopup": "dialog",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "egg", size: 24 })
      }
    )
  ] });
}
function QuoteEmptyDialog({ t, onClose }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("quote.cardTitle"), onClose, className: "sc-dialogWide", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-quoteEmptyDialog", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-quoteEmptyIcon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "egg", size: 26 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: t("quote.empty") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.close") }) })
  ] }) });
}
function PointsCard({ t, points }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-card sc-pointsCard", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-pointsTop", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "sc-sectionTitle", children: t("points.title") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: t("points.subtitle") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-pointsTotal", children: points.total })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "sc-pointsList", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("points.record", { n: points.recordCount }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: points.recordPoints })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("points.week", { n: points.weekReviewCount }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: points.weekReviewPoints })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("points.stage", { n: points.stageReviewCount }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: points.stageReviewPoints })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-footnote", children: t("points.rule") })
  ] });
}
function RecordCard({ t, record, onEdit, onDelete }) {
  const cycles = cycleOf(record);
  const [detailsOpen, setDetailsOpen] = (0, import_react.useState)(false);
  const detailsId = (0, import_react.useId)();
  const windowInfo = nightWindow(record.bedtime, record.waketime);
  const windowStart = windowInfo?.crossesMidnight ? addDays(record.date, -1) : record.date;
  const hasDetails = Boolean(record.sleepLog || record.dreamLog || record.note || record.successLog || record.gratitudeLog || record.factors.length);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "sc-record", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-recordTop", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dateBlock", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dateMain", children: shortDate(record.date, t) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dateSub", children: weekdayText(record.date, t) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-recordGrid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-mini", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniLabel", children: t("records.timeLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniValue", children: windowStart ? `${shortDate(windowStart, t)} ${record.bedtime} \u2192 ${shortDate(record.date, t)} ${record.waketime}` : `${record.bedtime} \u2192 ${record.waketime}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-mini", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniLabel", children: t("records.sleepLabel") }),
          cycles === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniValue", children: t("records.sleepMissing") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sleepCycles", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-sleepCyclesValue", children: cycles.toFixed(1) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-sleepCyclesUnit", children: t("unit.cycles") })
            ] }),
            record.sleepMinutes !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-sleepHours", children: t("records.sleepHours", { n: sleepHoursText(record.sleepMinutes) }) }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-mini", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniLabel", children: t("records.stateLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniValue", children: stateText(record.state, t) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-recordActions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "sc-iconBtn",
            "aria-label": t("records.editAria", { date: shortDate(record.date, t) }),
            title: t("action.edit"),
            onClick: () => onEdit(record),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "edit" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "sc-iconBtn sc-iconBtnDanger",
            "aria-label": t("records.deleteAria", { date: shortDate(record.date, t) }),
            title: t("action.delete"),
            onClick: () => onDelete(record.date),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "trash" })
          }
        )
      ] })
    ] }),
    hasDetails ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-recordDetails", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          className: "sc-recordDetailsToggle",
          "aria-expanded": detailsOpen,
          "aria-controls": detailsId,
          onClick: () => setDetailsOpen((open) => !open),
          children: [
            t(detailsOpen ? "records.detailsHide" : "records.detailsShow"),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: detailsOpen ? "chevronUp" : "chevronDown", size: 14 })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id: detailsId, className: "sc-recordDetailsBody", hidden: !detailsOpen, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-recordMeta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-miniLabel", children: t("records.factorsLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-chips", children: record.factors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: t("records.noFactors") }) : record.factors.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-chip", children: factorText2(key, t) }, key)) })
        ] }),
        record.sleepLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.sleepLogLabel") }),
          record.sleepLog
        ] }) : null,
        record.dreamLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.dreamLogLabel") }),
          record.dreamLog
        ] }) : null,
        record.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.noteLabel") }),
          record.note
        ] }) : null,
        record.successLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.successLogLabel") }),
          record.successLog
        ] }) : null,
        record.gratitudeLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.gratitudeLogLabel") }),
          record.gratitudeLog
        ] }) : null
      ] })
    ] }) : null
  ] });
}
function RecordsSection({ t, records, onAdd, onEdit, onDelete }) {
  const ordered = records.slice().sort((a, b) => b.date.localeCompare(a.date));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-section sc-recordsSection", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHead", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHeading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "sc-sectionTitle", children: t("records.title") }),
        records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: t("records.weekCount", { n: records.length }) }) : null
      ] }),
      onAdd ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-btn", onClick: onAdd, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" }),
        " ",
        t("action.addRecord")
      ] }) : null
    ] }),
    records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-emptyIcon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "moon", size: 28 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-emptyTitle", children: t("records.empty.title") }),
      onAdd ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: onAdd, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" }),
        " ",
        t("action.addFirst")
      ] }) : null
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "sc-records", children: ordered.map((record) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordCard, { t, record, onEdit, onDelete }, record.date)) })
  ] });
}
function FactorItem({ t, item }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-factorItem", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-factorName", children: factorText2(item.key, t) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-factorLine", children: t("factor.with", { n: item.withN, avg: item.withAvg.toFixed(1) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-factorLine", children: t("factor.without", { n: item.withoutN, avg: item.withoutAvg.toFixed(1) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-factorDelta", children: t("factor.diff", { diff: signed(item.diff) }) })
  ] });
}
function FactorComparison({ t, analysis }) {
  const thresholds = analysis.thresholds;
  const groups = [
    ["favorable", analysis.favorable],
    ["unfavorable", analysis.unfavorable],
    ["unclear", analysis.unclear]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-factor", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-subTitle", children: t("factor.title") }),
    !analysis.hasEnoughNights ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-notice", children: t("factor.insufficientTotal", { total: thresholds.total }) }) : analysis.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-notice", children: t("factor.noFactors") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-muted sc-factorCount", children: t("factor.nightsCount", { n: analysis.totalNights }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-factorGrid", children: groups.map(([status, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-factorCol", "data-status": status, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-factorColHead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-factorDot", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(`factor.group.${status}`) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-factorCountBubble", children: list.length })
        ] }),
        list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-factorNone", children: t("factor.group.none") }) : list.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FactorItem, { t, item }, item.key))
      ] }, status)) }),
      analysis.insufficient.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-factorInsufficient", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-factorSmallTitle", children: t("factor.insufficient") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-chips", children: analysis.insufficient.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-chip", children: [
          factorText2(item.key, t),
          " \xB7 ",
          t("factor.insufficientItem", { withN: item.withN, withoutN: item.withoutN })
        ] }, item.key)) })
      ] }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-caveat", children: t("factor.correlation") })
  ] });
}
function ReviewBox({ t, kind, review, canReview, onSave }) {
  const [editing, setEditing] = (0, import_react.useState)(!review);
  const [note, setNote] = (0, import_react.useState)(review?.note ?? "");
  (0, import_react.useEffect)(() => {
    setEditing(!review);
    setNote(review?.note ?? "");
  }, [review]);
  const points = kind === "week" ? POINTS.weekReview : POINTS.stageReview;
  const title = t(kind === "week" ? "review.week.title" : "review.stage.title");
  const placeholder = t(kind === "week" ? "review.placeholder" : "review.stagePlaceholder");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-review", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-reviewHead", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-subTitle", children: title }),
      review ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-badge sc-badgeOK", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check", size: 12 }),
        t("review.done")
      ] }) : null
    ] }),
    review && !editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      review.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-reviewNote", children: review.note }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-reviewFoot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: review.doneAt ? t("review.doneAt", { date: shortDate(todayISO(new Date(review.doneAt)), t) }) : "" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "sc-btn",
            onClick: () => {
              setNote(review.note ?? "");
              setEditing(true);
            },
            children: t("action.editReview")
          }
        )
      ] })
    ] }) : !canReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: t("review.needRecord") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "sc-field", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "textarea",
        {
          className: "sc-textarea",
          "aria-label": t("review.noteLabel"),
          rows: 3,
          value: note,
          placeholder,
          maxLength: 1e3,
          onChange: (event) => setNote(event.target.value)
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-reviewFoot", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-reviewButtons", children: [
        review ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "sc-btn",
            onClick: () => {
              setNote(review.note ?? "");
              setEditing(false);
            },
            children: t("action.cancel")
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            className: "sc-btn sc-btnPrimary",
            onClick: () => {
              onSave(note);
              setEditing(false);
            },
            children: [
              review ? t("action.saveReview") : t("action.completeReview"),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-pointsHint", children: [
                "+",
                points
              ] })
            ]
          }
        )
      ] }) })
    ] })
  ] });
}
var AI_ERROR_CODES = /* @__PURE__ */ new Set([
  "unauthorized",
  "not_enough_records",
  "invalid_period",
  "model_unavailable",
  "model_timeout",
  "model_failed",
  "unreadable_response",
  "network",
  "unknown",
  "missing_key",
  "invalid_config",
  "rate_limited",
  "insufficient_balance",
  "model_not_found",
  "request_failed"
]);
function aiErrorText(t, code) {
  const normalized = code === "forbidden" ? "unauthorized" : typeof code === "string" ? code : "unknown";
  return t(`ai.error.${AI_ERROR_CODES.has(normalized) ? normalized : "unknown"}`);
}
function AiObservationCard({ t, kind, ai, entry, busy, error, stale, onEnable, onDisable, onRegenerate }) {
  const title = t(kind === "week" ? "ai.weekTitle" : "ai.stageTitle");
  const fields = ["seen", "observation", "suggestion", "closing"];
  const waiting = busy || ai.enabled && !entry && !error;
  const generatedDate = entry?.generatedAt ? shortDate(todayISO(new Date(entry.generatedAt)), t) : "";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-aiCard", "aria-live": "polite", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-aiHead", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-eyebrow", children: t("ai.eyebrow") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-subTitle", children: title })
      ] }),
      ai.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnSmall", onClick: onDisable, children: t("ai.turnOff") }) : null
    ] }),
    entry ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-aiFields", children: fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-aiField", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-aiFieldLabel", children: t(`ai.field.${field}`) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-aiFieldText", children: entry[field] })
      ] }, field)) }),
      stale ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-aiStale", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ai.stale") }),
        !busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnSmall", onClick: onRegenerate, children: t("ai.regenerate") }) : null
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-aiFoot", children: [
        t("ai.generatedAt", { date: generatedDate }),
        " \xB7 ",
        t("ai.footerNote", { model: entry.model || "DeepSeek" })
      ] })
    ] }) : null,
    waiting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-aiWaiting", role: "status", children: t("ai.loading") }) : null,
    ai.enabled && error && !busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-aiError", role: "alert", children: [
      t("ai.errorPrefix"),
      " ",
      aiErrorText(t, error),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnSmall", onClick: onRegenerate, children: t("ai.retry") })
    ] }) : null,
    !ai.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-aiEnable", children: [
      entry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: t("ai.disabled") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: onEnable, children: t("ai.enable") })
    ] }) : null
  ] });
}
function AiConsentDialog({ t, onAgree, onClose }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("ai.consentTitle"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-confirmText", children: t("ai.consentBody") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "sc-consentList", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("ai.consentDataTitle") }),
        " ",
        t("ai.consentData")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("ai.consentAuto") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("ai.consentOff") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("ai.consentMedical") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: onAgree, children: t("ai.consentAgree") })
    ] })
  ] }) });
}
function WeeklyReport({ t, week, analysis, review, isCurrent, onSaveReview, aiProps }) {
  const stats = week.stats;
  const paragraphs = [];
  if (stats.recordDays === 0) {
    paragraphs.push(t("weekReport.empty"));
  } else if (stats.cycleDays === 0) {
    paragraphs.push(t("weekReport.noCycles", { days: stats.recordDays }));
  } else {
    paragraphs.push(t(isCurrent ? "weekReport.summaryInProgress" : "weekReport.summary", {
      days: stats.recordDays,
      cycleDays: stats.cycleDays,
      total: stats.totalCycles.toFixed(1),
      average: stats.averageCycles.toFixed(1),
      percent: Math.round(stats.progressPercent)
    }));
    if (!isCurrent) {
      paragraphs.push(stats.met ? t("weekReport.met", { extra: stats.surplus.toFixed(1) }) : t("weekReport.gap", { gap: stats.gap.toFixed(1) }));
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-card sc-report", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-sectionHead", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHeading", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "sc-sectionTitle", children: t("report.week.title") }),
      week.records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: t("report.weekCount", { n: week.records.length }) }) : null
    ] }) }),
    paragraphs.map((text, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-reportText", children: text }, index)),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FactorComparison, { t, analysis }),
    aiProps ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiObservationCard, { t, kind: "week", ...aiProps }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewBox, { t, kind: "week", review, canReview: stats.recordDays > 0, onSave: onSaveReview }, week.weekStart)
  ] });
}
function StageSection({ t, stage, analysis, review, currentWeek, weeklyReviews, onSaveReview, aiProps }) {
  const stats = stage.stats;
  const isCurrent = stage.weeks.some((week) => week.weekStart === currentWeek);
  if (!stageReportReady(stage)) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-card sc-report sc-stage", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHead", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-sectionHeading", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "sc-sectionTitle", children: t("report.stage.title") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-badge", children: isCurrent ? t("stage.inProgress") : t("stage.ended") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: rangeText(stage.start, stage.end, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-empty sc-stageEmpty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-emptyIcon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "moon", size: 28 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-emptyTitle", children: t("stage.earlyTitle") })
      ] })
    ] });
  }
  const paragraphs = [];
  if (stats.recordDays === 0) {
    paragraphs.push(t("stage.summaryEmpty"));
  } else if (stats.cycleDays === 0) {
    paragraphs.push(t("stage.noCycles", { days: stats.recordDays }));
  } else {
    paragraphs.push(t(isCurrent ? "stage.summaryInProgress" : "stage.summary", {
      days: stats.recordDays,
      cycleDays: stats.cycleDays,
      total: stats.totalCycles.toFixed(1),
      average: stats.averageCycles.toFixed(1),
      percent: Math.round(stats.progressPercent)
    }));
    if (!isCurrent) {
      paragraphs.push(stats.met ? t("stage.met", { extra: stats.surplus.toFixed(1) }) : t("stage.gap", { gap: stats.gap.toFixed(1) }));
    }
  }
  const weeklyNotes = stage.weeks.map((week, index) => ({ week, index, review: weeklyReviews?.[weekReviewKey(week.weekStart)] ?? null })).filter((item) => item.review && item.review.note);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-card sc-report sc-stage", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHead", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHeading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "sc-sectionTitle", children: t("report.stage.title") }),
        stage.records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: t("report.stageCount", { n: stage.records.length }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-badge", children: isCurrent ? t("stage.inProgress") : t("stage.ended") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: rangeText(stage.start, stage.end, t) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-metrics", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Metric,
        {
          t,
          label: t("stage.total"),
          value: stats.cycleDays > 0 ? stats.totalCycles.toFixed(1) : t("overview.none"),
          unit: t("unit.cycles"),
          note: stats.cycleDays > 0 ? t("overview.totalNote", { n: stats.cycleDays }) : void 0
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Metric,
        {
          t,
          label: t("stage.avg"),
          value: stats.averageCycles === null ? t("overview.none") : stats.averageCycles.toFixed(1),
          unit: t("unit.cycles"),
          note: stats.averageCycles === null ? void 0 : t("overview.avgNote", { n: stats.cycleDays })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, { t, label: t("stage.days"), value: String(stats.recordDays), unit: t("unit.days"), note: t("overview.daysNote", { n: stats.cycleDays }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Metric,
        {
          t,
          label: t("stage.goal"),
          value: isCurrent ? t("stage.goalInProgress") : stats.cycleDays > 0 ? `${Math.round(stats.progressPercent)}%` : t("overview.none"),
          note: isCurrent ? t("stage.goalNoteInProgress") : t("stage.goalNote")
        }
      )
    ] }),
    paragraphs.map((text, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-reportText", children: text }, index)),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-stageWeeks", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-subTitle", children: t("stage.weekBreakdown") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "sc-stageWeekList", children: stage.weeks.map((week, index) => {
        const weekReviewed = Boolean(weeklyReviews?.[weekReviewKey(week.weekStart)]);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "sc-stageWeek", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-stageWeekHead", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-stageWeekName", children: t("stage.weekIndex", { n: index + 1 }) }),
            weekReviewed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-badge sc-badgeOK", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check", size: 12 }),
              t("review.done")
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-stageWeekRange", children: rangeText(week.weekStart, week.weekEnd, t) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-stageWeekNumbers", children: week.cycleDays > 0 ? t("stage.weekTotals", { total: week.totalCycles.toFixed(1), days: week.recordDays }) : week.recordDays > 0 ? t("stage.weekNoCycles", { days: week.recordDays }) : t("stage.weekEmpty") })
        ] }, week.weekStart);
      }) })
    ] }),
    weeklyNotes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-weeklyNotes", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-subTitle", children: t("stage.weeklyNotesTitle") }),
      weeklyNotes.map(({ week, index, review: weeklyReview }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-weeklyNote", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-miniLabel", children: t("stage.weekNoteLabel", { n: index + 1 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: weeklyReview.note })
      ] }, week.weekStart))
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FactorComparison, { t, analysis }),
    aiProps ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiObservationCard, { t, kind: "stage", ...aiProps }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewBox, { t, kind: "stage", review, canReview: stats.recordDays > 0, onSave: onSaveReview }, stage.start)
  ] });
}
function RecordDialog({ t, mode, initial, existingRecords, today, onSave, onClose }) {
  const editing = mode === "edit";
  const baseDraft = buildRecordDraft(initial, today);
  const [savedDraft] = (0, import_react.useState)(() => {
    const loaded = loadRecordDraft(mode, initial.date);
    return recordDraftIsDirty(loaded, baseDraft) ? loaded : null;
  });
  const [draftRestored, setDraftRestored] = (0, import_react.useState)(Boolean(savedDraft));
  const startingDraft = savedDraft ?? baseDraft;
  const [date, setDate] = (0, import_react.useState)(startingDraft.date);
  const [bedtime, setBedtime] = (0, import_react.useState)(startingDraft.bedtime);
  const [wakeTime, setWakeTime] = (0, import_react.useState)(startingDraft.wakeTime);
  const [sleepText, setSleepText] = (0, import_react.useState)(startingDraft.sleepText);
  const [sleepTouched, setSleepTouched] = (0, import_react.useState)(startingDraft.sleepTouched);
  const [stateId, setStateId] = (0, import_react.useState)(startingDraft.stateId);
  const [factors, setFactors] = (0, import_react.useState)(startingDraft.factors);
  const [sleepLog, setSleepLog] = (0, import_react.useState)(startingDraft.sleepLog);
  const [dreamLog, setDreamLog] = (0, import_react.useState)(startingDraft.dreamLog);
  const [successLog, setSuccessLog] = (0, import_react.useState)(startingDraft.successLog);
  const [gratitudeLog, setGratitudeLog] = (0, import_react.useState)(startingDraft.gratitudeLog);
  const [note, setNote] = (0, import_react.useState)(startingDraft.note);
  const [customText, setCustomText] = (0, import_react.useState)(startingDraft.customText);
  const [quickText, setQuickText] = (0, import_react.useState)(startingDraft.quickText);
  const [quickStatus, setQuickStatus] = (0, import_react.useState)("");
  const [quickError, setQuickError] = (0, import_react.useState)("");
  const [errors, setErrors] = (0, import_react.useState)({});
  const [factorError, setFactorError] = (0, import_react.useState)("");
  const dateRef = (0, import_react.useRef)(null);
  const bedtimeRef = (0, import_react.useRef)(null);
  const sleepRef = (0, import_react.useRef)(null);
  const stateGroupRef = (0, import_react.useRef)(null);
  const quickTextRef = (0, import_react.useRef)(null);
  const sleepTrimmed = sleepText.trim();
  const sleepValue = sleepTrimmed === "" ? null : Number(sleepTrimmed);
  const sleepValid = sleepTrimmed === "" || sleepValue !== null && Number.isFinite(sleepValue) && sleepValue >= 0.5 && sleepValue <= MAX_SLEEP_CYCLES && Number.isInteger(sleepValue * 2);
  const sleepMinutes = sleepValid && sleepValue !== null ? Math.round(sleepValue * CYCLE_MINUTES) : null;
  const windowInfo = nightWindow(bedtime, wakeTime);
  const defaultCycles = defaultSleepCycles(bedtime, wakeTime);
  const defaultSleepText = defaultCycles === null ? "" : defaultCycles.toFixed(1);
  const maxSleepCycles = maxSleepCyclesForWindow(bedtime, wakeTime);
  const sleepOverWindowMessage = sleepValid && sleepMinutes !== null && maxSleepCycles !== null && sleepMinutes > maxSleepCycles * CYCLE_MINUTES ? t("form.sleepOverWindow", { duration: durationText(windowInfo.durationMinutes, t) }) : "";
  const sleepErrorText = errors.sleep || sleepOverWindowMessage;
  const timeErrorText = errors.time || (isValidTime(bedtime) && isValidTime(wakeTime) && windowInfo?.durationMinutes === 0 ? t("form.sameTime") : "");
  const customFactors = factors.filter((key) => key.startsWith(CUSTOM_FACTOR_PREFIX));
  const dateAlreadyTaken = !editing && isValidISODate(date) && date <= today && Boolean(existingRecords[date]);
  const sleepStepperBase = sleepValid && sleepValue !== null ? sleepValue : null;
  const sleepStepLimit = maxSleepCycles ?? MAX_SLEEP_CYCLES;
  const canStepSleepUp = sleepStepperBase === null || sleepStepperBase < sleepStepLimit;
  const canStepSleepDown = sleepStepperBase !== null && sleepStepperBase > 0.5;
  (0, import_react.useEffect)(() => {
    const node = quickTextRef.current;
    if (!node) return;
    node.style.height = "auto";
    const borders = node.offsetHeight - node.clientHeight;
    const fullHeight = node.scrollHeight + borders;
    const maxHeight = 176;
    node.style.height = `${Math.min(fullHeight, maxHeight)}px`;
    node.style.overflowY = fullHeight > maxHeight ? "auto" : "hidden";
  }, [quickText, editing]);
  (0, import_react.useEffect)(() => {
    const draft = {
      date,
      bedtime,
      wakeTime,
      sleepText,
      sleepTouched,
      stateId,
      factors,
      sleepLog,
      dreamLog,
      successLog,
      gratitudeLog,
      note,
      customText,
      quickText
    };
    if (recordDraftIsDirty(draft, baseDraft)) {
      saveRecordDraft(mode, initial.date, draft);
    } else {
      clearRecordDraft(mode, initial.date);
    }
  }, [date, bedtime, wakeTime, sleepText, sleepTouched, stateId, factors, sleepLog, dreamLog, successLog, gratitudeLog, note, customText, quickText]);
  function discardDraft() {
    setDate(baseDraft.date);
    setBedtime(baseDraft.bedtime);
    setWakeTime(baseDraft.wakeTime);
    setSleepText(baseDraft.sleepText);
    setSleepTouched(baseDraft.sleepTouched);
    setStateId(baseDraft.stateId);
    setFactors([...baseDraft.factors]);
    setSleepLog(baseDraft.sleepLog);
    setDreamLog(baseDraft.dreamLog);
    setSuccessLog(baseDraft.successLog);
    setGratitudeLog(baseDraft.gratitudeLog);
    setNote(baseDraft.note);
    setCustomText(baseDraft.customText);
    setQuickText(baseDraft.quickText);
    setQuickStatus("");
    setQuickError("");
    setErrors({});
    setFactorError("");
    clearRecordDraft(mode, initial.date);
    setDraftRestored(false);
  }
  function toggleFactor(key) {
    setFactors((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }
  function addCustomFactor() {
    const text = customText.trim();
    if (!text) return;
    if (text.length > MAX_CUSTOM_FACTOR_LENGTH) {
      setFactorError(t("form.factorInvalid"));
      return;
    }
    const key = `${CUSTOM_FACTOR_PREFIX}${text}`;
    if (factors.includes(key)) {
      setFactorError(t("form.factorDuplicate"));
      return;
    }
    setFactors((current) => [...current, key]);
    setCustomText("");
    setFactorError("");
  }
  function removeCustomFactor(key) {
    setFactors((current) => current.filter((item) => item !== key));
  }
  function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!isValidISODate(date)) nextErrors.date = t("form.dateRequired");
    else if (!editing && date > today) nextErrors.date = t("form.dateFuture");
    else if (!editing && existingRecords[date]) nextErrors.date = t("form.dateTaken");
    if (!isValidTime(bedtime) || !isValidTime(wakeTime)) nextErrors.time = t("form.timeRequired");
    else if (windowInfo && windowInfo.durationMinutes === 0) nextErrors.time = t("form.sameTime");
    if (!sleepValid) nextErrors.sleep = t("form.sleepInvalid");
    else if (sleepOverWindowMessage) nextErrors.sleep = sleepOverWindowMessage;
    if (!STATE_IDS.includes(stateId)) nextErrors.state = t("form.stateRequired");
    if (sleepLog.trim().length > MAX_LOG_LENGTH) nextErrors.sleepLog = t("form.sleepLogMax");
    if (dreamLog.trim().length > MAX_LOG_LENGTH) nextErrors.dreamLog = t("form.dreamLogMax");
    if (successLog.trim().length > MAX_LOG_LENGTH) nextErrors.successLog = t("form.successLogMax");
    if (gratitudeLog.trim().length > MAX_LOG_LENGTH) nextErrors.gratitudeLog = t("form.gratitudeLogMax");
    if (note.trim().length > 200) nextErrors.note = t("form.noteMax");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.date) dateRef.current?.focus();
      else if (nextErrors.time) bedtimeRef.current?.focus();
      else if (nextErrors.sleep) sleepRef.current?.focus();
      else if (nextErrors.state) stateGroupRef.current?.querySelector('[role="radio"][tabindex="0"]')?.focus();
      return;
    }
    onSave({
      date,
      bedtime,
      waketime: wakeTime,
      sleepMinutes,
      state: stateId,
      factors,
      sleepLog: sleepLog.trim(),
      dreamLog: dreamLog.trim(),
      successLog: successLog.trim(),
      gratitudeLog: gratitudeLog.trim(),
      note: note.trim()
    });
  }
  function handleStateKeyDown(event, index) {
    let nextIndex = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % STATE_IDS.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + STATE_IDS.length) % STATE_IDS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = STATE_IDS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    setStateId(STATE_IDS[nextIndex]);
    clearError("state");
    event.currentTarget.parentElement?.querySelectorAll('[role="radio"]')[nextIndex]?.focus();
  }
  function clearError(key) {
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }
  function updateDefaultSleep(nextBedtime, nextWakeTime) {
    if (sleepTouched) return;
    const nextDefault = defaultSleepCycles(nextBedtime, nextWakeTime);
    setSleepText(nextDefault === null ? "" : nextDefault.toFixed(1));
  }
  function handleBedtimeChange(event) {
    const next = event.target.value;
    setBedtime(next);
    clearError("time");
    clearError("sleep");
    updateDefaultSleep(next, wakeTime);
  }
  function handleWakeTimeChange(event) {
    const next = event.target.value;
    setWakeTime(next);
    clearError("time");
    clearError("sleep");
    updateDefaultSleep(bedtime, next);
  }
  function applyDefaultSleep() {
    setSleepText(defaultSleepText);
    setSleepTouched(false);
    clearError("sleep");
  }
  function stepSleep(delta) {
    const current = sleepValid && sleepValue !== null ? sleepValue : null;
    let next;
    if (current === null) {
      if (delta < 0) return;
      next = 0.5;
    } else {
      next = Math.min(sleepStepLimit, Math.max(0.5, Math.round((current + delta) * 2) / 2));
    }
    if (next === current) return;
    setSleepText(next.toFixed(1));
    setSleepTouched(true);
    clearError("sleep");
  }
  function applyQuickFill() {
    const text = quickText.trim();
    if (!text) {
      setQuickError(t("quickFill.empty"));
      setQuickStatus("");
      return;
    }
    let parsed;
    try {
      parsed = parseRecordText(text);
    } catch (error) {
      setQuickError(t("quickFill.failed"));
      setQuickStatus("");
      return;
    }
    let filled = 0;
    const nextBedtime = parsed.bedtime ?? bedtime;
    const nextWakeTime = parsed.waketime ?? wakeTime;
    if (parsed.bedtime !== void 0) {
      setBedtime(parsed.bedtime);
      filled += 1;
    }
    if (parsed.waketime !== void 0) {
      setWakeTime(parsed.waketime);
      filled += 1;
    }
    if (parsed.sleepMinutes !== void 0) {
      setSleepText((parsed.sleepMinutes / CYCLE_MINUTES).toFixed(1));
      setSleepTouched(true);
      filled += 1;
    } else if (parsed.bedtime !== void 0 || parsed.waketime !== void 0) {
      const suggested = defaultSleepCycles(nextBedtime, nextWakeTime);
      if (suggested !== null) {
        setSleepText(suggested.toFixed(1));
        setSleepTouched(false);
      }
    }
    if (parsed.state && STATE_IDS.includes(parsed.state)) {
      setStateId(parsed.state);
      filled += 1;
    }
    if (Array.isArray(parsed.factors) && parsed.factors.length > 0) {
      setFactors(parsed.factors);
      filled += 1;
    }
    const logSetters = [
      ["sleepLog", setSleepLog],
      ["dreamLog", setDreamLog],
      ["note", setNote],
      ["successLog", setSuccessLog],
      ["gratitudeLog", setGratitudeLog]
    ];
    for (const [key, setter] of logSetters) {
      if (parsed[key] !== void 0) {
        setter(parsed[key]);
        filled += 1;
      }
    }
    if (filled === 0) {
      setQuickError(t("quickFill.nothingFound"));
      setQuickStatus("");
      return;
    }
    setQuickError("");
    setErrors({});
    setFactorError("");
    setQuickStatus(t("quickFill.filled", { n: filled }));
  }
  function clearQuickFill() {
    setQuickText("");
    setQuickStatus("");
    setQuickError("");
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: editing ? t("form.editTitle") : t("form.newTitle"), onClose, closeOnBackdrop: false, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { className: "sc-dialogForm", onSubmit: submit, noValidate: true, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody", children: [
      draftRestored ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-draftNotice sc-inlineNotice", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "status", children: t("form.draftRestored") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-link", onClick: discardDraft, children: t("action.clearDraft") })
      ] }) : null,
      !editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-field sc-quickFill", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "sc-label", htmlFor: "sc-quick-text", children: t("quickFill.title") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "textarea",
          {
            id: "sc-quick-text",
            ref: quickTextRef,
            className: "sc-textarea sc-quickFillInput",
            rows: 4,
            value: quickText,
            placeholder: t("quickFill.placeholder"),
            autoFocus: true,
            onChange: (event) => {
              setQuickText(event.target.value);
              setQuickStatus("");
              setQuickError("");
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-quickFillRow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-quickFillApply", onClick: applyQuickFill, children: t("quickFill.apply") }),
          quickText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: clearQuickFill, children: t("quickFill.clear") }) : null
        ] }),
        quickStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-quickFillStatus", role: "status", children: quickStatus }) : null,
        quickError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-errorText sc-quickFillError", role: "alert", children: quickError }) : null
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-formGrid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.date") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              ref: dateRef,
              className: "sc-input",
              type: "date",
              value: date,
              disabled: editing,
              max: editing ? void 0 : today,
              "aria-invalid": errors.date || dateAlreadyTaken ? "true" : void 0,
              "aria-describedby": errors.date ? "sc-date-error" : dateAlreadyTaken ? "sc-date-taken" : void 0,
              onChange: (event) => {
                setDate(event.target.value);
                clearError("date");
              }
            }
          ),
          errors.date ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-date-error", className: "sc-errorText", role: "alert", children: errors.date }) : null,
          !errors.date && dateAlreadyTaken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-date-taken", className: "sc-errorText", children: t("form.dateTaken") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.bedtime") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              ref: bedtimeRef,
              className: "sc-input",
              type: "time",
              value: bedtime,
              "aria-invalid": timeErrorText ? "true" : void 0,
              "aria-describedby": timeErrorText ? "sc-time-error" : void 0,
              onChange: handleBedtimeChange
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.waketime") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              className: "sc-input",
              type: "time",
              value: wakeTime,
              "aria-invalid": timeErrorText ? "true" : void 0,
              "aria-describedby": timeErrorText ? "sc-time-error" : void 0,
              onChange: handleWakeTimeChange
            }
          )
        ] }),
        timeErrorText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-time-error", className: "sc-errorText sc-fieldWide", role: "alert", children: timeErrorText }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "sc-label", htmlFor: "sc-sleep-input", children: t("form.sleep") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-inputWithUnit", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-cycleStepper", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  id: "sc-sleep-input",
                  ref: sleepRef,
                  className: "sc-input",
                  type: "number",
                  inputMode: "decimal",
                  min: 0.5,
                  max: MAX_SLEEP_CYCLES,
                  step: 0.5,
                  value: sleepText,
                  placeholder: t("form.sleepPlaceholder"),
                  "aria-invalid": sleepErrorText ? "true" : void 0,
                  "aria-describedby": sleepErrorText ? "sc-sleep-error" : void 0,
                  onChange: (event) => {
                    setSleepText(event.target.value);
                    setSleepTouched(true);
                    clearError("sleep");
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-stepperBtns", role: "group", "aria-label": t("form.sleepStepGroup"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "sc-stepBtn",
                    "aria-label": t("form.sleepStepUp"),
                    title: t("form.sleepStepUp"),
                    "aria-controls": "sc-sleep-input",
                    disabled: !canStepSleepUp,
                    onClick: () => stepSleep(0.5),
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevronUp", size: 12 })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "sc-stepBtn",
                    "aria-label": t("form.sleepStepDown"),
                    title: t("form.sleepStepDown"),
                    "aria-controls": "sc-sleep-input",
                    disabled: !canStepSleepDown,
                    onClick: () => stepSleep(-0.5),
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevronDown", size: 12 })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-unitLabel", children: t("form.sleepUnit") }),
            sleepValid && sleepMinutes !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-sleepPreviewInline", children: t("form.sleepPreviewInline", { n: sleepHoursText(sleepMinutes) }) }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-sleep-step-status", className: "sc-srOnly", "aria-live": "polite", children: sleepValid && sleepValue !== null ? t("form.sleepCurrent", { n: sleepValue.toFixed(1) }) : "" }),
          sleepErrorText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-sleep-error", className: "sc-errorText", role: "alert", children: sleepErrorText }) : null,
          defaultCycles !== null && sleepTouched && sleepText !== defaultSleepText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-link sc-recalcBtn", onClick: applyDefaultSleep, children: t("form.sleepRecalc") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.state") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: stateGroupRef, className: "sc-choiceGrid", role: "radiogroup", "aria-label": t("form.state"), "aria-describedby": errors.state ? "sc-state-error" : void 0, children: STATE_IDS.map((id, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": stateId === id,
              tabIndex: stateId === id || !STATE_IDS.includes(stateId) && index === 0 ? 0 : -1,
              className: "sc-choice",
              onClick: () => {
                setStateId(id);
                clearError("state");
              },
              onKeyDown: (event) => handleStateKeyDown(event, index),
              children: t(`state.${id}`)
            },
            id
          )) }),
          errors.state ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-state-error", className: "sc-errorText", role: "alert", children: errors.state }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.factors") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-choiceGrid", children: FACTOR_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              "aria-pressed": factors.includes(id),
              className: "sc-factorToggle",
              onClick: () => toggleFactor(id),
              children: t(`factor.${id}`)
            },
            id
          )) }),
          customFactors.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-chips sc-customChips", children: customFactors.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-chip sc-chipAccent", children: [
            factorText2(key, t),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                className: "sc-chipRemove",
                "aria-label": t("form.removeFactor", { name: factorText2(key, t) }),
                onClick: () => removeCustomFactor(key),
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "x", size: 12 })
              }
            )
          ] }, key)) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-customRow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                className: "sc-input",
                type: "text",
                value: customText,
                placeholder: t("form.customPlaceholder"),
                "aria-label": t("form.customAria"),
                maxLength: MAX_CUSTOM_FACTOR_LENGTH + 1,
                onChange: (event) => {
                  setCustomText(event.target.value);
                  setFactorError("");
                },
                onKeyDown: (event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addCustomFactor();
                  }
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: addCustomFactor, children: t("action.addFactor") })
          ] }),
          factorError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-errorText", role: "alert", children: factorError }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.sleepLog") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              className: "sc-textarea",
              rows: 2,
              value: sleepLog,
              placeholder: t("form.sleepLogPlaceholder"),
              maxLength: MAX_LOG_LENGTH,
              "aria-invalid": errors.sleepLog ? "true" : void 0,
              onChange: (event) => {
                setSleepLog(event.target.value);
                clearError("sleepLog");
              }
            }
          ),
          errors.sleepLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-errorText", role: "alert", children: errors.sleepLog }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.dreamLog") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              className: "sc-textarea",
              rows: 2,
              value: dreamLog,
              placeholder: t("form.dreamLogPlaceholder"),
              maxLength: MAX_LOG_LENGTH,
              "aria-invalid": errors.dreamLog ? "true" : void 0,
              onChange: (event) => {
                setDreamLog(event.target.value);
                clearError("dreamLog");
              }
            }
          ),
          errors.dreamLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-errorText", role: "alert", children: errors.dreamLog }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.note") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              className: "sc-textarea",
              rows: 3,
              value: note,
              placeholder: t("form.notePlaceholder"),
              maxLength: 200,
              onChange: (event) => {
                setNote(event.target.value);
                clearError("note");
              }
            }
          ),
          errors.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-errorText", role: "alert", children: errors.note }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.successLog") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              className: "sc-textarea",
              rows: 2,
              value: successLog,
              placeholder: t("form.successLogPlaceholder"),
              maxLength: MAX_LOG_LENGTH,
              "aria-invalid": errors.successLog ? "true" : void 0,
              onChange: (event) => {
                setSuccessLog(event.target.value);
                clearError("successLog");
              }
            }
          ),
          errors.successLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-errorText", role: "alert", children: errors.successLog }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field sc-fieldWide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.gratitudeLog") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              className: "sc-textarea",
              rows: 2,
              value: gratitudeLog,
              placeholder: t("form.gratitudeLogPlaceholder"),
              maxLength: MAX_LOG_LENGTH,
              "aria-invalid": errors.gratitudeLog ? "true" : void 0,
              onChange: (event) => {
                setGratitudeLog(event.target.value);
                clearError("gratitudeLog");
              }
            }
          ),
          errors.gratitudeLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-errorText", role: "alert", children: errors.gratitudeLog }) : null
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogActions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "submit", className: "sc-btn sc-btnPrimary", children: t("action.save") })
    ] })
  ] }) });
}
function ConfirmDialog({ t, date, onConfirm, onClose }) {
  const label = shortDate(date, t);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("records.deleteTitle"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-confirmText", children: t("records.deleteBody", { date: label }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.cancel") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnDangerSolid", onClick: onConfirm, children: t("action.confirmDelete") })
    ] })
  ] }) });
}
function QuoteDialog({ t, date, quote, onShare, onClose }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("quote.afterSaveTitle"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-quoteDialog", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { className: "sc-quoteLarge", lang: "zh-CN", children: quote.text }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-quoteSource", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          t("quote.source"),
          " \xB7 ",
          quoteSourceLabel(quote)
        ] }),
        quote.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: quote.url, target: "_blank", rel: "noreferrer noopener", children: t("action.viewSource") }) : null
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-btn", onClick: onShare, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "share", size: 14 }),
        t("quote.share")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: onClose, children: t("action.gotIt") })
    ] })
  ] }) });
}
async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  area.style.top = "0";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();
  if (!copied) throw new Error("Clipboard copy was not available");
}
function ShareDialog({
  t,
  date,
  quote,
  onClose,
  titleKey = "share.title",
  qrImage = null,
  shareUrl = "",
  qrFallback = MINI_PROGRAM_CODE_URL,
  shareNote = ""
}) {
  const canvasRef = (0, import_react.useRef)(null);
  const [feedback, setFeedback] = (0, import_react.useState)(null);
  const [canvasFailed, setCanvasFailed] = (0, import_react.useState)(false);
  const dateText = monthDayText(date, t);
  const weekday = weekdayText(date, t);
  const yearText = date.slice(0, 4);
  const qrOffline = !qrImage && !qrFallback && typeof window !== "undefined" && window.location.protocol === "file:";
  const codeMode = qrImage ? "qr" : qrFallback ? "wechat" : "none";
  const shareText = `${dateText} \xB7 ${weekday}

\u300C${quote.text}\u300D
\u2014\u2014 ${quoteSourceLabel(quote)}

${t("share.cardBrand")}\uFF5C${t("share.cardTagline")}${shareUrl ? `
${shareUrl}` : ""}`;
  (0, import_react.useEffect)(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    async function draw() {
      let codeImage = null;
      const codeSource = qrImage || qrFallback;
      if (codeSource) {
        try {
          codeImage = await loadShareImage(codeSource);
        } catch {
          codeImage = null;
        }
      }
      if (cancelled) return;
      try {
        const drawn = drawShareCard(canvas, {
          quote,
          dateText,
          weekdayText: weekday,
          yearText,
          brand: t("share.cardBrand"),
          tagline: t("share.cardTagline"),
          miniProgram: {
            image: codeImage,
            label: t(qrOffline ? "share.qrOfflineLabel" : "share.qrLabel"),
            placeholder: t(qrOffline ? "share.qrOfflinePlaceholder" : "share.qrPlaceholder"),
            placeholderHint: t(qrOffline ? "share.qrOfflineHint" : "share.qrPlaceholderHint"),
            caption: t("share.qrCaption")
          }
        });
        setCanvasFailed(!drawn);
      } catch {
        setCanvasFailed(true);
      }
    }
    draw();
    return () => {
      cancelled = true;
    };
  }, []);
  async function handleCopy() {
    try {
      await copyTextToClipboard(shareText);
      setFeedback({ text: t("share.copied"), kind: "ok" });
    } catch {
      setFeedback({ text: t("share.copyError"), kind: "error" });
    }
  }
  function triggerDownload(url) {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `sleep-cycle-${date}.png`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }
  function handleSaveImage() {
    const canvas = canvasRef.current;
    if (!canvas || canvasFailed) {
      setFeedback({ text: t("share.imageError"), kind: "error" });
      return;
    }
    try {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob((blob) => {
          if (!blob) {
            setFeedback({ text: t("share.imageError"), kind: "error" });
            return;
          }
          const url = URL.createObjectURL(blob);
          triggerDownload(url);
          setTimeout(() => URL.revokeObjectURL(url), 1500);
          setFeedback({ text: t("share.imageSaved"), kind: "ok" });
        }, "image/png");
      } else {
        triggerDownload(canvas.toDataURL("image/png"));
        setFeedback({ text: t("share.imageSaved"), kind: "ok" });
      }
    } catch {
      setFeedback({ text: t("share.imageError"), kind: "error" });
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t(titleKey), onClose, className: "sc-dialogWide", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody sc-shareDialog", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: t("share.subtitle") }),
    shareNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help sc-shareNote", children: shareNote }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-shareLayout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sharePreview", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "canvas",
          {
            ref: canvasRef,
            className: "sc-shareCanvas",
            role: "img",
            "aria-label": t("share.previewLabel"),
            "data-share-code": codeMode
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-shareHint", children: t("share.imageHint") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-shareSide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-shareActions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: handleCopy, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "copy", size: 15 }),
            t("share.copy")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-btn", onClick: handleSaveImage, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "download", size: 15 }),
            t("share.saveImage")
          ] })
        ] }),
        feedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: feedback.kind === "error" ? "sc-shareFeedback sc-shareFeedbackError" : "sc-shareFeedback", role: "status", children: feedback.text }) : null
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.close") }) })
  ] }) });
}
function SupportDialog({ t, onClose }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("support.title"), onClose, className: "sc-supportDialog", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody sc-supportBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-supportIntro", children: t("support.intro") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "sc-supportQr", src: SUPPORT_QR_DATA_URL, alt: t("support.qrAlt") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-supportScan", children: t("support.scan") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-supportNote", children: t("support.note") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.close") }) })
  ] }) });
}
function GuideDialog({ t, onClose }) {
  const sections = [
    { key: "date", title: t("guide.dateTitle"), body: [t("form.dateHint"), t("form.dateFixed")] },
    { key: "sleep", title: t("guide.sleepTitle"), body: [t("form.sleepHelp"), t("guide.sleepNote")] },
    { key: "state", title: t("guide.stateTitle"), body: [t("form.stateHint"), t("form.factorsHint")] },
    { key: "review", title: t("guide.reviewTitle"), body: [t("guide.reviewBody")] },
    { key: "ai", title: t("guide.aiTitle"), body: [t("guide.aiBody")] }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: t("guide.title"), onClose, className: "sc-guideDialog", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-dialogBody sc-guideBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-guideIntro", children: t("guide.intro") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-guideSections", children: sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-guideSection", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-guideSectionTitle", children: section.title }),
      section.body.map((text) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-guideText", children: text }, text))
    ] }, section.key)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dialogActions sc-dialogActionsInBody", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: onClose, children: t("guide.close") }) })
  ] }) });
}
function SleepCyclePage({
  t,
  analyze,
  analysisRevision = 0,
  share,
  onOpenSettings,
  onOpenBackup,
  extras
}) {
  const [state, setState] = (0, import_react.useState)(readStoredState);
  const [weekStart, setWeekStart] = (0, import_react.useState)(() => weekStartOf(todayISO()));
  const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
  const [dialog, setDialog] = (0, import_react.useState)(null);
  const [toast, setToast] = (0, import_react.useState)(null);
  const [storageFailed, setStorageFailed] = (0, import_react.useState)(false);
  const [aiBusy, setAiBusy] = (0, import_react.useState)({});
  const [aiError, setAiError] = (0, import_react.useState)({});
  const aiInFlight = (0, import_react.useRef)(/* @__PURE__ */ new Set());
  const today = todayISO(now);
  const currentWeek = weekStartOf(today);
  const week = (0, import_react.useMemo)(() => weekSummary(state, weekStart), [state, weekStart]);
  const stage = (0, import_react.useMemo)(() => stageSummary(state, weekStart), [state, weekStart]);
  const weekAnalysis = (0, import_react.useMemo)(() => analyzeFactors(week.records), [week]);
  const stageAnalysis = (0, import_react.useMemo)(() => analyzeFactors(stage.records), [stage]);
  const points = (0, import_react.useMemo)(() => pointsSummary(state), [state]);
  const latestQuoteDateValue = (0, import_react.useMemo)(() => latestQuoteDate(state), [state]);
  const latestQuote = latestQuoteDateValue ? quoteById(state.quotes[latestQuoteDateValue]) : null;
  (0, import_react.useEffect)(() => {
    function onStorage(event) {
      if (event.key !== STORAGE_KEY) return;
      try {
        const clean = sanitizeState(event.newValue ? JSON.parse(event.newValue) : null);
        setState(normalizeQuoteState(ensureWisdomStarted(clean)));
        setStorageFailed(false);
      } catch {
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  (0, import_react.useEffect)(() => {
    if (!toast) return void 0;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);
  (0, import_react.useEffect)(() => {
    const timer = setInterval(() => {
      setNow((previous) => todayISO(previous) === todayISO() ? previous : /* @__PURE__ */ new Date());
    }, 6e4);
    return () => clearInterval(timer);
  }, []);
  (0, import_react.useEffect)(() => {
    if (!state.ai.enabled) return;
    for (const [kind, start] of [["week", week.weekStart], ["stage", stage.start]]) {
      if (!analysisEligible(state, kind, start)) continue;
      const key = analysisKey(kind, start);
      const payload = buildAnalysisPayload(state, kind, start, t("locale.code"));
      if (!payload) continue;
      if (analysisEntryFresh(state.analyses[key], analysisFingerprint(payload))) continue;
      void runAnalysis(kind, start);
    }
  }, [state, week.weekStart, stage.start, analysisRevision]);
  (0, import_react.useEffect)(() => {
    if (state.guideSeen) return;
    setDialog((current) => current ?? { type: "guide" });
  }, [state.guideSeen]);
  async function runAnalysis(kind, start) {
    const key = analysisKey(kind, start);
    if (aiInFlight.current.has(key)) return;
    if (!state.ai.enabled || !analysisEligible(state, kind, start)) return;
    const locale = t("locale.code");
    const payload = buildAnalysisPayload(state, kind, start, locale);
    const requestState = buildAnalysisRequestState(state, kind, start);
    if (!payload || !requestState) return;
    aiInFlight.current.add(key);
    setAiBusy((prev) => ({ ...prev, [key]: true }));
    setAiError((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    try {
      let body = null;
      if (typeof analyze === "function") {
        body = await analyze({ kind, start, locale, payload, requestState });
      } else {
        const response = await fetch(ANALYSIS_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ kind, start, locale, state: requestState })
        });
        try {
          body = await response.json();
        } catch {
        }
        if (!response.ok || !body?.ok || !body.analysis) {
          const error = new Error(body?.error?.message || `Analysis request failed (${response.status})`);
          error.code = body?.error?.code || (response.status === 401 || response.status === 403 ? "unauthorized" : "unknown");
          throw error;
        }
      }
      if (!body?.analysis) {
        const error = new Error("Analysis returned no content");
        error.code = "unreadable_response";
        throw error;
      }
      const entry = {
        ...body.analysis,
        version: body.version,
        fingerprint: body.fingerprint,
        generatedAt: body.generatedAt,
        provider: body.provider,
        model: body.model
      };
      setState((prev) => {
        const next = { ...prev, analyses: { ...prev.analyses, [key]: entry } };
        setStorageFailed(!writeStoredState(next));
        return next;
      });
    } catch (error) {
      setAiError((prev) => ({ ...prev, [key]: error?.code || "network" }));
    } finally {
      aiInFlight.current.delete(key);
      setAiBusy((prev) => {
        if (!(key in prev)) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }
  function enableAiAnalysis() {
    setDialog(null);
    commit({ ...state, ai: { enabled: true, consentedAt: state.ai.consentedAt || Date.now() } });
    notify(t("ai.turnedOn"));
  }
  function disableAiAnalysis() {
    commit({ ...state, ai: { ...state.ai, enabled: false } });
    notify(t("ai.turnedOff"));
  }
  function requestAiEnable() {
    if (state.ai.consentedAt > 0) enableAiAnalysis();
    else setDialog({ type: "aiConsent" });
  }
  function notify(text) {
    setToast({ id: Date.now() + Math.random(), text });
  }
  function commit(next) {
    setState(next);
    setStorageFailed(!writeStoredState(next));
  }
  function closeGuide() {
    if (!state.guideSeen) commit({ ...state, guideSeen: true });
    setDialog(null);
  }
  function openNewRecord(date = today) {
    setDialog({
      type: "record",
      mode: "new",
      initial: { date, bedtime: "", waketime: "", sleepMinutes: null, state: "", factors: [], sleepLog: "", dreamLog: "", successLog: "", gratitudeLog: "", note: "" }
    });
  }
  function openEditRecord(record) {
    setDialog({ type: "record", mode: "edit", initial: record });
  }
  function openTodayRecord() {
    const existing = state.records[today];
    if (existing) openEditRecord(existing);
    else openNewRecord(today);
  }
  function openMorningNote() {
    if (!latestQuote) {
      setDialog({ type: "quoteEmpty" });
      return;
    }
    setDialog({
      type: "share",
      date: latestQuoteDateValue,
      quoteId: state.quotes[latestQuoteDateValue],
      returnTo: null,
      titleKey: "quote.cardTitle"
    });
  }
  function openFirstMissingSleep() {
    const missing = week.records.find((record) => record.sleepMinutes === null);
    if (missing) openEditRecord(missing);
  }
  function saveRecord(data) {
    if (!dialog || dialog.type !== "record") return;
    const now2 = Date.now();
    const next = { ...state, records: { ...state.records } };
    let reward = null;
    if (dialog.mode === "new") {
      if (state.records[data.date]) return;
      next.records[data.date] = { ...data, createdAt: now2, updatedAt: now2 };
      if (!state.quotes[data.date] || !quoteById(state.quotes[data.date])) {
        const chosen = pickQuote(state.quotes);
        next.quotes = { ...state.quotes, [data.date]: chosen.id };
        reward = { date: data.date, quoteId: chosen.id };
      }
    } else {
      const originalDate = dialog.initial.date;
      const existing = state.records[originalDate] ?? {};
      next.records[originalDate] = {
        ...existing,
        ...data,
        date: originalDate,
        createdAt: existing.createdAt ?? now2,
        updatedAt: now2
      };
    }
    commit(next);
    clearRecordDraft(dialog.mode, dialog.initial.date);
    setWeekStart(weekStartOf(data.date));
    notify(t("records.saved", { date: shortDate(data.date, t) }));
    if (reward) setDialog({ type: "quote", date: reward.date, quoteId: reward.quoteId });
    else setDialog(null);
  }
  function deleteRecord(date) {
    const next = { ...state, records: { ...state.records }, quotes: { ...state.quotes } };
    delete next.records[date];
    delete next.quotes[date];
    commit(next);
    clearRecordDraft("edit", date);
    clearRecordDraft("new", date);
    setDialog(null);
    notify(t("records.deleted", { date: shortDate(date, t) }));
  }
  function saveWeekReview(note) {
    const key = weekReviewKey(week.weekStart);
    const existed = Boolean(state.reviews[key]);
    commit({ ...state, reviews: { ...state.reviews, [key]: { note, doneAt: Date.now() } } });
    notify(existed ? t("review.updated") : t("review.points", { n: POINTS.weekReview }));
  }
  function saveStageReview(note) {
    const key = stageReviewKey(stage.start);
    const existed = Boolean(state.reviews[key]);
    commit({ ...state, reviews: { ...state.reviews, [key]: { note, doneAt: Date.now() } } });
    notify(existed ? t("review.updated") : t("review.points", { n: POINTS.stageReview }));
  }
  function goPrevWeek() {
    setWeekStart(addDays(weekStart, -7));
  }
  function goNextWeek() {
    if (weekStart < currentWeek) setWeekStart(addDays(weekStart, 7));
  }
  const weekReview = state.reviews[weekReviewKey(week.weekStart)] ?? null;
  const stageReview = state.reviews[stageReviewKey(stage.start)] ?? null;
  const weekAiKey = analysisKey("week", week.weekStart);
  const stageAiKey = analysisKey("stage", stage.start);
  const weekAiPayload = analysisEligible(state, "week", week.weekStart) ? buildAnalysisPayload(state, "week", week.weekStart, t("locale.code")) : null;
  const stageAiPayload = analysisEligible(state, "stage", stage.start) ? buildAnalysisPayload(state, "stage", stage.start, t("locale.code")) : null;
  const weekAiEntry = state.analyses[weekAiKey] ?? null;
  const stageAiEntry = state.analyses[stageAiKey] ?? null;
  const weekAiProps = weekAiPayload ? {
    ai: state.ai,
    entry: weekAiEntry,
    busy: Boolean(aiBusy[weekAiKey]),
    error: aiError[weekAiKey] || null,
    stale: Boolean(weekAiEntry && !analysisEntryFresh(weekAiEntry, analysisFingerprint(weekAiPayload))),
    onEnable: requestAiEnable,
    onDisable: disableAiAnalysis,
    onRegenerate: () => {
      void runAnalysis("week", week.weekStart);
    }
  } : null;
  const stageAiProps = stageAiPayload ? {
    ai: state.ai,
    entry: stageAiEntry,
    busy: Boolean(aiBusy[stageAiKey]),
    error: aiError[stageAiKey] || null,
    stale: Boolean(stageAiEntry && !analysisEntryFresh(stageAiEntry, analysisFingerprint(stageAiPayload))),
    onEnable: requestAiEnable,
    onDisable: disableAiAnalysis,
    onRegenerate: () => {
      void runAnalysis("stage", stage.start);
    }
  } : null;
  const openDates = week.dates.filter((date) => date <= today && !state.records[date]);
  const newRecordDate = openDates.includes(today) ? today : openDates[0] ?? null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: dialog ? "sc-page sc-pageLocked" : "sc-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: styles_default } }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-canvas", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "sc-header", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-heading", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "sc-title", children: t("panel.title") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-headerActions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sc-badge", title: t("badge.localTitle"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-dot", "aria-hidden": "true" }),
            t("badge.local")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-pointsMenu", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "span",
              {
                className: "sc-badge sc-badgePoints sc-pointsTrigger",
                tabIndex: 0,
                "aria-describedby": "sc-points-panel",
                children: t("points.badge", { n: points.total })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: "sc-points-panel", className: "sc-pointsPopover", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PointsCard, { t, points }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: openTodayRecord, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" }),
            state.records[today] ? t("action.editToday") : t("action.logSleep")
          ] })
        ] })
      ] }),
      onOpenSettings || onOpenBackup ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sc-webbar", "aria-label": t("web.toolbar"), children: [
        onOpenSettings ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-webbarBtn", onClick: onOpenSettings, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "settings", size: 14 }),
          t("web.aiSettings")
        ] }) : null,
        onOpenBackup ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "sc-webbarBtn", onClick: onOpenBackup, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "download", size: 14 }),
          t("web.backup")
        ] }) : null
      ] }) : null,
      storageFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-banner", role: "alert", children: t("toast.storage") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sections", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodayStrip, { t, today, onOpenNote: openMorningNote }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          WeekOverview,
          {
            t,
            week,
            currentWeek,
            onPrev: goPrevWeek,
            onNext: goNextWeek,
            onThisWeek: () => setWeekStart(currentWeek),
            onMissingSleep: openFirstMissingSleep,
            today,
            wisdomStartedOn: state.wisdom && state.wisdom.startedOn,
            onOpenWisdom: () => setDialog({ type: "wisdom" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          RecordsSection,
          {
            t,
            records: week.records,
            onAdd: newRecordDate ? () => openNewRecord(newRecordDate) : void 0,
            onEdit: openEditRecord,
            onDelete: (date) => setDialog({ type: "delete", date })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          WeeklyReport,
          {
            t,
            week,
            analysis: weekAnalysis,
            review: weekReview,
            isCurrent: week.weekStart === currentWeek,
            onSaveReview: saveWeekReview,
            aiProps: weekAiProps
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          StageSection,
          {
            t,
            stage,
            analysis: stageAnalysis,
            review: stageReview,
            currentWeek,
            weeklyReviews: state.reviews,
            onSaveReview: saveStageReview,
            aiProps: stageAiProps
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "sc-footer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-footerLinks", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              className: "sc-footerLink",
              onClick: () => setDialog({ type: "guide" }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "info", size: 14 }),
                t("footer.guide")
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "a",
            {
              className: "sc-footerLink",
              href: FEEDBACK_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "message", size: 14 }),
                t("footer.feedback")
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              className: "sc-footerLink",
              onClick: () => setDialog({ type: "support" }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "heart", size: 14 }),
                t("footer.support")
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("footer.local") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("footer.disclaimer") })
      ] })
    ] }),
    dialog?.type === "record" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      RecordDialog,
      {
        t,
        mode: dialog.mode,
        initial: dialog.initial,
        existingRecords: state.records,
        today,
        onSave: saveRecord,
        onClose: () => setDialog(null)
      },
      `${dialog.mode}:${dialog.initial.date}`
    ) : null,
    dialog?.type === "delete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      ConfirmDialog,
      {
        t,
        date: dialog.date,
        onConfirm: () => deleteRecord(dialog.date),
        onClose: () => setDialog(null)
      }
    ) : null,
    dialog?.type === "quoteEmpty" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteEmptyDialog, { t, onClose: () => setDialog(null) }) : null,
    dialog?.type === "aiConsent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiConsentDialog, { t, onAgree: enableAiAnalysis, onClose: () => setDialog(null) }) : null,
    dialog?.type === "support" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportDialog, { t, onClose: () => setDialog(null) }) : null,
    dialog?.type === "guide" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuideDialog, { t, onClose: closeGuide }) : null,
    dialog?.type === "wisdom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      WisdomDialog,
      {
        t,
        today,
        startedOn: state.wisdom && state.wisdom.startedOn,
        onClose: () => setDialog(null)
      }
    ) : null,
    dialog?.type === "quote" ? (() => {
      const quote = quoteById(dialog.quoteId);
      return quote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        QuoteDialog,
        {
          t,
          date: dialog.date,
          quote,
          onShare: () => setDialog({
            type: "share",
            date: dialog.date,
            quoteId: dialog.quoteId,
            returnTo: "quote"
          }),
          onClose: () => setDialog(null)
        }
      ) : null;
    })() : null,
    dialog?.type === "share" ? (() => {
      const quote = quoteById(dialog.quoteId);
      if (!quote) return null;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        ShareDialog,
        {
          t,
          date: dialog.date,
          quote,
          titleKey: dialog.titleKey,
          qrImage: share?.qrImage || null,
          shareUrl: share?.url || "",
          qrFallback: share?.qrFallback,
          shareNote: share?.shareNote || "",
          onClose: () => {
            if (dialog.returnTo === "quote") {
              setDialog({ type: "quote", date: dialog.date, quoteId: dialog.quoteId });
            } else {
              setDialog(null);
            }
          }
        },
        `${dialog.date}:${dialog.quoteId}`
      );
    })() : null,
    extras,
    toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-toast", role: "status", children: toast.text }) : null
  ] });
}

// web/src/BackupDialog.jsx
var import_react2 = require("react");

// web/src/backup.js
var BACKUP_APP = "sleep-healing-web";
var BACKUP_FORMAT_VERSION = 1;
function fail(code, detail) {
  const error = new Error(detail || code);
  error.code = code;
  return error;
}
function storedState() {
  let raw;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    throw fail("storage");
  }
  if (!raw) return ensureWisdomStarted(emptyState());
  try {
    return ensureWisdomStarted(sanitizeState(JSON.parse(raw)));
  } catch {
    throw fail("invalid");
  }
}
function summarizeState(state) {
  const dates = Object.keys(state.records || {}).sort();
  return {
    records: dates.length,
    reviews: Object.keys(state.reviews || {}).length,
    analyses: Object.keys(state.analyses || {}).length,
    from: dates[0] || "",
    to: dates[dates.length - 1] || ""
  };
}
function dateStamp(date = /* @__PURE__ */ new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    "-",
    pad(date.getHours()),
    pad(date.getMinutes())
  ].join("");
}
function buildBackupPackage() {
  const state = storedState();
  return {
    fileName: `sleep-healing-backup-${dateStamp()}.json`,
    data: {
      app: BACKUP_APP,
      formatVersion: BACKUP_FORMAT_VERSION,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      state
    },
    summary: summarizeState(state)
  };
}
function downloadBackup() {
  const { fileName, data } = buildBackupPackage();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = "noopener";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 3e3);
  return fileName;
}
function parseBackup(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw fail("invalid");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw fail("invalid");
  let state = parsed;
  if (parsed.app === BACKUP_APP) {
    if (parsed.formatVersion !== BACKUP_FORMAT_VERSION) throw fail("unsupported");
    state = parsed.state;
  }
  if (!state || typeof state !== "object" || Array.isArray(state)) throw fail("invalid");
  if (state.version !== STATE_VERSION) {
    throw fail(typeof state.version === "number" ? "unsupported" : "invalid");
  }
  let clean;
  try {
    clean = sanitizeState(state);
  } catch {
    throw fail("invalid");
  }
  const hadRecords = state.records && typeof state.records === "object" && Object.keys(state.records).length > 0;
  if (hadRecords && Object.keys(clean.records || {}).length === 0) throw fail("invalid");
  return ensureWisdomStarted(clean);
}
function restoreBackup(cleanState) {
  try {
    downloadBackup();
  } catch {
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanState));
  } catch {
    throw fail("storage");
  }
  return cleanState;
}

// web/src/BackupDialog.jsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function importErrorKey(error) {
  if (error?.code === "unsupported") return "web.importUnsupported";
  if (error?.code === "invalid") return "web.importInvalid";
  return "web.importFileError";
}
function BackupDialog({ t, onClose, onRestored }) {
  const fileInput = (0, import_react2.useRef)(null);
  const [pending, setPending] = (0, import_react2.useState)(null);
  const [errorKey, setErrorKey] = (0, import_react2.useState)("");
  const [busy, setBusy] = (0, import_react2.useState)(false);
  function handleDownload() {
    setErrorKey("");
    try {
      downloadBackup();
    } catch {
      setErrorKey("web.exportFailed");
    }
  }
  function openPicker() {
    setErrorKey("");
    if (fileInput.current) {
      fileInput.current.value = "";
      fileInput.current.click();
    }
  }
  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPending(null);
    setErrorKey("");
    if (file.size > 8 * 1024 * 1024) {
      setErrorKey("web.importInvalid");
      return;
    }
    try {
      const text = await file.text();
      const state = parseBackup(text);
      setPending({ name: file.name, state, summary: summarizeState(state) });
    } catch (error) {
      setErrorKey(importErrorKey(error));
    }
  }
  function handleRestore() {
    if (!pending || busy) return;
    setBusy(true);
    setErrorKey("");
    try {
      const restored = restoreBackup(pending.state);
      if (onRestored) onRestored(restored);
      else window.location.reload();
    } catch {
      setBusy(false);
      setErrorKey("web.importFailed");
    }
  }
  const summary = pending?.summary;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Dialog, { t, title: t("web.backupTitle"), onClose, className: "web-dialog", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sc-dialogBody", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "web-intro", children: t("web.backupIntro") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "web-note", children: t("web.backupNote") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "web-backupActions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "sc-btn sc-btnPrimary", onClick: handleDownload, children: t("web.backupDownload") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "sc-btn", onClick: openPicker, children: t("web.backupRestore") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          ref: fileInput,
          className: "web-fileInput",
          type: "file",
          accept: ".json,application/json",
          tabIndex: -1,
          "aria-hidden": "true",
          onChange: handleFile
        }
      )
    ] }),
    errorKey ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "web-testResult web-testErr", role: "alert", children: t(errorKey) }) : null,
    pending && summary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "web-backupPreview", "aria-label": t("web.backupFileChosen", { name: pending.name }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "web-backupFile", children: t("web.backupFileChosen", { name: pending.name }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "web-backupStats", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("web.statsRecords", { n: summary.records }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("web.statsReviews", { n: summary.reviews }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("web.statsAnalyses", { n: summary.analyses }) })
      ] }),
      summary.from ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "web-hint", children: t("web.backupRange", { from: summary.from, to: summary.to }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "web-warning", children: t("web.importWarning") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "web-backupConfirm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "sc-btn sc-btnPrimary",
            disabled: busy,
            onClick: handleRestore,
            children: t("web.importConfirm")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "sc-btn",
            disabled: busy,
            onClick: () => {
              setPending(null);
              setErrorKey("");
            },
            children: t("web.cancel")
          }
        )
      ] })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sc-dialogActions sc-dialogActionsInBody web-dialogActions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "web-actionSpacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "sc-btn", onClick: onClose, children: t("action.close") })
    ] })
  ] }) });
}

// src/locales.js
var NS = "sleepcycle.view";
var en = {
  "panel.title": "Sleep Tracking and Healing",
  "badge.local": "Records on this device",
  "badge.localTitle": "Records stay in this browser's local storage and are never sent over the network. Clearing site data will erase them.",
  "action.logSleep": "Log sleep",
  "action.editToday": "Edit today",
  "action.addRecord": "Add record",
  "action.addFirst": "Log your first night",
  "action.cancel": "Cancel",
  "action.clearDraft": "Clear draft",
  "action.save": "Save record",
  "action.edit": "Edit",
  "action.delete": "Delete",
  "action.close": "Close",
  "action.gotIt": "Got it",
  "action.backThisWeek": "Back to this week",
  "action.addFactor": "Add",
  "action.completeReview": "Complete review",
  "action.saveReview": "Save review",
  "action.editReview": "Edit review",
  "action.confirmDelete": "Delete record",
  "action.viewSource": "View source",
  "action.addMissingSleep": "Add actual sleep",
  "date.md": "{month}/{day}",
  "date.mdLong": "{month}/{day}",
  "date.ymd": "{month}/{day}/{year}",
  "locale.code": "en-US",
  "today.eyebrow": "Today",
  "today.aria": "Today's date and daily tune-in",
  "today.tuneLabel": "Daily tune-in",
  "wisdom.eyebrow": "SLEEP REVOLUTION \xB7 SLEEP WISDOM",
  "wisdom.title": "Sleep Revolution \xB7 14 sleep wisdom points",
  "wisdom.today": "Today",
  "wisdom.viewAll": "View all 14",
  "wisdom.dialogIntro": "One point is shown each day. Here is the full collection \u2014 open it whenever you want to revisit a point.",
  "wisdom.group.type": "Sleep types",
  "wisdom.group.routine": "The wind-down and wake-up routines",
  "wisdom.listAria": "Fourteen sleep wisdom points from Sleep Revolution",
  "week.dayRange": "{start} \u2013 {end}",
  "week.label": "Week {n}",
  "week.thisWeek": "This week",
  "week.previous": "Previous week",
  "week.next": "Next week",
  "weekday.mon": "Mon",
  "weekday.tue": "Tue",
  "weekday.wed": "Wed",
  "weekday.thu": "Thu",
  "weekday.fri": "Fri",
  "weekday.sat": "Sat",
  "weekday.sun": "Sun",
  "unit.cycles": "cycles",
  "unit.days": "days",
  "unit.nights": "nights",
  "overview.total": "Week total",
  "overview.avg": "Recorded-night average",
  "overview.days": "Days recorded",
  "overview.goal": "35-cycle reference",
  "overview.totalNote": "Nights with cycle data: {n}",
  "overview.avgNote": "Across {n} nights with actual sleep",
  "overview.daysNote": "Nights with cycle data: {n}",
  "overview.goalInProgress": "In progress",
  "overview.goalNoteGap": "{n} cycles from the full-week reference",
  "overview.goalNoteMet": "Full-week reference reached",
  "overview.goalNoteNoData": "Needs actual sleep",
  "overview.goalNoteInProgress": "Look at the whole week; today is not a verdict.",
  "overview.goalNotePartial": "{n}/7 days recorded; view this as a partial picture",
  "overview.empty": "Nothing recorded this week yet. Start with one night when you feel like it.",
  "overview.noCycles": "{n} days recorded, but no actual sleep duration yet, so cycles cannot be calculated.",
  "overview.progressAria": "Cycles recorded in the selected week: {value}. The scale marks 30 and {target} cycles.",
  "overview.noteToggle": "Show note for {label}",
  "overview.none": "\u2014",
  "records.title": "Daily records",
  "records.weekCount": "{n} this week",
  "records.empty.title": "No records this week",
  "records.empty.body": "Note bedtime, wake time and actual sleep cycles (in steps of 0.5), then choose any wind-down factors. The weekly summary updates on its own.",
  "records.timeLabel": "Bedtime \u2192 wake",
  "records.sleepLabel": "Actual sleep",
  "records.sleepMissing": "Not filled in",
  "records.sleepHours": "{n} hours",
  "records.cycles": "{n} cycles",
  "records.stateLabel": "Current state",
  "records.factorsLabel": "Wind-down habits / factors",
  "records.sleepLogLabel": "Sleep notes",
  "records.dreamLogLabel": "Dream notes",
  "records.successLogLabel": "Success diary",
  "records.gratitudeLogLabel": "Gratitude diary",
  "records.noteLabel": "Present-moment awareness",
  "records.noFactors": "None selected",
  "records.editAria": "Edit the record for {date}",
  "records.deleteAria": "Delete the record for {date}",
  "records.deleteTitle": "Delete this record?",
  "records.deleteBody": "The record for {date} will be deleted and cannot be restored. Points update with the record count.",
  "records.saved": "Saved the record for {date}",
  "records.deleted": "Deleted the record for {date}",
  "records.detailsShow": "Show details",
  "records.detailsHide": "Hide details",
  "duration.hoursMinutes": "{h} h {m} min",
  "duration.minutes": "{n} min",
  "form.newTitle": "Log sleep",
  "form.editTitle": "Edit record",
  "form.draftRestored": "Restored the text you left unsaved last time.",
  "form.date": "Sleep date (wake-up day)",
  "form.dateHint": "Choose the day you woke up. Asleep at 23:00 on the 18th and awake at 07:00 on the 19th \u2192 choose the 19th.",
  "form.bedtime": "Bedtime",
  "form.waketime": "Wake time",
  "form.sleep": "Actual sleep duration (optional)",
  "form.sleepPlaceholder": "e.g. 5.5",
  "form.sleepUnit": "cycles",
  "form.sleepHelp": "Fill in bedtime and wake time first: the default is estimated from time in bed and rounded to the nearest half cycle. Adjust it to your actual sleep, or use the up and down buttons to change it by 0.5 cycle. Leave blank to exclude this night from cycle totals.",
  "form.sleepPreview": "\u2248 {n} hours",
  "form.sleepPreviewInline": "\xB7 \u2248 {n} h",
  "form.sleepRecalc": "Recalculate from times",
  "form.sleepStepGroup": "Adjust sleep cycles",
  "form.sleepStepUp": "Increase by 0.5 cycles",
  "form.sleepStepDown": "Decrease by 0.5 cycles",
  "form.sleepCurrent": "Current value: {n} cycles",
  "form.state": "Current state",
  "form.stateHint": "Pick the closest match.",
  "form.factors": "Wind-down habits / factors",
  "form.factorsHint": "Choose any that apply or add your own. Before saving, check whether unchecked factors really did not occur.",
  "form.windowPreview": "Crosses midnight \xB7 {start} {bedtime} \u2192 {end} {waketime} \xB7 {duration} in bed",
  "form.windowPreviewSameDay": "{start} {bedtime} \u2192 {end} {waketime} \xB7 {duration} in bed",
  "form.sameTime": "Bedtime and wake time cannot be the same.",
  "form.sleepOverWindow": "Actual sleep is more than half a cycle beyond the time in bed ({duration}). Check the times or the sleep cycles.",
  "form.customPlaceholder": "Add a custom factor\u2026",
  "form.customAria": "Custom wind-down factor",
  "form.sleepLog": "Sleep notes (optional)",
  "form.sleepLogPlaceholder": "What would you like to remember about sleep before waking?",
  "form.sleepLogMax": "Sleep notes can be up to 500 characters.",
  "form.dreamLog": "Dream notes (optional)",
  "form.dreamLogPlaceholder": "Any dream fragments or feelings on waking\u2026",
  "form.dreamLogMax": "Dream notes can be up to 500 characters.",
  "form.successLog": "Success diary (optional)",
  "form.successLogPlaceholder": "Today, even a tiny thing I did or a small step forward counts\u2026",
  "form.successLogMax": "Success diary can be up to 500 characters.",
  "form.gratitudeLog": "Gratitude diary (optional)",
  "form.gratitudeLogPlaceholder": "What or who would I like to thank today, even something very small\u2026",
  "form.gratitudeLogMax": "Gratitude diary can be up to 500 characters.",
  "form.note": "Present-moment awareness (optional)",
  "form.notePlaceholder": "A line about how you feel right now\u2026",
  "form.dateTaken": "There is already a record for this date. Close this form and edit it instead.",
  "form.dateRequired": "Choose a valid date.",
  "form.dateFuture": "The date cannot be later than today.",
  "form.timeRequired": "Enter both bedtime and wake time.",
  "form.sleepInvalid": "Enter 0.5 to 16 cycles in steps of 0.5, for example 5.5.",
  "form.stateRequired": "Choose a current state.",
  "form.factorInvalid": "Custom factors must be 1\u201324 characters.",
  "form.factorDuplicate": "That factor is already selected.",
  "form.removeFactor": "Remove {name}",
  "form.noteMax": "Present-moment awareness can be up to 200 characters.",
  "form.dateFixed": "The date is the wake-up day and cannot be changed after saving. Delete and add it again to change it.",
  "form.optional": "Optional",
  "quickFill.title": "Whole-night entry",
  "quickFill.placeholder": "Send the whole entry; I\u2019ll pick out the fields. You can write in this order: bedtime, wake time, current state, sleep notes, dream notes, present awareness, success diary, gratitude diary.",
  "quickFill.apply": "Fill the form",
  "quickFill.clear": "Clear",
  "quickFill.empty": "Add a few words first, then choose \u201CFill the form\u201D.",
  "quickFill.nothingFound": "Nothing could be identified. Try headings like \u201CSleep notes: \u2026\u201D or \u201CSleep data: asleep 22:30, awake 06:57\u201D.",
  "quickFill.filled": "Filled {n} fields. Check the form below, then save.",
  "quickFill.failed": "Could not read that text. Please try again.",
  "state.energized": "Energized",
  "state.steady": "Steady",
  "state.tired": "Tired",
  "state.foggy": "Foggy",
  "state.tense": "Tense",
  "state.low": "Low",
  "factor.caffeine": "Caffeine (afternoon or evening)",
  "factor.alcohol": "Alcohol",
  "factor.lateMeal": "Late or heavy meal",
  "factor.screens": "Screens or bright light before bed",
  "factor.hardExercise": "Intense exercise before bed",
  "factor.stress": "Stress or rumination",
  "factor.nap": "Daytime nap",
  "factor.regularRoutine": "Regular sleep schedule",
  "factor.reading": "Reading before bed",
  "factor.windDown": "Wind-down practice (breathing, meditation, etc.)",
  "factor.calmRoom": "Quiet, dim room",
  "factor.daylight": "Daytime outdoor light",
  "quote.firstTitle": "This day's record is complete",
  "quote.firstBody": "A randomly chosen line to mark your first entry for the day.",
  "quote.cardTitle": "Morning note",
  "quote.afterSaveTitle": "Today's morning note",
  "quote.kind.energy": "Energy",
  "quote.kind.awareness": "Awareness",
  "quote.collection.mindful": "Mindfulness",
  "quote.collection.frequency": "Frequency tuning",
  "quote.collection.original": "Original",
  "quote.collection.classic": "Classic",
  "quote.source": "Source",
  "quote.empty": "After your first record for a day, a random morning line appears here, with its source or marked as original.",
  "quote.share": "Share",
  "quote.openAria": "Open morning note",
  "share.title": "Share this line",
  "share.subtitle": "Save the image and share it wherever feels right.",
  "share.previewLabel": "Share card preview",
  "share.copy": "Copy text",
  "share.copied": "Copied. Paste it wherever you like.",
  "share.copyError": "Could not copy. Try again.",
  "share.saveImage": "Save image",
  "share.imageSaved": "Download started. Check your browser downloads.",
  "share.imageError": "Could not create the image. Try again.",
  "share.imageHint": "1080 \xD7 1440 \xB7 save the image to post it",
  "share.cardBrand": "Sleep Tracking and Healing \xB7 Morning Note",
  "share.cardTagline": "Today begins with this line.",
  "share.qrLabel": "Personal WeChat",
  "share.qrPlaceholder": "Placeholder",
  "share.qrPlaceholderHint": "QR code coming soon",
  "share.qrCaption": "Scan \xB7 Add Xiao Luo on WeChat and note \u201Csleep\u201D to join",
  "report.week.title": "Weekly summary",
  "report.weekCount": "{n} entries",
  "report.stage.title": "Three-week stage summary",
  "report.stageCount": "{n} records across 3 weeks",
  "weekReport.empty": "No records this week yet. This summary will update as you add them.",
  "weekReport.noCycles": "{days} days are recorded this week, but no actual sleep duration has been entered, so cycles cannot be calculated yet. Add it and the summary will update.",
  "weekReport.summary": "You recorded {days} days this week, {cycleDays} with actual sleep: {total} cycles in total and a recorded-night average of {average} cycles. That is about {percent}% of the 35-cycle weekly reference.",
  "weekReport.summaryInProgress": "So far this week you have recorded {days} days, {cycleDays} with actual sleep: {total} cycles and a recorded-night average of {average} cycles.",
  "weekReport.gap": "{gap} cycles from the 35-cycle weekly reference.",
  "weekReport.met": "The 35-cycle weekly reference is reached, {extra} cycles above it.",
  "weekReport.inProgress": "This week is still in progress. These are only the amounts logged so far; there is nothing to settle today.",
  "weekReport.partial": "Recorded {n}/7 days; this summary shows only what is logged and does not judge sleep as good or bad.",
  "stage.inProgress": "Stage in progress",
  "stage.ended": "Stage ended",
  "stage.meta": "Each stage is three calendar weeks, starting on a Monday.",
  "stage.earlyTitle": "The three-week summary needs a little more time",
  "stage.earlyBody": "This stage has less than two weeks of records so far. Keep recording at your own pace; the stage report will take shape here as the weeks fill in.",
  "stage.total": "Stage total",
  "stage.avg": "Daily average",
  "stage.days": "Days recorded",
  "stage.goal": "Stage goal",
  "stage.goalNote": "105 cycles = 35 \xD7 3",
  "stage.summary": "Across these three weeks you recorded {days} days, {cycleDays} with actual sleep: {total} cycles in total and a recorded-night average of {average} cycles, about {percent}% of the 105-cycle stage reference.",
  "stage.summaryInProgress": "So far in these three weeks you have recorded {days} days, {cycleDays} with actual sleep: {total} cycles and a recorded-night average of {average} cycles.",
  "stage.summaryEmpty": "No records in this three-week stage yet.",
  "stage.noCycles": "{days} days are recorded in this stage, but none has an actual sleep duration yet, so cycles cannot be calculated.",
  "stage.partial": "Recorded {n}/21 days in this stage; the summary shows only what is logged and does not judge sleep as good or bad.",
  "stage.gap": "{gap} cycles from the 105-cycle stage reference.",
  "stage.met": "The 105-cycle stage reference is reached, {extra} cycles above it.",
  "stage.inProgressNote": "This three-week stage is still in progress. Keep recording at your own pace and look back when it ends.",
  "stage.goalInProgress": "In progress",
  "stage.goalNoteInProgress": "Review when the stage ends",
  "stage.weekBreakdown": "The three weeks",
  "stage.weekIndex": "Week {n}",
  "stage.weekTotals": "{total} cycles \xB7 recorded {days} days",
  "stage.weekNoCycles": "Recorded {days} days \xB7 no actual sleep yet",
  "stage.weekEmpty": "No records this week",
  "stage.weeklyNotesTitle": "Your weekly review notes",
  "stage.weekNoteLabel": "Week {n}",
  "stage.reviewedWeeks": "{n} of 3 weeks have a completed weekly review.",
  "stage.reviewHint": "Look back over the three weeks and note what to watch or adjust next.",
  "factor.title": "Factor observations",
  "factor.intro": "Average cycles with and without each factor, using nights that have actual sleep recorded.",
  "factor.threshold": "Sample threshold: at least {total} nights with actual sleep, including at least {group} nights with the factor and {group} without it.",
  "factor.deltaRule": "A mean difference of at least {delta} cycles is labelled a favorable or unfavorable clue; anything smaller is shown as no clear association yet.",
  "factor.insufficientTotal": "This period has fewer than {total} nights with actual sleep, so factor comparison is off for now.",
  "factor.noFactors": "There are no wind-down factors recorded on nights with actual sleep yet, so there is nothing to compare.",
  "factor.preliminary": "These are only preliminary clues. A group comparison does not prove cause and effect, and it can change as you add records; do not treat it as a conclusion.",
  "factor.group.favorable": "Favorable clue",
  "factor.group.unfavorable": "Unfavorable clue",
  "factor.group.unclear": "No clear association yet",
  "factor.group.none": "None yet",
  "factor.insufficient": "Not enough data to compare",
  "factor.with": "With factor: nights {n} \xB7 avg {avg} cycles",
  "factor.without": "Without factor: nights {n} \xB7 avg {avg} cycles",
  "factor.diff": "Mean difference: {diff} cycles",
  "factor.insufficientItem": "With factor {withN} \xB7 without {withoutN}",
  "factor.correlation": "Correlation is not causation. These are only co-occurrences in your own records, not medical diagnosis or treatment advice.",
  "factor.nightsCount": "Nights analysed: {n}",
  "factor.thresholdSummary": "Threshold: {total} nights with cycle data, at least {group} per group",
  "review.week.title": "Weekly review",
  "review.stage.title": "Stage review",
  "review.placeholder": "What stood out this week? Which factors are worth watching next week? (Optional)",
  "review.stagePlaceholder": "What did you notice across these three weeks, and what might you adjust next? (Optional)",
  "review.needRecord": "Add a record first, then review.",
  "review.done": "Reviewed",
  "review.doneAt": "Completed {date}",
  "review.points": "Review saved, +{n} points",
  "review.updated": "Review updated",
  "review.noteLabel": "Review note (optional)",
  "points.title": "Points",
  "points.subtitle": "Records and reviews only",
  "points.record": "Records {n} \xD7 10",
  "points.week": "Weekly reviews {n} \xD7 20",
  "points.stage": "Stage reviews {n} \xD7 30",
  "points.rule": "Points come from your current records and reviews, never from cycle counts.",
  "points.badge": "Points {n}",
  "points.hoverHint": "Hover or focus to see how points add up",
  "import.title": "Import options",
  "import.manual": "Manual entries",
  "import.manualDesc": "Available now: add and edit each day's record directly.",
  "import.current": "Current method",
  "import.apple": "Apple Health",
  "import.reserved": "Reserved \xB7 not connected",
  "import.appleDesc": "Reserved as an optional import method. This version does not connect to HealthKit or read Apple Health data or export files.",
  "import.disabledButton": "Choose export file (not available yet)",
  "ai.eyebrow": "DeepSeek \xB7 sleep observation",
  "ai.weekTitle": "Let DeepSeek read this week with you",
  "ai.stageTitle": "Let DeepSeek read these three weeks with you",
  "ai.intro": "When automatic analysis is on, DeepSeek reads this period\u2019s sleep rhythm, records, dreams and diaries and writes a gentle observation. Results are saved in this browser only.",
  "ai.enable": "Turn on automatic analysis",
  "ai.consentTitle": "Before DeepSeek reads your records",
  "ai.consentBody": "Your records are stored in this browser\u2019s local storage. To write an observation, the plugin sends the selected period\u2019s record content directly to the model provider configured in DSH over HTTPS. No plugin server is involved.",
  "ai.consentDataTitle": "Content included in the analysis",
  "ai.consentData": "Sleep and wake times, sleep cycles, current state, factors, sleep notes, dream notes, present-moment awareness, success diary, gratitude diary, weekly/stage review notes, and the statistics derived from them.",
  "ai.consentAuto": "While it is on, DeepSeek automatically generates an observation for each eligible week and three-week stage. If that period\u2019s records change, a new observation is generated for the new content.",
  "ai.consentOff": "You can turn automatic analysis off at any time. Turning it off stops new requests; observations already saved in this browser remain.",
  "ai.consentMedical": "DeepSeek\u2019s observation is for self-reflection only. It is not a medical diagnosis or treatment advice.",
  "ai.consentAgree": "I understand \u2014 turn it on",
  "ai.loading": "DeepSeek is reading this period\u2026",
  "ai.loadingHint": "This may take a few seconds. You can keep using the page.",
  "ai.retry": "Try again",
  "ai.regenerate": "Generate again",
  "ai.generatedAt": "Generated {date}",
  "ai.stale": "The records for this period changed after this observation. Generate again to include the new content.",
  "ai.disabled": "Automatic analysis is off. Previous observations are kept.",
  "ai.turnOff": "Turn off automatic analysis",
  "ai.turnedOn": "Automatic analysis is on. DeepSeek will start in a moment.",
  "ai.turnedOff": "Automatic analysis turned off.",
  "ai.errorPrefix": "The observation could not be generated this time.",
  "ai.error.unauthorized": "Your DSH sign-in may have expired. Refresh the page and try again.",
  "ai.error.not_enough_records": "There is not enough recorded content for this period yet.",
  "ai.error.invalid_period": "This period does not match the request. Switch the week and try again.",
  "ai.error.model_unavailable": "No DeepSeek model is configured in DSH right now. Check the model setting and try again.",
  "ai.error.model_timeout": "DeepSeek took too long to reply. Try again later.",
  "ai.error.model_failed": "The model could not finish the observation. Try again later.",
  "ai.error.unreadable_response": "The reply was not in the expected form. Try again.",
  "ai.error.network": "The request could not reach the analysis service. Check your connection and try again.",
  "ai.error.unknown": "Please try again later.",
  "ai.field.seen": "What was seen",
  "ai.field.observation": "Possible connections",
  "ai.field.suggestion": "One small thing for today",
  "ai.field.closing": "A line to keep",
  "ai.footerNote": "Generated by {model} for this analysis. Saved in this browser only. Not a medical diagnosis.",
  "guide.title": "Welcome to Sleep Tracking and Healing",
  "guide.intro": "First time here? A few small things to know. They will tuck themselves away afterward \u2014 reopen this guide anytime from \u201CGuide\u201D in the footer.",
  "guide.close": "Got it, start recording",
  "guide.dateTitle": "The date is the morning you wake up",
  "guide.sleepTitle": "Cycles follow your actual sleep",
  "guide.sleepNote": "1 cycle = 90 minutes. Leave actual sleep blank and the night will not count toward cycle totals.",
  "guide.stateTitle": "State and wind-down factors",
  "guide.reviewTitle": "Weekly and three-week reviews",
  "guide.reviewBody": "Weekly summaries update as you record. Each stage is three calendar weeks; its summary appears after two weeks of records. 35 cycles is only a weekly reference.",
  "guide.aiTitle": "DeepSeek sleep observation",
  "guide.aiBody": "Only after you agree is the selected period sent to the model configured in DSH for an observation. It is not medical diagnosis or treatment advice; turning off automatic analysis stops new analysis requests.",
  "footer.guide": "Guide",
  "footer.feedback": "Feedback & suggestions",
  "footer.support": "Support the author",
  "support.title": "Support Sleep Tracking and Healing",
  "support.intro": "If this has kept you company for a little while, you are welcome to buy me a coffee. Tipping is completely voluntary and never affects any feature.",
  "support.qrAlt": "WeChat Pay QR code",
  "support.scan": "Scan with WeChat to tip",
  "support.note": "Thank you for helping it grow. Payment goes directly through WeChat; this plugin does not record any tip information.",
  "footer.local": "Sleep records and observations are saved in this browser. When DeepSeek analysis is on, only the selected period is sent to your configured model provider to generate the observation.",
  "footer.disclaimer": "Sleep Tracking and Healing is a self-observation tool. DeepSeek observations are generated by a model and are not medical diagnosis or treatment advice.",
  "web.toolbar": "Page tools",
  "web.backup": "Backup & restore",
  "web.backupTitle": "Backup & restore",
  "web.backupIntro": "Backups are JSON files saved on your device. Download one before switching computers or clearing browser data.",
  "web.backupNote": "A backup includes sleep records, reviews and saved observations \u2014 never your API key or settings.",
  "web.backupDownload": "Download current backup",
  "web.backupRestore": "Restore from a file",
  "web.backupFileChosen": "Selected: {name}",
  "web.statsRecords": "{n} sleep records",
  "web.statsReviews": "{n} reviews",
  "web.statsAnalyses": "{n} saved observations",
  "web.backupRange": "{from} \u2013 {to}",
  "web.importWarning": "Restoring replaces all current records, reviews and observations. As a safety copy, the current data will be downloaded first.",
  "web.importConfirm": "Replace with this backup",
  "web.importFileError": "Could not read that file. Try again.",
  "web.importInvalid": "That does not look like a Sleep Tracking and Healing backup.",
  "web.importUnsupported": "This backup was made by an incompatible version.",
  "web.importFailed": "Restore failed: this browser would not let the page write to local storage.",
  "web.exportFailed": "Could not create the backup: local storage is unavailable in this browser.",
  "web.cancel": "Cancel",
  "toast.storage": "Could not write to local storage. This change may be lost when the page reloads. Check the browser's storage permission."
};
var zh = {
  "panel.title": "\u7761\u7720\u7597\u6108",
  "badge.local": "\u8BB0\u5F55\u5B58\u4E8E\u672C\u673A",
  "badge.localTitle": "\u7761\u7720\u8BB0\u5F55\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u7684\u672C\u5730\u5B58\u50A8\u3002\u5F00\u542F DeepSeek \u7761\u7720\u89C2\u5BDF\u540E\uFF0C\u6240\u9009\u65F6\u671F\u7684\u8BB0\u5F55\u5185\u5BB9\u4F1A\u53D1\u9001\u7ED9\u4F60\u914D\u7F6E\u7684\u6A21\u578B\u63D0\u4F9B\u65B9\u7528\u4E8E\u751F\u6210\u5206\u6790\uFF0C\u4E0D\u7ECF\u63D2\u4EF6\u670D\u52A1\u5668\u3002\u6E05\u9664\u7AD9\u70B9\u6570\u636E\u4F1A\u4E22\u5931\u8BB0\u5F55\u4E0E\u5206\u6790\u3002",
  "action.logSleep": "\u8BB0\u5F55\u7761\u7720",
  "action.editToday": "\u7F16\u8F91\u4ECA\u5929",
  "action.addRecord": "\u6DFB\u52A0\u8BB0\u5F55",
  "action.addFirst": "\u8BB0\u5F55\u7B2C\u4E00\u665A",
  "action.cancel": "\u53D6\u6D88",
  "action.clearDraft": "\u6E05\u7A7A\u8349\u7A3F",
  "action.save": "\u4FDD\u5B58\u8BB0\u5F55",
  "action.edit": "\u7F16\u8F91",
  "action.delete": "\u5220\u9664",
  "action.close": "\u5173\u95ED",
  "action.gotIt": "\u6536\u4E0B",
  "action.backThisWeek": "\u56DE\u5230\u672C\u5468",
  "action.addFactor": "\u6DFB\u52A0",
  "action.completeReview": "\u5B8C\u6210\u590D\u76D8",
  "action.saveReview": "\u4FDD\u5B58\u590D\u76D8",
  "action.editReview": "\u7F16\u8F91\u590D\u76D8",
  "action.confirmDelete": "\u5220\u9664\u8BB0\u5F55",
  "action.viewSource": "\u67E5\u770B\u51FA\u5904",
  "action.addMissingSleep": "\u8865\u5145\u5B9E\u9645\u7761\u7720",
  "date.md": "{month}\u6708{day}\u65E5",
  "date.mdLong": "{month}\u6708{day}\u65E5",
  "date.ymd": "{year}\u5E74{month}\u6708{day}\u65E5",
  "locale.code": "zh-CN",
  "today.eyebrow": "\u4ECA\u5929",
  "today.aria": "\u4ECA\u65E5\u65E5\u671F\u548C\u4ECA\u65E5\u8C03\u9891",
  "today.tuneLabel": "\u4ECA\u65E5\u8C03\u9891",
  "wisdom.eyebrow": "\u7761\u7720\u9769\u547D \xB7 \u667A\u6167\u7761\u7720",
  "wisdom.title": "\u7761\u7720\u9769\u547D \xB7 14 \u4E2A\u667A\u6167\u7761\u7720\u8981\u70B9",
  "wisdom.today": "\u4ECA\u65E5",
  "wisdom.viewAll": "\u67E5\u770B\u5168\u90E8 14 \u6761",
  "wisdom.dialogIntro": "\u5916\u9762\u6BCF\u5929\u53EA\u5C55\u793A\u4E00\u6761\uFF1B\u8FD9\u91CC\u6536\u7740\u5168\u90E8 14 \u6761\u7761\u7720\u8981\u70B9\uFF0C\u60F3\u56DE\u987E\u7684\u65F6\u5019\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u3002",
  "wisdom.group.type": "\u7761\u7720\u7C7B\u578B",
  "wisdom.group.routine": "\u7761\u7720\u524D\u540E\u7684\u4F8B\u884C\u7A0B\u5E8F",
  "wisdom.listAria": "\u300A\u7761\u7720\u9769\u547D\u300B\u7684 14 \u4E2A\u667A\u6167\u7761\u7720\u8981\u70B9",
  "week.dayRange": "{start} \u2013 {end}",
  "week.label": "\u7B2C {n} \u5468",
  "week.thisWeek": "\u672C\u5468",
  "week.previous": "\u4E0A\u4E00\u5468",
  "week.next": "\u4E0B\u4E00\u5468",
  "weekday.mon": "\u5468\u4E00",
  "weekday.tue": "\u5468\u4E8C",
  "weekday.wed": "\u5468\u4E09",
  "weekday.thu": "\u5468\u56DB",
  "weekday.fri": "\u5468\u4E94",
  "weekday.sat": "\u5468\u516D",
  "weekday.sun": "\u5468\u65E5",
  "unit.cycles": "\u5468\u671F",
  "unit.days": "\u5929",
  "unit.nights": "\u665A",
  "overview.total": "\u5468\u5408\u8BA1",
  "overview.avg": "\u5DF2\u8BB0\u591C\u665A\u5747\u503C",
  "overview.days": "\u5DF2\u8BB0\u5F55",
  "overview.goal": "35 \u5468\u671F\u53C2\u8003",
  "overview.totalNote": "\u6765\u81EA {n} \u665A\u5DF2\u8BA1\u5468\u671F\u8BB0\u5F55",
  "overview.avgNote": "\u6309 {n} \u665A\u6709\u5B9E\u9645\u7761\u7720\u7684\u8BB0\u5F55",
  "overview.daysNote": "\u5DF2\u8BA1\u5468\u671F {n} \u665A",
  "overview.goalInProgress": "\u8FDB\u884C\u4E2D",
  "overview.goalNoteGap": "\u4E0E\u6574\u5468\u53C2\u8003\u76F8\u5DEE {n} \u5468\u671F",
  "overview.goalNoteMet": "\u6574\u5468\u53C2\u8003\u5DF2\u8FBE\u5230",
  "overview.goalNoteNoData": "\u9700\u586B\u5199\u5B9E\u9645\u7761\u7720",
  "overview.goalNoteInProgress": "\u770B\u6574\u5468\u8282\u594F\uFF0C\u4E0D\u7528\u4ECA\u5929\u7ED3\u7B97\u3002",
  "overview.goalNotePartial": "\u5DF2\u8BB0\u5F55 {n}/7 \u5929\uFF0C\u7ED3\u679C\u4EC5\u4F5C\u53C2\u8003",
  "overview.empty": "\u8FD9\u4E00\u5468\u8FD8\u6CA1\u6709\u8BB0\u5F55\u3002\u60F3\u8BB0\u7684\u65F6\u5019\uFF0C\u4ECE\u4E00\u665A\u5F00\u59CB\u5C31\u597D\u3002",
  "overview.noCycles": "\u5DF2\u8BB0\u5F55 {n} \u5929\uFF0C\u4F46\u8FD8\u6CA1\u6709\u586B\u5199\u5B9E\u9645\u7761\u7720\u65F6\u957F\uFF0C\u6682\u65F6\u7B97\u4E0D\u51FA\u5468\u671F\u3002",
  "overview.progressAria": "\u6240\u9009\u5468\u5DF2\u8BB0\u5F55\u5468\u671F\uFF1A{value}\uFF1B\u523B\u5EA6\u663E\u793A 30 \u4E0E {target} \u5468\u671F\u3002",
  "overview.noteToggle": "\u67E5\u770B\u300C{label}\u300D\u8BF4\u660E",
  "overview.none": "\u2014",
  "records.title": "\u6BCF\u65E5\u8BB0\u5F55",
  "records.weekCount": "\u672C\u5468 {n} \u6761",
  "records.empty.title": "\u8FD9\u4E00\u5468\u8FD8\u6CA1\u6709\u8BB0\u5F55",
  "records.empty.body": "\u8BB0\u4E0B\u4E0A\u5E8A\u65F6\u95F4\u3001\u9192\u6765\u65F6\u95F4\u548C\u5B9E\u9645\u7761\u7720\u5468\u671F\uFF080.5 \u5468\u671F\u4E3A\u4E00\u6B65\uFF09\uFF0C\u518D\u9009\u4E00\u9009\u7761\u524D\u56E0\u7D20\uFF1B\u672C\u5468\u5C0F\u7ED3\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002",
  "records.timeLabel": "\u4E0A\u5E8A \u2192 \u9192\u6765",
  "records.sleepLabel": "\u5B9E\u9645\u7761\u7720",
  "records.sleepMissing": "\u672A\u586B\u5199",
  "records.sleepHours": "{n} \u5C0F\u65F6",
  "records.cycles": "{n} \u5468\u671F",
  "records.stateLabel": "\u5F53\u4E0B\u72B6\u6001",
  "records.factorsLabel": "\u7761\u524D\u884C\u4E3A / \u56E0\u7D20",
  "records.sleepLogLabel": "\u7761\u7720\u8BB0\u5F55",
  "records.dreamLogLabel": "\u68A6\u5883\u8BB0\u5F55",
  "records.successLogLabel": "\u6210\u529F\u65E5\u8BB0",
  "records.gratitudeLogLabel": "\u611F\u6069\u65E5\u8BB0",
  "records.noteLabel": "\u5F53\u4E0B\u89C9\u5BDF",
  "records.noFactors": "\u672A\u52FE\u9009\u4EFB\u4F55\u56E0\u7D20",
  "records.editAria": "\u7F16\u8F91 {date} \u7684\u8BB0\u5F55",
  "records.deleteAria": "\u5220\u9664 {date} \u7684\u8BB0\u5F55",
  "records.deleteTitle": "\u5220\u9664\u8FD9\u6761\u8BB0\u5F55\uFF1F",
  "records.deleteBody": "\u5C06\u5220\u9664 {date} \u7684\u8BB0\u5F55\uFF0C\u4E14\u65E0\u6CD5\u6062\u590D\u3002\u79EF\u5206\u4F1A\u968F\u8BB0\u5F55\u6570\u91CF\u66F4\u65B0\u3002",
  "records.saved": "\u5DF2\u4FDD\u5B58 {date} \u7684\u8BB0\u5F55",
  "records.deleted": "\u5DF2\u5220\u9664 {date} \u7684\u8BB0\u5F55",
  "records.detailsShow": "\u5C55\u5F00\u8BE6\u60C5",
  "records.detailsHide": "\u6536\u8D77\u8BE6\u60C5",
  "duration.hoursMinutes": "{h} \u5C0F\u65F6 {m} \u5206",
  "duration.minutes": "{n} \u5206\u949F",
  "form.newTitle": "\u8BB0\u5F55\u7761\u7720",
  "form.editTitle": "\u7F16\u8F91\u8BB0\u5F55",
  "form.draftRestored": "\u5DF2\u6062\u590D\u4E0A\u6B21\u6CA1\u4FDD\u5B58\u7684\u5185\u5BB9\u3002",
  "form.date": "\u7761\u7720\u5F52\u5C5E\u65E5\u671F\uFF08\u9192\u6765\u5F53\u5929\uFF09",
  "form.dateHint": "\u9009\u9192\u6765\u90A3\u5929\u7684\u65E5\u671F\u3002\u6BD4\u5982 18 \u65E5 23:00 \u7761\u300119 \u65E5 07:00 \u9192\uFF0C\u65E5\u671F\u9009 19 \u65E5\u3002",
  "form.bedtime": "\u4E0A\u5E8A\u65F6\u95F4",
  "form.waketime": "\u9192\u6765\u65F6\u95F4",
  "form.sleep": "\u5B9E\u9645\u7761\u7720\u65F6\u957F\uFF08\u53EF\u9009\uFF09",
  "form.sleepPlaceholder": "\u4F8B\u5982 5.5",
  "form.sleepUnit": "\u4E2A\u5468\u671F",
  "form.sleepHelp": "\u586B\u597D\u4E0A\u5E8A\u4E0E\u9192\u6765\u65F6\u95F4\u540E\uFF0C\u4F1A\u6309\u5728\u5E8A\u65F6\u957F\u586B\u5165\u9ED8\u8BA4\u5468\u671F\uFF08\u56DB\u820D\u4E94\u5165\u5230 0.5 \u5468\u671F\uFF09\uFF0C\u518D\u6309\u5B9E\u9645\u7761\u7740\u7684\u65F6\u95F4\u8C03\u6574\uFF0C\u4E5F\u53EF\u4EE5\u7528\u4E0A\u4E0B\u6309\u94AE\u6BCF\u6B21\u589E\u51CF 0.5 \u5468\u671F\uFF1B\u7559\u7A7A\u5219\u8FD9\u6761\u8BB0\u5F55\u4E0D\u8BA1\u5165\u5468\u671F\u5408\u8BA1\u3002",
  "form.sleepPreview": "\u7EA6 {n} \u5C0F\u65F6",
  "form.sleepPreviewInline": "\xB7 \u7EA6 {n} \u5C0F\u65F6",
  "form.sleepRecalc": "\u6309\u65F6\u95F4\u91CD\u65B0\u8BA1\u7B97",
  "form.sleepStepGroup": "\u8C03\u6574\u7761\u7720\u5468\u671F",
  "form.sleepStepUp": "\u589E\u52A0 0.5 \u4E2A\u5468\u671F",
  "form.sleepStepDown": "\u51CF\u5C11 0.5 \u4E2A\u5468\u671F",
  "form.sleepCurrent": "\u5F53\u524D {n} \u4E2A\u5468\u671F",
  "form.state": "\u5F53\u4E0B\u72B6\u6001",
  "form.stateHint": "\u9009\u6700\u63A5\u8FD1\u7684\u4E00\u9879\u3002",
  "form.factors": "\u7761\u524D\u884C\u4E3A / \u56E0\u7D20",
  "form.factorsHint": "\u53EF\u591A\u9009\u6216\u8865\u5145\u81EA\u5B9A\u4E49\u56E0\u7D20\u3002\u4FDD\u5B58\u524D\u786E\u8BA4\u4E00\u4E0B\uFF1A\u6CA1\u52FE\u9009\u7684\u56E0\u7D20\uFF0C\u8FD9\u6B21\u662F\u5426\u786E\u5B9E\u6CA1\u6709\u51FA\u73B0\u3002",
  "form.windowPreview": "\u8DE8\u591C \xB7 {start} {bedtime} \u2192 {end} {waketime} \xB7 \u5728\u5E8A {duration}",
  "form.windowPreviewSameDay": "{start} {bedtime} \u2192 {end} {waketime} \xB7 \u5728\u5E8A {duration}",
  "form.sameTime": "\u4E0A\u5E8A\u548C\u9192\u6765\u65F6\u95F4\u4E0D\u80FD\u76F8\u540C\u3002",
  "form.sleepOverWindow": "\u5B9E\u9645\u7761\u7720\u6BD4\u8FD9\u6B21\u5728\u5E8A\u65F6\u957F\u591A\u4E86\u534A\u4E2A\u5468\u671F\u4EE5\u4E0A\uFF08\u5728\u5E8A {duration}\uFF09\u3002\u8BF7\u68C0\u67E5\u65F6\u95F4\u6216\u7761\u7720\u5468\u671F\u3002",
  "form.customPlaceholder": "\u6DFB\u52A0\u81EA\u5B9A\u4E49\u56E0\u7D20\u2026",
  "form.customAria": "\u81EA\u5B9A\u4E49\u7761\u524D\u56E0\u7D20",
  "form.sleepLog": "\u7761\u7720\u8BB0\u5F55\uFF08\u53EF\u9009\uFF09",
  "form.sleepLogPlaceholder": "\u8BB0\u4E0B\u8FD9\u4E00\u665A\u7684\u7761\u7720\u611F\u53D7\u3001\u65F6\u95F4\u6216\u60F3\u8BB0\u4F4F\u7684\u7EC6\u8282\u2026",
  "form.sleepLogMax": "\u7761\u7720\u8BB0\u5F55\u6700\u591A 500 \u4E2A\u5B57\u3002",
  "form.dreamLog": "\u68A6\u5883\u8BB0\u5F55\uFF08\u53EF\u9009\uFF09",
  "form.dreamLogPlaceholder": "\u8FD8\u8BB0\u5F97\u7684\u68A6\u5883\u7247\u6BB5\uFF0C\u6216\u9192\u6765\u65F6\u7684\u611F\u53D7\u2026",
  "form.dreamLogMax": "\u68A6\u5883\u8BB0\u5F55\u6700\u591A 500 \u4E2A\u5B57\u3002",
  "form.successLog": "\u6210\u529F\u65E5\u8BB0\uFF08\u53EF\u9009\uFF09",
  "form.successLogPlaceholder": "\u4ECA\u5929\u505A\u6210\u4E86\u54EA\u4EF6\u5C0F\u4E8B\uFF0C\u6216\u5411\u524D\u8FC8\u51FA\u7684\u54EA\u4E00\u6B65\uFF1F",
  "form.successLogMax": "\u6210\u529F\u65E5\u8BB0\u6700\u591A 500 \u4E2A\u5B57\u3002",
  "form.gratitudeLog": "\u611F\u6069\u65E5\u8BB0\uFF08\u53EF\u9009\uFF09",
  "form.gratitudeLogPlaceholder": "\u4ECA\u5929\u60F3\u611F\u8C22\u4EC0\u4E48\u3001\u611F\u8C22\u8C01\uFF1F\u5F88\u5C0F\u7684\u4E8B\u4E5F\u7B97\u3002",
  "form.gratitudeLogMax": "\u611F\u6069\u65E5\u8BB0\u6700\u591A 500 \u4E2A\u5B57\u3002",
  "form.note": "\u5F53\u4E0B\u89C9\u5BDF\uFF08\u53EF\u9009\uFF09",
  "form.notePlaceholder": "\u6B64\u523B\uFF0C\u4F60\u6709\u4EC0\u4E48\u611F\u53D7\u6216\u5BDF\u89C9\uFF1F",
  "form.dateTaken": "\u8FD9\u4E00\u5929\u5DF2\u6709\u8BB0\u5F55\u3002\u8BF7\u5173\u95ED\u540E\u7F16\u8F91\u5DF2\u6709\u8BB0\u5F55\u3002",
  "form.dateRequired": "\u8BF7\u9009\u62E9\u6709\u6548\u65E5\u671F\u3002",
  "form.dateFuture": "\u65E5\u671F\u4E0D\u80FD\u665A\u4E8E\u4ECA\u5929\u3002",
  "form.timeRequired": "\u8BF7\u586B\u5199\u4E0A\u5E8A\u548C\u9192\u6765\u65F6\u95F4\u3002",
  "form.sleepInvalid": "\u8BF7\u8F93\u5165 0.5\u201316 \u4E4B\u95F4\u7684\u5468\u671F\u6570\uFF0C\u53EF\u4EE5\u662F\u6574\u6570\u6216 .5\uFF0C\u4F8B\u5982 5.5\u3002",
  "form.stateRequired": "\u8BF7\u9009\u62E9\u4E00\u4E2A\u5F53\u4E0B\u72B6\u6001\u3002",
  "form.factorInvalid": "\u81EA\u5B9A\u4E49\u56E0\u7D20\u8BF7\u63A7\u5236\u5728 1\u201324 \u4E2A\u5B57\u3002",
  "form.factorDuplicate": "\u8FD9\u4E2A\u56E0\u7D20\u5DF2\u7ECF\u9009\u8FC7\u4E86\u3002",
  "form.removeFactor": "\u79FB\u9664 {name}",
  "form.noteMax": "\u5F53\u4E0B\u89C9\u5BDF\u6700\u591A 200 \u4E2A\u5B57\u3002",
  "form.dateFixed": "\u65E5\u671F\u6309\u9192\u6765\u5F53\u5929\u5F52\u5C5E\uFF0C\u4FDD\u5B58\u540E\u4E0D\u53EF\u4FEE\u6539\uFF1B\u5982\u9700\u66F4\u6539\u5F52\u5C5E\u65E5\u671F\uFF0C\u8BF7\u5220\u9664\u540E\u91CD\u65B0\u6DFB\u52A0\u3002",
  "form.optional": "\u53EF\u9009",
  "quickFill.title": "\u6574\u6BB5\u8BB0\u5F55",
  "quickFill.placeholder": "\u6574\u6BB5\u53D1\u7ED9\u6211\uFF0C\u6211\u4F1A\u81EA\u52A8\u8BC6\u522B\u3002\u53EF\u4EE5\u6309\u8FD9\u4E2A\u987A\u5E8F\u5199\uFF1A\u4E0A\u5E8A\u65F6\u95F4\u3001\u9192\u6765\u65F6\u95F4\u3001\u5F53\u4E0B\u72B6\u6001\u3001\u7761\u7720\u8BB0\u5F55\u3001\u68A6\u5883\u8BB0\u5F55\u3001\u5F53\u4E0B\u89C9\u5BDF\u3001\u6210\u529F\u65E5\u8BB0\u3001\u611F\u6069\u65E5\u8BB0\u3002",
  "quickFill.apply": "\u8BC6\u522B\u5E76\u586B\u5165",
  "quickFill.clear": "\u6E05\u7A7A",
  "quickFill.empty": "\u5148\u5199\u4E00\u70B9\u5185\u5BB9\uFF0C\u518D\u70B9\u300C\u8BC6\u522B\u5E76\u586B\u5165\u300D\u3002",
  "quickFill.nothingFound": "\u6CA1\u6709\u8BC6\u522B\u5230\u80FD\u586B\u5165\u7684\u5185\u5BB9\u3002\u53EF\u4EE5\u8BD5\u8BD5\u300C\u7761\u7720\u8BB0\u5F55\uFF1A\u2026\u2026\u300D\u300C\u7761\u7720\u6570\u636E\uFF1A22:30 \u7761\u300106:57 \u9192\u300D\u8FD9\u6837\u7684\u5199\u6CD5\u3002",
  "quickFill.filled": "\u5DF2\u586B\u5165 {n} \u9879\uFF0C\u8BF7\u6838\u5BF9\u4E0B\u65B9\u5185\u5BB9\u540E\u624B\u52A8\u4FDD\u5B58\u3002",
  "quickFill.failed": "\u8FD9\u6BB5\u5185\u5BB9\u6CA1\u8BFB\u51FA\u6765\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002",
  "state.energized": "\u7CBE\u529B\u5145\u6C9B",
  "state.steady": "\u5E73\u7A33",
  "state.tired": "\u6709\u4E9B\u75B2\u60EB",
  "state.foggy": "\u660F\u6C89",
  "state.tense": "\u7D27\u7EF7",
  "state.low": "\u4F4E\u843D",
  "factor.caffeine": "\u5496\u5561\u56E0\uFF08\u4E0B\u5348\u6216\u665A\u4E0A\uFF09",
  "factor.alcohol": "\u9152\u7CBE",
  "factor.lateMeal": "\u7761\u524D\u5403\u5F97\u592A\u9971\u6216\u592A\u665A",
  "factor.screens": "\u7761\u524D\u5C4F\u5E55\u6216\u5F3A\u5149",
  "factor.hardExercise": "\u7761\u524D\u5267\u70C8\u8FD0\u52A8",
  "factor.stress": "\u538B\u529B\u6216\u53CD\u590D\u601D\u8651",
  "factor.nap": "\u767D\u5929\u5C0F\u7761",
  "factor.regularRoutine": "\u89C4\u5F8B\u4F5C\u606F",
  "factor.reading": "\u7761\u524D\u9605\u8BFB",
  "factor.windDown": "\u653E\u677E\u7EC3\u4E60\uFF08\u547C\u5438\u3001\u51A5\u60F3\u7B49\uFF09",
  "factor.calmRoom": "\u5B89\u9759\u3001\u660F\u6697\u7684\u73AF\u5883",
  "factor.daylight": "\u767D\u5929\u6237\u5916\u5149\u7167",
  "quote.firstTitle": "\u8FD9\u4E00\u5929\u7684\u8BB0\u5F55\u5B8C\u6210\u4E86",
  "quote.firstBody": "\u7B2C\u4E00\u6B21\u5B8C\u6210\u8FD9\u4E00\u5929\uFF0C\u968F\u673A\u9001\u4F60\u4E00\u53E5\u3002",
  "quote.cardTitle": "\u6668\u95F4\u5F69\u86CB",
  "quote.afterSaveTitle": "\u4ECA\u65E5\u4EFD\u6668\u95F4\u5F69\u86CB",
  "quote.kind.energy": "\u80FD\u91CF\u53E5",
  "quote.kind.awareness": "\u89C9\u5BDF\u53E5",
  "quote.collection.mindful": "\u6B63\u5FF5",
  "quote.collection.frequency": "\u8C03\u9891",
  "quote.collection.original": "\u539F\u521B",
  "quote.collection.classic": "\u7ECF\u5178",
  "quote.source": "\u51FA\u5904",
  "quote.empty": "\u7B2C\u4E00\u6B21\u5B8C\u6210\u5F53\u5929\u8BB0\u5F55\u540E\uFF0C\u8FD9\u91CC\u4F1A\u51FA\u73B0\u4E00\u53E5\u968F\u673A\u7684\u6668\u95F4\u5F69\u86CB\uFF0C\u5E76\u6CE8\u660E\u51FA\u5904\u6216\u539F\u521B\u3002",
  "quote.share": "\u5206\u4EAB",
  "quote.openAria": "\u6253\u5F00\u6668\u95F4\u5F69\u86CB",
  "share.title": "\u5206\u4EAB\u8FD9\u4E00\u523B",
  "share.subtitle": "\u4FDD\u5B58\u56FE\u7247\uFF0C\u53D1\u5230\u670B\u53CB\u5708\u6216\u793E\u7FA4\u90FD\u53EF\u4EE5\u3002",
  "share.previewLabel": "\u5206\u4EAB\u5361\u9884\u89C8",
  "share.copy": "\u590D\u5236\u6587\u6848",
  "share.copied": "\u5DF2\u590D\u5236\uFF0C\u53BB\u5206\u4EAB\u5427\u3002",
  "share.copyError": "\u590D\u5236\u6CA1\u6210\u529F\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002",
  "share.saveImage": "\u4FDD\u5B58\u56FE\u7247",
  "share.imageSaved": "\u5DF2\u5F00\u59CB\u4E0B\u8F7D\u56FE\u7247\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u4E0B\u8F7D\u4E2D\u67E5\u770B\u3002",
  "share.imageError": "\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002",
  "share.imageHint": "1080 \xD7 1440 \xB7 \u4FDD\u5B58\u56FE\u7247\u540E\u5373\u53EF\u5206\u4EAB",
  "share.cardBrand": "\u7761\u7720\u7597\u6108 \xB7 \u6668\u95F4\u4E00\u53E5",
  "share.cardTagline": "\u4ECA\u5929\uFF0C\u4ECE\u8FD9\u4E00\u53E5\u5F00\u59CB\u3002",
  "share.qrLabel": "\u4E2A\u4EBA\u5FAE\u4FE1",
  "share.qrPlaceholder": "\u5360\u4F4D",
  "share.qrPlaceholderHint": "\u4E8C\u7EF4\u7801\u5F85\u63A5\u5165",
  "share.qrCaption": "\u626B\u7801 \xB7 \u5907\u6CE8\u300C\u7761\u7720\u300D\u8FDB\u7FA4",
  "report.week.title": "\u672C\u5468\u5C0F\u7ED3",
  "report.weekCount": "{n} \u6761",
  "report.stage.title": "\u4E09\u5468\u9636\u6BB5\u603B\u7ED3",
  "report.stageCount": "3 \u5468\u5171 {n} \u6761",
  "weekReport.empty": "\u672C\u5468\u8FD8\u6CA1\u6709\u8BB0\u5F55\u3002\u8BB0\u5F55\u540E\uFF0C\u672C\u5468\u5C0F\u7ED3\u4F1A\u968F\u6570\u636E\u81EA\u52A8\u66F4\u65B0\u3002",
  "weekReport.noCycles": "\u672C\u5468\u5DF2\u8BB0\u5F55 {days} \u5929\uFF0C\u4F46\u8FD8\u6CA1\u6709\u586B\u5199\u5B9E\u9645\u7761\u7720\u65F6\u957F\uFF0C\u6682\u65F6\u65E0\u6CD5\u8BA1\u7B97\u5468\u671F\u3002\u8865\u4E0A\u540E\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002",
  "weekReport.summary": "\u8FD9\u4E00\u5468\u8BB0\u4E0B {days} \u5929\uFF0C\u5176\u4E2D {cycleDays} \u5929\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\uFF1A\u5408\u8BA1 {total} \u4E2A\u5468\u671F\uFF0C\u5DF2\u8BB0\u591C\u665A\u5747\u503C {average} \u4E2A\u5468\u671F\uFF0C\u7EA6\u4E3A 35 \u5468\u671F\u5468\u53C2\u8003\u7684 {percent}%\u3002",
  "weekReport.summaryInProgress": "\u672C\u5468\u76EE\u524D\u5DF2\u8BB0\u4E0B {days} \u5929\uFF0C\u5176\u4E2D {cycleDays} \u5929\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\uFF1A\u76EE\u524D\u5408\u8BA1 {total} \u4E2A\u5468\u671F\uFF0C\u5DF2\u8BB0\u591C\u665A\u5747\u503C {average} \u4E2A\u5468\u671F\u3002",
  "weekReport.gap": "\u4E0E 35 \u5468\u671F\u5468\u53C2\u8003\u76F8\u5DEE {gap} \u4E2A\u5468\u671F\u3002",
  "weekReport.met": "\u5DF2\u8FBE\u5230 35 \u5468\u671F\u5468\u53C2\u8003\uFF0C\u8D85\u51FA {extra} \u4E2A\u5468\u671F\u3002",
  "weekReport.inProgress": "\u672C\u5468\u8FD8\u5728\u8FDB\u884C\u4E2D\uFF0C\u8FD9\u4E9B\u53EA\u662F\u76EE\u524D\u8BB0\u4E0B\u7684\u91CF\uFF0C\u4E0D\u7528\u73B0\u5728\u7ED3\u7B97\u3002",
  "weekReport.partial": "\u5DF2\u8BB0\u5F55 {n}/7 \u5929\uFF1B\u672C\u5468\u5C0F\u7ED3\u53EA\u5448\u73B0\u5DF2\u6709\u6570\u636E\uFF0C\u4E0D\u636E\u6B64\u7ED9\u7761\u7720\u597D\u574F\u4E0B\u7ED3\u8BBA\u3002",
  "stage.inProgress": "\u9636\u6BB5\u8FDB\u884C\u4E2D",
  "stage.ended": "\u9636\u6BB5\u5DF2\u7ED3\u675F",
  "stage.meta": "\u6BCF 3 \u4E2A\u81EA\u7136\u5468\u4E3A\u4E00\u4E2A\u9636\u6BB5\uFF0C\u4ECE\u5468\u4E00\u8D77\u7B97\u3002",
  "stage.earlyTitle": "\u4E09\u5468\u9636\u6BB5\u603B\u7ED3\u8FD8\u5728\u79EF\u7D2F",
  "stage.earlyBody": "\u8FD9\u4E2A\u9636\u6BB5\u7684\u8BB0\u5F55\u8FD8\u4E0D\u8DB3\u4E24\u5468\u3002\u5148\u6309\u81EA\u5DF1\u7684\u8282\u594F\u7EE7\u7EED\u8BB0\u5F55\uFF0C\u7B49\u8BB0\u5F55\u66F4\u5B8C\u6574\u540E\uFF0C\u9636\u6BB5\u62A5\u544A\u4F1A\u5728\u8FD9\u91CC\u81EA\u7136\u751F\u6210\u3002",
  "stage.total": "\u9636\u6BB5\u5408\u8BA1",
  "stage.avg": "\u5DF2\u8BB0\u591C\u665A\u5747\u503C",
  "stage.days": "\u5DF2\u8BB0\u5F55",
  "stage.goal": "\u9636\u6BB5\u76EE\u6807",
  "stage.goalNote": "105 \u5468\u671F = 35 \xD7 3",
  "stage.summary": "\u8FD9 3 \u5468\u5171\u8BB0\u5F55 {days} \u5929\uFF0C\u5176\u4E2D {cycleDays} \u5929\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\uFF1A\u5408\u8BA1 {total} \u4E2A\u5468\u671F\uFF0C\u5DF2\u8BB0\u591C\u665A\u5747\u503C {average} \u4E2A\u5468\u671F\uFF0C\u7EA6\u4E3A 105 \u5468\u671F\u9636\u6BB5\u53C2\u8003\u7684 {percent}%\u3002",
  "stage.summaryInProgress": "\u8FD9\u4E09\u5468\u76EE\u524D\u5DF2\u8BB0\u4E0B {days} \u5929\uFF0C\u5176\u4E2D {cycleDays} \u5929\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\uFF1A\u76EE\u524D\u5408\u8BA1 {total} \u4E2A\u5468\u671F\uFF0C\u5DF2\u8BB0\u591C\u665A\u5747\u503C {average} \u4E2A\u5468\u671F\u3002",
  "stage.summaryEmpty": "\u8FD9\u4E2A\u4E09\u5468\u9636\u6BB5\u8FD8\u6CA1\u6709\u8BB0\u5F55\u3002",
  "stage.noCycles": "\u8FD9\u4E2A\u9636\u6BB5\u5DF2\u8BB0\u5F55 {days} \u5929\uFF0C\u4F46\u8FD8\u6CA1\u6709\u586B\u5199\u5B9E\u9645\u7761\u7720\u65F6\u957F\u7684\u8BB0\u5F55\uFF0C\u6682\u65F6\u65E0\u6CD5\u8BA1\u7B97\u5468\u671F\u3002",
  "stage.partial": "\u8FD9\u4E2A\u9636\u6BB5\u5DF2\u8BB0\u5F55 {n}/21 \u5929\uFF1B\u603B\u7ED3\u53EA\u5448\u73B0\u5DF2\u6709\u6570\u636E\uFF0C\u4E0D\u636E\u6B64\u7ED9\u7761\u7720\u597D\u574F\u4E0B\u7ED3\u8BBA\u3002",
  "stage.gap": "\u4E0E 105 \u5468\u671F\u9636\u6BB5\u53C2\u8003\u76F8\u5DEE {gap} \u4E2A\u5468\u671F\u3002",
  "stage.met": "\u5DF2\u8FBE\u5230 105 \u5468\u671F\u9636\u6BB5\u53C2\u8003\uFF0C\u8D85\u51FA {extra} \u4E2A\u5468\u671F\u3002",
  "stage.inProgressNote": "\u8FD9\u4E2A\u4E09\u5468\u9636\u6BB5\u8FD8\u5728\u8FDB\u884C\u4E2D\uFF0C\u5148\u6309\u81EA\u5DF1\u7684\u8282\u594F\u8BB0\u5F55\uFF0C\u7ED3\u675F\u518D\u56DE\u770B\u6574\u4F53\u3002",
  "stage.goalInProgress": "\u8FDB\u884C\u4E2D",
  "stage.goalNoteInProgress": "\u9636\u6BB5\u7ED3\u675F\u65F6\u518D\u56DE\u770B",
  "stage.weekBreakdown": "\u4E09\u5468\u8BB0\u5F55",
  "stage.weekIndex": "\u7B2C {n} \u5468",
  "stage.weekTotals": "{total} \u5468\u671F \xB7 \u8BB0\u4E0B {days} \u5929",
  "stage.weekNoCycles": "\u8BB0\u4E0B {days} \u5929 \xB7 \u6682\u672A\u586B\u5B9E\u9645\u7761\u7720",
  "stage.weekEmpty": "\u8FD9\u4E00\u5468\u8FD8\u6CA1\u6709\u8BB0\u5F55",
  "stage.weeklyNotesTitle": "\u4F60\u5199\u4E0B\u7684\u5468\u590D\u76D8",
  "stage.weekNoteLabel": "\u7B2C {n} \u5468",
  "stage.reviewedWeeks": "3 \u5468\u4E2D\u5DF2\u6709 {n} \u5468\u5B8C\u6210\u5468\u590D\u76D8\u3002",
  "stage.reviewHint": "\u56DE\u987E\u8FD9\u4E09\u5468\u7684\u6574\u4F53\u8BB0\u5F55\uFF0C\u5199\u4E0B\u4E0B\u4E00\u6B65\u60F3\u89C2\u5BDF\u6216\u8C03\u6574\u7684\u4E8B\u3002",
  "factor.title": "\u56E0\u7D20\u89C2\u5BDF",
  "factor.intro": "\u53EA\u6BD4\u8F83\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\u65F6\u957F\u7684\u8BB0\u5F55\uFF1A\u51FA\u73B0\u4E0E\u672A\u51FA\u73B0\u5404\u56E0\u7D20\u65F6\u7684\u5E73\u5747\u5468\u671F\u3002",
  "factor.threshold": "\u6837\u672C\u95E8\u69DB\uFF1A\u81F3\u5C11 {total} \u665A\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\uFF0C\u4E14\u8BE5\u56E0\u7D20\u51FA\u73B0\u4E0E\u672A\u51FA\u73B0\u5404\u81F3\u5C11 {group} \u665A\u3002",
  "factor.deltaRule": "\u4E24\u7EC4\u5747\u503C\u76F8\u5DEE\u81F3\u5C11 {delta} \u4E2A\u5468\u671F\u624D\u5217\u5165\u6709\u5229\u6216\u4E0D\u5229\u7EBF\u7D22\uFF1B\u66F4\u5C0F\u8BB0\u4E3A\u6682\u672A\u663E\u73B0\u5173\u8054\u3002",
  "factor.insufficientTotal": "\u8BE5\u65F6\u6BB5\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\u7684\u8BB0\u5F55\u4E0D\u8DB3 {total} \u665A\uFF0C\u6682\u4E0D\u505A\u56E0\u7D20\u6BD4\u8F83\u3002",
  "factor.noFactors": "\u586B\u5199\u4E86\u5B9E\u9645\u7761\u7720\u7684\u8BB0\u5F55\u4E2D\uFF0C\u8FD8\u6CA1\u6709\u53EF\u6BD4\u8F83\u7684\u56E0\u7D20\u3002",
  "factor.preliminary": "\u8FD9\u53EA\u662F\u521D\u6B65\u7EBF\u7D22\uFF1A\u5206\u7EC4\u6BD4\u8F83\u4E0D\u662F\u56E0\u679C\u8BC1\u660E\uFF0C\u7ED3\u679C\u4F1A\u968F\u65B0\u8BB0\u5F55\u53D8\u5316\uFF0C\u522B\u6025\u7740\u628A\u5B83\u5F53\u4F5C\u7ED3\u8BBA\u3002",
  "factor.group.favorable": "\u6709\u5229\u7EBF\u7D22",
  "factor.group.unfavorable": "\u4E0D\u5229\u7EBF\u7D22",
  "factor.group.unclear": "\u6682\u672A\u663E\u73B0\u5173\u8054",
  "factor.group.none": "\u6682\u65E0",
  "factor.insufficient": "\u6837\u672C\u4E0D\u8DB3\uFF0C\u6682\u4E0D\u6BD4\u8F83",
  "factor.with": "\u51FA\u73B0 {n} \u665A \xB7 \u5E73\u5747 {avg} \u5468\u671F",
  "factor.without": "\u672A\u51FA\u73B0 {n} \u665A \xB7 \u5E73\u5747 {avg} \u5468\u671F",
  "factor.diff": "\u5747\u503C\u5DEE {diff} \u5468\u671F",
  "factor.insufficientItem": "\u51FA\u73B0 {withN} \u665A \xB7 \u672A\u51FA\u73B0 {withoutN} \u665A",
  "factor.correlation": "\u76F8\u5173\u4E0D\u7B49\u4E8E\u56E0\u679C\uFF0C\u4E5F\u4E0D\u662F\u533B\u7597\u8BCA\u65AD\u6216\u6CBB\u7597\u5EFA\u8BAE\u3002",
  "factor.nightsCount": "\u7EB3\u5165\u5206\u6790 {n} \u665A",
  "factor.thresholdSummary": "\u95E8\u69DB\uFF1A{total} \u665A\u5DF2\u8BA1\u5468\u671F\uFF0C\u4E14\u6BCF\u7EC4\u81F3\u5C11 {group} \u665A",
  "review.week.title": "\u672C\u5468\u590D\u76D8",
  "review.stage.title": "\u9636\u6BB5\u590D\u76D8",
  "review.placeholder": "\u8FD9\u5468\u6709\u4EC0\u4E48\u503C\u5F97\u8BB0\u4F4F\u7684\uFF1F\u54EA\u4E9B\u56E0\u7D20\u503C\u5F97\u4E0B\u5468\u7EE7\u7EED\u89C2\u5BDF\uFF1F\uFF08\u53EF\u9009\uFF09",
  "review.stagePlaceholder": "\u8FD9\u4E09\u5468\u91CC\uFF0C\u4F60\u89C2\u5BDF\u5230\u4E86\u4EC0\u4E48\uFF1F\u4E0B\u4E00\u6B65\u60F3\u8C03\u6574\u4EC0\u4E48\uFF1F\uFF08\u53EF\u9009\uFF09",
  "review.needRecord": "\u5148\u6709\u8BB0\u5F55\uFF0C\u518D\u6765\u590D\u76D8\u3002",
  "review.done": "\u5DF2\u590D\u76D8",
  "review.doneAt": "\u5B8C\u6210\u4E8E {date}",
  "review.points": "\u590D\u76D8\u5B8C\u6210\uFF0C\u79EF\u5206 +{n}",
  "review.updated": "\u590D\u76D8\u5DF2\u66F4\u65B0",
  "review.noteLabel": "\u590D\u76D8\u7B14\u8BB0\uFF08\u53EF\u9009\uFF09",
  "points.title": "\u79EF\u5206",
  "points.subtitle": "\u53EA\u5956\u52B1\u8BB0\u5F55\u4E0E\u590D\u76D8",
  "points.record": "\u8BB0\u5F55 {n} \u6761 \xD7 10",
  "points.week": "\u5468\u590D\u76D8 {n} \u6B21 \xD7 20",
  "points.stage": "\u9636\u6BB5\u590D\u76D8 {n} \u6B21 \xD7 30",
  "points.rule": "\u79EF\u5206\u6309\u5F53\u524D\u8BB0\u5F55\u4E0E\u590D\u76D8\u8BA1\u7B97\uFF0C\u4E0E\u5468\u671F\u591A\u5C11\u65E0\u5173\u3002",
  "points.badge": "\u79EF\u5206 {n}",
  "points.hoverHint": "\u60AC\u505C\u6216\u805A\u7126\u67E5\u770B\u79EF\u5206\u660E\u7EC6",
  "import.title": "\u5BFC\u5165\u65B9\u5F0F",
  "import.manual": "\u624B\u52A8\u8BB0\u5F55",
  "import.manualDesc": "\u5F53\u524D\u53EF\u7528\uFF1A\u76F4\u63A5\u6DFB\u52A0\u3001\u7F16\u8F91\u6BCF\u4E00\u5929\u7684\u8BB0\u5F55\u3002",
  "import.current": "\u5F53\u524D\u65B9\u5F0F",
  "import.apple": "Apple \u5065\u5EB7",
  "import.reserved": "\u9884\u7559 \xB7 \u5C1A\u672A\u63A5\u5165",
  "import.appleDesc": "\u5DF2\u9884\u7559\u4E3A\u53EF\u9009\u7684\u5BFC\u5165\u65B9\u5F0F\u3002\u5F53\u524D\u7248\u672C\u4E0D\u8FDE\u63A5 HealthKit\uFF0C\u4E5F\u4E0D\u8BFB\u53D6 Apple \u5065\u5EB7\u6570\u636E\u6216\u5BFC\u51FA\u6587\u4EF6\u3002",
  "import.disabledButton": "\u9009\u62E9\u5BFC\u51FA\u6587\u4EF6\uFF08\u5C1A\u672A\u5F00\u653E\uFF09",
  "ai.eyebrow": "DeepSeek \xB7 \u7761\u7720\u89C2\u5BDF",
  "ai.weekTitle": "\u8BA9 DeepSeek \u966A\u4F60\u8BFB\u8FD9\u4E00\u5468",
  "ai.stageTitle": "\u8BA9 DeepSeek \u966A\u4F60\u8BFB\u8FD9\u4E09\u5468",
  "ai.intro": "\u5F00\u542F\u81EA\u52A8\u5206\u6790\u540E\uFF0CDeepSeek \u4F1A\u9605\u8BFB\u8FD9\u4E00\u65F6\u671F\u7684\u7761\u7720\u8282\u5F8B\u3001\u8BB0\u5F55\u3001\u68A6\u5883\u4E0E\u65E5\u8BB0\uFF0C\u5199\u4E0B\u4E00\u6BB5\u6E29\u548C\u7684\u89C2\u5BDF\u3002\u7ED3\u679C\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002",
  "ai.enable": "\u5F00\u542F\u81EA\u52A8\u5206\u6790",
  "ai.consentTitle": "\u8BA9 DeepSeek \u9605\u8BFB\u8BB0\u5F55\u4E4B\u524D",
  "ai.consentBody": "\u4F60\u7684\u8BB0\u5F55\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u7684 localStorage\u3002\u4E3A\u4E86\u5199\u51FA\u89C2\u5BDF\uFF0C\u63D2\u4EF6\u4F1A\u901A\u8FC7 HTTPS \u628A\u6240\u9009\u65F6\u671F\u7684\u8BB0\u5F55\u5185\u5BB9\u76F4\u63A5\u53D1\u9001\u7ED9\u5728 DSH \u4E2D\u914D\u7F6E\u7684\u6A21\u578B\u63D0\u4F9B\u65B9\uFF0C\u4E0D\u7ECF\u8FC7\u63D2\u4EF6\u81EA\u5DF1\u7684\u670D\u52A1\u5668\u3002",
  "ai.consentDataTitle": "\u672C\u6B21\u5206\u6790\u53EF\u80FD\u5305\u542B\u7684\u5185\u5BB9",
  "ai.consentData": "\u5165\u7761\u4E0E\u8D77\u5E8A\u65F6\u95F4\u3001\u7761\u7720\u5468\u671F\u3001\u5F53\u524D\u72B6\u6001\u3001\u5F71\u54CD\u56E0\u7D20\u3001\u7761\u7720\u8BB0\u5F55\u3001\u68A6\u5883\u8BB0\u5F55\u3001\u5F53\u4E0B\u89C9\u5BDF\u3001\u6210\u529F\u65E5\u8BB0\u3001\u611F\u6069\u65E5\u8BB0\u3001\u5468\u590D\u76D8\uFF0F\u9636\u6BB5\u590D\u76D8\uFF0C\u4EE5\u53CA\u7531\u8FD9\u4E9B\u8BB0\u5F55\u7B97\u51FA\u7684\u7EDF\u8BA1\u3002",
  "ai.consentAuto": "\u5F00\u542F\u540E\uFF0CDeepSeek \u4F1A\u81EA\u52A8\u4E3A\u6709\u5185\u5BB9\u7684\u300C\u5468\u300D\u548C\u300C\u4E09\u5468\u9636\u6BB5\u300D\u751F\u6210\u89C2\u5BDF\uFF1B\u8BE5\u65F6\u671F\u7684\u8BB0\u5F55\u6709\u53D8\u5316\u65F6\uFF0C\u4F1A\u6309\u65B0\u5185\u5BB9\u518D\u6B21\u751F\u6210\u3002",
  "ai.consentOff": "\u4F60\u53EF\u4EE5\u968F\u65F6\u5173\u95ED\u81EA\u52A8\u5206\u6790\u3002\u5173\u95ED\u540E\u4E0D\u518D\u53D1\u8D77\u65B0\u8BF7\u6C42\uFF0C\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u7684\u89C2\u5BDF\u4F1A\u4FDD\u7559\u3002",
  "ai.consentMedical": "DeepSeek \u7684\u89C2\u5BDF\u4EC5\u4F9B\u81EA\u6211\u89C9\u5BDF\uFF0C\u4E0D\u662F\u533B\u7597\u8BCA\u65AD\u6216\u6CBB\u7597\u5EFA\u8BAE\u3002",
  "ai.consentAgree": "\u6211\u5DF2\u4E86\u89E3\uFF0C\u5F00\u542F",
  "ai.loading": "DeepSeek \u6B63\u5728\u8BFB\u8FD9\u4E00\u65F6\u671F\u7684\u8BB0\u5F55\u2026",
  "ai.loadingHint": "\u53EF\u80FD\u9700\u8981\u51E0\u79D2\u949F\uFF0C\u4F60\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9875\u9762\u3002",
  "ai.retry": "\u91CD\u8BD5",
  "ai.regenerate": "\u91CD\u65B0\u751F\u6210",
  "ai.generatedAt": "\u751F\u6210\u4E8E {date}",
  "ai.stale": "\u8FD9\u4EFD\u89C2\u5BDF\u4E4B\u540E\uFF0C\u672C\u65F6\u671F\u7684\u8BB0\u5F55\u6709\u53D8\u52A8\u3002\u91CD\u65B0\u751F\u6210\u5373\u53EF\u7EB3\u5165\u6700\u65B0\u5185\u5BB9\u3002",
  "ai.disabled": "\u81EA\u52A8\u5206\u6790\u5DF2\u5173\u95ED\uFF0C\u4E4B\u524D\u7684\u89C2\u5BDF\u4ECD\u7136\u4FDD\u7559\u3002",
  "ai.turnOff": "\u5173\u95ED\u81EA\u52A8\u5206\u6790",
  "ai.turnedOn": "\u81EA\u52A8\u5206\u6790\u5DF2\u5F00\u542F\uFF0CDeepSeek \u5F88\u5FEB\u4F1A\u5F00\u59CB\u89C2\u5BDF\u3002",
  "ai.turnedOff": "\u81EA\u52A8\u5206\u6790\u5DF2\u5173\u95ED\u3002",
  "ai.errorPrefix": "\u8FD9\u6B21\u6CA1\u80FD\u751F\u6210\u89C2\u5BDF\u3002",
  "ai.error.unauthorized": "DSH \u767B\u5F55\u53EF\u80FD\u5DF2\u8FC7\u671F\uFF0C\u5237\u65B0\u9875\u9762\u540E\u518D\u8BD5\u4E00\u6B21\u3002",
  "ai.error.not_enough_records": "\u8FD9\u4E00\u65F6\u671F\u7684\u8BB0\u5F55\u8FD8\u4E0D\u8DB3\u4EE5\u751F\u6210\u89C2\u5BDF\u3002",
  "ai.error.invalid_period": "\u8BF7\u6C42\u7684\u65F6\u671F\u4E0D\u5339\u914D\uFF0C\u5207\u6362\u4E00\u4E0B\u5468\u518D\u8BD5\u3002",
  "ai.error.model_unavailable": "DSH \u73B0\u5728\u6CA1\u6709\u53EF\u7528\u7684 DeepSeek \u6A21\u578B\uFF0C\u8BF7\u68C0\u67E5\u6A21\u578B\u8BBE\u7F6E\u540E\u518D\u8BD5\u3002",
  "ai.error.model_timeout": "DeepSeek \u957F\u65F6\u95F4\u6CA1\u6709\u56DE\u5E94\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  "ai.error.model_failed": "\u6A21\u578B\u8FD9\u6B21\u6CA1\u80FD\u5199\u5B8C\u89C2\u5BDF\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  "ai.error.unreadable_response": "\u6A21\u578B\u7684\u56DE\u590D\u683C\u5F0F\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u91CD\u8BD5\u4E00\u6B21\u3002",
  "ai.error.network": "\u6CA1\u80FD\u8FDE\u4E0A\u5206\u6790\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002",
  "ai.error.unknown": "\u8BF7\u7A0D\u540E\u518D\u8BD5\u4E00\u6B21\u3002",
  "ai.field.seen": "\u6211\u770B\u89C1\u4E86",
  "ai.field.observation": "\u53EF\u80FD\u6709\u5173\u7684\u7EBF\u7D22",
  "ai.field.suggestion": "\u4ECA\u5929\u53EF\u4EE5\u8BD5\u4E00\u5C0F\u6B65",
  "ai.field.closing": "\u7559\u7ED9\u4F60\u7684\u4E00\u53E5\u8BDD",
  "ai.footerNote": "\u672C\u6B21\u89C2\u5BDF\u7531 {model} \u751F\u6210\uFF0C\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF1B\u5B83\u4E0D\u662F\u533B\u7597\u8BCA\u65AD\u3002",
  "guide.title": "\u6B22\u8FCE\u6765\u5230\u7761\u7720\u7597\u6108",
  "guide.intro": "\u7B2C\u4E00\u6B21\u4F7F\u7528\uFF0C\u5148\u770B\u8FD9\u51E0\u4EF6\u5C0F\u4E8B\u3002\u4E4B\u540E\u5B83\u4EEC\u4F1A\u6536\u8D77\u6765\uFF0C\u60F3\u518D\u770B\u65F6\u70B9\u9875\u811A\u7684\u300C\u4F7F\u7528\u5F15\u5BFC\u300D\u3002",
  "guide.close": "\u77E5\u9053\u4E86\uFF0C\u5F00\u59CB\u8BB0\u5F55",
  "guide.dateTitle": "\u65E5\u671F\u8BB0\u9192\u6765\u90A3\u5929",
  "guide.sleepTitle": "\u5468\u671F\u6309\u5B9E\u9645\u7761\u7740\u7684\u65F6\u95F4",
  "guide.sleepNote": "1 \u5468\u671F = 90 \u5206\u949F\uFF1B\u6CA1\u586B\u5B9E\u9645\u7761\u7720\uFF0C\u5C31\u4E0D\u8BA1\u5165\u5468\u671F\u5408\u8BA1\u3002",
  "guide.stateTitle": "\u72B6\u6001\u4E0E\u7761\u524D\u56E0\u7D20",
  "guide.reviewTitle": "\u6BCF\u5468\u4E0E\u6BCF\u4E09\u5468\u56DE\u770B",
  "guide.reviewBody": "\u5468\u5C0F\u7ED3\u968F\u8BB0\u5F55\u81EA\u52A8\u66F4\u65B0\uFF1B\u6BCF 3 \u4E2A\u81EA\u7136\u5468\u662F\u4E00\u4E2A\u9636\u6BB5\uFF0C\u8BB0\u5F55\u6EE1 2 \u5468\u540E\u624D\u5C55\u793A\u9636\u6BB5\u603B\u7ED3\u300235 \u5468\u671F\u53EA\u662F\u4E00\u5468\u7684\u53C2\u8003\u523B\u5EA6\u3002",
  "guide.aiTitle": "DeepSeek \u7761\u7720\u89C2\u5BDF",
  "guide.aiBody": "\u53EA\u6709\u4F60\u540C\u610F\u540E\uFF0C\u6240\u9009\u65F6\u671F\u7684\u8BB0\u5F55\u624D\u4F1A\u53D1\u9001\u7ED9\u4F60\u914D\u7F6E\u7684\u6A21\u578B\uFF0C\u751F\u6210\u4E00\u6BB5\u89C2\u5BDF\u3002\u5B83\u4E0D\u662F\u533B\u7597\u8BCA\u65AD\u6216\u6CBB\u7597\u5EFA\u8BAE\uFF1B\u5173\u95ED\u81EA\u52A8\u5206\u6790\u540E\uFF0C\u4E0D\u518D\u53D1\u8D77\u65B0\u7684\u5206\u6790\u8BF7\u6C42\u3002",
  "footer.guide": "\u4F7F\u7528\u5F15\u5BFC",
  "footer.feedback": "\u53CD\u9988\u4E0E\u5EFA\u8BAE",
  "footer.support": "\u652F\u6301\u4F5C\u8005",
  "support.title": "\u652F\u6301\u7761\u7720\u7597\u6108",
  "support.intro": "\u5982\u679C\u5B83\u66FE\u966A\u4F60\u8D70\u8FC7\u4E00\u5C0F\u6BB5\uFF0C\u6B22\u8FCE\u8BF7\u6211\u559D\u676F\u5496\u5561\u3002\u6253\u8D4F\u5B8C\u5168\u81EA\u613F\uFF0C\u4E0D\u5F71\u54CD\u4EFB\u4F55\u529F\u80FD\u3002",
  "support.qrAlt": "\u5FAE\u4FE1\u652F\u4ED8\u6536\u6B3E\u4E8C\u7EF4\u7801",
  "support.scan": "\u5FAE\u4FE1\u626B\u4E00\u626B\uFF0C\u652F\u6301\u4F5C\u8005\u7EE7\u7EED\u505A\u4E0B\u53BB",
  "support.note": "\u8C22\u8C22\u4F60\u613F\u610F\u8BA9\u5B83\u7EE7\u7EED\u957F\u5927\u3002\u6536\u6B3E\u76F4\u63A5\u8FDB\u5165\u5FAE\u4FE1\uFF0C\u63D2\u4EF6\u4E0D\u4F1A\u8BB0\u5F55\u4F60\u7684\u6253\u8D4F\u4FE1\u606F\u3002",
  "footer.local": "\u7761\u7720\u8BB0\u5F55\u4E0E\u5206\u6790\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002\u5F00\u542F DeepSeek \u5206\u6790\u540E\uFF0C\u4EC5\u6240\u9009\u65F6\u671F\u7684\u8BB0\u5F55\u4F1A\u53D1\u9001\u7ED9\u4F60\u914D\u7F6E\u7684\u6A21\u578B\u63D0\u4F9B\u65B9\uFF0C\u7528\u4E8E\u751F\u6210\u672C\u6B21\u89C2\u5BDF\u3002",
  "footer.disclaimer": "\u7761\u7720\u7597\u6108\u662F\u81EA\u6211\u89C2\u5BDF\u5DE5\u5177\u3002DeepSeek \u89C2\u5BDF\u7531\u6A21\u578B\u751F\u6210\uFF0C\u4EC5\u4F9B\u81EA\u6211\u89C9\u5BDF\uFF0C\u4E0D\u63D0\u4F9B\u533B\u7597\u8BCA\u65AD\u6216\u6CBB\u7597\u5EFA\u8BAE\u3002",
  "web.toolbar": "\u9875\u9762\u5DE5\u5177",
  "web.backup": "\u5907\u4EFD\u4E0E\u6062\u590D",
  "web.backupTitle": "\u5907\u4EFD\u4E0E\u6062\u590D",
  "web.backupIntro": "\u5907\u4EFD\u662F\u4FDD\u5B58\u5728\u4F60\u8BBE\u5907\u4E0A\u7684 JSON \u6587\u4EF6\u3002\u6362\u7535\u8111\u6216\u6E05\u7406\u6D4F\u89C8\u5668\u6570\u636E\u524D\uFF0C\u8BB0\u5F97\u5148\u4E0B\u8F7D\u4E00\u4EFD\u3002",
  "web.backupNote": "\u5907\u4EFD\u5305\u542B\u7761\u7720\u8BB0\u5F55\u3001\u590D\u76D8\u548C\u5DF2\u751F\u6210\u7684\u89C2\u5BDF\uFF1B\u4E0D\u5305\u542B API Key \u548C\u754C\u9762\u8BBE\u7F6E\u3002",
  "web.backupDownload": "\u4E0B\u8F7D\u5F53\u524D\u5907\u4EFD",
  "web.backupRestore": "\u4ECE\u6587\u4EF6\u6062\u590D",
  "web.backupFileChosen": "\u5DF2\u9009\u62E9\uFF1A{name}",
  "web.statsRecords": "{n} \u6761\u7761\u7720\u8BB0\u5F55",
  "web.statsReviews": "{n} \u6761\u590D\u76D8",
  "web.statsAnalyses": "{n} \u6761 AI \u89C2\u5BDF",
  "web.backupRange": "{from} \u81F3 {to}",
  "web.importWarning": "\u5BFC\u5165\u4F1A\u66FF\u6362\u5F53\u524D\u6240\u6709\u8BB0\u5F55\u3001\u590D\u76D8\u548C\u89C2\u5BDF\u3002\u4E3A\u9632\u8BEF\u64CD\u4F5C\uFF0C\u9875\u9762\u4F1A\u5148\u81EA\u52A8\u4E0B\u8F7D\u4E00\u4EFD\u5F53\u524D\u6570\u636E\u7684\u5907\u4EFD\u3002",
  "web.importConfirm": "\u66FF\u6362\u4E3A\u8FD9\u4EFD\u5907\u4EFD",
  "web.importFileError": "\u8BFB\u4E0D\u5230\u8FD9\u4E2A\u6587\u4EF6\uFF0C\u8BF7\u91CD\u8BD5\u3002",
  "web.importInvalid": "\u8FD9\u4E0D\u662F\u6709\u6548\u7684\u300C\u7761\u7720\u7597\u6108\u300D\u5907\u4EFD\u6587\u4EF6\u3002",
  "web.importUnsupported": "\u8FD9\u4EFD\u5907\u4EFD\u6765\u81EA\u4E0D\u517C\u5BB9\u7684\u7248\u672C\u3002",
  "web.importFailed": "\u5BFC\u5165\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u5199\u5165\u672C\u5730\u5B58\u50A8\u3002",
  "web.exportFailed": "\u5BFC\u51FA\u5931\u8D25\uFF1A\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730\u5B58\u50A8\u3002",
  "web.cancel": "\u53D6\u6D88",
  "toast.storage": "\u65E0\u6CD5\u5199\u5165\u672C\u673A\u5B58\u50A8\uFF1B\u8FD9\u4EFD\u66F4\u6539\u53EF\u80FD\u4E0D\u4F1A\u5728\u5237\u65B0\u540E\u4FDD\u7559\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u672C\u5730\u5B58\u50A8\u6743\u9650\u3002"
};

// src/client.jsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var PACKAGE_NAME = "@dsh-local/view-5eab93de-0087-4b04-b20e-8ae616200e0b";
var PANEL_ID = `${PACKAGE_NAME}:sleep-cycle`;
var inject = ["slots", "locale", "layout"];
function SleepCyclePanel(props) {
  const [backupOpen, setBackupOpen] = (0, import_react3.useState)(false);
  const t = props.t;
  function handleRestored() {
    setBackupOpen(false);
    try {
      window.dispatchEvent(new StorageEvent("storage", {
        key: STORAGE_KEY,
        newValue: window.localStorage.getItem(STORAGE_KEY)
      }));
    } catch {
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    SleepCyclePage,
    {
      ...props,
      onOpenBackup: () => setBackupOpen(true),
      extras: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
        props.extras,
        backupOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          BackupDialog,
          {
            t,
            onClose: () => setBackupOpen(false),
            onRestored: handleRestored
          }
        ) : null
      ] })
    }
  );
}
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), "sleep-cycle: dictionaries");
  const t = ctx.locale.bind(NS);
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID,
    locale: NS
  }, SleepCyclePanel));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 20,
    locale: NS,
    label: () => t("panel.title")
  }, SleepCycleIcon));
  ctx.effect(() => () => {
    try {
      const layout = ctx.get("layout");
      if (layout && layout.panelInfo.getSnapshot().activePanelId === PANEL_ID) layout.selectPanel(null);
    } catch {
    }
  }, "sleep-cycle: leave own panel on unload");
}

    return module.exports;
  },
});
