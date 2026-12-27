---
layout: page
title: Dolor
eyebrow: Journal
description: Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
permalink: /dolor/
wide: true
---

{%- assign post_categories = "" | split: "" -%}
{%- for post in site.posts -%}
  {%- assign first_cat = post.categories | first -%}
  {%- if first_cat -%}
    {%- unless post_categories contains first_cat -%}
      {%- assign post_categories = post_categories | push: first_cat -%}
    {%- endunless -%}
  {%- endif -%}
{%- endfor -%}

<div class="filter-bar" data-post-filters>
  <div class="filter-group">
    <button class="filter-btn is-active" type="button" data-filter="all">Omnia</button>
    {%- for cat in post_categories -%}
      <button class="filter-btn" type="button" data-filter="{{ cat | downcase }}">{{ cat }}</button>
    {%- endfor -%}
  </div>
  <input class="search-input" type="search" placeholder="Lorem ipsum..." aria-label="Search" data-post-search>
</div>

<div class="grid grid-3">
  {%- for post in site.posts -%}
    {% include post-card.html post=post %}
  {%- endfor -%}
</div>
