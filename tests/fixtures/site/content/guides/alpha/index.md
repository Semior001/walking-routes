---
title: "Альфа - тестовая прогулка"
subtitle: "Первый тестовый маршрут"
description: "Тестовый путеводитель с форматом по умолчанию."
city: Альфа
country: Тестовая страна
color: "#3a7ae0"
# the old URL before /ru/; a relative alias starts at ru/guides/, so ../../ is the site root
aliases: ["../../guides/alpha/"]
stops:
  - id: first
    name_local: "Első megálló"
    dates: "1900"
    coords: [47.4870, 19.0583]
    price: 1400
  - id: second
    name_local: "Második megálló"
    dates: "1950"
    coords: [47.4900, 19.0500]
image_exempt: [second]
---

Вступление перед первой остановкой.

## Первая остановка {#first}

Текст "первой" остановки.

Продолжение в путеводителе [бета](../beta/).

![](images/alpha.jpg)

![](images/wide.jpg)

{{< aside type="observe" >}}
Посмотрите на **фасад**:

- левое крыло
- правое крыло
{{< /aside >}}

{{< aside type="legend" >}}
Говорят, что здесь *ночевал* король.
{{< /aside >}}

{{< aside type="context" >}}
Так площадь выглядела раньше.

![](images/alpha.jpg)
{{< /aside >}}

{{< gallery >}}
![](images/alpha.jpg)

![](images/wide.jpg)
{{< /gallery >}}

{{< gallery class="compare" >}}
![](images/alpha.jpg)

![](images/wide.jpg)
{{< /gallery >}}

{{< pagebreak >}}

## Вторая остановка {#second}

Текст второй остановки, см. [первую](#first).

{{< diagram "images/plan.svg" >}}

### Подробности {#details}

Подраздел.

## Хронология {#timeline}

{{< timeline >}}
- **1900** - открытие
- **1950** - перестройка
{{< /timeline >}}

{{< sources >}}
- [Энциклопедия](https://www.example.org/wiki/Alpha/)
- [Архив](https://archive.example.com/item?id=1&lang=ru)
- [Каталог](https://catalog.example.com/search/items?collection=1234&page=2&lang=ru)
{{< /sources >}}
