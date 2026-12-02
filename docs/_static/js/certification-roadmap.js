/*
 * SPDX-FileCopyrightText: Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: Apache-2.0
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
(() => {
  "use strict";
  // Resolve the stylesheet beside this script while it is still the current script.
  const stylesheet = new URL("../css/certification-roadmap.css", document.currentScript.src).href;
  if (customElements.get("openusd-roadmap")) return;
  const {learn, refs, tracks} = window.OpenUSDCurriculum;
  // Built by conf.py from docs/exercise_content/certification.
  const practiceZip = learn + "_static/certification-exercise-files.zip";
  const practiceDownload = () => '<a href="' + practiceZip + '" download="certification-exercise-files.zip">Download the practice scene (ZIP)</a>';
  const icons = {
    book: '<path d="M3 4c3-1 6 0 9 2 3-2 6-3 9-2v14c-3-1-6 0-9 2-3-2-6-3-9-2V4Zm9 2v14"/>',
    grad: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7"/>',
    code: '<path d="m7 6-5 6 5 6m10-12 5 6-5 6m-4-15-2 18"/>',
    compare: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M6 8h3m6 0h3"/>',
    practice: '<path d="m4 15 11-11 5 5L9 20l-6 1 1-6Zm9-9 5 5"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    circleCheck: '<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>',
    ext: '<path d="M14 4h6v6m0-6-9 9m-1-8H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    sheet: '<path d="M5 3h10l4 4v14H5V3Zm9 0v5h5M8 12h8m-8 4h6"/>',
    flag: '<path d="M5 21V3m0 1c4-3 8 2 13 0v9c-5 2-9-3-13 0"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
  };
  function icon(name, size = 18) {
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
  }
  function link(url, label, cls = "") {
    return '<a class="' + cls + '" href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + icon("ext",14) + '</a>';
  }
  const allTopics = exam => exam.domains.flatMap(d => d.pairs.flat());
  const allSteps = exam => exam.domains.flatMap(d => d.steps);
  const lessonsFor = exam => new Set([
    ...allTopics(exam).flatMap(t => t.reading),
    ...allSteps(exam).flatMap(s => s.read)
  ]);
  const stepKey = objective => "step." + objective;
  const isChallenge = s => s.objective.startsWith("review-");
  function stepLabel(s) {
    if (isChallenge(s)) return "Domain challenge";
    return s.objective.startsWith("S") ? "Supplement " + s.objective : "Objective " + s.objective;
  }
  function escapeText(value) {
    return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  }
  const number = index => String(index + 1).padStart(2, "0");
  const otherKey = key => key === "associate" ? "professional" : "associate";
  const storeKey = key => "learn-openusd.roadmap.v1." + key;
  function getStored(key) {
    try { return localStorage.getItem(storeKey(key)); } catch { return null; }
  }
  function putStored(key, value) {
    try {
      if (value === null) localStorage.removeItem(storeKey(key));
      else localStorage.setItem(storeKey(key), value);
      return true;
    } catch { return false; }
  }
  function validTrack(value) { return Object.hasOwn(tracks, value); }
  function requestedTrack() {
    const exam = new URL(location.href).searchParams.get("exam");
    if (validTrack(exam)) return exam;
    if (validTrack(history.state?.openusdExam)) return history.state.openusdExam;
    const saved = getStored("exam");
    return validTrack(saved) ? saved : "associate";
  }
  class OpenUSDRoadmap extends HTMLElement {
    constructor() {
      super();
      this.root = this.attachShadow({mode:"open"});
      this.track = requestedTrack();
      try { history.replaceState({...history.state, openusdExam:this.track}, ""); } catch { /* History access is optional. */ }
      this.completed = new Set();
      this.restoreProgress();
      this.onPop = () => this.selectTrack(requestedTrack(), false);
      this.onStorage = event => {
        if (event.key && !event.key.startsWith(storeKey(""))) return;
        this.restoreProgress();
        this.updateProgress();
      };
    }
    restoreProgress() {
      for (const [track, exam] of Object.entries(tracks)) {
        const keys = [...allTopics(exam).map(t => t.id), ...allSteps(exam).map(s => stepKey(s.objective))];
        for (const key of keys) {
          const id = track + "." + key;
          if (getStored(id) === "1") this.completed.add(id);
          else this.completed.delete(id);
        }
      }
    }
    connectedCallback() {
      if (!this.root.hasChildNodes()) this.build();
      this.sizeObserver = new ResizeObserver(() => {
        const compact = this.clientWidth <= 800;
        if (compact !== this.compact) {
          this.$("#exam-details").open = !compact;
          this.compact = compact;
        }
      });
      this.sizeObserver.observe(this);
      window.addEventListener("popstate", this.onPop);
      window.addEventListener("storage", this.onStorage);
    }
    disconnectedCallback() {
      this.sizeObserver?.disconnect();
      window.removeEventListener("popstate",this.onPop);
      window.removeEventListener("storage",this.onStorage);
    }
    $(selector) { return this.root.querySelector(selector); }
    get exam() { return tracks[this.track]; }
    build() {
      const heading = this.hasAttribute("embedded") ? "" : `
        <header class="standalone-header">
          <a href="${learn}index.html">Learn OpenUSD</a>
          <h1>OpenUSD certification roadmap</h1>
          <p>Choose your exam, study the topic cards, then use the objective checkpoints and domain challenges to test what you can do.</p>
        </header>`;
      this.root.innerHTML = `
        <link rel="stylesheet" href="${stylesheet}">
        <div class="shell">${heading}
          <div class="controls"><div class="wrap controls-in">
            <div class="choose"><span id="track-label">Exam track</span><div class="switch" role="group" aria-labelledby="track-label">
            <button data-exam="associate">${icon("grad")}Associate</button><button data-exam="professional">${icon("code")}Professional</button></div></div>
            <button class="compare" data-action="compare">${icon("compare")}Compare exams</button>
          </div></div>
          <div class="wrap workspace"><aside id="overview" aria-label="Selected exam and domain weights">
            <details id="exam-details" open><summary>Exam overview <span id="compact-progress"></span></summary><div id="exam-card"></div></details>
          </aside><section class="map-column" aria-labelledby="map-title">
            <div class="map-head"><div><h2 id="map-title">Study map</h2><div id="map-description"></div></div>
            <div class="legend"><span>${icon("book",15)}Concept</span><span>${icon("practice",15)}Application</span></div></div>
            <div id="study-method"></div>
            <div class="canvas" id="map"></div>
          </section></div>
          <dialog aria-labelledby="modal-title"><div class="modal-head"><span id="modal-kind"></span><button data-action="close" aria-label="Close dialog" autofocus>${icon("close",21)}</button></div><div class="modal-body"></div></dialog>
          <p class="sr-only" role="status" aria-live="polite" id="announce"></p>
        </div>`;
      this.root.addEventListener("click", event => this.handleClick(event));
      this.$("dialog").addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        this.$("dialog").close();
      });
      this.$("dialog").addEventListener("click", event => {
        if (event.target !== this.$("dialog")) return;
        const r = event.target.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) this.$("dialog").close();
      });
      this.$("dialog").addEventListener("close", () => {
        if (this.$("dialog").open) return;
        this.currentTopic = null;
        this.currentStep = null;
        if (this.opener?.isConnected) this.opener.focus({preventScroll:true});
      });
      this.render();
    }
    selectTrack(key, writeUrl) {
      if (!validTrack(key)) return;
      if (this.$("dialog").open) this.$("dialog").close();
      this.track = key;
      putStored("exam",key);
      if (writeUrl) {
        const url = new URL(location.href);
        if (url.searchParams.get("exam") !== key) {
          url.searchParams.set("exam",key);
          try { history.pushState({...history.state,openusdExam:key},"",url); } catch { /* Local-file previews may restrict URL changes. */ }
        }
      }
      this.render();
      this.$("#announce").textContent = this.exam.label + " roadmap selected. " + this.exam.domains.length + " exam domains.";
    }
    render() {
      const exam = this.exam;
      this.root.querySelectorAll("[data-exam]").forEach(b => b.setAttribute("aria-pressed",String(b.dataset.exam === this.track)));
      this.$("#map-title").textContent = exam.label + " study map";
      this.$("#map-description").textContent = exam.domains.length + " domains · " + allTopics(exam).length + " topics · " + allSteps(exam).length + " checkpoints";
      this.$("#study-method").innerHTML = `<details class="study-method"><summary>Study sequence and practice files</summary>
        <ol><li>Read a concept or application card and try its introductory exercise.</li>
        <li>Open the domain’s study checkpoints. ${this.track === "associate" ? "Make a workflow decision and explain the trade-off before checking your reasoning." : "Carry out the task in a small scene or test project and inspect the output before checking the expected result."}</li>
        <li>Attempt the domain challenge and the linked guide questions without your notes. Give extra review time to higher-weight domains where you missed answers.</li></ol>
        <p>${this.track === "associate" ? "For the workcell challenges, open the USD layers in a text editor. Write down your predictions, then compare them with the baseline in the included README." : "For scene exercises, use OpenUSD’s Python bindings and usdview. Import and export exercises need a scriptable content creation tool such as Maya. Compiled plug-in exercises also need a compiler and the matching OpenUSD development files."}</p>
        <p>The two-arm workcell includes four readable USD layers and an optional Python inspection script.
        ${practiceDownload()} · ${link(learn + refs.setup[1],"OpenUSD setup")}</p></details>`;
      const nodes = exam.domains.map((d,i) => `<section class="domain" aria-labelledby="domain-${d.id}">
        <h3 class="hub" id="domain-${d.id}" tabindex="-1"><span class="hub-number">${number(i)}</span><span>${d.title}</span><small class="hub-weight" aria-label="${d.weight} percent of the exam">${d.weight}%</small></h3>
        ${d.pairs.map(pair => `<div class="branch-row">${pair.map((t,j) => `<button class="node ${j ? "apply" : "study"}" data-topic="${t.id}"><span class="node-symbol">${icon(j ? "practice" : "book",16)}</span><span>${t.title}</span></button>`).join("")}</div>`).join("")}
        <details class="domain-checkpoints" ${i === 0 ? "open" : ""}><summary><span>Study checkpoints</span><small data-step-count="${d.id}"></small></summary>
        <div class="step-list">${d.steps.map(step => this.stepButton(step)).join("")}</div></details>
      </section>`).join("");
      this.$("#map").innerHTML = `<div class="route"><div class="start"><i></i>Start here</div>${nodes}
        <button class="end" data-action="review">${icon("flag",17)}Final review</button></div>`;
      this.$("#exam-card").innerHTML = `
        <div class="side-card"><div class="side-top"><span class="side-kicker">Your exam</span><span class="exam-code">${exam.code}</span></div>
        <h2>${exam.name}</h2><p class="focus">${exam.focus}</p>
        <div class="meta"><span>${icon("clock",15)}${exam.duration}</span><span>${icon("sheet",15)}${exam.questions}</span></div>
        <div class="weights"><h3>Domain weights</h3>
        ${exam.domains.map(d => `<button class="weight" data-jump="${d.id}" aria-label="Jump to ${d.title}, ${d.weight}% of the exam"><span>${d.title}</span><b>${d.weight}%</b><i><i style="width:${d.weight}%"></i></i></button>`).join("")}</div>
        <div class="source-links">${link(exam.url,"Official exam outline")}${link(exam.guide,this.track === "professional" ? "Study guide (PDF)" : "Practice workbook (PDF)")}</div></div>
        <div class="progress-card"><div class="side-top"><h3>Your progress</h3><span id="progress-count"></span></div>
        <progress id="progress" aria-label="Completed study checkpoints"></progress><p id="topic-count"></p><p id="save-note">Progress is saved in this browser.</p></div>`;
      this.updateProgress();
    }
    handleClick(event) {
      const b = event.target.closest("button");
      if (!b) return;
      if (b.dataset.exam) { this.selectTrack(b.dataset.exam,true); return; }
      if (b.dataset.step) { this.openStep(b.dataset.step,b); return; }
      if (b.dataset.topic) { this.openTopic(b); return; }
      if (b.dataset.jump) {
        const heading = this.$("#domain-" + b.dataset.jump);
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"center",behavior:"instant"});
        return;
      }
      switch (b.dataset.action) {
        case "compare": this.comparison(b); break;
        case "review": this.review(b); break;
        case "close": this.$("dialog").close(); break;
        case "mark": this.toggleItem(this.currentTopic.id, this.currentTopic.title); break;
        case "mark-step": this.toggleItem(stepKey(this.currentStep.objective), this.currentStep.title); break;
      }
    }
    show(kind, html, opener) {
      this.$("#modal-kind").textContent = kind;
      this.$(".modal-body").innerHTML = html;
      const dialog = this.$("dialog");
      if (!dialog.open) {
        this.opener = opener;
        dialog.showModal();
      } else {
        this.$("#modal-title").setAttribute("tabindex","-1");
        this.$("#modal-title").focus({preventScroll:true});
      }
      this.$("dialog").scrollTop = 0;
    }
    openTopic(b) {
      const id = b.dataset.topic;
      const d = this.exam.domains.find(domain => domain.pairs.flat().some(t => t.id === id));
      const t = d.pairs.flat().find(item => item.id === id);
      this.currentTopic = t;
      this.currentStep = null;
      const list = this.readings(t.reading);
      const domainSource = this.exam.guide + "#page=" + d.page;
      this.show(this.exam.label + " / " + (b.classList.contains("study") ? "Concept" : "Application"),`
        <p class="domain-meta">${d.title} · ${d.weight}% of exam</p><h2 id="modal-title">${t.title}</h2><p class="goal">${t.goal}</p>
        <h3>Study resources</h3><ul class="readings">${list}</ul>
        <div class="checkpoint"><h3>${icon("practice",17)}Practice checkpoint</h3><p>${t.prompt}</p>
        <details><summary>Check your reasoning</summary><p>${t.check}</p></details></div>
        <h3 class="related-heading">Practice this topic</h3><div class="step-list related-steps">${d.steps.filter(step => step.topic === t.id).map(step => this.stepButton(step)).join("")}</div>
        <div class="modal-actions"><button class="primary" data-action="mark"></button>${link(domainSource,"Study guide section")}</div>`,b);
      this.updateProgress();
    }
    readings(keys) {
      const shared = lessonsFor(tracks[otherKey(this.track)]);
      return keys.map(key => {
        const [label,path] = refs[key];
        return `<li><div>${link(new URL(path,learn).href,escapeText(label))}</div>
          <small>${path.startsWith("https:") ? "Further reading" : "Learn OpenUSD"}${shared.has(key) ? " · Both exams" : ""}</small></li>`;
      }).join("");
    }
    stepButton(step) {
      return `<button class="step-link" data-step="${step.objective}"><span class="step-state" aria-hidden="true"></span>
        <span class="step-name">${escapeText(step.title)}</span><small>${stepLabel(step)}</small></button>`;
    }
    openStep(id, opener) {
      const domain = this.exam.domains.find(d => d.steps.some(s => s.objective === id));
      const index = domain.steps.findIndex(s => s.objective === id);
      const step = domain.steps[index];
      const next = domain.steps[index+1];
      this.currentTopic = null;
      this.currentStep = step;
      const sample = step.sample;
      const sectionLink = link(this.exam.guide+"#page="+step.page,"Read the guide section");
      const questionLinks = (step.questions || []).map(([label, page]) =>
        link(this.exam.guide + "#page=" + page, "Workbook question " + label)
      ).join("");
      const retry = (step.retry || []).map(objective =>
        this.stepButton(domain.steps.find(item => item.objective === objective))
      ).join("");
      this.show(this.exam.label + " / " + stepLabel(step),`
        <p class="domain-meta">${domain.title} · Checkpoint ${index+1} of ${domain.steps.length}</p>
        <h2 id="modal-title">${escapeText(step.title)}</h2>
        <div class="checkpoint exercise"><h3>${icon(isChallenge(step) ? "flag" : "practice",17)}${isChallenge(step) ? "Try without notes" : "Your task"}</h3>
          <p>${escapeText(step.task)}</p>${step.kit ? '<p>'+practiceDownload()+'</p>' : ''}
          <details><summary>${this.track === "associate" ? "Check your reasoning" : "Check the expected result"}</summary><p>${escapeText(step.success)}</p></details>
        </div>
        <h3>Study resources</h3><ul class="readings">${this.readings(step.read)}</ul>
        <div class="study-sources">${sectionLink}${questionLinks}${sample ? link(this.exam.guide+"#page="+sample.page,escapeText(sample.label)) + link(this.exam.guide+"#page="+sample.answers,"Check the guide’s answers") : ""}</div>
        ${retry ? '<details class="retry-skills"><summary>Skills to revisit</summary><div class="step-list">'+retry+'</div></details>' : ""}
        <div class="modal-actions"><button class="primary" data-action="mark-step"></button>
          ${next ? '<button class="next-step" data-step="'+next.objective+'">Next checkpoint</button>' : '<button class="next-step" data-action="close">Back to study map</button>'}</div>`,opener);
      this.updateProgress();
    }
    toggleItem(key, title) {
      const id = this.track + "." + key;
      const wasDone = this.completed.has(id);
      if (wasDone) this.completed.delete(id);
      else this.completed.add(id);
      const saved = putStored(id,wasDone ? null : "1");
      this.updateProgress();
      if (!saved) this.$("#save-note").textContent = "Progress is available for this visit. Browser storage is unavailable.";
      this.$("#announce").textContent = title + (wasDone ? " marked for more practice." : " saved.");
    }
    updateProgress() {
      const idFor = t => this.track + "." + t.id;
      const topics = allTopics(this.exam);
      const total = topics.filter(t => this.completed.has(idFor(t))).length;
      const steps = allSteps(this.exam);
      const stepDone = objective => this.completed.has(this.track+"."+stepKey(objective));
      const checked = steps.filter(s => stepDone(s.objective)).length;
      const bar = this.$("#progress");
      bar.max = steps.length;
      bar.value = checked;
      bar.setAttribute("aria-label","Completed study checkpoints");
      this.$("#compact-progress").textContent = checked + " / " + steps.length + " checkpoints";
      this.$("#progress-count").textContent = checked + " / " + steps.length;
      this.$("#topic-count").textContent = "Checkpoints completed · " + total + " of " + topics.length + " topic cards reviewed";
      for (const d of this.exam.domains) {
        const n = d.steps.filter(s => stepDone(s.objective)).length;
        this.$('[data-step-count="'+d.id+'"]').textContent = n + " / " + d.steps.length + " complete";
      }
      this.root.querySelectorAll(".step-link").forEach(b => {
        const done = stepDone(b.dataset.step);
        b.classList.toggle("done",done);
        b.querySelector(".step-state").innerHTML = done ? icon("circleCheck",16) : "";
        b.setAttribute("aria-label", b.textContent.trim() + (done ? ", complete" : ", to practice"));
      });
      const stepMark = this.$('[data-action="mark-step"]');
      if (stepMark && this.currentStep) {
        const done = stepDone(this.currentStep.objective);
        stepMark.innerHTML = icon(done ? "circleCheck" : "check",17) + (done ? "Completed" : "Mark checkpoint complete");
        stepMark.setAttribute("aria-pressed",String(done));
        stepMark.title = done ? "Return this checkpoint to your practice list" : "Save your self-assessment";
      }
      this.root.querySelectorAll(".node").forEach(b => {
        const done = this.completed.has(this.track + "." + b.dataset.topic);
        b.classList.toggle("reviewed",done);
        b.querySelector(".node-symbol").innerHTML = icon(done ? "circleCheck" : b.classList.contains("study") ? "book" : "practice",16);
        b.setAttribute("aria-label",b.textContent.trim() + (done ? ", reviewed" : ""));
      });
      const mark = this.$('[data-action="mark"]');
      if (mark && this.currentTopic) {
        const done = this.completed.has(idFor(this.currentTopic));
        mark.innerHTML = icon(done ? "circleCheck" : "check",17) + (done ? "Reviewed" : "Mark as reviewed");
        mark.setAttribute("aria-pressed",String(done));
        mark.title = done ? "Click to mark this topic for review again" : "Save this topic as reviewed";
      }
    }
    review(b) {
      const e = this.exam;
      const practiceAgain = e.domains.map(d => {
        const unfinished = d.steps.filter(s => !this.completed.has(this.track+"."+stepKey(s.objective)));
        const target = unfinished[0] || d.steps[d.steps.length-1];
        return `<li><button class="review-domain" data-step="${target.objective}"><span>${d.title}</span><small>${unfinished.length ? unfinished.length+" to practice" : "Retry challenge"}</small></button></li>`;
      }).join("");
      const sources = this.track === "professional" ? link(e.guide+"#page=12","Practice with the guide’s sample questions") + link(e.guide+"#page=20","Check the official answer key") : link(e.guide+"#page=23","Work through the five workflow cases") + link(e.guide+"#page=27","Try the 24 practice questions") + link(e.guide+"#page=33","Review the answer explanations");
      this.show(e.label + " / Final review",`
        <h2 id="modal-title">Put it together</h2><p class="goal">${e.approach}</p>
        <div class="checkpoint"><h3>${icon("flag",17)}Readiness checkpoint</h3><p>${e.review}</p>
        <details><summary>What to look for</summary><p>${e.reviewCheck}</p></details></div>
        <h3 class="related-heading">Your next practice</h3><ul class="review-domains">${practiceAgain}</ul>
        <p class="goal">After your first pass, retry a challenge from memory and explain any missed sample answers before retaking them.</p>
        <div class="review-links">${sources}</div>`,b);
    }
    comparison(b) {
      this.show("Exam comparison",`
        <h2 id="modal-title">Which exam fits your work?</h2>
        <p class="goal">Both exams use Learn OpenUSD. Practice the same concepts at the depth your exam expects.</p>
        <div class="compare-grid">${Object.values(tracks).map(e => `<div><span class="exam-code">${e.code}</span><h3>${e.label}</h3><strong>${e.name}</strong><p>${e.comparison}</p><p>${e.approach}</p>${link(e.url,"Exam outline")}</div>`).join("")}</div>
        <h3>How the same lessons change</h3>
        <dl class="differences">
        <dt>Composition arcs</dt><dd><b>Associate</b> Choose how to layer two teams’ edits and predict the resulting color.</dd><dd><b>Professional</b> Author both edits and trace the winning property spec.</dd>
        <dt>Data exchange</dt><dd><b>Associate</b> Diagram a handoff and define how the consumer will check it.</dd><dd><b>Professional</b> Implement the conversion and validate a round trip.</dd>
        <dt>Schemas</dt><dd><b>Associate</b> Choose between a built-in schema and a custom field.</dd><dd><b>Professional</b> Define an extension and verify plugin discovery.</dd></dl>`,b);
    }
  }
  customElements.define("openusd-roadmap",OpenUSDRoadmap);
})();

