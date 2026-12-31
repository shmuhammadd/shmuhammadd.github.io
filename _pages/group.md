---
layout: page
permalink: /group/
title: Group
description: PhD students, MSc students, interns and collaborators.
nav: true
nav_order: 4.5

# To add a person, copy one entry into the right section.
# Only "name" is required. Put the photo in assets/img/group/ and give its file name in "photo".
# Without a photo the card shows the person's initials.
themes:
  - title: Language technology
    areas:
      - title: Low-resource African and multilingual NLP
        text: We build open datasets and models for African languages and other low-resource languages.
  - title: AI safety and alignment
    areas:
      - title: Red teaming in African languages
        text: We test models in African languages. Native speakers write the prompts, so the tests use real slang, proverbs and code-switching.
      - title: Cultural alignment
        text: We measure how well models know everyday life across African communities, and where their answers carry another culture's assumptions.
      - title: Safety benchmarks
        text: We build open test sets for hate speech, toxicity and harmful advice in African languages, labelled by people who speak them.
      - title: Alignment of multilingual models
        text: We study why safety training in English fails to carry over to other languages, and test methods that close the gap.

sections:
  - title: PhD Students
    people:
      - name: Sukairaj Hafiz Imam
        photo: sukairaj-hafiz-imam.jpg
        affiliation: Bayero University Kano
        role: Co-supervisor
        topic: Automatic Speech Recognition for African Languages
        url: /students/hafiz-imam/
      - name: Murja Gadanya
        photo:
        affiliation: Bayero University Kano
        role: Co-supervisor
        topic: Emotion Recognition in Low-Resource Languages
      - name: Saminu Aliyu
        photo:
        affiliation: Modibbo Adama University of Technology
        role: Co-supervisor
        topic: Hate Speech Detection in Low-Resource Languages
        url: /students/saminu-aliyu/
      - name: Musa Adam
        photo:
        affiliation: Bayero University Kano
        role: Co-supervisor
        topic: LLM Adaptation for African Languages
        url: /students/musa-adam/
  - title: MSc Students
    people:
      - name: Maryam Usman
        photo:
        affiliation: Bayero University Kano
        role: Supervisor
        topic: Sentiment Analysis for Hausa Social Media Texts
  - title: Interns
    note: More than 40 research interns have worked with the group through <a href="https://arewadatascience.github.io/">Arewa Data Science Academy</a> and <a href="https://hausanlp.github.io/">HausaNLP</a>.
    people:
  - title: Collaborators
    people:
      - name: Saif Mohammad
        photo: saif-mohammad.jpg
        affiliation: National Research Council Canada
        url: https://www.saifmohammad.com
      - name: David Adelani
        photo: david-adelani.jpg
        affiliation: McGill University and Mila
        url: https://dadelani.github.io/index.html
      - name: Seid Muhie Yimam
        photo: seid-muhie-yimam.jpg
        affiliation: University of Hamburg
        url: https://seyyaw.github.io
      - name: Idris Abdulmumin
        photo: idris-abdulmumin.jpg
        affiliation: University of Pretoria
        url: https://abumafrim.com
      - name: Ibrahim Said Ahmad
        photo: ibrahim-said-ahmad.jpg
        affiliation: University of Wisconsin-Stevens Point
        url: https://isahmadbbr.github.io
---

<h2>What we work on</h2>
{% for theme in page.themes %}
<p class="theme-label">{{ theme.title }}</p>
<div class="areas-grid">
{% for area in theme.areas %}
  <div class="area-card">
    <h3 class="area-title">{{ area.title }}</h3>
    <p class="area-text">{{ area.text }}</p>
  </div>
{% endfor %}
</div>
{% endfor %}

{% for section in page.sections %}
<h2>{{ section.title }}</h2>
{% if section.note %}<p>{{ section.note }}</p>{% endif %}
<div class="people-grid">
{% for person in section.people %}
  <div class="person-card">
    {% if person.photo %}
    <img class="person-photo" src="{{ '/assets/img/group/' | append: person.photo | relative_url }}" alt="{{ person.name }}" loading="lazy">
    {% else %}
    {% assign parts = person.name | split: ' ' %}
    <div class="person-photo person-initials" aria-hidden="true">{{ parts.first | slice: 0 }}{{ parts.last | slice: 0 }}</div>
    {% endif %}
    <div class="person-name">{% if person.url %}<a href="{{ person.url | relative_url }}">{{ person.name }}</a>{% else %}{{ person.name }}{% endif %}</div>
    {% if person.affiliation %}<div class="person-meta">{{ person.affiliation }}</div>{% endif %}
    {% if person.role %}<div class="person-meta">{{ person.role }}</div>{% endif %}
    {% if person.topic %}<div class="person-topic">{{ person.topic }}</div>{% endif %}
  </div>
{% endfor %}
</div>
{% endfor %}

<style>
.theme-label {
  margin: 1.75rem 0 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--global-theme-color);
}
.areas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.25rem;
}
.areas-grid + h2 { margin-top: 2.5rem; }
.area-card {
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--global-divider-color);
  border-radius: 6px;
  background: var(--global-card-bg-color);
}
.area-title {
  margin: 0 0 0.35rem;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
}
.area-text {
  margin: 0;
  line-height: 1.55;
}
.people-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.25rem;
  margin: 1rem 0 2.5rem;
}
.person-card {
  padding: 1.25rem 1rem;
  text-align: center;
  border: 1px solid var(--global-divider-color);
  border-radius: 6px;
  background: var(--global-card-bg-color);
}
.person-photo {
  width: 120px;
  height: 120px;
  margin: 0 auto 0.8rem;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}
.person-initials {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 700;
  color: var(--global-theme-color);
  border: 2px solid var(--global-theme-color);
}
.person-name {
  font-weight: 700;
  line-height: 1.3;
}
.person-meta {
  font-size: 0.85rem;
  color: var(--global-text-color-light);
}
.person-topic {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  line-height: 1.4;
}
</style>
