/* БА v8.2 (18.12.2026) */
window.BA_DATA = {
 "meta": {
  "title": "telc B2 Beruf — Beschwerdeantwort (БА)",
  "version": "v8.2",
  "updated": "18.12.2026",
  "statusNote": "v8.2 · правки 18.12 (Блок 4: menschliches Versagen + eine falsche Bedienung) · розовым «КОРРЕКТОРУ» · строки бланка проверь от руки"
 },
 "blocks": [
  {
   "id": "1",
   "group": "1-3",
   "num": "Блок 1",
   "name": "Anrede",
   "ruName": "Обращение",
   "frame": null,
   "rule": "После обращения ставится запятая, а следующее предложение начинается с маленькой буквы — КРОМЕ «Ihre / Ihr / Sie» (они всегда с большой).",
   "items": [
    {
     "de": "Sehr geehrte Frau [Nachname],",
     "ru": "Уважаемая госпожа [Фамилия],",
     "when": "Обращение к женщине",
     "tags": [
      "base"
     ]
    },
    {
     "de": "Sehr geehrter Herr [Nachname],",
     "ru": "Уважаемый господин [Фамилия],",
     "when": "Обращение к мужчине",
     "tags": [
      "base"
     ]
    },
    {
     "de": "Sehr geehrte Damen und Herren,",
     "ru": "Уважаемые дамы и господа,",
     "when": "Если имя клиента неизвестно",
     "tags": [
      "joker"
     ]
    }
   ]
  },
  {
   "id": "2",
   "group": "1-3",
   "num": "Блок 2",
   "name": "Einstieg",
   "ruName": "Вход в письмо",
   "frame": null,
   "rule": "По умолчанию пиши «Beschwerde». Если письмо клиента вежливое и без слова жалоба — можно «Anfrage».",
   "items": [
    {
     "de": "Ihre Beschwerde hat uns erreicht.",
     "ru": "Ваша жалоба до нас дошла (мы получили Вашу жалобу).",
     "when": "Основной вариант на все жалобы",
     "tags": [
      "joker"
     ]
    },
    {
     "de": "Ihre Anfrage hat uns erreicht.",
     "ru": "Ваш запрос до нас дошёл.",
     "when": "Если письмо клиента вежливое, без жёсткой жалобы",
     "tags": [
      "alt"
     ]
    }
   ]
  },
  {
   "id": "3",
   "group": "1-3",
   "num": "Блок 3",
   "name": "Entschuldigung",
   "ruName": "Извинение",
   "frame": null,
   "rule": "Твой выученный неприкосновенный каркас. Ставится в начале каждого письма.",
   "items": [
    {
     "de": "Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen.",
     "ru": "Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства.",
     "when": "Всегда (все 9 жалоб)",
     "tags": [
      "joker",
      "memorized"
     ]
    }
   ]
  },
  {
   "id": "4",
   "group": "4",
   "num": "Блок 4",
   "name": "Ursache",
   "ruName": "Почему так вышло",
   "frame": {
    "de": "Dies ist auf [X] zurückzuführen.",
    "ru": "Это объясняется / вызвано [X].",
    "badge": "ВСЕГДА AKKUSATIV · СРАЗУ ПОСЛЕ БЛОКА 3"
   },
   "rule": "После «auf» всегда Akkusativ (einen / eine / без артикля во мн. ч. и у Fremdverschulden / menschliches Versagen). Genitiv остался ТОЛЬКО во 2-м слове у 3-х лиц (unseres Lieferant-en, des Paketdienst-es). «Dies» отсылает к предыдущему предложению — поэтому Блок 4 ставь СРАЗУ после извинения (Блок 3), а сожаление о молчании (Блок 4.2) — ПОСЛЕ него.",
   "subgroups": [
    {
     "title": "1. База — наша ошибка (везде einen)",
     "items": [
      {
       "de": "einen internen Fehler",
       "ru": "внутреннюю ошибку",
       "when": "Любой сбой — если растерялся",
       "tags": [
        "joker"
       ]
      },
      {
       "de": "einen (internen) Bearbeitungsfehler",
       "ru": "ошибку при обработке",
       "when": "Путаница в заказе, не те имена/позиции (Webseite, Pflanzenlieferung)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "einen Bearbeitungsfehler in unserem Lager",
       "ru": "ошибку обработки на складе",
       "when": "Не тот товар, недопоставка (T-Shirts/Hosen, Tischlampe)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "einen internen Systemfehler",
       "ru": "внутренний системный сбой",
       "when": "Ошибки в счетах, IT (Falsche Rechnung)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "einen internen Planungsfehler",
       "ru": "внутреннюю ошибку планирования",
       "when": "Сорваны графики, смены, сроки (Reinigung, Umzug)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "einen Produktionsfehler",
       "ru": "производственный брак",
       "when": "Брак товара, дефект изготовления",
       "tags": [
        "base"
       ]
      }
     ]
    },
    {
     "title": "2. Люди, техника, сроки",
     "items": [
      {
       "de": "einen hohen Krankenstand",
       "ru": "высокий уровень заболеваемости",
       "when": "Основной: болезни персонала (Umzug, Hosen/T-Shirts)",
       "tags": [
        "joker"
       ]
      },
      {
       "de": "einen kurzfristigen Personalmangel",
       "ru": "краткосрочную нехватку персонала",
       "when": "Доп. вариант к болезням / нехватке людей",
       "tags": [
        "alt"
       ]
      },
      {
       "de": "einen technischen Defekt",
       "ru": "технический дефект",
       "when": "Сломался прибор / машина (Spülmaschine)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "einen Transportschaden",
       "ru": "повреждение при транспортировке",
       "when": "Побили / испачкали в пути (Hosen/T-Shirts)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "einen Lieferengpass bei unserem Hersteller",
       "ru": "перебой с поставками у нашего производителя",
       "when": "Задержка поставок от производителя (Tischlampe)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "fehlende Ersatzteile",
       "ru": "отсутствие запчастей (недостающие запчасти)",
       "when": "Без артикля! Задержка ремонта (Spülmaschine)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "eine interne Abstimmungspanne",
       "ru": "сбой во внутреннем согласовании",
       "when": "Стык отделов: не передали пожелания (Pflanzen/Webseite), не перезвонили (Tischlampe), накладка смен (Reinigung)",
       "tags": [
        "new"
       ]
      },
      {
       "de": "einen internen Abstimmungsfehler",
       "ru": "внутреннюю ошибку согласования",
       "when": "АЛЬТЕРНАТИВА к «Abstimmungspanne» («Panne» звучит разговорно) — спросить корректора, какую оставить",
       "tags": [
        "korr",
        "alt"
       ]
      }
     ]
    },
    {
     "title": "3. Косяк персонала",
     "items": [
      {
       "de": "menschliches Versagen",
       "ru": "человеческий фактор",
       "when": "Без артикля! Коротко и универсально под косяк людей (Umzug, Reinigung)",
       "tags": [
        "joker",
        "c1"
       ]
      }
     ]
    },
    {
     "title": "4. Виновата 3-я сторона (+ Блок 5 «außerhalb unseres Einflussbereichs»)",
     "items": [
      {
       "de": "Verzögerungen beim Hersteller / beim Paketdienst",
       "ru": "задержки у производителя / у службы доставки",
       "when": "Основной (без артикля): задержки сторонних фирм",
       "tags": [
        "joker"
       ]
      },
      {
       "de": "Fremdverschulden",
       "ru": "вину третьей стороны",
       "when": "Одно слово, без артикля",
       "tags": [
        "c1"
       ]
      },
      {
       "de": "einen Fehler unseres Lieferanten / unseres Subunternehmers (Partners) / unseres Zulieferers / des Paketdienstes",
       "ru": "ошибку нашего поставщика / субподрядчика (партнёра) / поставщика деталей / службы доставки",
       "when": "Старые варианты в Akk. (Genitiv во 2-м слове: Lieferant-en, Paketdienst-es)",
       "tags": [
        "alt"
       ]
      }
     ]
    },
    {
     "title": "5. Виноват сам клиент (Drucker, кофемашина, посудомойка, софт)",
     "items": [
      {
       "de": "eine falsche Bedienung",
       "ru": "неправильную эксплуатацию / обращение",
       "when": "Клиент сам сломал (Drucker, техника, софт). Пишется Bedienung (без «a», от bedienen); допустимо и без артикля: auf falsche Bedienung",
       "tags": [
        "joker",
        "new"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "4.1",
   "group": "4",
   "num": "Блок 4.1",
   "name": "Schadensübernahme",
   "ruName": "Возмещение ущерба",
   "frame": null,
   "rule": "Ставить сразу после Блока 4 ТОЛЬКО если наша фирма повредила имущество клиента (Umzug).",
   "items": [
    {
     "de": "Für den Schaden kommen wir vollständig auf.",
     "ru": "Мы полностью возместим ущерб.",
     "when": "Umzug (сломали мебель) и любой материальный ущерб по нашей вине",
     "tags": [
      "joker",
      "memorized"
     ]
    }
   ]
  },
  {
   "id": "4.2",
   "group": "4",
   "num": "Блок 4.2",
   "name": "Bedauern (опционально · бывший 3.1)",
   "ruName": "Сожаление о молчании",
   "frame": null,
   "rule": "ТОЛЬКО если клиент жаловался, что ему не ответили / не перезвонили. Место — ПОСЛЕ Блока 4 (и 4.1), а не перед ним: иначе «Dies ist auf …» укажет на молчание («не перезвонили из-за поставщика»). Это правило для ВСЕХ писем, не только Tischlampe. Во всех остальных случаях пропускай — экономишь строку.",
   "items": [
    {
     "de": "Die fehlende Rückmeldung tut uns sehr leid.",
     "ru": "Нам очень жаль, что мы не дали ответа.",
     "when": "Tischlampe, любой случай с молчанием",
     "tags": [
      "optional"
     ]
    }
   ]
  },
  {
   "id": "5",
   "group": "5",
   "num": "Блок 5",
   "name": "Hinweis («НО» от шефа)",
   "ruName": "Ограничения, отказы и вилки шефа",
   "frame": {
    "de": "Wir möchten Sie jedoch darauf hinweisen, dass [X].",
    "ru": "Однако мы хотели бы обратить Ваше внимание на то, что [X].",
    "badge": "ТВОЙ ВЫУЧЕННЫЙ · ГЛАГОЛ В КОНЕЦ"
   },
   "rule": "СКЛЕЙКА 2 ПУНКТОВ: каркас НЕ повторяем! Второй слот цепляем через «und» без второго «dass» (глагол во 2-й части тоже в конец). Ловушка: без суммы — «gegen Aufpreis» (без артикля), с суммой — «gegen einen Aufpreis von 300 €» (с «einen»). Если дату назвал здесь — в Блоке 6 её НЕ повторяй!",
   "items": [
    {
     "de": "eine (Nach-)Lieferung nicht bis zum [дата 1], sondern frühestens am [дата 2] möglich ist",
     "ru": "(до)поставка возможна не до [даты 1], а не раньше [даты 2]",
     "when": "Сдвиг срока 2-в-1 (Tischlampe, T-Shirts/Hosen). Вариант с днями: nicht bis morgen, sondern frühestens in drei Tagen",
     "tags": [
      "joker"
     ]
    },
    {
     "de": "[X] leider nicht möglich ist (мн. ч. → sind)",
     "ru": "[X], к сожалению, невозможно(ы)",
     "when": "Любой прямой отказ: ein Preisnachlass von 60 %, ein kostenloser Austausch, eine Rückerstattung",
     "tags": [
      "base"
     ]
    },
    {
     "de": "(ein Umtausch / eine Rückerstattung / eine Stornierung) nur im Rahmen unserer AGB / unseres Vertrags (unserer Geschäftsbedingungen) möglich ist",
     "ru": "(обмен / возврат денег / отмена заказа) возможен только в рамках наших общих условий / нашего договора",
     "when": "Мягкое ограничение со ссылкой на правила сделки",
     "tags": [
      "base"
     ]
    },
    {
     "de": "[слово из задания / weitere Leistungen] künftig nur gegen Aufpreis möglich ist / sind",
     "ru": "[слово из задания / дальнейшие услуги] в будущем возможно(ы) только за доплату",
     "when": "Лимит исчерпан (Webseite). С суммой: … nur gegen einen Aufpreis von 300 € möglich ist / sind",
     "tags": [
      "base"
     ]
    },
    {
     "de": "[eine sofortige Reparatur / Lieferung] eventuell nicht möglich ist, falls Ersatzteile bestellt werden müssen",
     "ru": "[немедленный ремонт / доставка], возможно, невозможны, если придётся заказывать запчасти",
     "when": "Условная задержка (Spülmaschine)",
     "tags": [
      "new"
     ]
    },
    {
     "de": "[X] vertraglich vereinbart wurde",
     "ru": "[X] было согласовано по договору",
     "when": "Клиент спорит с тем, что сам подписал (Webseite: das Farbschema vertraglich vereinbart wurde)",
     "tags": [
      "new"
     ]
    },
    {
     "de": "die Kosten / die Rechnungen weiterhin von Ihnen zu tragen sind",
     "ru": "расходы / счета по-прежнему несёте Вы",
     "when": "Drucker: клиент не хочет платить за диагностику / прошлые выезды. ⚠ Спросить корректора: «die Rechnungen … zu tragen» сомнительно (счета не «несут») → «die Kosten … zu tragen» или «die Rechnungen … zu begleichen»",
     "tags": [
      "korr",
      "new"
     ]
    },
    {
     "de": "die Ursache außerhalb unseres Einflussbereichs lag",
     "ru": "причина лежала вне нашей сферы влияния",
     "when": "Виновата 3-я сторона или сам клиент (Drucker)",
     "tags": [
      "base"
     ]
    }
   ]
  },
  {
   "id": "6",
   "group": "6-7",
   "num": "Блок 6",
   "name": "Abhilfe + Termin",
   "ruName": "Что мы ДЕЛАЕМ и когда",
   "frame": {
    "de": "Selbstverständlich schaffen wir Abhilfe: [действие].",
    "ru": "Разумеется, мы примем меры: [действие].",
    "badge": "ЕДИНЫЙ PASSIV"
   },
   "rule": "Только конструктивное действие! «(kostenfrei)» добавляй, если шеф требует явно указать «бесплатно». Если срок уже назван в Блоке 5 — здесь дату НЕ повторяй. В слоте про техника можно выкинуть либо «überprüft», либо «repariert». Если дальше пойдёт Блок 7 с «der Termin» — здесь обязательно назови день (am Mittwoch).",
   "subgroups": [
    {
     "title": "А. Действия (вставляются в каркас «Selbstverständlich schaffen wir Abhilfe: …»)",
     "items": [
      {
       "de": "Alle beanstandeten Punkte werden [когда] (kostenfrei) erledigt.",
       "ru": "Все пункты, на которые Вы указали, будут [когда] (бесплатно) выполнены.",
       "when": "Универсальный ДЖОКЕР: Reinigung, любые недоделки, ошибки, правки",
       "tags": [
        "joker",
        "memorized"
       ]
      },
      {
       "de": "Ein Ersatz wird Ihnen [когда] (kostenfrei) zugesandt.",
       "ru": "Замена будет Вам [когда] (бесплатно) выслана.",
       "when": "Замена товара (Tischlampe, Pflanzenlieferung, T-Shirts/Hosen)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "Die fehlenden Artikel werden [когда] (kostenfrei) nachgeliefert.",
       "ru": "Недостающие товары будут [когда] (бесплатно) допоставлены.",
       "when": "Недопоставка (T-Shirts/Hosen, Tischlampe)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "[Die Rechnung / Die Namen / X] wird / werden [когда] korrigiert.",
       "ru": "[Счёт / Имена / X] будет / будут [когда] исправлен(ы).",
       "when": "Webseite, Falsche Rechnung (можно склеить с возвратом через «und»)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "Der Betrag wird Ihnen [когда] erstattet.",
       "ru": "Сумма будет Вам [когда] возвращена.",
       "when": "Возврат переплаты (Falsche Rechnung)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "Das Gerät wird [когда] von unserem Techniker überprüft und repariert.",
       "ru": "Прибор будет [когда] проверен и отремонтирован нашим техником.",
       "when": "Spülmaschine и любая техника (можно оставить только überprüft или только repariert)",
       "tags": [
        "new"
       ]
      }
     ]
    },
    {
     "title": "Б. Особые статусы (БЕЗ рамки «Abhilfe:» ИЛИ 2-м предложением после техника)",
     "items": [
      {
       "de": "Das Problem ist inzwischen gelöst.",
       "ru": "Проблема тем временем решена.",
       "when": "ВМЕСТО рамки «Abhilfe:» — если уже всё исправлено",
       "tags": [
        "optional"
       ]
      },
      {
       "de": "Ihre Forderungen werden derzeit geprüft.",
       "ru": "Ваши требования сейчас проверяются.",
       "when": "ВМЕСТО рамки ИЛИ 2-м предложением сразу после техника в Spülmaschine",
       "tags": [
        "new"
       ]
      }
     ]
    },
    {
     "title": "В. Вставка [когда] (между «wird / werden» и глаголом в конце)",
     "items": [
      {
       "de": "unverzüglich / sofort",
       "ru": "незамедлительно / немедленно",
       "when": "Если шеф НЕ назвал точную дату (учим unverzüglich, sofort страхует). ⚠ Тогда в Блоке 7 — «dieser Vorschlag», не «der Termin»",
       "tags": [
        "joker"
       ]
      },
      {
       "de": "spätestens bis zum [12. Mai] / spätestens am [Mittwoch] / spätestens Anfang nächster Woche",
       "ru": "самое позднее до [12 мая] / в [среду] / в начале следующей недели",
       "when": "Крайний срок («до»)",
       "tags": [
        "base"
       ]
      },
      {
       "de": "am [Mittwoch]",
       "ru": "в [среду]",
       "when": "Конкретный день визита (техник, мастера) — после него в Блоке 7 можно «der Termin»",
       "tags": [
        "base"
       ]
      },
      {
       "de": "frühestens am [19. Oktober]",
       "ru": "не раньше [19 октября]",
       "when": "ТОЛЬКО если Блок 5 со сдвигом даты НЕ ставил!",
       "tags": [
        "base"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "7",
   "group": "6-7",
   "num": "Блок 7",
   "name": "Konditional ohne «wenn»",
   "ruName": "Если не устроит",
   "frame": {
    "de": "Sollte Ihnen [X] nicht zusagen, melden Sie sich bitte bei uns.",
    "ru": "Если Вас не устроит [X], пожалуйста, свяжитесь с нами.",
    "badge": "C1-КОНСТРУКЦИЯ · 1 СТРОКА"
   },
   "rule": "Бессоюзное условие (C1). Ставь после Блока 6 или Блока 9, когда предлагаешь дату, замену или вариант на выбор. «der Termin» — ТОЛЬКО если в Блоке 6 назван день или дата (am Mittwoch). Стоит «unverzüglich» или срока нет — бери «dieser Vorschlag». Не хватает места на бланке — этот блок убирай первым.",
   "items": [
    {
     "de": "dieser Vorschlag",
     "ru": "это предложение",
     "when": "ДЖОКЕР: любое решение, модель на замену, компенсация, «unverzüglich»",
     "tags": [
      "joker"
     ]
    },
    {
     "de": "der (neue) Termin",
     "ru": "(новая) дата / время",
     "when": "ТОЛЬКО если в Блоке 6 назван день/дата: визит техника (Spülmaschine), новый срок доставки",
     "tags": [
      "base"
     ]
    }
   ]
  },
  {
   "id": "8",
   "group": "8",
   "num": "Блок 8",
   "name": "Prävention",
   "ruName": "Чтобы больше не повторилось",
   "frame": {
    "de": "Zur Vermeidung solcher Vorfälle [X].",
    "ru": "Во избежание подобных инцидентов [X].",
    "badge": "4 СЛОВА · ВЫУЧЕНО"
   },
   "rule": "СТОП-ПРАВИЛО: НЕ ставим, если виноват сам клиент (Drucker) или 3-я сторона, а также если на бланке тесно и шеф профилактику не просил. Обязательно в Reinigung, Umzug, Pflanzenlieferung, Falsche Rechnung!",
   "items": [
    {
     "de": "wird künftig ein verantwortlicher Mitarbeiter alle Aufträge persönlich koordinieren.",
     "ru": "в будущем ответственный сотрудник будет лично координировать все заказы.",
     "when": "Связка с Б4: Bearbeitungsfehler, Planungsfehler, Abstimmungspanne",
     "tags": [
      "memorized"
     ]
    },
    {
     "de": "wird jeder Auftrag künftig zusätzlich kontrolliert.",
     "ru": "каждый заказ в будущем будет дополнительно проверяться.",
     "when": "Короткий ДЖОКЕР (6 слов): склад, брак, экономия строк на бланке",
     "tags": [
      "joker"
     ]
    },
    {
     "de": "wird unser Team zeitnah vergrößert / aufgestockt / erweitert.",
     "ru": "наша команда в ближайшее время будет увеличена / пополнена / расширена.",
     "when": "Связка с Б4: hoher Krankenstand, Personalmangel (Umzug, Hosen/T-Shirts)",
     "tags": [
      "base"
     ]
    },
    {
     "de": "wird unser Personal gezielt geschult.",
     "ru": "наш персонал пройдёт целенаправленное обучение.",
     "when": "Твой выученный вариант · косяк персонала (Reinigung, Umzug)",
     "tags": [
      "memorized"
     ]
    },
    {
     "de": "wird für unser Personal eine Schulung durchgeführt.",
     "ru": "для нашего персонала будет проведено обучение.",
     "when": "Вариант от учителя (Reinigung, Umzug)",
     "tags": [
      "alt"
     ]
    },
    {
     "de": "wurde unsere Software bereits aktualisiert.",
     "ru": "наше программное обеспечение уже было обновлено.",
     "when": "Связка с Б4: Systemfehler (Falsche Rechnung)",
     "tags": [
      "base"
     ]
    },
    {
     "de": "wird unsere Technik künftig regelmäßig gewartet.",
     "ru": "наша техника в будущем будет регулярно проходить техобслуживание.",
     "when": "Связка с Б4: technischer Defekt (если просят профилактику по технике)",
     "tags": [
      "optional"
     ]
    },
    {
     "de": "informieren wir Sie künftig umgehend / sofort über jede Änderung.",
     "ru": "мы будем в будущем незамедлительно / немедленно информировать Вас о каждом изменении.",
     "when": "Связка с Б4.2 (молчание) / Abstimmungspanne (Tischlampe)",
     "tags": [
      "new"
     ]
    }
   ]
  },
  {
   "id": "9",
   "group": "9",
   "num": "Блок 9",
   "name": "Angebot",
   "ruName": "Компенсация / Альтернатива",
   "frame": {
    "de": "Gerne bieten wir Ihnen [X] an.",
    "ru": "Мы с радостью предлагаем Вам [X].",
    "badge": "ЕДИНЫЙ КАРКАС · ВСЕГДА AKKUSATIV"
   },
   "rule": "Ставим Блок 9 ТОЛЬКО если шеф прямо просит дать скидку, замену, купон или инструктаж! Если шеф об этом не писал (Umzug, Spülmaschine, Webseite) — НЕ придумывай скидку от себя: это ошибка по содержанию.",
   "items": [
    {
     "de": "20 % Rabatt (auf die nächste Rechnung)",
     "ru": "20 % скидки (на следующий счёт)",
     "when": "Reinigung (20 %), Pflanzenlieferung (15 %). Вилка для Hosen/T-Shirts: 20 % Rabatt oder einen kostenfreien Austausch",
     "tags": [
      "joker"
     ]
    },
    {
     "de": "eine kostenfreie Lieferung Ihrer nächsten Bestellung",
     "ru": "бесплатную доставку Вашего следующего заказа",
     "when": "Компенсация при задержке или сбое доставки",
     "tags": [
      "base"
     ]
    },
    {
     "de": "eine kostenfreie Zusatzleistung",
     "ru": "бесплатную дополнительную услугу",
     "when": "Если шеф просит компенсацию без % (Pflanzenlieferung)",
     "tags": [
      "base"
     ]
    },
    {
     "de": "eine kostenfreie Nachbesserung durch unser Fachpersonal",
     "ru": "бесплатное устранение недочётов нашими специалистами",
     "when": "Reinigung, ремонт, брак работы",
     "tags": [
      "base"
     ]
    },
    {
     "de": "ein Ersatzmodell (aus unserem Lager)",
     "ru": "модель на замену (с нашего склада)",
     "when": "Tischlampe — альтернатива в наличии",
     "tags": [
      "new"
     ]
    },
    {
     "de": "eine kostenfreie Einweisung vor Ort",
     "ru": "бесплатный инструктаж на месте",
     "when": "Drucker — поручение шефа после отказа в замене",
     "tags": [
      "new"
     ]
    },
    {
     "de": "einen Gutschein über [50 €]",
     "ru": "купон на [50 €]",
     "when": "Если шеф просит ваучер / купон",
     "tags": [
      "base"
     ]
    }
   ]
  },
  {
   "id": "10",
   "group": "10-11",
   "num": "Блок 10",
   "name": "Bitte vom Chef & Rückfrage",
   "ruName": "Поручение шефа и запрос ответа",
   "frame": {
    "de": "Wir möchten Sie außerdem bitten, [X] zu [Infinitiv].",
    "ru": "Кроме того, мы хотели бы попросить Вас [сделать X].",
    "badge": "ЛЮБОЕ ПОРУЧЕНИЕ ШЕФА КЛИЕНТУ"
   },
   "rule": "Используй только то поручение, которое есть в записке шефа: бери его глагол, ставь в конец, перед ним zu. Отрицание — перед zu (nicht zu begleichen). Разделяемый глагол — zu внутрь (zuzusenden). После Блока 6/9 можно добавить короткий запрос подтверждения (последняя строка).",
   "items": [
    {
     "de": "uns einige Fotos des Schadens zuzusenden",
     "ru": "прислать нам несколько фотографий ущерба",
     "when": "Umzug — при повреждении вещей",
     "tags": [
      "base"
     ]
    },
    {
     "de": "noch [срок от шефа] zu warten",
     "ru": "ещё [срок] подождать",
     "when": "Tischlampe: срок ДОСЛОВНО из записки шефа — «drei Tage» (версия 09.2026) или «bis nächste Woche» (старая версия)",
     "tags": [
      "base"
     ]
    },
    {
     "de": "die fehlerhafte Rechnung nicht zu begleichen",
     "ru": "не оплачивать ошибочный счёт",
     "when": "Falsche Rechnung",
     "tags": [
      "base"
     ]
    },
    {
     "de": "Wir bitten um eine kurze Rückmeldung, ob Sie mit diesem Vorschlag / diesem Termin einverstanden sind.",
     "ru": "Просим дать короткий ответ, согласны ли Вы с этим предложением / этой датой.",
     "when": "Отдельное предложение — подтверждение визита техника (Spülmaschine) или решения (Webseite)",
     "tags": [
      "joker"
     ]
    }
   ]
  },
  {
   "id": "11",
   "group": "10-11",
   "num": "Блок 11",
   "name": "Schluss",
   "ruName": "Финал и подпись",
   "frame": null,
   "rule": "Если на бланке не хватает места: сначала убери Блок 7, потом строку «Unsere Kunden haben für uns oberste Priorität.»",
   "items": [
    {
     "de": "Wir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unsere treue Kundin (unser treuer Kunde) bleiben.",
     "ru": "Мы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашей постоянной клиенткой (нашим постоянным клиентом).",
     "when": "Твой основной выученный финал",
     "tags": [
      "joker",
      "memorized"
     ]
    },
    {
     "de": "Wir hoffen darauf, dass Sie von einer Stornierung (Kündigung) absehen und auch weiterhin unsere treue Kundin (unser treuer Kunde) bleiben.",
     "ru": "Мы надеемся, что Вы откажетесь от отмены заказа (расторжения договора) и впредь останетесь нашей постоянной клиенткой (нашим постоянным клиентом).",
     "when": "Вместо 1-й строки, если клиент грозит отменой / расторжением (Tischlampe, Reinigung, Umzug)",
     "tags": [
      "base"
     ]
    },
    {
     "de": "Unsere Kunden haben für uns oberste Priorität.",
     "ru": "Наши клиенты для нас — высший приоритет.",
     "when": "Твоя выученная фраза — убирай, если кончаются строки",
     "tags": [
      "optional",
      "memorized"
     ]
    },
    {
     "de": "Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.",
     "ru": "При возникновении вопросов мы охотно в Вашем распоряжении.",
     "when": "Обязательная вежливая концовка",
     "tags": [
      "memorized"
     ]
    },
    {
     "de": "Mit freundlichen Grüßen\n[Vorname Nachname]",
     "ru": "С уважением\n[Имя Фамилия]",
     "when": "Подпись (последние 2 строки)",
     "tags": [
      "memorized"
     ]
    }
   ]
  }
 ],
 "exams2026": [
  {
   "name": "1. Umzug (Переезд)",
   "pct": 23.5,
   "count": 93,
   "risk": "ТОП-1 · почти каждый 4-й экзамен",
   "recipe": [
    "Б1–Б3",
    "Б4 (menschliches Versagen / Krankenstand)",
    "Б4.1 (Schadensübernahme!)",
    "Б6 (Abhilfe + Termin)",
    "Б8 (Schulung / Aufstockung)",
    "Б10 (Fotos des Schadens)",
    "Б11"
   ],
   "traps": "НЕ предлагай скидку (Б9), если шеф её не писал! Обязательно возьми ущерб на себя (Б4.1) и назови срок приезда мастеров.",
   "sample": "Sehr geehrter Herr Zaun,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen hohen Krankenstand und menschliches Versagen zurückzuführen. Für den Schaden kommen wir vollständig auf.\nSelbstverständlich schaffen wir Abhilfe: Alle beanstandeten Punkte werden spätestens am Mittwoch kostenfrei erledigt. Zur Vermeidung solcher Vorfälle wird unser Personal gezielt geschult. Wir möchten Sie außerdem bitten, uns einige Fotos des Schadens zuzusenden.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unser treuer Kunde bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемый господин Цаун,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется высоким уровнем заболеваемости и человеческим фактором. Ущерб мы возместим полностью.\nРазумеется, мы примем меры: все пункты, на которые Вы указали, будут бесплатно выполнены самое позднее в среду. Во избежание подобных инцидентов наш персонал пройдёт целенаправленное обучение. Кроме того, мы хотели бы попросить Вас прислать нам несколько фотографий ущерба.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашим постоянным клиентом. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "2. Reinigung / Putzdienst (Уборка)",
   "pct": 22.5,
   "count": 89,
   "risk": "ТОП-2 · Umzug + Reinigung ≈ половина экзаменов",
   "recipe": [
    "Б1–Б3",
    "Б4 (Abstimmungspanne / menschliches Versagen)",
    "Б6 (Alle beanstandeten Punkte)",
    "Б8 (Schulung)",
    "Б9 (20 % Rabatt auf die nächste Rechnung!)",
    "Б11"
   ],
   "traps": "В статистике 2026: «15 Min., 20 % Rabatt» (уборщики уходили на 15 минут раньше). Дай 20 % Rabatt в Блоке 9 и профилактику в Блоке 8. Формулировка «Abstimmungspanne» — на проверке у корректора.",
   "sample": "Sehr geehrter Herr Lassner,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf eine interne Abstimmungspanne und menschliches Versagen zurückzuführen.\nSelbstverständlich schaffen wir Abhilfe: Alle beanstandeten Punkte werden unverzüglich kostenfrei erledigt. Zur Vermeidung solcher Vorfälle wird unser Personal gezielt geschult. Gerne bieten wir Ihnen 20 % Rabatt auf die nächste Rechnung an.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unser treuer Kunde bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемый господин Ласснер,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется сбоем во внутреннем согласовании и человеческим фактором.\nРазумеется, мы примем меры: все пункты, на которые Вы указали, будут незамедлительно и бесплатно выполнены. Во избежание подобных инцидентов наш персонал пройдёт целенаправленное обучение. Мы с радостью предлагаем Вам скидку 20 % на следующий счёт.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашим постоянным клиентом. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "3. Tischlampe (Настольные лампы)",
   "pct": 12.9,
   "count": 51,
   "risk": "ТОП-3 · есть старая и новая (09.2026) версия",
   "recipe": [
    "Б1–Б3",
    "Б4 (Lieferengpass / Abstimmungspanne)",
    "Б4.2 (молчание — ПОСЛЕ Б4!)",
    "Б5 (джокер сдвига даты)",
    "Б9 (Ersatzmodell aus unserem Lager)",
    "Б7 (Sollte Ihnen dieser Vorschlag …)",
    "Б10 (noch [срок шефа] zu warten)",
    "Б11 (Stornierung absehen!)"
   ],
   "traps": "Клиентке не перезвонили → Б4.2, но ПОСЛЕ Блока 4 (иначе «Dies» укажет на молчание). Шеф просит: объяснить задержку, попросить подождать (срок — дословно из записки: bis nächste Woche / drei Tage) и НЕ отменять заказ, предложить Ersatzmodell со склада. В новой версии (09.2026) причина — склад: «einen Bearbeitungsfehler in unserem Lager».",
   "sample": "Sehr geehrte Frau Berger,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen Lieferengpass bei unserem Hersteller zurückzuführen. Die fehlende Rückmeldung tut uns sehr leid.\nWir möchten Sie jedoch darauf hinweisen, dass eine Lieferung nicht bis zum Montag, sondern frühestens nächste Woche möglich ist. Gerne bieten wir Ihnen ein Ersatzmodell aus unserem Lager an. Sollte Ihnen dieser Vorschlag nicht zusagen, melden Sie sich bitte bei uns. Wir möchten Sie außerdem bitten, noch bis nächste Woche zu warten.\nWir hoffen darauf, dass Sie von einer Stornierung absehen und auch weiterhin unsere treue Kundin bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемая госпожа Бергер,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется перебоем поставок у нашего производителя. Нам очень жаль, что мы не дали Вам ответа.\nОднако мы хотели бы обратить Ваше внимание на то, что доставка возможна не до понедельника, а не раньше следующей недели. Мы с радостью предлагаем Вам модель на замену с нашего склада. Если Вас не устроит это предложение, пожалуйста, свяжитесь с нами. Кроме того, мы хотели бы попросить Вас подождать ещё до следующей недели.\nМы надеемся, что Вы откажетесь от отмены заказа и впредь останетесь нашей постоянной клиенткой. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "4. Spülmaschine (Посудомойка)",
   "pct": 12.7,
   "count": 50,
   "risk": "ТОП-4 · «двойной» Блок 6 + условие в Б5",
   "recipe": [
    "Б1–Б3",
    "Б4 (technischer Defekt)",
    "Б6 (Techniker am [Tag] + Ihre Forderungen werden derzeit geprüft)",
    "Б5 (falls Ersatzteile bestellt werden müssen)",
    "Б7 (der Termin — день назван в Б6!)",
    "Б11"
   ],
   "traps": "НЕ обещай сразу оплатить паркет — только «Ihre Forderungen werden derzeit geprüft»! Предупреди про запчасти (Б5) и организуй техника (Б6). ⚠ «Sollte Ihnen der Termin nicht zusagen …» — ТОЛЬКО если в Блоке 6 назван день (здесь: am Mittwoch). Написал «unverzüglich» — в Блоке 7 бери «dieser Vorschlag».",
   "sample": "Sehr geehrter Herr Krüger,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen technischen Defekt zurückzuführen.\nSelbstverständlich schaffen wir Abhilfe: Das Gerät wird am Mittwoch von unserem Techniker überprüft und repariert. Ihre Forderungen werden derzeit geprüft. Wir möchten Sie jedoch darauf hinweisen, dass eine sofortige Reparatur eventuell nicht möglich ist, falls Ersatzteile bestellt werden müssen. Sollte Ihnen der Termin nicht zusagen, melden Sie sich bitte bei uns.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unser treuer Kunde bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемый господин Крюгер,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется техническим дефектом.\nРазумеется, мы примем меры: в среду прибор проверит и отремонтирует наш техник. Ваши требования сейчас проверяются. Однако мы хотели бы обратить Ваше внимание на то, что немедленный ремонт, возможно, не получится, если придётся заказывать запчасти. Если Вас не устроит это время, пожалуйста, свяжитесь с нами.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашим постоянным клиентом. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "5. Pflanzenlieferung (Растения / Орхидеи)",
   "pct": 9.1,
   "count": 36,
   "risk": "ТОП-5 · частая в конце 2026",
   "recipe": [
    "Б1–Б3",
    "Б4 (Bearbeitungsfehler / Abstimmungspanne)",
    "Б4.1 или Б6 (замена / возврат расходов)",
    "Б8 (zusätzlich kontrolliert)",
    "Б9 (15 % Rabatt / Zusatzleistung / Gutschein)",
    "Б11"
   ],
   "traps": "Привезли орхидеи вместо региональных цветов (перепутали артикулы). Проверяй записку шефа: обычно 15 % Rabatt или Gutschein / Zusatzleistung.",
   "sample": "Sehr geehrte Frau Talheim,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen internen Bearbeitungsfehler zurückzuführen.\nSelbstverständlich schaffen wir Abhilfe: Der Betrag wird Ihnen unverzüglich erstattet. Zur Vermeidung solcher Vorfälle wird jeder Auftrag künftig zusätzlich kontrolliert. Gerne bieten wir Ihnen 15 % Rabatt auf die nächste Bestellung oder eine kostenfreie Zusatzleistung an. Sollte Ihnen dieser Vorschlag nicht zusagen, melden Sie sich bitte bei uns.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unsere treue Kundin bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемая госпожа Тальхайм,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется внутренней ошибкой при обработке заказа.\nРазумеется, мы примем меры: сумма будет Вам незамедлительно возвращена. Во избежание подобных инцидентов каждый заказ в будущем будет дополнительно проверяться. Мы с радостью предлагаем Вам скидку 15 % на следующий заказ или бесплатную дополнительную услугу. Если Вас не устроит это предложение, пожалуйста, свяжитесь с нами.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашей постоянной клиенткой. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "6. Webseite (Веб-сайт)",
   "pct": 8.9,
   "count": 35,
   "risk": "ТОП-6 · доплата бывает 200 € или 300 €",
   "recipe": [
    "Б1–Б3",
    "Б4 (Bearbeitungsfehler — только про имя!)",
    "Б6 (Die Namen werden korrigiert)",
    "Б5 (склейка: vertraglich vereinbart wurde UND nur gegen einen Aufpreis von 300 €)",
    "Б7 или Б10 (Rückmeldung)",
    "Б11"
   ],
   "traps": "Вилка: ошибку в имени исправляем бесплатно (Б6), а цвета уже в договоре + дальнейшие правки за доплату 200 € / 300 € (Б5, склейка через und). Б8 и Б9 НЕ ставим!",
   "sample": "Sehr geehrter Herr Stiller,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen internen Bearbeitungsfehler zurückzuführen.\nSelbstverständlich schaffen wir Abhilfe: Die Namen werden spätestens Ende dieser Woche kostenfrei korrigiert. Wir möchten Sie jedoch darauf hinweisen, dass das Farbschema vertraglich vereinbart wurde und weitere Leistungen künftig nur gegen einen Aufpreis von 300 € möglich sind. Sollte Ihnen dieser Vorschlag nicht zusagen, melden Sie sich bitte bei uns.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unser treuer Kunde bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемый господин Штиллер,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется внутренней ошибкой при обработке.\nРазумеется, мы примем меры: имена будут бесплатно исправлены самое позднее к концу этой недели. Однако мы хотели бы обратить Ваше внимание на то, что цветовая схема была согласована по договору, а дальнейшие услуги в будущем возможны только за доплату в 300 €. Если Вас не устроит это предложение, пожалуйста, свяжитесь с нами.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашим постоянным клиентом. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "7. Drucker (Принтер — виноват клиент)",
   "pct": 4.1,
   "count": 16,
   "risk": "Главная ловушка · клиент сам сломал",
   "recipe": [
    "Б1–Б3",
    "Б4 (eine falsche Bedienung)",
    "Б5 (склейка: kostenloser Austausch nicht möglich + Kosten / Rechnungen weiterhin von Ihnen …)",
    "Б9 (eine kostenfreie Einweisung vor Ort!)",
    "Б11"
   ],
   "traps": "Б8 (профилактику) НЕ ставим — мы не виноваты! Обязательно: отказ в бесплатной замене + старые счета оплачивает клиент (Б5) + смягчить бесплатным инструктажем (Б9). ⚠ «die Rechnungen … zu tragen» — спросить корректора (вариант: «die Kosten … zu tragen»).",
   "sample": "Sehr geehrter Herr Schmidt,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf eine falsche Bedienung zurückzuführen.\nWir möchten Sie jedoch darauf hinweisen, dass die Ursache außerhalb unseres Einflussbereichs lag, ein kostenloser Austausch leider nicht möglich ist und die Rechnungen weiterhin von Ihnen zu tragen sind. Gerne bieten wir Ihnen eine kostenfreie Einweisung vor Ort an. Sollte Ihnen dieser Vorschlag nicht zusagen, melden Sie sich bitte bei uns.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unser treuer Kunde bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемый господин Шмидт,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется неправильной эксплуатацией.\nОднако мы хотели бы обратить Ваше внимание на то, что причина лежала вне нашей сферы влияния, бесплатная замена, к сожалению, невозможна, а счета по-прежнему оплачиваете Вы. Мы с радостью предлагаем Вам бесплатный инструктаж на месте. Если Вас не устроит это предложение, пожалуйста, свяжитесь с нами.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашим постоянным клиентом. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "8. Mangelhafte Lieferung (T-Shirts / Hosen)",
   "pct": 3.3,
   "count": 13,
   "risk": "«Вилка» на 4 пункта от шефа",
   "recipe": [
    "Б1–Б3",
    "Б4 (Bearbeitungsfehler in unserem Lager / Krankenstand)",
    "Б6 (fehlende Artikel kostenfrei nachgeliefert)",
    "Б5 (склейка: 60 % nicht möglich UND nicht bis zum …, sondern frühestens am …)",
    "Б9 (20 % Rabatt oder einen kostenfreien Austausch)",
    "Б11"
   ],
   "traps": "Склеивай отказ в 60 % и сдвиг даты в ОДНО предложение Блока 5 через «und», а в Блоке 9 давай вилку «20 % Rabatt oder einen kostenfreien Austausch».",
   "sample": "Sehr geehrter Herr Schramm,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen Bearbeitungsfehler in unserem Lager zurückzuführen.\nSelbstverständlich schaffen wir Abhilfe: Die fehlenden Artikel werden kostenfrei nachgeliefert. Wir möchten Sie jedoch darauf hinweisen, dass ein Preisnachlass von 60 % leider nicht möglich ist und eine Nachlieferung nicht bis zum 10. Mai, sondern frühestens am 23. Mai möglich ist. Gerne bieten wir Ihnen 20 % Rabatt oder einen kostenfreien Austausch an.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unser treuer Kunde bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемый господин Шрамм,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется ошибкой при обработке на нашем складе.\nРазумеется, мы примем меры: недостающие товары будут бесплатно допоставлены. Однако мы хотели бы обратить Ваше внимание на то, что скидка в 60 %, к сожалению, невозможна, а допоставка возможна не до 10 мая, а не раньше 23 мая. Мы с радостью предлагаем Вам скидку 20 % или бесплатный обмен.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашим постоянным клиентом. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  },
  {
   "name": "9. Falsche Rechnung (Ошибочный счёт)",
   "pct": 3.0,
   "count": 12,
   "risk": "Чистый, предсказуемый кейс",
   "recipe": [
    "Б1–Б3",
    "Б4 (interner Systemfehler)",
    "Б6 (Rechnung korrigiert und Betrag erstattet)",
    "Б8 (wurde unsere Software bereits aktualisiert!)",
    "Б10 (старый счёт не оплачивать)",
    "Б11"
   ],
   "traps": "Шеф часто просит объяснить, как решили проблему с компьютером — здесь бьёт Блок 8 «wurde unsere Software bereits aktualisiert».",
   "sample": "Sehr geehrte Frau Müller,\nIhre Beschwerde hat uns erreicht. Wir verstehen Ihren Ärger und möchten uns aufrichtig für die entstandenen Unannehmlichkeiten entschuldigen. Dies ist auf einen internen Systemfehler zurückzuführen.\nSelbstverständlich schaffen wir Abhilfe: Die Rechnung wird unverzüglich korrigiert und der Betrag wird Ihnen erstattet. Zur Vermeidung solcher Vorfälle wurde unsere Software bereits aktualisiert. Wir möchten Sie außerdem bitten, die fehlerhafte Rechnung nicht zu begleichen.\nWir hoffen darauf, dass Sie trotz dieses Vorfalls auch weiterhin unsere treue Kundin bleiben. Bei Rückfragen stehen wir Ihnen gerne zur Verfügung.\nMit freundlichen Grüßen\n[Vorname Nachname]",
   "sampleRu": "Уважаемая госпожа Мюллер,\nмы получили Вашу жалобу. Мы понимаем Ваше раздражение и хотели бы искренне извиниться за возникшие неудобства. Это объясняется внутренним системным сбоем.\nРазумеется, мы примем меры: счёт будет незамедлительно исправлен, а сумма Вам возвращена. Во избежание подобных инцидентов наше программное обеспечение уже обновлено. Кроме того, мы хотели бы попросить Вас не оплачивать ошибочный счёт.\nМы надеемся, что, несмотря на этот случай, Вы и впредь останетесь нашей постоянной клиенткой. При возникновении вопросов мы охотно в Вашем распоряжении.\nС уважением\n[Имя Фамилия]"
  }
 ],
 "cheatsheet": [
  {
   "title": "Место на бланке (Antwortbogen — 15 строк)",
   "color": "blue",
   "points": [
    "Замер по официальному бланку: при среднем почерке ≈ 7–8 слов в строке → в 15 строк входит ≈ 85–100 слов. Образцы здесь 93–120 слов — ПРОВЕРЬ своим почерком, напиши 2–3 от руки.",
    "Не влезаешь — ПЕРВЫМ убирай Блок 7 («Sollte Ihnen … nicht zusagen …»).",
    "ВТОРЫМ — строку «Unsere Kunden haben für uns oberste Priorität.» из Блока 11.",
    "ТРЕТЬИМ — не повторяй дату в Блоке 6, если уже назвал её в Блоке 5; в Блоке 8 бери короткий джокер «wird jeder Auftrag künftig zusätzlich kontrolliert.»"
   ]
  },
  {
   "title": "4 главные грамматические ловушки",
   "color": "amber",
   "points": [
    "Блок 4: «Dies ist auf + AKKUSATIV zurückzuführen.» → einen / eine (НИКАКОГО eines!). Genitiv только во 2-м слове у 3-х лиц (unseres Lieferant-en, des Paketdienst-es).",
    "Блок 5 (доплата): БЕЗ суммы → «gegen Aufpreis» (без артикля). С СУММОЙ → «gegen einen Aufpreis von 300 €» (с «einen»).",
    "Блок 5 (склейка 2 пунктов шефа): НЕ повторяй каркас! Через «und» без второго «dass», глагол во 2-й части тоже в конец.",
    "Блок 6 (порядок слов): [когда] и (kostenfrei) стоят МЕЖДУ «wird / werden» и глаголом в самом конце: «werden unverzüglich kostenfrei erledigt.»"
   ]
  },
  {
   "title": "Стоп-правила (ошибки по содержанию)",
   "color": "red",
   "points": [
    "Блок 9: НИКОГДА не предлагай скидку или купон от себя, если шеф этого не просил!",
    "Блок 8: НЕ ставь профилактику, если виноват сам клиент (Drucker) или 3-я сторона.",
    "Блок 4.2 (бывший 3.1): «Die fehlende Rückmeldung tut uns sehr leid.» — ТОЛЬКО если клиент жаловался на молчание, и ставь ПОСЛЕ Блока 4.",
    "Блок 7: «der Termin» — только если в Блоке 6 назван день. При «unverzüglich» — «dieser Vorschlag».",
    "Spülmaschine: НЕ соглашайся сразу оплачивать паркет — пиши «Ihre Forderungen werden derzeit geprüft.»"
   ]
  },
  {
   "title": "Гибкий порядок блоков (5 ↔ 6)",
   "color": "green",
   "points": [
    "Оба порядка работают: 4 → 5 → 6 (сначала «НО», потом решение) и 4 → 6 → 5 (сначала хорошая новость, потом «НО» — удобно для Webseite и T-Shirts).",
    "После Блока 6 (с датой / техником) или Блока 9 (с аналогом / скидкой) можно поставить Блок 7 «Sollte Ihnen dieser Vorschlag / der Termin nicht zusagen …»."
   ]
  },
  {
   "title": "Метки",
   "color": "pink",
   "points": [
    "Розовая «КОРРЕКТОРУ» — строка новая или спорная: спросить у корректора, оставлять ли (Abstimmungsfehler, «Rechnungen … zu tragen»).",
    "Зелёная «ДЖОКЕР» — подходит почти всегда. «ВЫУЧЕНО» — уже сидит в голове, не трогаем."
   ]
  }
 ]
};
