// src/i18n.js
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const I18nContext = createContext(null);

// языки в дропдауне
export const AVAILABLE_LANGS = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "de", label: "DE" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "it", label: "IT" },
];

const translations = {
  /* ================= ENGLISH ================= */
  en: {
    nav: {
      main: "Main",
      products: "Products",
      quality: "Quality",
      certificates: "Certificates",
      about: "About us",
      verify: "Verify",
    },

    hero: {
      tag: "Umbrella Pharmaceuticals • Research Division",
      titleMain: "Laboratory-grade ",
      titleTail: " protocols for elite performance and recovery",
      text:
        "A clear presentation of Umbrella Pharmaceuticals packaging, identification details and the product-code verification interface.",
      ctaPrimary: "View products",
      ctaSecondary: "Contacts",
      note:
        "Products for supporting health and well-being. Consult a qualified professional before use.",
    },

    products: {
      tag: "Products",
      title: "Umbrella Pharmaceuticals — Packaging Details",
      text:
        "Three consistent views show the front, code location and protective opening detail of the current packaging concept.",

      meta: { view: "View", focus: "Focus" },

      sets: {
        set1: {
          label: "Front view",
          name: "Front packaging overview",
          subtitle: "Brand, label and vial presentation",
          description:
            "The front view presents the visual identity of the box and the accompanying vial without changing their proportions.",
          meta: { status: "VISUAL REFERENCE", view: "FRONT", focus: "PACKAGING" },
          bullets: [
            "Umbrella Pharmaceuticals brand mark and DNA graphic",
            "Front label and vial presentation shown together",
            "Website and QR placement visible on the package",
          ],
        },

        set2: {
          label: "Code location",
          name: "Authenticity code placement",
          subtitle: "Rear panel and scratch-off field",
          description:
            "The rear view shows where the individual verification code is placed on the box.",
          meta: { status: "CODE GUIDE", view: "REAR", focus: "AUTHENTICITY" },
          bullets: [
            "Scratch-off field is located on the rear panel",
            "Each box should carry its own individual code",
            "Enter that code in the Verify section",
          ],
        },

        set3: {
          label: "Opening detail",
          name: "Protective opening system",
          subtitle: "Opened box and tear-strip detail",
          description:
            "The open-package view highlights the lid and the visible protective tear strip.",
          meta: { status: "OPEN VIEW", view: "OPEN", focus: "TEAR STRIP" },
          bullets: [
            "Top lid is shown in the open position",
            "Perforated tear strip is visible beside the box",
            "Vial is presented next to the opened package",
          ],
        },
      },
    },

    quality: {
      kicker: "Information & identification",
      title: "A clear product-information system",
      subtitle:
        "This section explains the visible packaging and verification touchpoints. Production claims require supporting documentation and are not presented here.",

      steps: ["Package", "Label", "Code", "Verify"],

      badge1: {
        label: "Identification",
        sub: "Visible product fields",
      },

      badge2: {
        label: "Reference views",
        sub: "Front, rear and open",
      },

      card1: {
        title: "Packaging presentation",
        text:
          "The front view shows the box, branding and vial as a single visual reference.",
      },

      card2: {
        title: "Code location",
        text:
          "The rear panel marks the scratch-off area where an individual verification code is expected.",
      },

      card3: {
        title: "Verification interface",
        text:
          "The website can validate a code only after an authorised verification service is connected.",

        bullets: [
          "Individual code input",
          "Separate example-code warning",
          "No authenticity claim without a live data source",
        ],
      },
    },

    certificates: {
      kicker: "Documentation",
      title: "Certificates & lab reports for every batch",
      subtitle:
        "Each production lot is backed by analytical reports and internal documentation, confirming identity, purity and consistency.",

      list: [
        "Certificate of Analysis (CoA) per batch",
        "HPLC chromatograms confirming purity",
        "MS profiles for identity verification",
        "Internal QC logs and release forms",
      ],

      card1: {
        ribbon: "Batch CoA",
        p1: "Purity: 99.2% (HPLC)",
        p2: "Identity: MS confirmed",
        p3: "Solvent content: < 0.5%",
        link: "View sample report",
      },

      card2: {
        ribbon: "HPLC report",
        p1: "Purity: 98.7% (HPLC)",
        p2: "Retention time: 8.42 min",
        p3: "Impurities: < 1.0%",
        link: "View chromatogram",
      },

      card3: {
        title: "GMP-inspired workflow",
        text:
          "Internal documentation tracks every critical step: synthesis, purification, filtration, vialing and final release.",
        badges: ["QC checklist", "Temperature logs", "Signed release"],
      },
    },
    verify: {
  title: "Product authenticity check",
  subtitle:
    "Enter the code from the box to confirm that your Umbrella product is original.",
  placeholder: "Example: ABC741852",
  button: "Verify",
  checking: "Checking…",
  hint: "The code is printed on the sticker / box of your Umbrella product.",
  resultOkTitle: "Original product",
  resultBadTitle: "Authenticity not confirmed",
  resultSampleTitle: "Example code",
  resultInfoTitle: "Verification service unavailable",
  resultServerTitle: "Verification error",
  ok: "The code is valid. This is a genuine Umbrella Pharmaceuticals product and is not counterfeit.",
  bad: "This code was not found in our database. Check the characters and try again.",
  sample: "This is the example code shown on the website. Enter the individual code printed on your own product box.",
  empty: "Enter the individual code printed on your product box.",
  invalid: "The code format is not recognised. Check the characters and try again.",
  unknown: "The verification service did not find this code. Check the characters or contact the seller.",
  unavailable: "A live product-code database is not connected yet, so authenticity cannot be confirmed online.",
  error: "The verification service is temporarily unavailable. No authenticity result has been issued.",
},


    footer: {
      slogan: "Pharmaceutical-grade performance compounds & research solutions.",
      pending: "Contact details will be added after confirmation.",
      pendingShort: "pending",

      contacts: {
        title: "Contacts",
        telegram: "@umbrella_support",
      },

      social: {
        title: "Follow us",
      },

      bottom: "© Umbrella Pharmaceuticals. All rights reserved.",
    },
  },

  /* ================= RUSSIAN ================= */
  ru: {
    nav: {
      main: "Главная",
      products: "Продукты",
      quality: "Качество",
      certificates: "Сертификаты",
      about: "О нас",
      verify: "Проверка",
    },

    hero: {
      tag: "Umbrella Pharmaceuticals • Research Division",
      titleMain: "Протоколы ",
      titleTail:
        " лабораторного уровня для достижения наилучших результатов и восстановления",
      text:
        "Наглядная презентация упаковки Umbrella Pharmaceuticals, элементов идентификации и интерфейса проверки кода продукта.",
      ctaPrimary: "Смотреть продукты",
      ctaSecondary: "Контакты",
      note:
        "Продукция для поддержки здоровья и улучшения самочувствия. Перед применением проконсультируйтесь с квалифицированным специалистом.",
    },

    products: {
      tag: "Продукты",
      title: "Umbrella Pharmaceuticals — Детали упаковки",
      text:
        "Три последовательных ракурса показывают лицевую сторону, расположение кода и защитную отрывную ленту текущего концепта упаковки.",

      meta: { view: "Ракурс", focus: "Акцент" },

      sets: {
        set1: {
          label: "Лицевая сторона",
          name: "Обзор лицевой стороны упаковки",
          subtitle: "Бренд, маркировка и презентация флакона",
          description:
            "Фронтальный ракурс показывает визуальную систему коробки и расположенный рядом флакон без изменения их пропорций.",
          meta: { status: "ВИЗУАЛЬНЫЙ ОРИЕНТИР", view: "СПЕРЕДИ", focus: "УПАКОВКА" },
          bullets: [
            "Фирменный знак Umbrella Pharmaceuticals и графика ДНК",
            "Лицевая маркировка и флакон показаны вместе",
            "На упаковке видны расположение сайта и QR-кода",
          ],
        },

        set2: {
          label: "Расположение кода",
          name: "Поле проверки подлинности",
          subtitle: "Задняя панель и защитное поле кода",
          description:
            "Задний ракурс показывает, где на коробке расположен индивидуальный проверочный код.",
          meta: { status: "ПОДСКАЗКА ПО КОДУ", view: "СЗАДИ", focus: "ПОДЛИННОСТЬ" },
          bullets: [
            "Защитное поле расположено на задней панели",
            "На каждой коробке должен быть индивидуальный код",
            "Код вводится в разделе «Проверка»",
          ],
        },

        set3: {
          label: "Деталь открытия",
          name: "Защитная система открытия",
          subtitle: "Открытая коробка и отрывная лента",
          description:
            "Ракурс открытой упаковки показывает крышку и видимую защитную отрывную ленту.",
          meta: { status: "ОТКРЫТЫЙ ВИД", view: "ОТКРЫТО", focus: "ОТРЫВНАЯ ЛЕНТА" },
          bullets: [
            "Верхняя крышка показана в открытом положении",
            "Перфорированная лента видна рядом с коробкой",
            "Флакон представлен рядом с открытой упаковкой",
          ],
        },
      },
    },

    quality: {
      kicker: "Информация и идентификация",
      title: "Понятная система информации о продукте",
      subtitle:
        "Раздел объясняет видимые элементы упаковки и проверки. Производственные заявления без подтверждающих документов здесь не приводятся.",

      steps: ["Упаковка", "Маркировка", "Код", "Проверка"],

      badge1: {
        label: "Идентификация",
        sub: "Видимые поля продукта",
      },

      badge2: {
        label: "Три ракурса",
        sub: "Спереди, сзади и открыто",
      },

      card1: {
        title: "Презентация упаковки",
        text:
          "Лицевой ракурс показывает коробку, фирменную графику и флакон как единый визуальный ориентир.",
      },

      card2: {
        title: "Расположение кода",
        text:
          "На задней панели выделено защитное поле, где должен находиться индивидуальный код проверки.",
      },

      card3: {
        title: "Интерфейс проверки",
        text:
          "Сайт сможет подтверждать код только после подключения авторизованного сервиса проверки.",

        bullets: [
          "Ввод индивидуального кода",
          "Отдельное предупреждение для кода-примера",
          "Без источника данных подлинность не подтверждается",
        ],
      },
    },

    certificates: {
      kicker: "Документация",
      title: "Сертификаты и лабораторные отчёты для каждой партии",
      subtitle:
        "Каждая партия подкреплена аналитическими отчётами и внутренней документацией, подтверждающей идентичность, чистоту и стабильность.",

      list: [
        "Certificate of Analysis (CoA) на каждую партию",
        "HPLC-хроматограммы подтверждения чистоты",
        "MS-профили подтверждения идентичности",
        "Внутренние QC-журналы и формы выпуска",
      ],

      card1: {
        ribbon: "Паспорт партии",
        p1: "Чистота: 99.2% (HPLC)",
        p2: "Идентичность: подтверждена MS",
        p3: "Остаточные растворители: < 0.5%",
        link: "Смотреть отчёт",
      },

      card2: {
        ribbon: "HPLC отчёт",
        p1: "Чистота: 98.7% (HPLC)",
        p2: "Время удержания: 8.42 мин",
        p3: "Примеси: < 1.0%",
        link: "Смотреть хроматограмму",
      },

      card3: {
        title: "Процесс по принципам GMP",
        text:
          "Внутренняя документация отслеживает каждый критический этап: синтез, очистку, фильтрацию, разлив и финальный выпуск.",
        badges: ["Чек-лист QC", "Журналы температур", "Подписанный релиз"],
      },
    },

    verify: {
  title: "Проверка подлинности продукта",
  subtitle: "Введите код с коробки для подтверждения оригинальности.",
  placeholder: "Например: ABC741852",
  button: "Проверить",
  checking: "Проверяем…",
  hint: "Код указан на коробке вашего продукта.",
  resultOkTitle: "Оригинальный продукт",
  resultBadTitle: "Подлинность не подтверждена",
  resultSampleTitle: "Это код из примера",
  resultInfoTitle: "Сервис проверки недоступен",
  resultServerTitle: "Ошибка проверки",
  ok: "Код действителен. Приобретённый продукт является подлинной продукцией Umbrella Pharmaceuticals и не является подделкой.",
  bad: "Такой код не найден в нашей базе. Проверьте правильность введённых символов и попробуйте снова.",
  sample: "Этот код показан на сайте только как пример. Введите индивидуальный код, указанный на вашей коробке продукта.",
  empty: "Введите индивидуальный код, напечатанный на вашей коробке продукта.",
  invalid: "Формат кода не распознан. Проверьте символы и попробуйте снова.",
  unknown: "Сервис проверки не нашёл этот код. Проверьте символы или свяжитесь с продавцом.",
  unavailable: "База кодов пока не подключена, поэтому подтвердить подлинность онлайн сейчас невозможно.",
  error: "Сервис проверки временно недоступен. Результат о подлинности не выдавался.",
},


    footer: {
      slogan: "Фармацевтические решения для продуктивности и исследований.",
      pending: "Контактные данные будут добавлены после подтверждения.",
      pendingShort: "ожидается",

      contacts: {
        title: "Контакты",
        telegram: "@umbrella_support",
      },

      social: {
        title: "Мы в соцсетях",
      },

      bottom: "© Umbrella Pharmaceuticals. Все права защищены.",
    },
  },

  /* ================= GERMAN ================= */
  de: {
    nav: {
      main: "Start",
      products: "Produkte",
      quality: "Qualität",
      certificates: "Zertifikate",
      about: "Über uns",
      verify: "Überprüfung",
    },

    hero: {
      tag: "Umbrella Pharmaceuticals • Research Division",
      titleMain: "Laborqualität ",
      titleTail: " für Protokolle zu Performance und Regeneration",
      text:
        "Eine klare Präsentation der Umbrella-Pharmaceuticals-Verpackung, der Kennzeichnungsdetails und der Oberfläche zur Codeprüfung.",
      ctaPrimary: "Produkte ansehen",
      ctaSecondary: "Kontakt",
      note:
        "Produkte zur Unterstützung von Gesundheit und Wohlbefinden. Vor der Anwendung eine qualifizierte Fachkraft konsultieren.",
    },

    products: {
      tag: "Produkte",
      title: "Umbrella Pharmaceuticals — Verpackungsdetails",
      text:
        "Drei Ansichten zeigen Vorderseite, Codeposition und Schutz-Aufreißstreifen des aktuellen Verpackungskonzepts.",

      meta: { view: "Ansicht", focus: "Fokus" },

      sets: {
        set1: {
          label: "Vorderseite",
          name: "Verpackung von vorn",
          subtitle: "Marke, Kennzeichnung und Vial-Präsentation",
          description:
            "Die Vorderansicht zeigt die visuelle Identität der Box und das zugehörige Vial in ihren ursprünglichen Proportionen.",
          meta: { status: "VISUELLE REFERENZ", view: "VORNE", focus: "VERPACKUNG" },
          bullets: [
            "Umbrella-Pharmaceuticals-Markenzeichen und DNA-Grafik",
            "Frontetikett und Vial werden gemeinsam gezeigt",
            "Website- und QR-Platzierung sind sichtbar",
          ],
        },

        set2: {
          label: "Codeposition",
          name: "Platzierung des Echtheitscodes",
          subtitle: "Rückseite und Rubbelfeld",
          description:
            "Die Rückansicht zeigt, wo sich der individuelle Prüfcode auf der Box befindet.",
          meta: { status: "CODE-HINWEIS", view: "HINTEN", focus: "ECHTHEIT" },
          bullets: [
            "Das Rubbelfeld befindet sich auf der Rückseite",
            "Jede Box sollte einen individuellen Code tragen",
            "Der Code wird im Bereich Prüfung eingegeben",
          ],
        },

        set3: {
          label: "Öffnungsdetail",
          name: "Schutzsystem zum Öffnen",
          subtitle: "Geöffnete Box und Aufreißstreifen",
          description:
            "Die geöffnete Verpackung zeigt Deckel und sichtbaren Schutz-Aufreißstreifen.",
          meta: { status: "OFFENE ANSICHT", view: "OFFEN", focus: "AUFREISSSTREIFEN" },
          bullets: [
            "Der obere Deckel ist geöffnet dargestellt",
            "Der perforierte Streifen liegt neben der Box",
            "Das Vial steht neben der geöffneten Verpackung",
          ],
        },
      },
    },

    quality: {
      kicker: "Information & Kennzeichnung",
      title: "Ein klares Produktinformationssystem",
      subtitle:
        "Dieser Bereich erklärt sichtbare Verpackungs- und Prüfpunkte. Produktionsaussagen ohne Belegdokumente werden hier nicht gemacht.",

      steps: ["Verpackung", "Etikett", "Code", "Prüfung"],

      badge1: {
        label: "Kennzeichnung",
        sub: "Sichtbare Produktfelder",
      },

      badge2: {
        label: "Drei Ansichten",
        sub: "Vorn, hinten und offen",
      },

      card1: {
        title: "Verpackungspräsentation",
        text:
          "Die Vorderansicht zeigt Box, Markenbild und Vial als gemeinsame visuelle Referenz.",
      },

      card2: {
        title: "Codeposition",
        text:
          "Auf der Rückseite ist das Rubbelfeld für den individuellen Prüfcode markiert.",
      },

      card3: {
        title: "Prüfoberfläche",
        text:
          "Ein Code kann erst nach Anschluss eines autorisierten Prüfdienstes bestätigt werden.",

        bullets: [
          "Eingabe eines individuellen Codes",
          "Eigener Hinweis für den Beispielcode",
          "Keine Echtheitsaussage ohne Live-Datenquelle",
        ],
      },
    },

    certificates: {
      kicker: "Dokumentation",
      title: "Zertifikate & Laborberichte für jede Charge",
      subtitle:
        "Jeder Produktionslauf wird durch analytische Berichte und interne Dokumentation abgestützt, die Identität, Reinheit und Konsistenz bestätigen.",

      list: [
        "Certificate of Analysis (CoA) pro Charge",
        "HPLC-Chromatogramme zur Reinheitsbestätigung",
        "MS-Profile zur Identitätsprüfung",
        "Interne QC-Protokolle und Freigabeformulare",
      ],

      card1: {
        ribbon: "Chargen-CoA",
        p1: "Reinheit: 99.2% (HPLC)",
        p2: "Identität: MS bestätigt",
        p3: "Restlösungsmittel: < 0.5%",
        link: "Beispielbericht ansehen",
      },

      card2: {
        ribbon: "HPLC-Bericht",
        p1: "Reinheit: 98.7% (HPLC)",
        p2: "Retentionszeit: 8.42 min",
        p3: "Verunreinigungen: < 1.0%",
        link: "Chromatogramm ansehen",
      },

      card3: {
        title: "GMP-orientierter Workflow",
        text:
          "Interne Dokumentation verfolgt jeden kritischen Schritt: Synthese, Reinigung, Filtration, Abfüllung und finale Freigabe.",
        badges: ["QC-Checkliste", "Temperaturprotokolle", "Unterzeichnete Freigabe"],
      },
    },

    verify: {
  title: "Produkt-Authentizitätsprüfung",
  subtitle: "Geben Sie den Code von der Box ein, um die Echtheit zu bestätigen.",
  placeholder: "Zum Beispiel: ABC741852",
  button: "Prüfen",
  checking: "Prüfung…",
  hint: "Der Code steht auf der Verpackung.",
  resultOkTitle: "Originalprodukt",
  resultBadTitle: "Echtheit nicht bestätigt",
  resultSampleTitle: "Beispielcode",
  resultInfoTitle: "Prüfdienst nicht verfügbar",
  resultServerTitle: "Prüffehler",
  ok: "Der Code ist gültig. Dies ist ein echtes Produkt von Umbrella Pharmaceuticals und keine Fälschung.",
  bad: "Dieser Code wurde in unserer Datenbank nicht gefunden. Prüfen Sie die Zeichen und versuchen Sie es erneut.",
  sample: "Dies ist der auf der Website gezeigte Beispielcode. Geben Sie den individuellen Code von Ihrer eigenen Produktverpackung ein.",
  empty: "Geben Sie den individuellen Code von Ihrer Produktverpackung ein.",
  invalid: "Das Codeformat wurde nicht erkannt. Prüfen Sie die Zeichen und versuchen Sie es erneut.",
  unknown: "Der Prüfdienst hat diesen Code nicht gefunden. Prüfen Sie die Zeichen oder kontaktieren Sie den Verkäufer.",
  unavailable: "Eine Live-Codedatenbank ist noch nicht verbunden; die Echtheit kann online nicht bestätigt werden.",
  error: "Der Prüfdienst ist vorübergehend nicht verfügbar. Es wurde kein Echtheitsergebnis ausgegeben.",
},



    footer: {
      slogan:
        "Leistungspräparate und Forschungslösungen in pharmazeutischer Qualität.",
      pending: "Kontaktdaten werden nach Bestätigung ergänzt.",
      pendingShort: "ausstehend",

      contacts: {
        title: "Kontakt",
        telegram: "@umbrella_support",
      },

      social: {
        title: "Folge uns",
      },

      bottom: "© Umbrella Pharmaceuticals. Alle Rechte vorbehalten.",
    },
  },

  /* ================= SPANISH ================= */
  es: {
    nav: {
      main: "Inicio",
      products: "Productos",
      quality: "Calidad",
      certificates: "Certificados",
      about: "Sobre nosotros",
      verify: "Verificación",
    },

    hero: {
      tag: "Umbrella Pharmaceuticals • Research Division",
      titleMain: "Protocolos de nivel ",
      titleTail: " laboratorio para rendimiento y recuperación de élite",
      text:
        "Una presentación clara del envase de Umbrella Pharmaceuticals, sus detalles de identificación y la interfaz de verificación del código.",
      ctaPrimary: "Ver productos",
      ctaSecondary: "Contactos",
      note:
        "Productos para apoyar la salud y el bienestar. Consulte a un profesional cualificado antes de usarlos.",
    },

    products: {
      tag: "Productos",
      title: "Umbrella Pharmaceuticals — Detalles del envase",
      text:
        "Tres vistas muestran el frontal, la ubicación del código y la tira protectora del concepto actual de envase.",

      meta: { view: "Vista", focus: "Enfoque" },

      sets: {
        set1: {
          label: "Vista frontal",
          name: "Vista frontal del envase",
          subtitle: "Marca, etiqueta y presentación del vial",
          description:
            "La vista frontal presenta la identidad visual de la caja y el vial manteniendo sus proporciones originales.",
          meta: { status: "REFERENCIA VISUAL", view: "FRONTAL", focus: "ENVASE" },
          bullets: [
            "Marca Umbrella Pharmaceuticals y gráfico de ADN",
            "Etiqueta frontal y vial mostrados juntos",
            "Se ven la web y la posición del código QR",
          ],
        },

        set2: {
          label: "Ubicación del código",
          name: "Posición del código de autenticidad",
          subtitle: "Panel posterior y campo rascable",
          description:
            "La vista posterior muestra dónde se ubica el código individual de verificación.",
          meta: { status: "GUÍA DEL CÓDIGO", view: "POSTERIOR", focus: "AUTENTICIDAD" },
          bullets: [
            "El campo rascable está en el panel posterior",
            "Cada caja debe llevar su propio código individual",
            "El código se introduce en la sección Verificación",
          ],
        },

        set3: {
          label: "Detalle de apertura",
          name: "Sistema protector de apertura",
          subtitle: "Caja abierta y tira de seguridad",
          description:
            "La vista abierta destaca la tapa y la tira protectora visible.",
          meta: { status: "VISTA ABIERTA", view: "ABIERTA", focus: "TIRA PROTECTORA" },
          bullets: [
            "La tapa superior se muestra abierta",
            "La tira perforada aparece junto a la caja",
            "El vial se presenta junto al envase abierto",
          ],
        },
      },
    },

    quality: {
      kicker: "Información e identificación",
      title: "Un sistema claro de información del producto",
      subtitle:
        "Esta sección explica los elementos visibles del envase y la verificación. No se presentan afirmaciones de producción sin documentos de respaldo.",

      steps: ["Envase", "Etiqueta", "Código", "Verificar"],

      badge1: {
        label: "Identificación",
        sub: "Campos visibles del producto",
      },

      badge2: {
        label: "Tres vistas",
        sub: "Frontal, posterior y abierta",
      },

      card1: {
        title: "Presentación del envase",
        text:
          "La vista frontal muestra la caja, la marca y el vial como una referencia visual conjunta.",
      },

      card2: {
        title: "Ubicación del código",
        text:
          "El panel posterior marca el campo rascable destinado al código individual.",
      },

      card3: {
        title: "Interfaz de verificación",
        text:
          "El sitio solo puede validar un código cuando se conecta un servicio autorizado.",

        bullets: [
          "Entrada de código individual",
          "Aviso separado para el código de ejemplo",
          "Sin afirmación de autenticidad sin datos en vivo",
        ],
      },
    },

    certificates: {
      kicker: "Documentación",
      title: "Certificados e informes de laboratorio para cada lote",
      subtitle:
        "Cada producción está respaldada por informes analíticos y documentación interna que confirman identidad, pureza y consistencia.",

      list: [
        "Certificate of Analysis (CoA) por lote",
        "Cromatogramas HPLC que confirman la pureza",
        "Perfiles MS para verificación de identidad",
        "Registros internos de QC y formularios de liberación",
      ],

      card1: {
        ribbon: "CoA del lote",
        p1: "Pureza: 99.2% (HPLC)",
        p2: "Identidad: confirmada por MS",
        p3: "Contenido de disolventes: < 0.5%",
        link: "Ver informe de muestra",
      },

      card2: {
        ribbon: "Informe HPLC",
        p1: "Pureza: 98.7% (HPLC)",
        p2: "Tiempo de retención: 8.42 min",
        p3: "Impurezas: < 1.0%",
        link: "Ver cromatograma",
      },

      card3: {
        title: "Flujo de trabajo inspirado en GMP",
        text:
          "La documentación interna sigue cada paso crítico: síntesis, purificación, filtración, envasado y liberación final.",
        badges: [
          "Checklist de QC",
          "Registros de temperatura",
          "Liberación firmada",
        ],
      },
    },

    verify: {
  title: "Verificación de autenticidad del producto",
  subtitle: "Ingrese el código de la caja para confirmar originalidad.",
  placeholder: "Ejemplo: ABC741852",
  button: "Verificar",
  checking: "Verificando…",
  hint: "El código está impreso en la caja.",
  resultOkTitle: "Producto original",
  resultBadTitle: "Autenticidad no confirmada",
  resultSampleTitle: "Código de ejemplo",
  resultInfoTitle: "Servicio no disponible",
  resultServerTitle: "Error de verificación",
  ok: "El código es válido. Este es un producto auténtico de Umbrella Pharmaceuticals y no es una falsificación.",
  bad: "Este código no figura en nuestra base de datos. Revise los caracteres e inténtelo de nuevo.",
  sample: "Este es el código de ejemplo mostrado en el sitio. Introduzca el código individual impreso en su propia caja.",
  empty: "Introduzca el código individual impreso en su caja.",
  invalid: "No se reconoce el formato del código. Revise los caracteres e inténtelo de nuevo.",
  unknown: "El servicio no encontró este código. Revise los caracteres o contacte con el vendedor.",
  unavailable: "La base de códigos aún no está conectada, por lo que no se puede confirmar la autenticidad en línea.",
  error: "El servicio de verificación no está disponible temporalmente. No se ha emitido ningún resultado.",
},



    footer: {
      slogan:
        "Compuestos de rendimiento y soluciones de investigación de grado farmacéutico.",
      pending: "Los datos de contacto se añadirán tras su confirmación.",
      pendingShort: "pendiente",

      contacts: {
        title: "Contactos",
        telegram: "@umbrella_support",
      },

      social: {
        title: "Síguenos",
      },

      bottom: "© Umbrella Pharmaceuticals. Todos los derechos reservados.",
    },
  },

  /* ================= FRENCH ================= */
  fr: {
    nav: {
      main: "Accueil",
      products: "Produits",
      quality: "Qualité",
      certificates: "Certificats",
      about: "À propos",
      verify: "Vérification",
    },

    hero: {
      tag: "Umbrella Pharmaceuticals • Division Recherche",
      titleMain: "Protocoles de niveau ",
      titleTail:
        " laboratoire pour une performance et une récupération d’élite",
      text:
        "Une présentation claire de l’emballage Umbrella Pharmaceuticals, des détails d’identification et de l’interface de vérification du code.",
      ctaPrimary: "Voir les produits",
      ctaSecondary: "Contacts",
      note:
        "Produits destinés à soutenir la santé et le bien-être. Consultez un professionnel qualifié avant utilisation.",
    },

    products: {
      tag: "Produits",
      title: "Umbrella Pharmaceuticals — Détails de l’emballage",
      text:
        "Trois vues présentent la face avant, l’emplacement du code et la bande d’ouverture protectrice du concept actuel.",

      meta: { view: "Vue", focus: "Détail" },

      sets: {
        set1: {
          label: "Vue avant",
          name: "Présentation de la face avant",
          subtitle: "Marque, étiquette et présentation du flacon",
          description:
            "La vue avant présente l’identité visuelle de la boîte et le flacon dans leurs proportions d’origine.",
          meta: { status: "RÉFÉRENCE VISUELLE", view: "AVANT", focus: "EMBALLAGE" },
          bullets: [
            "Marque Umbrella Pharmaceuticals et graphique ADN",
            "Étiquette avant et flacon présentés ensemble",
            "Emplacement du site et du QR code visible",
          ],
        },

        set2: {
          label: "Emplacement du code",
          name: "Position du code d’authenticité",
          subtitle: "Panneau arrière et zone à gratter",
          description:
            "La vue arrière indique où se trouve le code individuel de vérification.",
          meta: { status: "GUIDE DU CODE", view: "ARRIÈRE", focus: "AUTHENTICITÉ" },
          bullets: [
            "La zone à gratter se trouve sur le panneau arrière",
            "Chaque boîte doit porter son propre code",
            "Le code se saisit dans la section Vérification",
          ],
        },

        set3: {
          label: "Détail d’ouverture",
          name: "Système d’ouverture protecteur",
          subtitle: "Boîte ouverte et bande de sécurité",
          description:
            "La vue ouverte met en évidence le couvercle et la bande protectrice visible.",
          meta: { status: "VUE OUVERTE", view: "OUVERT", focus: "BANDE PROTECTRICE" },
          bullets: [
            "Le couvercle supérieur est montré ouvert",
            "La bande perforée est visible près de la boîte",
            "Le flacon est présenté avec l’emballage ouvert",
          ],
        },
      },
    },

    quality: {
      kicker: "Information & identification",
      title: "Un système clair d’information produit",
      subtitle:
        "Cette section explique les éléments visibles de l’emballage et de la vérification. Aucune allégation de production n’est présentée sans justificatif.",

      steps: ["Emballage", "Étiquette", "Code", "Vérifier"],

      badge1: {
        label: "Identification",
        sub: "Champs produit visibles",
      },

      badge2: {
        label: "Trois vues",
        sub: "Avant, arrière et ouverte",
      },

      card1: {
        title: "Présentation de l’emballage",
        text:
          "La vue avant réunit la boîte, la marque et le flacon comme référence visuelle.",
      },

      card2: {
        title: "Emplacement du code",
        text:
          "Le panneau arrière repère la zone à gratter destinée au code individuel.",
      },

      card3: {
        title: "Interface de vérification",
        text:
          "Le site ne peut valider un code qu’après connexion à un service autorisé.",

        bullets: [
          "Saisie du code individuel",
          "Avertissement distinct pour le code d’exemple",
          "Aucune confirmation sans source de données active",
        ],
      },
    },

    certificates: {
      kicker: "Documentation",
      title: "Certificats et rapports de laboratoire pour chaque lot",
      subtitle:
        "Chaque production est accompagnée de rapports analytiques et de documentation interne confirmant l’identité, la pureté et la constance.",

      list: [
        "Certificate of Analysis (CoA) par lot",
        "Chromatogrammes HPLC confirmant la pureté",
        "Profils MS pour la vérification de l’identité",
        "Journaux internes de QC et formulaires de libération",
      ],

      card1: {
        ribbon: "CoA de lot",
        p1: "Pureté : 99.2% (HPLC)",
        p2: "Identité : confirmée par MS",
        p3: "Solvants résiduels : < 0.5%",
        link: "Voir un exemple de rapport",
      },

      card2: {
        ribbon: "Rapport HPLC",
        p1: "Pureté : 98.7% (HPLC)",
        p2: "Temps de rétention : 8.42 min",
        p3: "Impuretés : < 1.0%",
        link: "Voir le chromatogramme",
      },

      card3: {
        title: "Workflow inspiré des GMP",
        text:
          "La documentation interne suit chaque étape critique : synthèse, purification, filtration, mise en flacon et libération finale.",
        badges: ["Checklist QC", "Journaux de température", "Libération signée"],
      },
    },

    verify: {
  title: "Vérification d’authenticité",
  subtitle: "Entrez le code de la boîte pour confirmer l’originalité.",
  placeholder: "Exemple : ABC741852",
  button: "Vérifier",
  checking: "Vérification…",
  hint: "Le code est imprimé sur la boîte.",
  resultOkTitle: "Produit original",
  resultBadTitle: "Authenticité non confirmée",
  resultSampleTitle: "Code d’exemple",
  resultInfoTitle: "Service indisponible",
  resultServerTitle: "Erreur de vérification",
  ok: "Le code est valide. Il s’agit d’un produit Umbrella Pharmaceuticals authentique et non d’une contrefaçon.",
  bad: "Ce code est introuvable dans notre base. Vérifiez les caractères et réessayez.",
  sample: "Il s’agit du code d’exemple affiché sur le site. Saisissez le code individuel imprimé sur votre propre boîte.",
  empty: "Saisissez le code individuel imprimé sur votre boîte.",
  invalid: "Le format du code n’est pas reconnu. Vérifiez les caractères et réessayez.",
  unknown: "Le service n’a pas trouvé ce code. Vérifiez les caractères ou contactez le vendeur.",
  unavailable: "La base de codes active n’est pas encore connectée ; l’authenticité ne peut pas être confirmée en ligne.",
  error: "Le service est temporairement indisponible. Aucun résultat d’authenticité n’a été émis.",
},



    footer: {
      slogan:
        "Composés de performance et solutions de recherche de qualité pharmaceutique.",
      pending: "Les coordonnées seront ajoutées après confirmation.",
      pendingShort: "en attente",

      contacts: {
        title: "Contacts",
        telegram: "@umbrella_support",
      },

      social: {
        title: "Nous suivre",
      },

      bottom: "© Umbrella Pharmaceuticals. Tous droits réservés.",
    },
  },
    /* ================= ITALIAN ================= */
  it: {
    nav: {
      main: "Home",
      products: "Prodotti",
      quality: "Qualità",
      certificates: "Certificati",
      about: "Chi siamo",
      verify: "Verifica",
    },

    hero: {
      tag: "Umbrella Pharmaceuticals • Research Division",
      titleMain: "Protocolli di livello ",
      titleTail:
        " laboratorio per performance e recupero d’élite",
      text:
        "Una presentazione chiara della confezione Umbrella Pharmaceuticals, dei dettagli identificativi e dell’interfaccia di verifica del codice.",
      ctaPrimary: "Vedi i prodotti",
      ctaSecondary: "Contatti",
      note:
        "Prodotti per sostenere la salute e il benessere. Consultare un professionista qualificato prima dell'uso.",
    },

    products: {
      tag: "Prodotti",
      title: "Umbrella Pharmaceuticals — Dettagli della confezione",
      text:
        "Tre viste mostrano il fronte, la posizione del codice e la striscia protettiva del concept attuale.",

      meta: { view: "Vista", focus: "Dettaglio" },

      sets: {
        set1: {
          label: "Vista frontale",
          name: "Panoramica frontale della confezione",
          subtitle: "Marchio, etichetta e presentazione del flacone",
          description:
            "La vista frontale presenta l’identità visiva della scatola e il flacone nelle proporzioni originali.",
          meta: { status: "RIFERIMENTO VISIVO", view: "FRONTE", focus: "CONFEZIONE" },
          bullets: [
            "Marchio Umbrella Pharmaceuticals e grafica DNA",
            "Etichetta frontale e flacone mostrati insieme",
            "Posizione del sito e del codice QR visibile",
          ],
        },

        set2: {
          label: "Posizione del codice",
          name: "Posizionamento del codice di autenticità",
          subtitle: "Pannello posteriore e campo da grattare",
          description:
            "La vista posteriore mostra dove si trova il codice individuale di verifica.",
          meta: { status: "GUIDA AL CODICE", view: "RETRO", focus: "AUTENTICITÀ" },
          bullets: [
            "Il campo da grattare è sul pannello posteriore",
            "Ogni scatola deve avere il proprio codice",
            "Il codice va inserito nella sezione Verifica",
          ],
        },

        set3: {
          label: "Dettaglio di apertura",
          name: "Sistema protettivo di apertura",
          subtitle: "Scatola aperta e striscia di sicurezza",
          description:
            "La vista aperta evidenzia il coperchio e la striscia protettiva visibile.",
          meta: { status: "VISTA APERTA", view: "APERTA", focus: "STRISCIA PROTETTIVA" },
          bullets: [
            "Il coperchio superiore è mostrato aperto",
            "La striscia perforata è visibile accanto alla scatola",
            "Il flacone è presentato con la confezione aperta",
          ],
        },
      },
    },

    quality: {
      kicker: "Informazione e identificazione",
      title: "Un sistema chiaro di informazioni sul prodotto",
      subtitle:
        "Questa sezione spiega gli elementi visibili della confezione e della verifica. Non presenta affermazioni produttive senza documenti di supporto.",

      steps: ["Confezione", "Etichetta", "Codice", "Verifica"],

      badge1: {
        label: "Identificazione",
        sub: "Campi prodotto visibili",
      },

      badge2: {
        label: "Tre viste",
        sub: "Fronte, retro e aperta",
      },

      card1: {
        title: "Presentazione della confezione",
        text:
          "La vista frontale mostra scatola, marchio e flacone come riferimento visivo unico.",
      },

      card2: {
        title: "Posizione del codice",
        text:
          "Il pannello posteriore evidenzia l’area da grattare destinata al codice individuale.",
      },

      card3: {
        title: "Interfaccia di verifica",
        text:
          "Il sito può convalidare un codice solo dopo il collegamento a un servizio autorizzato.",

        bullets: [
          "Inserimento del codice individuale",
          "Avviso distinto per il codice di esempio",
          "Nessuna conferma senza una fonte dati attiva",
        ],
      },
    },

    certificates: {
      kicker: "Documentazione",
      title: "Certificati e report di laboratorio per ogni lotto",
      subtitle:
        "Ogni produzione è supportata da report analitici e documentazione interna che confermano identità, purezza e consistenza.",

      list: [
        "Certificate of Analysis (CoA) per lotto",
        "Cromatogrammi HPLC che confermano la purezza",
        "Profili MS per la verifica dell’identità",
        "Registri interni QC e moduli di rilascio",
      ],

      card1: {
        ribbon: "CoA di lotto",
        p1: "Purezza: 99.2% (HPLC)",
        p2: "Identità: confermata MS",
        p3: "Solventi residui: < 0.5%",
        link: "Vedi report di esempio",
      },

      card2: {
        ribbon: "Report HPLC",
        p1: "Purezza: 98.7% (HPLC)",
        p2: "Tempo di ritenzione: 8.42 min",
        p3: "Impurità: < 1.0%",
        link: "Vedi cromatogramma",
      },

      card3: {
        title: "Workflow ispirato alle GMP",
        text:
          "La documentazione interna traccia ogni fase critica: sintesi, purificazione, filtrazione, riempimento e rilascio finale.",
        badges: [
          "Checklist QC",
          "Log di temperatura",
          "Rilascio firmato",
        ],
      },
    },

     verify: {
  title: "Verifica autenticità prodotto",
  subtitle: "Inserisci il codice dalla scatola per confermare l’originalità.",
  placeholder: "Esempio: ABC741852",
  button: "Verifica",
  checking: "Verifica…",
  hint: "Il codice è stampato sulla confezione.",
  resultOkTitle: "Prodotto originale",
  resultBadTitle: "Autenticità non confermata",
  resultSampleTitle: "Codice di esempio",
  resultInfoTitle: "Servizio non disponibile",
  resultServerTitle: "Errore di verifica",
  ok: "Il codice è valido. Questo è un prodotto Umbrella Pharmaceuticals autentico e non contraffatto.",
  bad: "Questo codice non è presente nel nostro database. Controlla i caratteri e riprova.",
  sample: "Questo è il codice di esempio mostrato sul sito. Inserisci il codice individuale stampato sulla tua confezione.",
  empty: "Inserisci il codice individuale stampato sulla confezione.",
  invalid: "Il formato del codice non è riconosciuto. Controlla i caratteri e riprova.",
  unknown: "Il servizio non ha trovato questo codice. Controlla i caratteri o contatta il venditore.",
  unavailable: "Il database dei codici non è ancora collegato, quindi l’autenticità non può essere confermata online.",
  error: "Il servizio è temporaneamente non disponibile. Non è stato emesso alcun risultato di autenticità.",
},



    footer: {
      slogan:
        "Composti per la performance e soluzioni di ricerca in grado farmaceutico.",
      pending: "I contatti saranno aggiunti dopo la conferma.",
      pendingShort: "in attesa",

      contacts: {
        title: "Contatti",
        telegram: "@umbrella_support",
      },

      social: {
        title: "Siamo sui social",
      },

      bottom: "© Umbrella Pharmaceuticals. Tutti i diritti riservati.",
    },
  },

};

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem("lang") || "en";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", lang);
      document.documentElement.setAttribute("lang", lang);
    }
  }, [lang]);

  const t = useCallback(
    (key) => {
      const parts = key.split(".");
      const langPack = translations[lang] || translations.en; // Fallback на EN
      let current = langPack;
      for (const p of parts) {
        current = current?.[p];
        if (current === undefined || current === null) {
          return key;
        }
      }
      return current;
    },
    [lang]
  );

  const value = { lang, setLang, t };

  return React.createElement(I18nContext.Provider, { value }, children);
}

export function useI18n() {
  return useContext(I18nContext);
}
