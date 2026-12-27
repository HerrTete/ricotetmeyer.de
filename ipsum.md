---
layout: page
title: Ipsum
eyebrow: Portfolio
description: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
permalink: /ipsum/
wide: true
---

{%- assign categories = site.projects | map: "category" | uniq -%}
<div class="filter-bar" data-project-filters>
  <div class="filter-group">
    <button class="filter-btn is-active" type="button" data-filter="all">Omnia</button>
    {%- for cat in categories -%}
      <button class="filter-btn" type="button" data-filter="{{ cat | downcase }}">{{ cat }}</button>
    {%- endfor -%}
  </div>
</div>

{%- assign sorted_projects = site.projects | sort: "order" -%}
<div class="grid grid-3">
  {%- for project in sorted_projects -%}
    {% include project-card.html project=project %}
  {%- endfor -%}
</div>
