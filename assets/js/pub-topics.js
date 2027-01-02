// Research-area network on the publications page.
// Each paper is assigned to ACL research areas by keywords in its title, so new papers join the graph without tagging.
// shortcut: keyword rules misfile a title that avoids the usual words; move to an `areas` field in papers.bib if that matters.
const PUB_AREAS = [
  ["Multilinguality and Language Diversity", /\bafri(?!can?\b)|africa-centric|african (news|travel|speech)|languages\b|hausa|yor[uù]b|igbo|nigeria|naija|amharic|pidgin|low.?resourc|under-resourced|multilingual|cross-lingual|\d+ languages|global south|masakha|code-(switch|mix)|ajami|language identification/i],
  ["Resources and Evaluation", /benchmark|dataset|corpus|corpora|collection|treebank|audit|evaluat|annotat|stopwords|^semeval|findings of wmt/i],
  ["Sentiment, Emotion and Stance", /sentiment|emotion|stance|polariz|senti\b|absa/i],
  ["Machine Translation", /translat|\bmt\b|comet\b|sentence alignment|flores/i],
  ["Computational Social Science and Culture", /hate|abusive|sexism|polariz|cultur|\bnorm|social media|twitter|covid|phobia|personal names|bibliometric/i],
  ["Ethics, Bias and Fairness", /safety|red.?team|bias|fairness|decoloni|unlearning|participatory/i],
  ["Large Language Models", /llm|language models?\b|pre-trained|bloom|afriberta|xlmr|byt5|\brag\b|hallucination|prompt|(machine|human).{0,4}generated/i],
  ["Speech Processing", /(?<!hate |of-)speech|\basr\b|whisper|tts\b|s2st/i],
  ["Question Answering", /question answering|qa\b|reading comprehension|multiple choice|everyday knowledge/i],
  ["Information Extraction", /named entity|ner\b|entity-aware|slot-filling|intent detection/i],
  ["Dialogue and Interactive Systems", /dialogue|conversational|tutoring|intent detection/i],
  ["Syntax, Morphology and Lexicon", /part-of-speech|treebank|diacritic|lexicon|stopwords|shifter/i],
  ["Semantics", /semantic textual relatedness|semrel/i],
  ["Multimodality", /visual|vision|image|multi-?modal|^art/i],
  ["Machine Learning for NLP", /classification|deep learning|deep sequence|machine learning|transfer learning|fine-tun|parameter-efficient|state space|viterbi|quantization/i],
  ["Interpretability and Robustness", /interpretab|explainable|robustness|generalize|illusion/i],
  ["NLP Applications", /healthcare|oil and gas|travel|covid|tutoring/i],
];
const pubAreasOf = (title) => PUB_AREAS.filter((a) => a[1].test(title)).map((a) => a[0]);

if (typeof module !== "undefined") module.exports = { pubAreasOf }; // for the node self-check

if (typeof document !== "undefined")
  document.addEventListener("DOMContentLoaded", function () {
    const svg = document.getElementById("pub-topics");
    const items = [...document.querySelectorAll("ol.bibliography > li")];
    if (!svg || !items.length) return;
    const areasOf = new Map(items.map((li) => [li, pubAreasOf((li.querySelector(".title") || li).textContent)]));
    const count = {},
      pair = {};
    areasOf.forEach((as) =>
      as.forEach((a, i) => {
        count[a] = (count[a] || 0) + 1;
        as.slice(i + 1).forEach((b) => (pair[a + "|" + b] = (pair[a + "|" + b] || 0) + 1));
      }),
    );
    const names = PUB_AREAS.map((a) => a[0]).filter((a) => count[a]);
    const W = 1000,
      H = 480,
      R = 180,
      cx = W / 2,
      cy = H / 2;
    const pos = {};
    names.forEach((a, i) => {
      const t = (2 * Math.PI * (i + 0.5)) / names.length - Math.PI / 2; // half a step off the vertical, so no label sits dead centre
      pos[a] = { x: cx + R * Math.cos(t), y: cy + R * Math.sin(t), t };
    });
    const el = (tag, attrs, parent) => {
      const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e);
      return e;
    };
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const maxPair = Math.max(...Object.values(pair));
    const edges = Object.entries(pair).map(([k, n]) => {
      const [a, b] = k.split("|");
      // bend each line towards the centre so that lines between neighbours stay visible
      const mx = (pos[a].x + pos[b].x) / 2,
        my = (pos[a].y + pos[b].y) / 2;
      const d = `M${pos[a].x},${pos[a].y} Q${mx + 0.55 * (cx - mx)},${my + 0.55 * (cy - my)} ${pos[b].x},${pos[b].y}`;
      const e = el("path", { d, class: "pub-edge", "stroke-width": 0.6 + (9 * n) / maxPair, style: `opacity:${0.15 + (0.55 * n) / maxPair}` }, svg);
      el("title", {}, e).textContent = `${a} + ${b}: ${n} papers`;
      return { a, b, e };
    });
    let active = null;
    const nodes = names.map((a) => {
      const g = el("g", { class: "pub-node", tabindex: 0, role: "button", "aria-label": `${a}: ${count[a]} papers` }, svg);
      const r = 7 + 3.2 * Math.sqrt(count[a]);
      el("circle", { cx: pos[a].x, cy: pos[a].y, r }, g);
      const c = Math.cos(pos[a].t),
        s = Math.sin(pos[a].t);
      const label = el("text", { x: pos[a].x + (r + 8) * c, y: pos[a].y + (r + 8) * s + 4 + (Math.abs(c) < 0.3 ? 9 * Math.sign(s) : 0), "text-anchor": c > 0 ? "start" : "end" }, g);
      label.textContent = `${a} (${count[a]})`;
      const focus = (on) => {
        svg.classList.toggle("pub-dim", on);
        edges.forEach((ed) => ed.e.classList.toggle("pub-hot", on && (ed.a === a || ed.b === a)));
        nodes.forEach((n) => n.g.classList.toggle("pub-hot", on && (n.a === a || edges.some((ed) => (ed.a === a && ed.b === n.a) || (ed.b === a && ed.a === n.a)))));
      };
      const click = () => {
        active = active === a ? null : a;
        window.pubFilter(active ? (li) => areasOf.get(li).includes(a) : null, a);
        nodes.forEach((n) => n.g.classList.toggle("pub-on", n.a === active));
      };
      g.addEventListener("mouseenter", () => focus(true));
      g.addEventListener("mouseleave", () => focus(false));
      g.addEventListener("focus", () => focus(true));
      g.addEventListener("blur", () => focus(false));
      g.addEventListener("click", click);
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          click();
        }
      });
      return { a, g };
    });
    // a venue or category filter replaces the area filter
    document.addEventListener("pubfilter", (ev) => {
      if (ev.detail !== active) {
        active = null;
        nodes.forEach((n) => n.g.classList.remove("pub-on"));
      }
    });
  });
