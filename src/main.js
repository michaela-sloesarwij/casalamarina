import "./styles.css";

const HERO_IMAGE = "/manus-storage/public/async-images/4QBN2iSFPrQfuhKRcPirU6/image-1.webp";

// Add owner contact details here before launch. WhatsApp format: international digits only, e.g. 34600111222.
const OWNER_CONTACT = {
  email: "",
  whatsapp: "",
};

const copy = {
  nl: {
    pageTitle: "Casa La Marina Oasis | Gerenoveerde quadvilla",
    pageDescription: "Casa La Marina Oasis: gerenoveerde quadvilla (2010), 109 m², 3 slaapkamers en 3 badkamers, met gemeenschappelijk zwembad. € 292.000.",
    skip: "Direct naar de inhoud",
    navLabel: "Hoofdnavigatie",
    languageSwitch: "Taal kiezen",
    menuOpen: "Menu openen",
    menuClose: "Menu sluiten",
    brandTag: "Particuliere verkoop · eigenaar",
    nav: ["Over de woning", "Foto's", "Specificaties", "Omgeving", "Contact"],
    hero: {
      eyebrow: "TE KOOP · LA MARINA, ALICANTE",
      title: "Casa La Marina Oasis",
      body: "Gerenoveerde quadvilla uit 2010 met 109 m² bebouwde oppervlakte, aan Calle Winston Churchill in Urbanización La Marina Oasis, 03177 San Fulgencio.",
      location: "Urbanización La Marina Oasis · 03177 San Fulgencio",
      direct: "Particuliere verkoop, rechtstreeks van de eigenaar",
      noFees: "Geen makelaarskosten",
      priceLabel: "Vraagprijs",
      price: "€ 292.000",
      actionPhotos: "Bekijk de foto's",
      actionVisit: "Plan een bezichtiging of videocall",
      imageNote: "Sfeerbeeld ter illustratie — geen foto van de woning",
      badgeLabels: ["Slaapkamers", "Badkamers", "Bebouwde oppervlakte", "Zwembad", "Bushalte", "Voorzieningen / centrum", "Strand / zee", "Luchthaven Alicante"],
      badgeValues: ["3", "3", "109 m²", "Gemeenschappelijk", "ca. 300 m", "ca. 1 km", "ca. 6 km", "ca. 25 km"],
      quickNote: "Particuliere verkoop rechtstreeks van de eigenaar · geen makelaarskosten.",
    },
    about: {
      kicker: "01 · DE PLEK",
      title: "Over Casa La Marina Oasis",
      ownerIntro: "Welkom op de website van Casa La Marina Oasis. Wij verkopen ons huis zelf, rechtstreeks aan de volgende eigenaar. We hebben de gegevens die we kunnen bevestigen hier overzichtelijk verzameld, zodat u rustig kunt bekijken of de woning bij u past. Het huis ligt in een community van 44 woningen met toegang tot een gemeenschappelijk zwembad; de zee ligt op ongeveer 6 km. Heeft u vragen of wilt u de woning bekijken? Neem gerust rechtstreeks contact met ons op. We beantwoorden uw vragen persoonlijk en plannen graag een bezichtiging of videocall.",
      intro: "Een gerenoveerde quadvilla met tuin en gemeenschappelijk zwembad, in een community van 44 woningen aan de Costa Blanca.",
      cards: [
        { title: "Gerenoveerd · bouwjaar 2010", body: "109 m² bebouwde oppervlakte, met 3 slaapkamers en 3 badkamers. Eén slaapkamer heeft een ensuite badkamer en directe toegang tot een dakterras." },
        { title: "Tuin en gemeenschappelijk zwembad", body: "Eigen buitenruimte met tuin en twee schuurtjes, in een community van 44 woningen met toegang tot het gemeenschappelijke zwembad." },
        { title: "Meubels in overleg", body: "Meubels kunnen eventueel in overleg worden overgenomen. Voorzieningen en specifieke renovatiepunten worden nog aangevuld." },
      ],
      note: "De woninggegevens zijn aangeleverd door de eigenaar. Nog ontbrekende details staan duidelijk als invulvelden vermeld.",
    },
    gallery: {
      kicker: "02 · EEN KIJKJE BINNEN",
      title: "Foto's van de woning",
      intro: "De gemarkeerde [FOTO: ...]-plaatsen wachten op de echte woningbeelden. De hoofdfoto in de hero is tot die tijd duidelijk als illustratief aangeduid.",
      filters: ["Alles", "Binnen", "Buiten & dakterras", "Zwembad & omgeving"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "fotovakken",
      slotLabel: "Fotovak voor de woning",
      slotPending: "Foto nog uploaden",
      later: "Nog toe te voegen",
      emptyTitle: "Nog geen woningfoto beschikbaar",
      emptyBody: "Dit vak blijft een placeholder totdat het echte woningbeeld is geüpload.",
      close: "Sluiten",
      photoNames: [
        "[FOTO: Hoofdfoto/voortuin met roze bougainvillea en buitentafel — 1000095964_2.jpg]", "[FOTO: Overdekt verhoogd terras (porche) met linnen gordijnen — 1000101986.png]", "[FOTO: Beschutte buitenzithoek in de tuin — 1000095962_2.jpg]", "[FOTO: Zijtuin met schaduwdoek en berging — 1000101984.png]", "[FOTO: Badkamer met glazen douchecabine — 1000096690.jpg]", "[FOTO: Marmeren trappenhuis — 1000096702.jpg]", "[FOTO: Eethoek met hanglamp]", "[FOTO: Tweede badkamer]", "[FOTO: Logeerkamer]", "[FOTO: Zonsondergang vanaf het dakterras]", "[FOTO: Woonkamer en keuken]", "[FOTO: Slaapkamers, inclusief ensuite en eigen dakterras]", "[FOTO: Solarium overdag]", "[FOTO: Twee schuurtjes]", "[FOTO: Voorgevel en straatbeeld]", "[FOTO: Gemeenschappelijk zwembad]",
      ],
      photoAltSuffix: "[FOTO: nog uploaden]",
    },
    specs: {
      kicker: "03 · HELDER EN TRANSPARANT",
      title: "Specificaties & transparantie",
      intro: "De bevestigde kenmerken zijn ingevuld. Alleen onbekende bedragen en technische details blijven als [INVULLEN: ...] staan.",
      homeTitle: "De woning",
      costsTitle: "Vaste lasten",
      docsTitle: "Juridische documenten",
      addressLabel: "Ligging",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Community",
      communityValue: "44 woningen · toegang tot gemeenschappelijk zwembad",
      rows: [
        ["Woningtype", "Gerenoveerde quadvilla"],
        ["Bouwjaar", "2010"],
        ["Bebouwde oppervlakte", "109 m²"],
        ["Kadastrale registratie", "Urbano / Residencial · Sector 4, Parcela 119"],
        ["Indeling", "3 slaapkamers · 3 badkamers · 1 ensuite slaapkamer"],
        ["Dakterras bij slaapkamer", "Direct bereikbaar vanuit de ensuite slaapkamer"],
        ["Solarium / dakterras", "Aanwezig"],
        ["Buitenruimte", "Tuin en 2 schuurtjes"],
        ["Meubels", "Eventueel ter overname in overleg"],
        ["Specifieke renovatiepunten", "[INVULLEN: uitgevoerde renovatiewerkzaamheden]"],
        ["Airconditioning", "3 units voor verwarmen en koelen"],
        ["Rolluiken", "Alle ramen hebben rolluiken"],
        ["Plafondventilatoren", "Woonkamer: 1; 2 slaapkamers: elk 1"],
        ["Keukenapparatuur", "Koel-vriescombinatie, vaatwasser, wasmachine, inductiekookplaat, oven en afzuigkap"],
        ["Staat van de woning", "Instapklaar"],
      ],
      costRows: [["IBI (onroerendezaakbelasting)", "[INVULLEN: jaarlijks bedrag IBI]"], ["Basura (afvalheffing)", "[INVULLEN: jaarlijks bedrag Basura]"], ["Comunidad / VvE", "[INVULLEN: jaarlijkse communitykosten]"]],

      documents: ["Escritura (eigendomsakte)", "Nota Simple", "Licencia de Ocupación", "Energielabel / CEE"],
      documentState: "Volgens de eigenaar aanwezig",
      note: "Jaarlasten, renovatiepunten en technische details moeten nog door de eigenaar worden ingevuld.",
    },
    location: {
      kicker: "04 · LA MARINA",
      title: "Locatie & omgeving",
      intro: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia). De kaart toont alleen de straat en omgeving — geen huisnummer.",
      mapTitle: "Kaart van Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio — zonder huisnummer",
      mapBadge: "La Marina Oasis · San Fulgencio",
      mapButton: "Open in Google Maps",
      mapLinkLabel: "Bekijk Calle Winston Churchill in Google Maps",
      travelTitle: "Afstanden in de omgeving",
      travel: [["Bushalte", "ca. 300 m"], ["Voorzieningen en centrum", "ca. 1 km"], ["Polikliniek", "ca. 2 km"], ["Huisarts", "ca. 5 km"], ["Strand / zee", "ca. 6 km"], ["Golfbaan en ziekenhuis", "ca. 10 km"], ["Luchthaven Alicante", "ca. 25 km"]],
      travelNote: "Afstanden zijn bij benadering zoals opgegeven door de eigenaar.",
      areaTitle: "Een buurt met ruimte om te genieten",
      areaBody: "La Marina ligt aan de Costa Blanca, met strand, natuur en dagelijkse voorzieningen binnen bereik.",
    },
    contact: {
      kicker: "05 · RECHTSTREEKS CONTACT",
      title: "Plan een bezichtiging",
      intro: "Stel uw vraag rechtstreeks aan de eigenaren of plan een bezichtiging of videocall. Spreekt u liever een andere taal? Kies hieronder NL, EN, DE of ES.",
      formTitle: "Stuur de eigenaren een bericht",
      name: "Naam", email: "E-mail", phone: "Telefoon", language: "Taal", date: "Gewenste datum voor bezichtiging of videocall", message: "Bericht",
      chooseDate: "Kies een datum en tijd",
      send: "Bericht voorbereiden",
      required: "Verplicht veld",
      emailHelp: "Uw eigen e-mailadres, zodat de eigenaar u kan beantwoorden.",
      formReady: "De website slaat geen formuliergegevens op. Uw eigen e-mailapp verstuurt het bericht pas als u daar zelf op Verzenden drukt.",
      emailSetup: "Contactgegevens nog invullen: [INVULLEN: e-mailadres eigenaar].",
      privacyNotice: "Als u het e-mailconcept zelf verzendt, deelt u de ingevulde gegevens met de eigenaar.",
      mailSubject: "Bezichtigingsverzoek — quadwoning in La Marina",
      mailLabels: { name: "Naam", email: "E-mail", phone: "Telefoon", language: "Taal", date: "Gewenste datum", message: "Bericht" },
      directTitle: "Liever direct contact?",
      whatsapp: "Contact via WhatsApp",
      emailButton: "Stuur een e-mail",
      emailPending: "[INVULLEN: e-mailadres eigenaar]",
      whatsappPending: "[INVULLEN: WhatsApp-nummer met landcode]",
      ownerDirect: "Particuliere verkoop · rechtstreeks van Paul en Michaëla · zonder makelaarskosten",
      formSuccess: "Uw e-mailconcept wordt geopend. Controleer het bericht en verzend het vanuit uw e-mailapp.",
      formMissing: "Vul uw naam, een geldig e-mailadres en een bericht in.",
      formNotReady: "De contactgegevens van de eigenaar zijn nog niet ingesteld. Uw gegevens zijn niet verzonden of opgeslagen.",
      buttonNotReady: "Dit contactkanaal wordt door de eigenaar ingesteld.",
    },
    footer: {
      line: "Gerenoveerde quadvilla · La Marina Oasis · San Fulgencio",
      private: "Particuliere verkoop rechtstreeks van de eigenaar · geen makelaarskosten",
      imageNote: "Sfeerbeeld is illustratief; woningfoto's volgen.",
      top: "Terug naar boven",
    },
    dateLocale: "nl-NL",
    unknown: "Nog in te vullen",
  },
  en: {
    pageTitle: "Casa La Marina Oasis | Renovated quad villa",
    pageDescription: "Casa La Marina Oasis: renovated quad villa (2010), 109 m², 3 bedrooms and 3 bathrooms, with communal pool. Asking price €292,000.",
    skip: "Skip to content",
    navLabel: "Main navigation",
    languageSwitch: "Choose language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    brandTag: "Private sale · direct from owner",
    nav: ["The property", "Photos", "Specifications", "Area", "Contact"],
    hero: {
      eyebrow: "FOR SALE · LA MARINA, ALICANTE",
      title: "Casa La Marina Oasis",
      body: "Renovated quad villa built in 2010, with 109 m² built area, on Calle Winston Churchill in Urbanización La Marina Oasis, 03177 San Fulgencio.",
      location: "Urbanización La Marina Oasis · 03177 San Fulgencio",
      direct: "Private sale, directly from the owner",
      noFees: "No agency fees",
      priceLabel: "Asking price",
      price: "€292,000",
      actionPhotos: "View the photos",
      actionVisit: "Arrange a viewing or video call",
      imageNote: "Illustrative atmosphere image — not a photo of the property",
      badgeLabels: ["Bedrooms", "Bathrooms", "Built area", "Swimming pool", "Bus stop", "Amenities / centre", "Beach / sea", "Alicante Airport"],
      badgeValues: ["3", "3", "109 m²", "Communal", "approx. 300 m", "approx. 1 km", "approx. 6 km", "approx. 25 km"],
      quickNote: "Private sale directly from the owner · no agency fees.",
    },
    about: {
      kicker: "01 · THE PLACE",
      title: "About Casa La Marina Oasis",
      ownerIntro: "Welcome to Casa La Marina Oasis. We are selling our home privately, directly to its next owner. We have gathered the details we can confirm here, so you can take your time deciding whether the property might suit you. The house is part of a community of 44 homes with access to a communal pool, and the sea is about 6 km away. If you have any questions or would like to view the property, please contact us directly. We will be happy to answer personally and arrange a viewing or video call.",
      intro: "A renovated quad villa with a garden and communal pool, in a community of 44 homes on the Costa Blanca.",
      cards: [
        { title: "Renovated · built in 2010", body: "109 m² of built area, with 3 bedrooms and 3 bathrooms. One bedroom has an ensuite bathroom and direct access to a rooftop terrace." },
        { title: "Garden and communal pool", body: "Private outdoor space with a garden and two sheds, in a community of 44 homes with access to a communal swimming pool." },
        { title: "Furniture by agreement", body: "Furniture may be available to take over by agreement. Features and specific renovation details will be added when confirmed." },
      ],
      note: "Property details were supplied by the owner. Any outstanding information is clearly marked for completion.",
    },
    gallery: {
      kicker: "02 · TAKE A LOOK AROUND",
      title: "Photos of the property",
      intro: "The marked [FOTO: ...] spaces are reserved for genuine property images. The hero image is clearly labelled as illustrative until the main photo is added.",
      filters: ["All", "Inside", "Outside & rooftop", "Pool & surroundings"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "photo spaces",
      slotLabel: "Property photo space",
      slotPending: "Photo upload pending",
      later: "To be added",
      emptyTitle: "No property photo yet",
      emptyBody: "This remains a placeholder until the genuine property photo is uploaded.",
      close: "Close",
      photoNames: [
        "[FOTO: Main photo/front garden with pink bougainvillea and outdoor table — 1000095964_2.jpg]", "[FOTO: Raised covered porch with linen curtains — 1000101986.png]", "[FOTO: Sheltered outdoor seating in the garden — 1000095962_2.jpg]", "[FOTO: Side garden with shade sail and shed — 1000101984.png]", "[FOTO: Bathroom with glass shower enclosure — 1000096690.jpg]", "[FOTO: Marble staircase — 1000096702.jpg]", "[FOTO: Dining area with pendant light]", "[FOTO: Second bathroom]", "[FOTO: Guest bedroom]", "[FOTO: Sunset from the rooftop terrace]", "[FOTO: Living room and kitchen]", "[FOTO: Bedrooms, including ensuite and private rooftop terrace]", "[FOTO: Solarium in daylight]", "[FOTO: Two sheds]", "[FOTO: Front of the house and street view]", "[FOTO: Communal swimming pool]",
      ],
      photoAltSuffix: "[FOTO: upload pending]",
    },
    specs: {
      kicker: "03 · CLEAR AND TRANSPARENT",
      title: "Specifications & transparency",
      intro: "Confirmed property details are filled in. Unknown charges and technical details remain marked as [FILL IN: ...].",
      homeTitle: "The property",
      costsTitle: "Annual charges",
      docsTitle: "Legal documents",
      addressLabel: "Location",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Community",
      communityValue: "44 homes · access to a communal swimming pool",
      rows: [
        ["Property type", "Renovated quad villa"],
        ["Year built", "2010"],
        ["Built area", "109 m²"],
        ["Cadastral registration", "Urbano / Residencial · Sector 4, Parcela 119"],
        ["Layout", "3 bedrooms · 3 bathrooms · 1 ensuite bedroom"],
        ["Bedroom rooftop terrace", "Direct access from the ensuite bedroom"],
        ["Solarium / rooftop terrace", "Present"],
        ["Outdoor space", "Garden and 2 sheds"],
        ["Furniture", "May be available by agreement"],
        ["Specific renovation details", "[FILL IN: renovation work completed]"],
        ["Air conditioning", "3 units for heating and cooling"],
        ["Window shutters", "All windows have shutters"],
        ["Ceiling fans", "Living room: 1; 2 bedrooms: 1 each"],
        ["Kitchen appliances", "Fridge-freezer, dishwasher, washing machine, induction hob, oven and extractor hood"],
        ["Condition", "Move-in ready"],
      ],
      costRows: [["IBI (property tax)", "[FILL IN: annual IBI amount]"], ["Basura (waste collection tax)", "[FILL IN: annual Basura amount]"], ["Comunidad / community fee", "[FILL IN: annual community fee]"]],

      documents: ["Escritura (title deed)", "Nota Simple", "Licencia de Ocupación (occupancy licence)", "Energy certificate / CEE"],
      documentState: "Reported as available by the owner",
      note: "Annual charges, renovation details and technical features still need to be filled in by the owner.",
    },
    location: {
      kicker: "04 · LA MARINA",
      title: "Location & surroundings",
      intro: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia). The map shows the street and area only — no house number.",
      mapTitle: "Map of Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio — no house number",
      mapBadge: "La Marina Oasis · San Fulgencio",
      mapButton: "Open in Google Maps",
      mapLinkLabel: "View Calle Winston Churchill in Google Maps",
      travelTitle: "Distances nearby",
      travel: [["Bus stop", "approx. 300 m"], ["Amenities and town centre", "approx. 1 km"], ["Medical clinic", "approx. 2 km"], ["GP / family doctor", "approx. 5 km"], ["Beach / sea", "approx. 6 km"], ["Golf course and hospital", "approx. 10 km"], ["Alicante Airport", "approx. 25 km"]],
      travelNote: "Distances are approximate, as supplied by the owner.",
      areaTitle: "Room to enjoy the neighbourhood",
      areaBody: "La Marina is on the Costa Blanca, with beach, nature and everyday amenities within reach.",
    },
    contact: {
      kicker: "05 · CONTACT THE OWNERS",
      title: "Arrange a viewing",
      intro: "Ask the owners directly or arrange a viewing or video call. Prefer another language? Choose NL, EN, DE or ES below.",
      formTitle: "Send the owners a message",
      name: "Name", email: "Email", phone: "Phone", language: "Language", date: "Preferred date for a viewing or video call", message: "Message",
      chooseDate: "Choose a date and time",
      send: "Prepare message",
      required: "Required field",
      emailHelp: "Your email address, so the owner can reply to you.",
      formReady: "This website does not store form details. Your email app sends the message only if you choose to press Send.",
      emailSetup: "Contact details to be completed: [FILL IN: owner's email address].",
      privacyNotice: "If you send the email draft yourself, the details you entered will be shared with the owner.",
      mailSubject: "Viewing enquiry — quad house in La Marina",
      mailLabels: { name: "Name", email: "Email", phone: "Phone", language: "Language", date: "Preferred date", message: "Message" },
      directTitle: "Prefer to get in touch directly?",
      whatsapp: "Contact via WhatsApp",
      emailButton: "Send an email",
      emailPending: "[FILL IN: owner's email address]",
      whatsappPending: "[FILL IN: WhatsApp number with country code]",
      ownerDirect: "Private sale · directly from owners Paul and Michaëla · no agency fees",
      formSuccess: "Your email draft is opening. Review it and send it from your email app.",
      formMissing: "Please enter your name, a valid email address and a message.",
      formNotReady: "The owner's contact details have not been set up yet. Your information has not been sent or stored.",
      buttonNotReady: "The owner will set up this contact channel.",
    },
    footer: {
      line: "Renovated quad villa · La Marina Oasis · San Fulgencio",
      private: "Private sale directly from the owner · no agency fees",
      imageNote: "Atmosphere image is illustrative; property photos to follow.",
      top: "Back to top",
    },
    dateLocale: "en-GB",
    unknown: "To be confirmed",
  },
  de: {
    pageTitle: "Casa La Marina Oasis | Renovierte Quad-Villa",
    pageDescription: "Casa La Marina Oasis: renovierte Quad-Villa (2010), 109 m², 3 Schlafzimmer und 3 Bäder, mit Gemeinschaftspool. Kaufpreis 292.000 €.",
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    languageSwitch: "Sprache wählen",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    brandTag: "Privatverkauf · direkt vom Eigentümer",
    nav: ["Das Haus", "Fotos", "Eckdaten", "Umgebung", "Kontakt"],
    hero: {
      eyebrow: "ZU VERKAUFEN · LA MARINA, ALICANTE",
      title: "Casa La Marina Oasis",
      body: "Renovierte Quad-Villa, Baujahr 2010, mit 109 m² bebauter Fläche, an der Calle Winston Churchill in der Urbanización La Marina Oasis, 03177 San Fulgencio.",
      location: "Urbanización La Marina Oasis · 03177 San Fulgencio",
      direct: "Privatverkauf, direkt vom Eigentümer",
      noFees: "Provisionsfrei",
      priceLabel: "Kaufpreis",
      price: "292.000 €",
      actionPhotos: "Fotos ansehen",
      actionVisit: "Besichtigung oder Videoanruf vereinbaren",
      imageNote: "Stimmungsbild zur Illustration — kein Foto des Hauses",
      badgeLabels: ["Schlafzimmer", "Badezimmer", "Bebaute Fläche", "Pool", "Bushaltestelle", "Versorgung / Zentrum", "Strand / Meer", "Flughafen Alicante"],
      badgeValues: ["3", "3", "109 m²", "Gemeinschaftspool", "ca. 300 m", "ca. 1 km", "ca. 6 km", "ca. 25 km"],
      quickNote: "Privatverkauf direkt vom Eigentümer · provisionsfrei.",
    },
    about: {
      kicker: "01 · DER ORT",
      title: "Über Casa La Marina Oasis",
      ownerIntro: "Willkommen auf der Website von Casa La Marina Oasis. Wir verkaufen unser Haus privat und direkt an den nächsten Eigentümer. Wir haben die Angaben, die wir bestätigen können, hier übersichtlich zusammengestellt, damit Sie in Ruhe prüfen können, ob die Immobilie zu Ihnen passt. Das Haus liegt in einer Wohnanlage mit 44 Häusern und Zugang zum Gemeinschaftspool; das Meer ist etwa 6 km entfernt. Haben Sie Fragen oder möchten Sie das Haus besichtigen? Kontaktieren Sie uns gerne direkt. Wir beantworten Ihre Fragen persönlich und vereinbaren gerne eine Besichtigung oder einen Videoanruf.",
      intro: "Eine renovierte Quad-Villa mit Garten und Gemeinschaftspool in einer Wohnanlage mit 44 Häusern an der Costa Blanca.",
      cards: [
        { title: "Renoviert · Baujahr 2010", body: "109 m² bebaute Fläche, mit 3 Schlafzimmern und 3 Badezimmern. Ein Schlafzimmer hat ein eigenes Bad und direkten Zugang zu einer Dachterrasse." },
        { title: "Garten und Gemeinschaftspool", body: "Eigener Außenbereich mit Garten und zwei Schuppen, in einer Wohnanlage mit 44 Häusern und Zugang zum Gemeinschaftspool." },
        { title: "Möbel nach Absprache", body: "Möbel können gegebenenfalls nach Absprache übernommen werden. Ausstattung und konkrete Renovierungsdetails werden noch ergänzt." },
      ],
      note: "Die Angaben zur Immobilie wurden vom Eigentümer bereitgestellt. Offene Angaben sind deutlich als auszufüllen markiert.",
    },
    gallery: {
      kicker: "02 · EIN BLICK INS HAUS",
      title: "Fotos des Hauses",
      intro: "Die markierten [FOTO: ...]-Plätze sind für echte Objektbilder vorgesehen. Das Hero-Bild bleibt bis zum Hinzufügen des Hauptfotos klar als Illustration gekennzeichnet.",
      filters: ["Alle", "Innen", "Außen & Dachterrasse", "Pool & Umgebung"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "Fotoplätze",
      slotLabel: "Platz für ein Objektfoto",
      slotPending: "Foto-Upload ausstehend",
      later: "Noch zu ergänzen",
      emptyTitle: "Noch kein Objektfoto vorhanden",
      emptyBody: "Dieser Platz bleibt ein Platzhalter, bis das echte Objektfoto hochgeladen ist.",
      close: "Schließen",
      photoNames: [
        "[FOTO: Hauptfoto/Vorgarten mit rosa Bougainvillea und Gartentisch — 1000095964_2.jpg]", "[FOTO: Erhöhte überdachte Terrasse (Porche) mit Leinenvorhängen — 1000101986.png]", "[FOTO: Geschützte Sitzgruppe im Garten — 1000095962_2.jpg]", "[FOTO: Seitengarten mit Sonnensegel und Schuppen — 1000101984.png]", "[FOTO: Badezimmer mit Glasduschkabine — 1000096690.jpg]", "[FOTO: Marmortreppe — 1000096702.jpg]", "[FOTO: Essbereich mit Hängeleuchte]", "[FOTO: Zweites Badezimmer]", "[FOTO: Gästezimmer]", "[FOTO: Sonnenuntergang von der Dachterrasse]", "[FOTO: Wohnzimmer und Küche]", "[FOTO: Schlafzimmer, einschließlich Ensuite und eigener Dachterrasse]", "[FOTO: Solarium bei Tageslicht]", "[FOTO: Zwei Schuppen]", "[FOTO: Hausfront und Straßenansicht]", "[FOTO: Gemeinschaftspool]",
      ],
      photoAltSuffix: "[FOTO: Upload ausstehend]",
    },
    specs: {
      kicker: "03 · KLAR UND TRANSPARENT",
      title: "Eckdaten & Transparenz",
      intro: "Bestätigte Angaben sind ergänzt. Unbekannte Kosten und technische Details bleiben als [EINTRAGEN: ...] gekennzeichnet.",
      homeTitle: "Das Haus",
      costsTitle: "Laufende Kosten",
      docsTitle: "Rechtliche Dokumente",
      addressLabel: "Lage",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Wohnanlage",
      communityValue: "44 Häuser · Zugang zum Gemeinschaftspool",
      rows: [
        ["Haustyp", "Renovierte Quad-Villa"],
        ["Baujahr", "2010"],
        ["Bebaute Fläche", "109 m²"],
        ["Katastereintrag", "Urbano / Residencial · Sector 4, Parcela 119"],
        ["Raumaufteilung", "3 Schlafzimmer · 3 Badezimmer · 1 Schlafzimmer mit Ensuite-Bad"],
        ["Dachterrasse am Schlafzimmer", "Direkter Zugang vom Schlafzimmer mit Ensuite-Bad"],
        ["Solarium / Dachterrasse", "Vorhanden"],
        ["Außenbereich", "Garten und 2 Schuppen"],
        ["Möbel", "Gegebenenfalls nach Absprache zu übernehmen"],
        ["Konkrete Renovierungsdetails", "[EINTRAGEN: ausgeführte Renovierungsarbeiten]"],
        ["Klimaanlage", "3 Geräte zum Heizen und Kühlen"],
        ["Rollläden", "An allen Fenstern"],
        ["Deckenventilatoren", "Wohnzimmer: 1; 2 Schlafzimmer: je 1"],
        ["Küchenausstattung", "Kühl-Gefrierkombination, Geschirrspüler, Waschmaschine, Induktionskochfeld, Backofen und Dunstabzugshaube"],
        ["Zustand", "Bezugsfertig"],
      ],
      costRows: [["IBI (Grundsteuer)", "[EINTRAGEN: jährlicher IBI-Betrag]"], ["Basura (Abfallgebühr)", "[EINTRAGEN: jährlicher Basura-Betrag]"], ["Comunidad / Gemeinschaftskosten", "[EINTRAGEN: jährliche Gemeinschaftskosten]"]],

      documents: ["Escritura (Eigentumsurkunde)", "Nota Simple", "Licencia de Ocupación (Nutzungsgenehmigung)", "Energieausweis / CEE"],
      documentState: "Laut Eigentümer vorhanden",
      note: "Jahreskosten, Renovierungsdetails und technische Ausstattung müssen noch vom Eigentümer ergänzt werden.",
    },
    location: {
      kicker: "04 · LA MARINA",
      title: "Lage & Umgebung",
      intro: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia). Die Karte zeigt nur Straße und Umgebung — keine Hausnummer.",
      mapTitle: "Karte der Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio — ohne Hausnummer",
      mapBadge: "La Marina Oasis · San Fulgencio",
      mapButton: "In Google Maps öffnen",
      mapLinkLabel: "Calle Winston Churchill in Google Maps ansehen",
      travelTitle: "Entfernungen in der Umgebung",
      travel: [["Bushaltestelle", "ca. 300 m"], ["Versorgung und Ortszentrum", "ca. 1 km"], ["Poliklinik", "ca. 2 km"], ["Hausarzt", "ca. 5 km"], ["Strand / Meer", "ca. 6 km"], ["Golfplatz und Krankenhaus", "ca. 10 km"], ["Flughafen Alicante", "ca. 25 km"]],
      travelNote: "Die Entfernungen sind ungefähre Angaben des Eigentümers.",
      areaTitle: "Raum, um die Umgebung zu genießen",
      areaBody: "La Marina liegt an der Costa Blanca, mit Strand, Natur und täglichen Einkaufsmöglichkeiten in erreichbarer Nähe.",
    },
    contact: {
      kicker: "05 · DIREKT MIT DEN EIGENTÜMERN",
      title: "Besichtigung vereinbaren",
      intro: "Stellen Sie Ihre Fragen direkt an die Eigentümer oder vereinbaren Sie eine Besichtigung oder einen Videoanruf. Bevorzugen Sie eine andere Sprache? Wählen Sie NL, EN, DE oder ES.",
      formTitle: "Nachricht an die Eigentümer",
      name: "Name", email: "E-Mail", phone: "Telefon", language: "Sprache", date: "Wunschtermin für Besichtigung oder Videoanruf", message: "Nachricht",
      chooseDate: "Datum und Uhrzeit wählen",
      send: "Nachricht vorbereiten",
      required: "Pflichtfeld",
      emailHelp: "Ihre E-Mail-Adresse, damit der Eigentümer Ihnen antworten kann.",
      formReady: "Diese Website speichert keine Formulardaten. Ihre E-Mail-App sendet die Nachricht erst, wenn Sie selbst auf Senden klicken.",
      emailSetup: "Kontaktdaten noch ergänzen: [EINTRAGEN: E-Mail-Adresse des Eigentümers].",
      privacyNotice: "Wenn Sie den E-Mail-Entwurf selbst absenden, werden Ihre Angaben mit dem Eigentümer geteilt.",
      mailSubject: "Besichtigungsanfrage — Quadhaus in La Marina",
      mailLabels: { name: "Name", email: "E-Mail", phone: "Telefon", language: "Sprache", date: "Wunschtermin", message: "Nachricht" },
      directTitle: "Lieber direkt Kontakt aufnehmen?",
      whatsapp: "Kontakt per WhatsApp",
      emailButton: "E-Mail senden",
      emailPending: "[EINTRAGEN: E-Mail-Adresse des Eigentümers]",
      whatsappPending: "[EINTRAGEN: WhatsApp-Nummer mit Ländervorwahl]",
      ownerDirect: "Privatverkauf · direkt von Paul und Michaëla · provisionsfrei",
      formSuccess: "Ihr E-Mail-Entwurf wird geöffnet. Bitte prüfen und über Ihre E-Mail-App senden.",
      formMissing: "Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und eine Nachricht ein.",
      formNotReady: "Die Kontaktdaten des Eigentümers sind noch nicht hinterlegt. Ihre Daten wurden nicht gesendet oder gespeichert.",
      buttonNotReady: "Der Eigentümer richtet diesen Kontaktkanal noch ein.",
    },
    footer: {
      line: "Renovierte Quad-Villa · La Marina Oasis · San Fulgencio",
      private: "Privatverkauf direkt vom Eigentümer · provisionsfrei",
      imageNote: "Stimmungsbild zur Illustration; Objektfotos folgen.",
      top: "Nach oben",
    },
    dateLocale: "de-DE",
    unknown: "Noch zu ergänzen",
  },
  es: {
    pageTitle: "Casa La Marina Oasis | Villa tipo quad reformada",
    pageDescription: "Casa La Marina Oasis: villa tipo quad reformada (2010), 109 m², 3 dormitorios y 3 baños, con piscina comunitaria. Precio: 292.000 €.",
    skip: "Ir al contenido",
    navLabel: "Navegación principal",
    languageSwitch: "Elegir idioma",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    brandTag: "Venta particular · directamente de los propietarios",
    nav: ["La vivienda", "Fotos", "Características", "Zona", "Contacto"],
    hero: {
      eyebrow: "EN VENTA · LA MARINA, ALICANTE",
      title: "Casa La Marina Oasis",
      body: "Villa tipo quad reformada, construida en 2010, con 109 m² de superficie construida, en Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio.",
      location: "Urbanización La Marina Oasis · 03177 San Fulgencio",
      direct: "Venta particular, directamente de los propietarios",
      noFees: "Sin comisión de agencia",
      priceLabel: "Precio de venta",
      price: "292.000 €",
      actionPhotos: "Ver las fotos",
      actionVisit: "Concertar una visita o videollamada",
      imageNote: "Imagen ambiental ilustrativa — no es una foto de la vivienda",
      badgeLabels: ["Dormitorios", "Baños", "Superficie construida", "Piscina", "Parada de autobús", "Servicios / centro", "Playa / mar", "Aeropuerto de Alicante"],
      badgeValues: ["3", "3", "109 m²", "Comunitaria", "aprox. 300 m", "aprox. 1 km", "aprox. 6 km", "aprox. 25 km"],
      quickNote: "Venta particular directamente de los propietarios · sin comisión de agencia.",
    },
    about: {
      kicker: "01 · EL LUGAR",
      title: "Sobre Casa La Marina Oasis",
      ownerIntro: "Le damos la bienvenida a la web de Casa La Marina Oasis. Somos Paul y Michaëla y vendemos nuestra casa de forma particular, directamente a sus próximos propietarios. Hemos reunido aquí los datos que podemos confirmar para que pueda valorar con calma si la vivienda se ajusta a lo que busca. La casa forma parte de una comunidad de 44 viviendas con acceso a una piscina comunitaria; el mar está a unos 6 km. Si tiene alguna pregunta o desea visitar la vivienda, póngase en contacto con nosotros directamente. Estaremos encantados de responderle personalmente y concertar una visita o videollamada.",
      intro: "Una villa tipo quad reformada, con jardín y piscina comunitaria, en una comunidad de 44 viviendas en la Costa Blanca.",
      cards: [
        { title: "Reformada · construida en 2010", body: "109 m² de superficie construida, con 3 dormitorios y 3 baños. Uno de los dormitorios tiene baño en suite y acceso directo a una terraza en la azotea." },
        { title: "Jardín y piscina comunitaria", body: "Espacio exterior privado con jardín y dos cobertizos, en una comunidad de 44 viviendas con acceso a una piscina comunitaria." },
        { title: "Mobiliario negociable", body: "El mobiliario se puede adquirir, si se desea, previo acuerdo. La vivienda está lista para entrar a vivir y cuenta con una cocina completa." },
      ],
      note: "Los datos de la vivienda han sido facilitados por los propietarios. La información pendiente está claramente marcada para completar.",
    },
    gallery: {
      kicker: "02 · ECHA UN VISTAZO",
      title: "Fotos de la vivienda",
      intro: "Los espacios marcados con [FOTO: ...] están reservados para imágenes reales de la vivienda. La imagen principal se identifica claramente como ilustrativa hasta que se añada la foto de la casa.",
      filters: ["Todas", "Interior", "Exterior y azotea", "Piscina y alrededores"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "espacios para fotos",
      slotLabel: "Espacio para una foto de la vivienda",
      slotPending: "Pendiente de subir la foto",
      later: "Pendiente de añadir",
      emptyTitle: "Aún no hay fotos de la vivienda",
      emptyBody: "Este espacio seguirá siendo un marcador de posición hasta que se suba una foto real de la vivienda.",
      close: "Cerrar",
      photoNames: [
        "[FOTO: Foto principal/jardín delantero con buganvilla rosa y mesa de exterior — 1000095964_2.jpg]", "[FOTO: Porche elevado y cubierto con cortinas de lino — 1000101986.png]", "[FOTO: Rincón de estar resguardado en el jardín — 1000095962_2.jpg]", "[FOTO: Jardín lateral con toldo de sombra y cobertizo — 1000101984.png]", "[FOTO: Baño con mampara de ducha de cristal — 1000096690.jpg]", "[FOTO: Escalera de mármol — 1000096702.jpg]", "[FOTO: Comedor con lámpara colgante]", "[FOTO: Segundo baño]", "[FOTO: Dormitorio de invitados]", "[FOTO: Atardecer desde la terraza de la azotea]", "[FOTO: Salón y cocina]", "[FOTO: Dormitorios, incluido el dormitorio con baño en suite y terraza privada en la azotea]", "[FOTO: Solárium de día]", "[FOTO: Dos cobertizos]", "[FOTO: Fachada de la casa y vista de la calle]", "[FOTO: Piscina comunitaria]",
      ],
      photoAltSuffix: "[FOTO: pendiente de subir]",
    },
    specs: {
      kicker: "03 · CLARIDAD Y TRANSPARENCIA",
      title: "Características y transparencia",
      intro: "Se han incluido las características confirmadas de la vivienda. Los gastos y detalles técnicos desconocidos siguen marcados como [POR COMPLETAR: ...].",
      homeTitle: "La vivienda",
      costsTitle: "Gastos anuales",
      docsTitle: "Documentos legales",
      addressLabel: "Ubicación",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Comunidad",
      communityValue: "44 viviendas · acceso a una piscina comunitaria",
      rows: [
        ["Tipo de vivienda", "Villa tipo quad reformada"],
        ["Año de construcción", "2010"],
        ["Superficie construida", "109 m²"],
        ["Referencia catastral", "Urbano / Residencial · Sector 4, Parcela 119"],
        ["Distribución", "3 dormitorios · 3 baños · 1 dormitorio con baño en suite"],
        ["Terraza en la azotea junto al dormitorio", "Acceso directo desde el dormitorio con baño en suite"],
        ["Solárium / terraza en la azotea", "Sí"],
        ["Espacio exterior", "Jardín y 2 cobertizos"],
        ["Mobiliario", "Posibilidad de adquirirlo previo acuerdo"],
        ["Detalles concretos de la reforma", "[POR COMPLETAR: trabajos de reforma realizados]"],
        ["Aire acondicionado", "3 unidades para frío y calor"],
        ["Persianas", "En todas las ventanas"],
        ["Ventiladores de techo", "Salón: 1; 2 dormitorios: 1 en cada uno"],
        ["Equipamiento de cocina", "Frigorífico-congelador, lavavajillas, lavadora, placa de inducción, horno y campana extractora"],
        ["Estado de la vivienda", "Lista para entrar a vivir"],
      ],
      costRows: [["IBI (impuesto sobre bienes inmuebles)", "[POR COMPLETAR: importe anual del IBI]"], ["Basura (tasa de recogida de residuos)", "[POR COMPLETAR: importe anual de Basura]"], ["Comunidad / cuota comunitaria", "[POR COMPLETAR: cuota anual de comunidad]" ]],
      documents: ["Escritura", "Nota Simple", "Licencia de Ocupación", "Certificado energético / CEE"],
      documentState: "Según los propietarios, están disponibles",
      note: "Los gastos anuales y los detalles de la reforma todavía deben ser completados por los propietarios.",
    },
    location: {
      kicker: "04 · LA MARINA",
      title: "Ubicación y alrededores",
      intro: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia). El mapa muestra únicamente la calle y sus alrededores; no indica el número de la vivienda.",
      mapTitle: "Mapa de Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio — sin número de vivienda",
      mapBadge: "La Marina Oasis · San Fulgencio",
      mapButton: "Abrir en Google Maps",
      mapLinkLabel: "Ver Calle Winston Churchill en Google Maps",
      travelTitle: "Distancias en los alrededores",
      travel: [["Parada de autobús", "aprox. 300 m"], ["Servicios y centro", "aprox. 1 km"], ["Centro médico", "aprox. 2 km"], ["Médico de familia", "aprox. 5 km"], ["Playa / mar", "aprox. 6 km"], ["Campo de golf y hospital", "aprox. 10 km"], ["Aeropuerto de Alicante", "aprox. 25 km"]],
      travelNote: "Las distancias son aproximadas, según la información facilitada por los propietarios.",
      areaTitle: "Un barrio para disfrutar",
      areaBody: "La Marina está en la Costa Blanca, con la playa, la naturaleza y los servicios cotidianos a mano.",
    },
    contact: {
      kicker: "05 · CONTACTO DIRECTO CON LOS PROPIETARIOS",
      title: "Concertar una visita",
      intro: "Pregunte directamente a los propietarios o concierte una visita o videollamada. ¿Prefiere otro idioma? Elija NL, EN, DE o ES a continuación.",
      formTitle: "Enviar un mensaje a los propietarios",
      name: "Nombre", email: "Correo electrónico", phone: "Teléfono", language: "Idioma", date: "Fecha preferida para una visita o videollamada", message: "Mensaje",
      chooseDate: "Elija una fecha y una hora",
      send: "Preparar mensaje",
      required: "Campo obligatorio",
      emailHelp: "Su dirección de correo electrónico, para que los propietarios puedan responderle.",
      formReady: "Este sitio web no guarda los datos del formulario. La aplicación de correo solo enviará el mensaje si pulsa Enviar.",
      emailSetup: "Faltan los datos de contacto: [POR COMPLETAR: correo electrónico de los propietarios].",
      privacyNotice: "Si envía el borrador del correo, compartirá con los propietarios los datos que haya introducido.",
      mailSubject: "Solicitud de visita — villa en La Marina",
      mailLabels: { name: "Nombre", email: "Correo electrónico", phone: "Teléfono", language: "Idioma", date: "Fecha preferida", message: "Mensaje" },
      directTitle: "¿Prefiere contactar directamente?",
      whatsapp: "Contactar por WhatsApp",
      emailButton: "Enviar un correo electrónico",
      emailPending: "[POR COMPLETAR: correo electrónico de los propietarios]",
      whatsappPending: "[POR COMPLETAR: número de WhatsApp con prefijo internacional]",
      ownerDirect: "Venta particular · directamente de Paul y Michaëla · sin comisión de agencia",
      formSuccess: "Se abrirá el borrador del correo. Revíselo y envíelo desde su aplicación de correo.",
      formMissing: "Introduzca su nombre, una dirección de correo electrónico válida y un mensaje.",
      formNotReady: "Los datos de contacto de los propietarios aún no están configurados. Sus datos no se han enviado ni guardado.",
      buttonNotReady: "Los propietarios aún tienen que configurar este canal de contacto.",
    },
    footer: {
      line: "Villa tipo quad reformada · La Marina Oasis · San Fulgencio",
      private: "Venta particular directamente de Paul y Michaëla · sin comisión de agencia",
      imageNote: "La imagen ambiental es ilustrativa; próximamente se añadirán fotos de la vivienda.",
      top: "Volver arriba",
    },
    dateLocale: "es-ES",
    unknown: "Pendiente de confirmar",
  },
};

const navIds = ["woning", "fotos", "specificaties", "omgeving", "contact"];
const propertyImageUrl = "https://www.google.com/maps?q=Calle%20Winston%20Churchill%2C%20Urbanizaci%C3%B3n%20La%20Marina%20Oasis%2C%2003177%20San%20Fulgencio%2C%20Alicante%2C%20Valencia";
const embedMapUrl = "https://maps.google.com/maps?q=Calle%20Winston%20Churchill%2C%20Urbanizaci%C3%B3n%20La%20Marina%20Oasis%2C%2003177%20San%20Fulgencio%2C%20Alicante%2C%20Valencia&t=&z=15&output=embed";

let currentLang = localStorage.getItem("lamarina-language");
if (!copy[currentLang]) currentLang = "nl";
let currentFilter = "all";
const app = document.querySelector("#app");

const icon = (name, size = 20) => {
  const shapes = {
    house: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/><path d="M8 21v-7h8v7"/>',
    bed: '<path d="M3 18v-8a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v7"/><path d="M3 14h18v4M3 18v3m18-3v3M13 14V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/>',
    bath: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0v1m-7 6h18M8 20v2m8-2v2"/>',
    area: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    pool: '<path d="M2 16c1.5 0 1.5 1.5 3 1.5S6.5 16 8 16s1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5"/><path d="M5 13V5a2 2 0 0 1 4 0v8m6 0V5a2 2 0 0 1 4 0v8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07 7.07-1.42-1.42M6.35 6.35 4.93 4.93m14.14 0-1.42 1.42M6.35 17.65l-1.42 1.42"/>',
    plane: '<path d="m2 16 8-2 3 7 2-1-1-7 5-2c2-1 3-3 2-4s-3-1-5 1l-4 3-5-5-2 1 4 6-7 2z"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    sunSmall: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.1 7.1-1.4-1.4M6.3 6.3 4.9 4.9m14.2 0-1.4 1.4m-11.4 11.4-1.4 1.4"/>',
    camera: '<path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4z"/><circle cx="12" cy="13" r="3.4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] || shapes.house}</svg>`;
};

function navMarkup(t) {
  return navIds.map((id, index) => `<a href="#${id}" class="nav-link">${t.nav[index]}</a>`).join("");
}

function badgeMarkup(t) {
  const icons = ["bed", "bath", "area", "pool", "pin", "pin", "sun", "plane"];
  return t.hero.badgeLabels.map((label, i) => `<div class="fact-badge"><span class="fact-icon">${icon(icons[i], 18)}</span><span class="fact-copy"><span class="fact-label">${label}</span><strong>${t.hero.badgeValues[i]}</strong></span></div>`).join("");
}

function featureCards(t) {
  const icons = ["sunSmall", "pool", "pin"];
  return t.about.cards.map((card, i) => `<article class="feature-card"><span class="feature-icon">${icon(icons[i], 22)}</span><span class="card-index">0${i + 1}</span><h3>${card.title}</h3><p>${card.body}</p></article>`).join("");
}

function photoData(t) {
  const categories = ["outdoor", "outdoor", "outdoor", "outdoor", "inside", "inside", "inside", "inside", "inside", "outdoor", "inside", "inside", "outdoor", "outdoor", "outdoor", "pool"];
  return t.gallery.photoNames.map((label, i) => ({
    label,
    category: categories[i],
    later: true,
  }));
}

function photoCards(t, filter = "all") {
  return photoData(t).map((item, i) => ({ ...item, i })).filter((item) => filter === "all" || item.category === filter).map((item) => `
    <button class="photo-card photo-card--${item.i % 5}" type="button" data-photo-index="${item.i}" aria-label="${item.label} — ${item.later ? t.gallery.later : t.gallery.slotPending}">
      <span class="photo-art" aria-hidden="true"><span class="art-orb"></span><span class="art-hill art-hill--back"></span><span class="art-hill art-hill--front"></span><span class="photo-mark">${icon("camera", 26)}</span></span>
      <span class="photo-caption"><span class="photo-name">${item.label}</span><span class="photo-status">${item.later ? t.gallery.later : t.gallery.slotPending}</span></span>
    </button>`).join("");
}

function specRows(rows) {
  return rows.map(([label, value]) => `<div class="spec-row"><dt>${label}</dt><dd>${value}</dd></div>`).join("");
}

function contactLinks(t) {
  const emailReady = Boolean(OWNER_CONTACT.email.trim());
  const whatsappReady = Boolean(OWNER_CONTACT.whatsapp.trim());
  const mailHref = emailReady ? `mailto:${OWNER_CONTACT.email}` : "#contact-form";
  const waDigits = OWNER_CONTACT.whatsapp.replace(/\D/g, "");
  const waHref = whatsappReady ? `https://wa.me/${waDigits}` : "#contact-form";
  return `<a class="direct-link ${emailReady ? "" : "is-pending"}" href="${mailHref}" ${emailReady ? "" : "data-contact-pending"} ${emailReady ? "" : 'aria-disabled="true"'}><span class="direct-icon">${icon("email", 20)}</span><span><strong>${t.contact.emailButton}</strong><small>${emailReady ? OWNER_CONTACT.email : t.contact.emailPending}</small></span>${icon("arrow", 17)}</a>
    <a class="direct-link ${whatsappReady ? "direct-link--whatsapp" : "is-pending"}" href="${waHref}" ${whatsappReady ? 'target="_blank" rel="noreferrer"' : "data-contact-pending aria-disabled=\"true\""}><span class="direct-icon">${icon("chat", 20)}</span><span><strong>${t.contact.whatsapp}</strong><small>${whatsappReady ? `+${waDigits}` : t.contact.whatsappPending}</small></span>${icon("arrow", 17)}</a>`;
}

function render() {
  const t = copy[currentLang];
  const photoCount = photoData(t).filter((item) => currentFilter === "all" || item.category === currentFilter).length;
  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", t.pageDescription);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", t.pageTitle);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", t.pageDescription);
  document.querySelector(".skip-link").textContent = t.skip;

  app.innerHTML = `
    <header class="site-header">
      <div class="nav-shell">
        <a class="brand" href="#top" aria-label="Casa La Marina Oasis — ${t.brandTag}"><span class="brand-mark" aria-hidden="true">${icon("house", 18)}</span><span class="brand-copy"><strong>Casa La Marina</strong><small>${t.brandTag}</small></span></a>
        <button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-label="${t.menuOpen}">${icon("menu", 22)}</button>
        <nav class="main-nav" aria-label="${t.navLabel}">${navMarkup(t)}</nav>
        <div class="language-switch" role="group" aria-label="${t.languageSwitch}">${["nl", "en", "de", "es"].map((l) => `<button type="button" data-language="${l}" lang="${l}" aria-pressed="${currentLang === l}">${l.toUpperCase()}</button>`).join("")}</div>
      </div>
    </header>

    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-title" style="--hero-image: url('${HERO_IMAGE}')">
        <div class="hero-overlay"></div>
        <div class="hero-inner container">
          <div class="hero-copy">
            <p class="eyebrow hero-eyebrow"><span class="eyebrow-dot"></span>${t.hero.eyebrow}</p>
            <h1 id="hero-title">${t.hero.title}</h1>
            <p class="hero-description">${t.hero.body}</p>
            <div class="private-pill"><span class="private-check">${icon("check", 15)}</span><span>${t.hero.direct}</span></div>
            <div class="hero-price-row"><div><span class="price-label">${t.hero.priceLabel}</span><strong class="price">${t.hero.price}</strong></div><span class="no-fees">${t.hero.noFees}</span></div>
            <div class="hero-actions"><a class="button button-light" href="#fotos">${t.hero.actionPhotos}<span>${icon("arrow", 16)}</span></a><a class="button button-outline" href="#contact">${t.hero.actionVisit}</a></div>
          </div>
          <div class="hero-caption"><span class="caption-mark">i</span>${t.hero.imageNote}</div>
          <span class="hero-location">${icon("pin", 15)} ${t.hero.location}</span>
        </div>
      </section>

      <section class="facts-strip" aria-label="${t.hero.quickNote}"><div class="facts-grid container">${badgeMarkup(t)}</div><p class="facts-note">${t.hero.quickNote}</p></section>

      <section class="section section-about container" id="woning">
        <div class="section-heading"><p class="eyebrow">${t.about.kicker}</p><h2>${t.about.title}</h2><p class="section-intro owner-intro">${t.about.ownerIntro}</p><p class="section-intro">${t.about.intro}</p></div>
        <div class="feature-grid">${featureCards(t)}</div>
        <p class="source-note">${t.about.note}</p>
      </section>

      <section class="gallery-section" id="fotos">
        <div class="container">
          <div class="section-heading section-heading--wide"><p class="eyebrow">${t.gallery.kicker}</p><h2>${t.gallery.title}</h2><p class="section-intro">${t.gallery.intro}</p></div>
          <div class="gallery-toolbar"><div class="gallery-filters" role="group" aria-label="${t.gallery.title}">${t.gallery.filters.map((label, i) => `<button class="filter-button ${currentFilter === ["all", "inside", "outdoor", "pool"][i] ? "active" : ""}" data-filter="${["all", "inside", "outdoor", "pool"][i]} type="button" aria-pressed="${currentFilter === ["all", "inside", "outdoor", "pool"][i]}">${label}</button>`).join("")}</div><span class="gallery-count">${photoCount} ${t.gallery.slotCount}</span></div>
          <div class="gallery-grid">${photoCards(t, currentFilter)}</div>
          <p class="gallery-footnote"><span>${icon("camera", 17)}</span>${t.gallery.intro}</p>
        </div>
      </section>

      <section class="section specs-section container" id="specificaties">
        <div class="section-heading section-heading--wide"><p class="eyebrow">${t.specs.kicker}</p><h2>${t.specs.title}</h2><p class="section-intro">${t.specs.intro}</p></div>
        <div class="specs-grid">
          <article class="spec-panel spec-panel--home"><div class="panel-heading"><span class="panel-icon">${icon("house", 21)}</span><h3>${t.specs.homeTitle}</h3></div>
            <dl class="spec-list">${specRows(t.specs.rows)}
              <div class="spec-row"><dt>${t.specs.addressLabel}</dt><dd>${t.specs.addressValue}</dd></div>
              <div class="spec-row"><dt>${t.specs.communityLabel}</dt><dd>${t.specs.communityValue}</dd></div>
            </dl>
          </article>
          <div class="spec-panel-stack">
            <article class="spec-panel"><div class="panel-heading"><span class="panel-icon">${icon("area", 21)}</span><h3>${t.specs.costsTitle}</h3></div><dl class="spec-list spec-list--compact">${specRows(t.specs.costRows)}</dl></article>
            <article class="spec-panel"><div class="panel-heading"><span class="panel-icon">${icon("check", 21)}</span><h3>${t.specs.docsTitle}</h3></div><ul class="document-list">${t.specs.documents.map((label) => `<li><span class="document-check">${icon("check", 14)}</span><span>${label}</span><span class="document-state">${t.specs.documentState}</span></li>`).join("")}</ul></article>
          </div>
        </div>
        <p class="transparency-note"><span class="note-icon">i</span>${t.specs.note}</p>
      </section>

      <section class="location-section" id="omgeving">
        <div class="container location-layout">
          <div class="location-copy"><p class="eyebrow">${t.location.kicker}</p><h2>${t.location.title}</h2><p class="section-intro">${t.location.intro}</p>
            <div class="area-callout"><span class="area-icon">${icon("sunSmall", 22)}</span><div><h3>${t.location.areaTitle}</h3><p>${t.location.areaBody}</p></div></div>
            <h3 class="travel-heading">${t.location.travelTitle}</h3><dl class="travel-list">${t.location.travel.map(([label, value], i) => `<div class="travel-row"><dt><span class="travel-number">0${i + 1}</span>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
            <p class="travel-note">${t.location.travelNote}</p>
          </div>
          <div class="map-card"><div class="map-frame"><iframe src="${embedMapUrl}" title="${t.location.mapTitle}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="map-badge">${icon("pin", 16)} ${t.location.mapBadge}</div></div><a class="map-external" href="${propertyImageUrl}" target="_blank" rel="noreferrer">${t.location.mapButton}<span>${icon("arrow", 16)}</span></a></div>
        </div>
      </section>

      <section class="contact-section container" id="contact">
        <div class="contact-heading"><p class="eyebrow">${t.contact.kicker}</p><h2>${t.contact.title}</h2><p>${t.contact.intro}</p><div class="owner-trust">${icon("check", 17)} ${t.contact.ownerDirect}</div></div>
        <div class="contact-layout">
          <form class="contact-form" id="contact-form" novalidate>
            <h3>${t.contact.formTitle}</h3>
            <div class="form-grid">
              <label class="form-field"><span>${t.contact.name} <em>*</em></span><input name="name" autocomplete="name" required placeholder="${t.contact.name}" /></label>
              <label class="form-field"><span>${t.contact.email} <em>*</em></span><input type="email" name="email" autocomplete="email" required placeholder="name@example.com" /><small>${t.contact.emailHelp}</small></label>
              <label class="form-field"><span>${t.contact.phone}</span><input type="tel" name="phone" autocomplete="tel" placeholder="+34 …" /></label>
              <label class="form-field"><span>${t.contact.language}</span><select name="language"><option value="nl" ${currentLang === "nl" ? "selected" : ""}>Nederlands (NL)</option><option value="en" ${currentLang === "en" ? "selected" : ""}>English (EN)</option><option value="de" ${currentLang === "de" ? "selected" : ""}>Deutsch (DE)</option><option value="es" ${currentLang === "es" ? "selected" : ""}>Español (ES)</option></select></label>
              <label class="form-field form-field--full"><span>${t.contact.date}</span><input type="datetime-local" name="date" /></label>
              <label class="form-field form-field--full"><span>${t.contact.message} <em>*</em></span><textarea name="message" rows="4" required placeholder="${t.contact.message}"></textarea></label>
            </div>
            <button class="button button-dark form-submit" type="submit">${t.contact.send}<span>${icon("arrow", 16)}</span></button>
            <p class="form-setup-note">${OWNER_CONTACT.email.trim() ? t.contact.formReady : t.contact.emailSetup}</p>
            <p class="form-status" aria-live="polite" role="status"></p>
          </form>
          <aside class="direct-contact"><p class="eyebrow">${t.contact.directTitle}</p><div class="direct-links">${contactLinks(t)}</div><div class="contact-privacy"><span>${icon("check", 16)}</span><p>${t.contact.privacyNotice}</p></div></aside>
        </div>
      </section>
    </main>

    <footer class="site-footer"><div class="container footer-inner"><div><a class="footer-brand" href="#top">Casa La Marina Oasis</a><p>${t.footer.line}</p><p class="footer-private">${t.footer.private}</p></div><div class="footer-right"><p>${t.footer.imageNote}</p><a href="#top">${t.footer.top} ↑</a></div></div></footer>

    <dialog class="lightbox" id="photo-dialog" aria-labelledby="lightbox-title"><button class="lightbox-close" type="button" aria-label="${t.gallery.close}">${icon("check", 18)}</button><div class="lightbox-art">${icon("camera", 34)}</div><p class="eyebrow">${t.gallery.slotLabel}</p><h2 id="lightbox-title"></h2><p>${t.gallery.emptyBody}</p><span class="lightbox-pending">${t.gallery.slotPending}</span></dialog>`;

  bindInteractions(t);
}

function bindInteractions(t) {
  app.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => {
    currentLang = button.dataset.language;
    localStorage.setItem("lamarina-language", currentLang);
    render();
  }));

  const menuButton = app.querySelector(".mobile-menu-toggle");
  const nav = app.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? t.menuOpen : t.menuClose);
    nav.classList.toggle("is-open", !open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", t.menuOpen);
  }));

  const filterButtons = app.querySelectorAll(".filter-button");
  filterButtons.forEach((button) => button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    app.querySelector(".gallery-grid").innerHTML = photoCards(t, currentFilter);
    bindPhotoCards(t);
  }));
  bindPhotoCards(t);

  const dialog = app.querySelector("#photo-dialog");
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const form = app.querySelector("#contact-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const status = form.querySelector(".form-status");
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      status.textContent = t.contact.formMissing;
      status.classList.add("is-error");
      return;
    }
    if (!OWNER_CONTACT.email.trim()) {
      status.textContent = t.contact.formNotReady;
      status.classList.add("is-error");
      return;
    }
    const date = String(formData.get("date") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const languageCode = String(formData.get("language") || currentLang);
    const emailCopy = copy[languageCode].contact;
    const subject = encodeURIComponent(`${emailCopy.mailSubject} (${languageCode.toUpperCase()})`);
    const labels = emailCopy.mailLabels;
    const body = encodeURIComponent(`${labels.name}: ${name}\n${labels.email}: ${email}\n${labels.phone}: ${phone || "—"}\n${labels.language}: ${languageCode.toUpperCase()}\n${labels.date}: ${date || "—"}\n\n${labels.message}:\n${message}`);
    status.textContent = t.contact.formSuccess;
    status.classList.remove("is-error");
    window.location.href = `mailto:${OWNER_CONTACT.email}?subject=${subject}&body=${body}`;
  });

  app.querySelectorAll("[data-contact-pending]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    const note = app.querySelector(".form-status");
    note.textContent = t.contact.formNotReady;
    note.classList.add("is-error");
    app.querySelector("#contact-form").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
}

function bindPhotoCards(t) {
  const dialog = app.querySelector("#photo-dialog");
  app.querySelectorAll("[data-photo-index]").forEach((button) => button.addEventListener("click", () => {
    const item = photoData(t)[Number(button.dataset.photoIndex)];
    dialog.querySelector("#lightbox-title").textContent = item.label;
    dialog.showModal();
  }));
}

render();
