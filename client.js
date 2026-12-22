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
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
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
  align-items: flex-start;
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

.sc-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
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

.sc-weekMeta {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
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

.sc-recordsCycleHint {
  margin: -6px 0 12px;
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
function emptyState() {
  return {
    version: STATE_VERSION,
    records: {},
    reviews: {},
    quotes: {},
    ai: emptyAiSettings(),
    analyses: {}
  };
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
  const dayNumber = Math.floor(stamp / 864e5);
  return DAILY_TUNING_LINES[(dayNumber % DAILY_TUNING_LINES.length + DAILY_TUNING_LINES.length) % DAILY_TUNING_LINES.length];
}
function quoteById(id) {
  return QUOTES.find((quote) => quote.id === id) ?? null;
}
function quoteSourceLabel(quote) {
  return String(quote?.source ?? "").split("\uFF5C")[0].replace(/\s*（[^（）]*）\s*$/u, "").trim();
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

// src/shareCard.js
var SERIF_FONT = '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif';
var SANS_FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
var DISPLAY_FONT = 'Georgia, "Times New Roman", serif';
var SHARE_CARD_WIDTH = 1080;
var SHARE_CARD_HEIGHT = 1440;
var SHARE_QR_BOX = Object.freeze({ x: 794, y: 1104, size: 186, padding: 16 });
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
  const sourceText = quote.source ? `\u2014\u2014 ${quote.source}` : "";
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
var MINI_PROGRAM_CODE_URL = null;

// src/locales.js
var NS = "sleepcycle.view";
var en = {
  "panel.title": "Sleep Tracking and Healing",
  "page.subtitle": "Treat each night as a data point, not a verdict on your day.",
  "badge.local": "Records on this device",
  "badge.localTitle": "Records stay in this browser's local storage and are never sent over the network. Clearing site data will erase them.",
  "action.logSleep": "Log sleep",
  "action.editToday": "Edit today",
  "action.addRecord": "Add record",
  "action.addFirst": "Log your first night",
  "action.cancel": "Cancel",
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
  "week.dayRange": "{start} \u2013 {end}",
  "week.label": "Week {n}",
  "week.thisWeek": "This week",
  "week.recorded": "{n}/7 days recorded",
  "week.cycleNights": "Nights with cycles: {n}",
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
  "overview.scaleNote": "Single nights are not graded and there is no make-up-sleep task. The 35-cycle weekly reference is a whole-week scale, nothing more.",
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
  "records.cycleHint": "1 cycle = 90 minutes",
  "records.detailsShow": "Show details",
  "records.detailsHide": "Hide details",
  "duration.hoursMinutes": "{h} h {m} min",
  "duration.minutes": "{n} min",
  "form.newTitle": "Log sleep",
  "form.editTitle": "Edit record",
  "form.date": "Sleep date (wake-up day)",
  "form.dateHint": "Choose the day you woke up. Asleep at 23:00 on the 18th and awake at 07:00 on the 19th \u2192 choose the 19th.",
  "form.bedtime": "Bedtime",
  "form.waketime": "Wake time",
  "form.sleep": "Actual sleep duration (optional)",
  "form.sleepPlaceholder": "e.g. 5.5",
  "form.sleepUnit": "cycles",
  "form.sleepHelp": "Fill in bedtime and wake time first: the default is estimated from time in bed and rounded to the nearest half cycle. Adjust it to your actual sleep, or use the up and down buttons to change it by 0.5 cycle. Leave blank to exclude this night from cycle totals.",
  "form.sleepPreview": "\u2248 {n} hours",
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
  "share.qrLabel": "Mini-program",
  "share.qrPlaceholder": "Placeholder",
  "share.qrPlaceholderHint": "Mini-program code coming soon",
  "share.qrCaption": "Scan \xB7 Open the Sleep Tracking and Healing mini-program",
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
  "factor.correlation": "Correlation is not causation. These are only co-occurrences in your own records, not a medical diagnosis and not treatment or medication advice.",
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
  "review.noteHint": "A note makes it easier to recall next time.",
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
  "footer.local": "Sleep records and observations are saved in this browser. When DeepSeek analysis is on, only the selected period is sent to your configured model provider to generate the observation.",
  "footer.disclaimer": "Sleep Tracking and Healing is a self-observation tool. DeepSeek observations are generated by a model and are not medical diagnosis or treatment advice.",
  "toast.storage": "Could not write to local storage. This change may be lost when the page reloads. Check the browser's storage permission."
};
var zh = {
  "panel.title": "\u7761\u7720\u7597\u6108",
  "page.subtitle": "\u628A\u6BCF\u665A\u5F53\u4F5C\u6570\u636E\u70B9\uFF0C\u4E0D\u628A\u4E00\u5929\u5F53\u4F5C\u7ED3\u8BBA\u3002",
  "badge.local": "\u8BB0\u5F55\u5B58\u4E8E\u672C\u673A",
  "badge.localTitle": "\u7761\u7720\u8BB0\u5F55\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u7684\u672C\u5730\u5B58\u50A8\u3002\u5F00\u542F DeepSeek \u7761\u7720\u89C2\u5BDF\u540E\uFF0C\u6240\u9009\u65F6\u671F\u7684\u8BB0\u5F55\u5185\u5BB9\u4F1A\u53D1\u9001\u7ED9\u4F60\u914D\u7F6E\u7684\u6A21\u578B\u63D0\u4F9B\u65B9\u7528\u4E8E\u751F\u6210\u5206\u6790\uFF0C\u4E0D\u7ECF\u63D2\u4EF6\u670D\u52A1\u5668\u3002\u6E05\u9664\u7AD9\u70B9\u6570\u636E\u4F1A\u4E22\u5931\u8BB0\u5F55\u4E0E\u5206\u6790\u3002",
  "action.logSleep": "\u8BB0\u5F55\u7761\u7720",
  "action.editToday": "\u7F16\u8F91\u4ECA\u5929",
  "action.addRecord": "\u6DFB\u52A0\u8BB0\u5F55",
  "action.addFirst": "\u8BB0\u5F55\u7B2C\u4E00\u665A",
  "action.cancel": "\u53D6\u6D88",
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
  "week.dayRange": "{start} \u2013 {end}",
  "week.label": "\u7B2C {n} \u5468",
  "week.thisWeek": "\u672C\u5468",
  "week.recorded": "\u5DF2\u8BB0\u5F55 {n}/7 \u5929",
  "week.cycleNights": "\u5DF2\u8BA1\u5468\u671F {n} \u665A",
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
  "overview.scaleNote": "\u4E0D\u6309\u5355\u665A\u5224\u597D\u574F\uFF0C\u4E5F\u4E0D\u8981\u6C42\u7B2C\u4E8C\u5929\u8865\u7761\uFF1B35 \u5468\u671F\u53EA\u662F\u4E00\u5468\u7684\u53C2\u8003\u523B\u5EA6\u3002",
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
  "records.cycleHint": "1 \u5468\u671F = 90 \u5206\u949F",
  "records.detailsShow": "\u5C55\u5F00\u8BE6\u60C5",
  "records.detailsHide": "\u6536\u8D77\u8BE6\u60C5",
  "duration.hoursMinutes": "{h} \u5C0F\u65F6 {m} \u5206",
  "duration.minutes": "{n} \u5206\u949F",
  "form.newTitle": "\u8BB0\u5F55\u7761\u7720",
  "form.editTitle": "\u7F16\u8F91\u8BB0\u5F55",
  "form.date": "\u7761\u7720\u5F52\u5C5E\u65E5\u671F\uFF08\u9192\u6765\u5F53\u5929\uFF09",
  "form.dateHint": "\u9009\u9192\u6765\u90A3\u5929\u7684\u65E5\u671F\u3002\u6BD4\u5982 18 \u65E5 23:00 \u7761\u300119 \u65E5 07:00 \u9192\uFF0C\u65E5\u671F\u9009 19 \u65E5\u3002",
  "form.bedtime": "\u4E0A\u5E8A\u65F6\u95F4",
  "form.waketime": "\u9192\u6765\u65F6\u95F4",
  "form.sleep": "\u5B9E\u9645\u7761\u7720\u65F6\u957F\uFF08\u53EF\u9009\uFF09",
  "form.sleepPlaceholder": "\u4F8B\u5982 5.5",
  "form.sleepUnit": "\u4E2A\u5468\u671F",
  "form.sleepHelp": "\u586B\u597D\u4E0A\u5E8A\u4E0E\u9192\u6765\u65F6\u95F4\u540E\uFF0C\u4F1A\u6309\u5728\u5E8A\u65F6\u957F\u586B\u5165\u9ED8\u8BA4\u5468\u671F\uFF08\u56DB\u820D\u4E94\u5165\u5230 0.5 \u5468\u671F\uFF09\uFF0C\u518D\u6309\u5B9E\u9645\u7761\u7740\u7684\u65F6\u95F4\u8C03\u6574\uFF0C\u4E5F\u53EF\u4EE5\u7528\u4E0A\u4E0B\u6309\u94AE\u6BCF\u6B21\u589E\u51CF 0.5 \u5468\u671F\uFF1B\u7559\u7A7A\u5219\u8FD9\u6761\u8BB0\u5F55\u4E0D\u8BA1\u5165\u5468\u671F\u5408\u8BA1\u3002",
  "form.sleepPreview": "\u7EA6 {n} \u5C0F\u65F6",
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
  "share.qrLabel": "\u5C0F\u7A0B\u5E8F\u7801",
  "share.qrPlaceholder": "\u5360\u4F4D",
  "share.qrPlaceholderHint": "\u5C0F\u7A0B\u5E8F\u7801\u5F85\u63A5\u5165",
  "share.qrCaption": "\u5FAE\u4FE1\u626B\u7801 \xB7 \u8FDB\u5165\u7761\u7720\u7597\u6108\u5C0F\u7A0B\u5E8F",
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
  "factor.correlation": "\u76F8\u5173\u4E0D\u7B49\u4E8E\u56E0\u679C\uFF1A\u8FD9\u4E9B\u53EA\u662F\u4E2A\u4EBA\u8BB0\u5F55\u4E2D\u540C\u65F6\u51FA\u73B0\u7684\u60C5\u51B5\uFF0C\u4E0D\u662F\u533B\u7597\u8BCA\u65AD\uFF0C\u4E5F\u4E0D\u6784\u6210\u6CBB\u7597\u6216\u7528\u836F\u5EFA\u8BAE\u3002",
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
  "review.noteHint": "\u5199\u4E0B\u6765\u66F4\u5BB9\u6613\u5728\u4E0B\u6B21\u8BB0\u5F55\u65F6\u60F3\u8D77\u3002",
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
  "footer.local": "\u7761\u7720\u8BB0\u5F55\u4E0E\u5206\u6790\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002\u5F00\u542F DeepSeek \u5206\u6790\u540E\uFF0C\u4EC5\u6240\u9009\u65F6\u671F\u7684\u8BB0\u5F55\u4F1A\u53D1\u9001\u7ED9\u4F60\u914D\u7F6E\u7684\u6A21\u578B\u63D0\u4F9B\u65B9\uFF0C\u7528\u4E8E\u751F\u6210\u672C\u6B21\u89C2\u5BDF\u3002",
  "footer.disclaimer": "\u7761\u7720\u7597\u6108\u662F\u81EA\u6211\u89C2\u5BDF\u5DE5\u5177\u3002DeepSeek \u89C2\u5BDF\u7531\u6A21\u578B\u751F\u6210\uFF0C\u4EC5\u4F9B\u81EA\u6211\u89C9\u5BDF\uFF0C\u4E0D\u63D0\u4F9B\u533B\u7597\u8BCA\u65AD\u6216\u6CBB\u7597\u5EFA\u8BAE\u3002",
  "toast.storage": "\u65E0\u6CD5\u5199\u5165\u672C\u673A\u5B58\u50A8\uFF1B\u8FD9\u4EFD\u66F4\u6539\u53EF\u80FD\u4E0D\u4F1A\u5728\u5237\u65B0\u540E\u4FDD\u7559\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u672C\u5730\u5B58\u50A8\u6743\u9650\u3002"
};

// src/client.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var PACKAGE_NAME = "@dsh-local/view-5eab93de-0087-4b04-b20e-8ae616200e0b";
var PANEL_ID = `${PACKAGE_NAME}:sleep-cycle`;
var WEEKDAY_KEYS = ["weekday.mon", "weekday.tue", "weekday.wed", "weekday.thu", "weekday.fri", "weekday.sat", "weekday.sun"];
var inject = ["slots", "locale", "layout"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), "sleep-cycle: dictionaries");
  const t = ctx.locale.bind(NS);
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID,
    locale: NS
  }, SleepCyclePage));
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
    if (!raw) return emptyState();
    const clean = sanitizeState(JSON.parse(raw));
    const repaired = normalizeQuoteState(clean);
    if (repaired !== clean) writeStoredState(repaired);
    return repaired;
  } catch {
    return emptyState();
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
function Dialog({ t, title, onClose, className = "", children }) {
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
    const dialog = ref.current;
    if (!dialog) return;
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
function WeekOverview({ t, week, currentWeek, onPrev, onNext, onThisWeek, onMissingSleep }) {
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-weekRange", children: rangeText(week.weekStart, week.weekEnd, t) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-weekMeta", children: [
            t("week.recorded", { n: stats.recordDays }),
            " \xB7 ",
            t("week.cycleNights", { n: stats.cycleDays })
          ] })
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-footnote", children: t("overview.scaleNote") })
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
        record.successLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.successLogLabel") }),
          record.successLog
        ] }) : null,
        record.gratitudeLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.gratitudeLogLabel") }),
          record.gratitudeLog
        ] }) : null,
        record.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-recordNote", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-recordNoteLabel", children: t("records.noteLabel") }),
          record.note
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
    records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help sc-recordsCycleHint", children: t("records.cycleHint") }) : null,
    records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-emptyIcon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "moon", size: 28 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-emptyTitle", children: t("records.empty.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-emptyBody", children: t("records.empty.body") }),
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
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: t("factor.intro") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-help sc-factorRules", children: [
      t("factor.threshold", { total: thresholds.total, group: thresholds.perGroup }),
      " ",
      t("factor.deltaRule", { delta: thresholds.difference.toFixed(1) })
    ] }),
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
    analysis.hasEnoughNights ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-caveat", children: t("factor.preliminary") }) : null,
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-reviewNote", children: review.note ? review.note : t("review.noteHint") }),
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "sc-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("review.noteLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "textarea",
          {
            className: "sc-textarea",
            rows: 3,
            value: note,
            placeholder,
            maxLength: 1e3,
            onChange: (event) => setNote(event.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-reviewFoot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: t("review.noteHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-reviewButtons", children: [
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
        ] })
      ] })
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
  "unknown"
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
    waiting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-aiWaiting", role: "status", children: [
      t("ai.loading"),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ai.loadingHint") })
    ] }) : null,
    ai.enabled && error && !busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-aiError", role: "alert", children: [
      t("ai.errorPrefix"),
      " ",
      aiErrorText(t, error),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-btn sc-btnSmall", onClick: onRegenerate, children: t("ai.retry") })
    ] }) : null,
    !ai.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-aiEnable", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-help", children: entry ? t("ai.disabled") : t("ai.intro") }),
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
    if (isCurrent) {
      paragraphs.push(t("weekReport.inProgress"));
    } else {
      paragraphs.push(stats.met ? t("weekReport.met", { extra: stats.surplus.toFixed(1) }) : t("weekReport.gap", { gap: stats.gap.toFixed(1) }));
    }
    if (stats.recordDays < 7) paragraphs.push(t("weekReport.partial", { n: stats.recordDays }));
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-help", children: [
        rangeText(stage.start, stage.end, t),
        " \xB7 ",
        t("stage.meta")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-empty sc-stageEmpty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-emptyIcon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "moon", size: 28 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "sc-emptyTitle", children: t("stage.earlyTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-emptyBody", children: t("stage.earlyBody") })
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
    if (isCurrent) {
      paragraphs.push(t("stage.inProgressNote"));
    } else {
      paragraphs.push(stats.met ? t("stage.met", { extra: stats.surplus.toFixed(1) }) : t("stage.gap", { gap: stats.gap.toFixed(1) }));
      if (stats.recordDays < 21) paragraphs.push(t("stage.partial", { n: stats.recordDays }));
    }
  }
  paragraphs.push(t("stage.reviewedWeeks", { n: stage.reviewedWeeks }));
  const weeklyNotes = stage.weeks.map((week, index) => ({ week, index, review: weeklyReviews?.[weekReviewKey(week.weekStart)] ?? null })).filter((item) => item.review && item.review.note);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "sc-card sc-report sc-stage", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHead", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sectionHeading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "sc-sectionTitle", children: t("report.stage.title") }),
        stage.records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-muted", children: t("report.stageCount", { n: stage.records.length }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-badge", children: isCurrent ? t("stage.inProgress") : t("stage.ended") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "sc-help", children: [
      rangeText(stage.start, stage.end, t),
      " \xB7 ",
      t("stage.meta")
    ] }),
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
  const [date, setDate] = (0, import_react.useState)(initial.date ?? todayISO());
  const [bedtime, setBedtime] = (0, import_react.useState)(initial.bedtime ?? "");
  const [wakeTime, setWakeTime] = (0, import_react.useState)(initial.waketime ?? "");
  const [sleepText, setSleepText] = (0, import_react.useState)(
    initial.sleepMinutes === null || initial.sleepMinutes === void 0 ? "" : (initial.sleepMinutes / CYCLE_MINUTES).toFixed(1)
  );
  const [sleepTouched, setSleepTouched] = (0, import_react.useState)(initial.sleepMinutes !== null && initial.sleepMinutes !== void 0);
  const [stateId, setStateId] = (0, import_react.useState)(initial.state ?? "");
  const [factors, setFactors] = (0, import_react.useState)(Array.isArray(initial.factors) ? initial.factors : []);
  const [sleepLog, setSleepLog] = (0, import_react.useState)(initial.sleepLog ?? "");
  const [dreamLog, setDreamLog] = (0, import_react.useState)(initial.dreamLog ?? "");
  const [successLog, setSuccessLog] = (0, import_react.useState)(initial.successLog ?? "");
  const [gratitudeLog, setGratitudeLog] = (0, import_react.useState)(initial.gratitudeLog ?? "");
  const [note, setNote] = (0, import_react.useState)(initial.note ?? "");
  const [customText, setCustomText] = (0, import_react.useState)("");
  const [errors, setErrors] = (0, import_react.useState)({});
  const [factorError, setFactorError] = (0, import_react.useState)("");
  const dateRef = (0, import_react.useRef)(null);
  const bedtimeRef = (0, import_react.useRef)(null);
  const sleepRef = (0, import_react.useRef)(null);
  const stateGroupRef = (0, import_react.useRef)(null);
  const sleepTrimmed = sleepText.trim();
  const sleepValue = sleepTrimmed === "" ? null : Number(sleepTrimmed);
  const sleepValid = sleepTrimmed === "" || sleepValue !== null && Number.isFinite(sleepValue) && sleepValue >= 0.5 && sleepValue <= MAX_SLEEP_CYCLES && Number.isInteger(sleepValue * 2);
  const sleepMinutes = sleepValid && sleepValue !== null ? Math.round(sleepValue * CYCLE_MINUTES) : null;
  const windowInfo = nightWindow(bedtime, wakeTime);
  const defaultCycles = defaultSleepCycles(bedtime, wakeTime);
  const defaultSleepText = defaultCycles === null ? "" : defaultCycles.toFixed(1);
  const maxSleepCycles = maxSleepCyclesForWindow(bedtime, wakeTime);
  const windowPreview = windowInfo && windowInfo.durationMinutes > 0 && isValidISODate(date) ? t(windowInfo.crossesMidnight ? "form.windowPreview" : "form.windowPreviewSameDay", {
    start: shortDate(windowInfo.crossesMidnight ? addDays(date, -1) : date, t),
    bedtime,
    end: shortDate(date, t),
    waketime: wakeTime,
    duration: durationText(windowInfo.durationMinutes, t)
  }) : null;
  const sleepOverWindowMessage = sleepValid && sleepMinutes !== null && maxSleepCycles !== null && sleepMinutes > maxSleepCycles * CYCLE_MINUTES ? t("form.sleepOverWindow", { duration: durationText(windowInfo.durationMinutes, t) }) : "";
  const sleepErrorText = errors.sleep || sleepOverWindowMessage;
  const timeErrorText = errors.time || (isValidTime(bedtime) && isValidTime(wakeTime) && windowInfo?.durationMinutes === 0 ? t("form.sameTime") : "");
  const customFactors = factors.filter((key) => key.startsWith(CUSTOM_FACTOR_PREFIX));
  const dateAlreadyTaken = !editing && isValidISODate(date) && date <= today && Boolean(existingRecords[date]);
  const sleepStepperBase = sleepValid && sleepValue !== null ? sleepValue : null;
  const sleepStepLimit = maxSleepCycles ?? MAX_SLEEP_CYCLES;
  const canStepSleepUp = sleepStepperBase === null || sleepStepperBase < sleepStepLimit;
  const canStepSleepDown = sleepStepperBase !== null && sleepStepperBase > 0.5;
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { t, title: editing ? t("form.editTitle") : t("form.newTitle"), onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { className: "sc-dialogForm", onSubmit: submit, noValidate: true, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-dialogBody", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-formGrid", children: [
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
            "aria-describedby": errors.date ? "sc-date-error sc-date-hint" : dateAlreadyTaken ? "sc-date-taken sc-date-hint" : "sc-date-hint",
            autoFocus: !editing,
            onChange: (event) => {
              setDate(event.target.value);
              clearError("date");
            }
          }
        ),
        errors.date ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-date-error", className: "sc-errorText", role: "alert", children: errors.date }) : null,
        !errors.date && dateAlreadyTaken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-date-taken", className: "sc-errorText", children: t("form.dateTaken") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-date-hint", className: "sc-hintText", children: t("form.dateHint") }),
        editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-hintText", children: t("form.dateFixed") }) : null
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
            "aria-describedby": [timeErrorText ? "sc-time-error" : null, windowPreview ? "sc-window-preview" : null].filter(Boolean).join(" ") || void 0,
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
            "aria-describedby": [timeErrorText ? "sc-time-error" : null, windowPreview ? "sc-window-preview" : null].filter(Boolean).join(" ") || void 0,
            onChange: handleWakeTimeChange
          }
        )
      ] }),
      timeErrorText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-time-error", className: "sc-errorText sc-fieldWide", role: "alert", children: timeErrorText }) : null,
      windowPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-window-preview", className: "sc-hintText sc-fieldWide sc-windowPreview", children: windowPreview }) : null,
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
                "aria-describedby": sleepErrorText ? "sc-sleep-error sc-sleep-help" : "sc-sleep-help",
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-unitLabel", children: t("form.sleepUnit") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-sleep-step-status", className: "sc-srOnly", "aria-live": "polite", children: sleepValid && sleepValue !== null ? t("form.sleepCurrent", { n: sleepValue.toFixed(1) }) : "" }),
        sleepErrorText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-sleep-error", className: "sc-errorText", role: "alert", children: sleepErrorText }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: "sc-sleep-help", className: "sc-hintText", children: t("form.sleepHelp") }),
        sleepValid && sleepMinutes !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-hintText sc-hintAccent", children: t("form.sleepPreview", { n: sleepHoursText(sleepMinutes) }) }) : null,
        defaultCycles !== null && sleepTouched && sleepText !== defaultSleepText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "sc-link sc-recalcBtn", onClick: applyDefaultSleep, children: t("form.sleepRecalc") }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-field sc-fieldWide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-label", children: t("form.state") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-hintText", children: t("form.stateHint") }),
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sc-hintText", children: t("form.factorsHint") }),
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
      ] })
    ] }) }),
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
function ShareDialog({ t, date, quote, onClose, titleKey = "share.title" }) {
  const canvasRef = (0, import_react.useRef)(null);
  const [feedback, setFeedback] = (0, import_react.useState)(null);
  const [canvasFailed, setCanvasFailed] = (0, import_react.useState)(false);
  const dateText = monthDayText(date, t);
  const weekday = weekdayText(date, t);
  const yearText = date.slice(0, 4);
  const shareText = `${dateText} \xB7 ${weekday}

\u300C${quote.text}\u300D
\u2014\u2014 ${quote.source}

${t("share.cardBrand")}\uFF5C${t("share.cardTagline")}`;
  (0, import_react.useEffect)(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    async function draw() {
      let codeImage = null;
      if (MINI_PROGRAM_CODE_URL) {
        try {
          codeImage = await loadShareImage(MINI_PROGRAM_CODE_URL);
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
            label: t("share.qrLabel"),
            placeholder: t("share.qrPlaceholder"),
            placeholderHint: t("share.qrPlaceholderHint"),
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
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-shareLayout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-sharePreview", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "canvas",
          {
            ref: canvasRef,
            className: "sc-shareCanvas",
            role: "img",
            "aria-label": t("share.previewLabel")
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
function SleepCyclePage({ t }) {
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
        setState(normalizeQuoteState(clean));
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
  }, [state, week.weekStart, stage.start]);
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
      const response = await fetch(ANALYSIS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ kind, start, locale, state: requestState })
      });
      let body = null;
      try {
        body = await response.json();
      } catch {
      }
      if (!response.ok || !body?.ok || !body.analysis) {
        const error = new Error(body?.error?.message || `Analysis request failed (${response.status})`);
        error.code = body?.error?.code || (response.status === 401 || response.status === 403 ? "unauthorized" : "unknown");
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "sc-heading", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "sc-title", children: t("panel.title") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sc-subtitle", children: t("page.subtitle") })
        ] }),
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
            onMissingSleep: openFirstMissingSleep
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
    toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sc-toast", role: "status", children: toast.text }) : null
  ] });
}

    return module.exports;
  },
});
