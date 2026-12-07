---
title: "Отрезки - тестовая прогулка"
description: "Тестовый путеводитель с отрезками между точками."
city: Город
country: Страна
color: "#3a7ae0"
stops:
  - id: s1
    name_local: "Első"
    dates: "1901"
    coords: [47.4870, 19.0583]
  - id: s2
    name_local: "Második"
    dates: "1902"
    coords: [47.4860, 19.0550]
    visit: 60
    price: 1400
    next: { mode: walk, minutes: 15 }
  - id: s3
    name_local: "Harmadik"
    dates: "1903"
    coords: [47.4870, 19.0470]
    next: { mode: none }
  - id: s4
    name_local: "Negyedik"
    dates: "1904"
    coords: [47.4870, 19.0470]
    next: { mode: tram, line: "2", minutes: 10, price: 450 }
  - id: s5
    name_local: "Ötödik"
    dates: "1905"
    coords: [47.4950, 19.0450]
    next: { mode: none }
  - id: s6
    name_local: "Hatodik"
    dates: "1906"
    coords: [47.5070, 19.0460]
---

## Первая {#s1}

Текст.

## Вторая {#s2}

Текст.

## Третья {#s3}

Текст.

## Четвертая {#s4}

Текст.

## Пятая {#s5}

Текст.

## Шестая {#s6}

Текст.
