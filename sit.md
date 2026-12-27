---
layout: page
title: Sit amet
eyebrow: Pinacotheca
description: Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
permalink: /sit/
wide: true
---

{%- assign gallery_cats = site.data.site_copy.gallery | map: "category" | uniq -%}
<div class="filter-bar" data-gallery-filters>
  <div class="filter-group">
    <button class="filter-btn is-active" type="button" data-filter="all">Omnia</button>
    {%- for cat in gallery_cats -%}
      <button class="filter-btn" type="button" data-filter="{{ cat | downcase }}">{{ cat }}</button>
    {%- endfor -%}
  </div>
</div>

<div class="gallery-grid">
  {%- for item in site.data.site_copy.gallery -%}
    <button class="gallery-tile" type="button" data-gallery-item data-category="{{ item.category | downcase }}" data-lightbox-trigger data-src="{{ item.image | relative_url }}" data-caption="{{ item.title }} — {{ item.category }}">
      <img src="{{ item.image | relative_url }}" alt="{{ item.alt }}" loading="lazy" width="1200" height="900">
      <span class="gallery-overlay">
        <strong>{{ item.title }}</strong>
        <span>{{ item.category }}</span>
      </span>
    </button>
  {%- endfor -%}
</div>
