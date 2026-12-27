---
layout: page
title: Amet
eyebrow: Contactus
description: Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.
permalink: /amet/
wide: true
---

<div class="contact-grid">
  <div class="info-card">
    <p class="eyebrow">Lorem Ipsum</p>
    <h2 class="section-title" style="font-size:2rem;">Dolor sit amet</h2>
    <p class="lead-text" style="margin-bottom:1.5rem;">
      Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>
    <ul class="info-list">
      <li>
        <strong>Locus</strong>
        <span>{{ site.brand.location }}</span>
      </li>
      <li>
        <strong>Epistula</strong>
        <a href="mailto:{{ site.brand.email }}">{{ site.brand.email }}</a>
      </li>
      <li>
        <strong>Telephonum</strong>
        <span>{{ site.brand.phone }}</span>
      </li>
    </ul>
  </div>

  <form class="contact-form" data-demo-form>
    <div class="field">
      <label for="f-name">Nomen</label>
      <input id="f-name" name="name" type="text" placeholder="Lorem Ipsum" required>
    </div>
    <div class="field">
      <label for="f-email">Epistula</label>
      <input id="f-email" name="email" type="email" placeholder="lorem@ipsum.example" required>
    </div>
    <div class="field">
      <label for="f-message">Nuntius</label>
      <textarea id="f-message" name="message" rows="5" placeholder="Dolor sit amet, consectetur adipiscing elit..." required></textarea>
    </div>
    <div>
      <button class="btn btn-primary" type="submit">
        Mittere {% include icon.html name='arrow-right' size=16 %}
      </button>
    </div>
    <p class="form-status" data-form-status aria-live="polite"></p>
  </form>
</div>
