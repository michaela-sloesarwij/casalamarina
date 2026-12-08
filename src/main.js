import "./styles.css";

const HERO_IMAGE = "/images/hero-illustration.webp";

// Add owner contact details here before launch. WhatsApp format: international digits only, e.g. 34600111222.
const OWNER_CONTACT = {
  email: "",
  whatsapp: "",
};

const copy = {
  nl: {
    pageTitle: "Quadvilla te koop in La Marina | Casa La Marina",
    pageDescription: "Instapklare quadvilla te koop in La Marina, San Fulgencio. 109 m² bebouwd, ca. 170 m² perceel, 3 slaapkamers en gemeenschappelijk zwembad. €292.000.",
    skip: "Direct naar de inhoud",
    navLabel: "Hoofdnavigatie",
    languageSwitch: "Taal kiezen",
    menuOpen: "Menu openen",
    menuClose: "Menu sluiten",
    brandTag: "Particuliere verkoop · eigenaar",
    nav: ["Over de woning", "Foto's", "Specificaties", "Omgeving", "Contact"],
    hero: {
      eyebrow: "TE KOOP · LA MARINA, ALICANTE",
      title: "Quadvilla te koop in La Marina, San Fulgencio",
      body: "Instapklare quadvilla in La Marina Oasis, San Fulgencio, met 109 m² bebouwde oppervlakte en een geschat perceel van 170 m². De woning is niet gerenoveerd en kan naar eigen smaak worden aangepast.",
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
      ownerIntro: "Welkom op de website van Casa La Marina Oasis. Wij verkopen ons huis zelf, rechtstreeks aan de volgende eigenaar. We hebben de gegevens die we kunnen bevestigen hier overzichtelijk verzameld, zodat u rustig kunt bekijken of de woning bij u past. Het huis ligt in een community van 44 woningen met toegang tot een gemeenschappelijk zwembad; de zee ligt op ongeveer 6 km. Heeft u vragen of wilt u de woning bekijken? Contactgegevens worden toegevoegd zodra die beschikbaar zijn; daarna kunt u een bezichtiging of videocall aanvragen.",
      intro: "Een instapklare quadvilla uit 2010 in Residencial Bungavillas Sol, in La Marina Oasis. De woning is niet gerenoveerd en kan naar eigen wens worden aangepast. Voorzieningen zijn airco, een tuin, twee schuurtjes en zonnepanelen op het solarium. Bewoners hebben toegang tot het gemeenschappelijke zwembad.",
      cards: [{"title": "Bouwjaar 2010 · instapklaar","body": "109 m² bebouwde oppervlakte, aparte keuken en lichte woonkamer, 3 slaapkamers en 3 badkamers. Eén slaapkamer heeft een ensuite badkamer en toegang tot een dakterras. De woning is niet gerenoveerd en kan naar eigen wens worden aangepast."},{"title": "Terrassen en solarium","body": "Twee terrassen op de begane grond: een tuin met overdekte veranda en een patio naast de keuken. De bovenste slaapkamer heeft een balkon; het solarium biedt volgens de eigenaar de hele dag zon, privacy en vrij uitzicht."},{"title": "Eigen tuin, bewonerszwembad","body": "Een geschat perceel van 170 m² met tuin en twee schuurtjes, zonnepanelen op het solarium en toegang tot het gemeenschappelijke bewonerszwembad."}],
      note: "De woninginformatie is door de eigenaar aangeleverd. Jaarbedragen voor IBI, Basura en communitykosten zijn nog niet vermeld.",
    },
    gallery: {
      kicker: "02 · EEN KIJKJE BINNEN",
      title: "Foto's van de woning",
      intro: "Hieronder staan zeven geselecteerde foto’s van de woning. De hero-afbeelding blijft duidelijk als sfeerbeeld aangeduid, omdat er nog geen volledige foto van de gevel beschikbaar is.",
      filters: ["Alles","Binnen","Buiten"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "fotovakken",
      slotLabel: "Fotovak voor de woning",
      slotPending: "Foto nog uploaden",
      later: "Nog toe te voegen",
      emptyTitle: "Nog geen woningfoto beschikbaar",
      emptyBody: "Dit vak blijft een placeholder totdat het echte woningbeeld is geüpload.",
      close: "Sluiten",
      photoNames: ["Tuin en terras — overzicht","Overdekte veranda en toegang","Terras met eettafel en zitplek","Kamer met blauwgroene zitbank","Badkamer met gebogen douchecabine","Badkamer met hoekdouche","Tuin met bougainvillea en zitplek"],
      photoAltSuffix: "[FOTO: nog uploaden]",
      photoCount: "foto's",
      categoryLabels: {"inside": "Binnen","outdoor": "Buiten"},
      photoHeading: "Woningfoto",
      footnote: "De hero-afbeelding blijft illustratief; in de aangeleverde selectie ontbreekt een duidelijk overzicht van de volledige gevel.",
    },
    specs: {
      kicker: "03 · HELDER EN TRANSPARANT",
      title: "Specificaties & transparantie",
      intro: "De informatie hieronder is gebaseerd op gegevens van de eigenaar en documenten. Bedragen voor IBI, Basura en communitykosten zijn nog niet aangeleverd.",
      homeTitle: "De woning",
      costsTitle: "Vaste lasten",
      docsTitle: "Juridische documenten",
      addressLabel: "Ligging",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Community",
      communityValue: "Residencial Bungavillas Sol · 44 woningen · groot gemeenschappelijk bewonerszwembad",
      rows: [["Woningtype","Quadvilla"],["Bouwjaar","2010"],["Bebouwde oppervlakte","109 m²"],["Perceeloppervlakte (geschat)","170 m²"],["Kadastrale registratie","Urbano / Residencial · Sector 4, Parcela 119"],["Indeling","3 slaapkamers · 3 badkamers · 1 ensuite slaapkamer · aparte keuken · woonkamer"],["Terrassen begane grond","Overdekte veranda en patio naast de keuken"],["Balkon","Aansluitend aan de bovenste slaapkamer"],["Dakterras bij slaapkamer","Direct bereikbaar vanuit de ensuite slaapkamer"],["Solarium / dakterras","Hele dag zon, privacy en vrij uitzicht (volgens de eigenaar)"],["Buitenruimte","Geschat perceel 170 m² met tuin en 2 schuurtjes; zonnepanelen op solarium; toegang tot gemeenschappelijk bewonerszwembad"],["Staat","Uitstekend onderhouden en instapklaar, volgens de eigenaar"],["Meubels","Eventueel ter overname in overleg"],["Renovatie en extra voorzieningen","Geen renovatie aan het huis zelf. Instapklaar en naar eigen wens aan te passen. Extra voorzieningen: airco, tuin, 2 schuurtjes en zonnepanelen op het solarium."],["Airconditioning","3 units voor verwarmen en koelen"],["Rolluiken","Alle ramen hebben rolluiken"],["Plafondventilatoren","Woonkamer: 1; 2 slaapkamers: elk 1"],["Keukenapparatuur","Koel-vriescombinatie, vaatwasser, wasmachine, inductiekookplaat, oven en afzuigkap"]],
      costRows: [["SUMA (2025)","€ 471,42"],["IBI (onroerendezaakbelasting)", "Nog niet vermeld"], ["Basura (afvalheffing)", "Nog niet vermeld"], ["Comunidad / VvE", "Nog niet vermeld"]],

      documents: ["Escritura (eigendomsakte)", "Nota Simple", "Licencia de Ocupación", "Energielabel / CEE — klasse E, vermeld in de Nota Simple"],
      documentState: "Volgens de eigenaar aanwezig",
      note: "De bedragen voor IBI, Basura en communitykosten zijn nog niet vermeld.",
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
      areaBody: "Cafés, bars, apotheken en drie grote supermarkten (Lidl, Aldi en Mercadona) liggen volgens de verkoopinformatie op loopafstand.",
      travelTimeTitle: "Reistijden uit de verkoopinformatie",
      travelTimes: [["Stranden en La Marina Resort","ca. 10 min"],["Torrevieja","ca. 20 min"],["Luchthaven Alicante","ca. 25–30 min"]],
      travelTimeNote: "Reistijden zoals opgegeven in het aangeleverde document; de vervoerswijze is niet vermeld.",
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
      emailSetup: "Het contactformulier wordt actief zodra het e-mailadres van de eigenaar is toegevoegd.",
      privacyNotice: "Als u het e-mailconcept zelf verzendt, deelt u de ingevulde gegevens met de eigenaar.",
      mailSubject: "Bezichtigingsverzoek — quadwoning in La Marina",
      mailLabels: { name: "Naam", email: "E-mail", phone: "Telefoon", language: "Taal", date: "Gewenste datum", message: "Bericht" },
      directTitle: "Liever direct contact?",
      whatsapp: "Contact via WhatsApp",
      emailButton: "Stuur een e-mail",
      emailPending: "Nog niet beschikbaar",
      whatsappPending: "Nog niet beschikbaar",
      ownerDirect: "Particuliere verkoop · rechtstreeks van Paul en Michaëla · zonder makelaarskosten",
      formSuccess: "Uw e-mailconcept wordt geopend. Controleer het bericht en verzend het vanuit uw e-mailapp.",
      formMissing: "Vul uw naam, een geldig e-mailadres en een bericht in.",
      formNotReady: "De contactgegevens van de eigenaar zijn nog niet ingesteld. Uw gegevens zijn niet verzonden of opgeslagen.",
      buttonNotReady: "Dit contactkanaal wordt door de eigenaar ingesteld.",
    },
    footer: {
      line: "Instapklare quadvilla · La Marina Oasis · San Fulgencio",
      private: "Particuliere verkoop rechtstreeks van de eigenaar · geen makelaarskosten",
      imageNote: "Sfeerbeeld is illustratief; woningfoto's volgen.",
      top: "Terug naar boven",
    },
    dateLocale: "nl-NL",
    unknown: "Nog in te vullen",
  },
  en: {
    pageTitle: "Quad Villa for Sale in La Marina | Casa La Marina",
    pageDescription: "Move-in-ready quad villa in La Marina, San Fulgencio. 109 m² built, approx. 170 m² plot, 3 bedrooms and communal pool. €292,000.",
    skip: "Skip to content",
    navLabel: "Main navigation",
    languageSwitch: "Choose language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    brandTag: "Private sale · direct from owner",
    nav: ["The property", "Photos", "Specifications", "Area", "Contact"],
    hero: {
      eyebrow: "FOR SALE · LA MARINA, ALICANTE",
      title: "Quad villa for sale in La Marina, San Fulgencio",
      body: "Move-in-ready quad villa in La Marina Oasis, San Fulgencio, with 109 m² of built area and an estimated 170 m² plot. The house itself has not been renovated and can be adapted to your taste.",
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
      ownerIntro: "Welcome to Casa La Marina Oasis. We are selling our home privately, directly to its next owner. We have gathered the details we can confirm here, so you can take your time deciding whether the property might suit you. The house is part of a community of 44 homes with access to a communal pool, and the sea is about 6 km away. Our contact details will be added here when available; you can then request a viewing or video call.",
      intro: "A move-in-ready quad villa built in 2010 in Residencial Bungavillas Sol, La Marina Oasis. The house itself has not been renovated and can be adapted to your taste. Features include air conditioning, a garden, two sheds and solar panels on the rooftop solarium. Residents can use the communal pool.",
      cards: [{"title": "Built in 2010 · move-in ready","body": "109 m² of built area, a separate kitchen and bright living room, 3 bedrooms and 3 bathrooms. One bedroom has an ensuite bathroom and access to a rooftop terrace. The house itself has not been renovated and can be adapted to your taste."},{"title": "Terraces and rooftop solarium","body": "Two ground-floor terraces: a garden with a covered veranda and a patio beside the kitchen. The upper bedroom has a balcony; the owner describes the rooftop solarium as sunny throughout the day, private and open to the views."},{"title": "Private garden, residents’ pool","body": "An estimated 170 m² plot with a garden and two sheds, solar panels on the rooftop solarium, and access to the communal residents’ pool."}],
      note: "Property information was supplied by the owner. Annual IBI, Basura and community-fee amounts have not yet been provided.",
    },
    gallery: {
      kicker: "02 · TAKE A LOOK AROUND",
      title: "Photos of the property",
      intro: "Seven selected property photos are shown below. The hero illustration remains clearly labelled because a full-façade photo is not yet available.",
      filters: ["All","Inside","Outside"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "photo spaces",
      slotLabel: "Property photo space",
      slotPending: "Photo upload pending",
      later: "To be added",
      emptyTitle: "No property photo yet",
      emptyBody: "This remains a placeholder until the genuine property photo is uploaded.",
      close: "Close",
      photoNames: ["Garden and patio overview","Covered porch and entrance","Terrace seating and dining table","Room with blue-green sofa","Bathroom with curved shower enclosure","Bathroom with corner shower","Bougainvillea and garden seating"],
      photoAltSuffix: "[FOTO: upload pending]",
      photoCount: "photos",
      categoryLabels: {"inside": "Inside","outdoor": "Outside"},
      photoHeading: "Property photo",
      footnote: "The hero image remains illustrative; none of the supplied photos gives a clear overview of the whole façade.",
    },
    specs: {
      kicker: "03 · CLEAR AND TRANSPARENT",
      title: "Specifications & transparency",
      intro: "The details below are based on information from the owner and property documents. Annual IBI, Basura and community-fee amounts have not been provided.",
      homeTitle: "The property",
      costsTitle: "Annual charges",
      docsTitle: "Legal documents",
      addressLabel: "Location",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Community",
      communityValue: "Residencial Bungavillas Sol · 44 homes · large residents-only communal pool",
      rows: [["Property type","Quad villa"],["Year built","2010"],["Built area","109 m²"],["Plot area (estimated)","170 m²"],["Cadastral registration","Urbano / Residencial · Sector 4, Parcela 119"],["Layout","3 bedrooms · 3 bathrooms · 1 ensuite bedroom · separate kitchen · living room"],["Ground-floor terraces","Covered veranda and patio beside the kitchen"],["Balcony","Adjoining the upper bedroom"],["Bedroom rooftop terrace","Direct access from the ensuite bedroom"],["Solarium / rooftop terrace","Sun throughout the day, privacy and open views (as described by the owner)"],["Outdoor space","Estimated 170 m² plot with garden and 2 sheds; solar panels on rooftop solarium; access to communal residents’ pool"],["Condition","Described by the owner as well maintained and move-in ready"],["Furniture","May be available by agreement"],["Renovation and additional features","No renovation work has been done to the house itself. It is move-in ready and can be adapted to your taste. Additional features: air conditioning, a garden, 2 sheds and solar panels on the rooftop solarium."],["Air conditioning","3 units for heating and cooling"],["Window shutters","All windows have shutters"],["Ceiling fans","Living room: 1; 2 bedrooms: 1 each"],["Kitchen appliances","Fridge-freezer, dishwasher, washing machine, induction hob, oven and extractor hood"]],
      costRows: [["SUMA (2025)","€471.42"],["IBI (property tax)", "Not provided"], ["Basura (waste collection tax)", "Not provided"], ["Comunidad / community fee", "Not provided"]],

      documents: ["Escritura (title deed)", "Nota Simple", "Licencia de Ocupación (occupancy licence)", "Energy certificate / CEE — rating E, noted in the Nota Simple"],
      documentState: "Reported as available by the owner",
      note: "Annual IBI, Basura and community-fee amounts have not yet been provided.",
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
      areaBody: "Cafés, bars, pharmacies and three major supermarkets (Lidl, Aldi and Mercadona) are described in the supplied listing as being within walking distance.",
      travelTimeTitle: "Travel times in the supplied listing",
      travelTimes: [["Beaches and La Marina Resort","approx. 10 min"],["Torrevieja","approx. 20 min"],["Alicante Airport","approx. 25–30 min"]],
      travelTimeNote: "Times are as stated in the supplied document; mode of transport was not specified.",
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
      emailSetup: "The contact form will be available once the owner’s email address has been added.",
      privacyNotice: "If you send the email draft yourself, the details you entered will be shared with the owner.",
      mailSubject: "Viewing enquiry — quad house in La Marina",
      mailLabels: { name: "Name", email: "Email", phone: "Phone", language: "Language", date: "Preferred date", message: "Message" },
      directTitle: "Prefer to get in touch directly?",
      whatsapp: "Contact via WhatsApp",
      emailButton: "Send an email",
      emailPending: "Not yet available",
      whatsappPending: "Not yet available",
      ownerDirect: "Private sale · directly from owners Paul and Michaëla · no agency fees",
      formSuccess: "Your email draft is opening. Review it and send it from your email app.",
      formMissing: "Please enter your name, a valid email address and a message.",
      formNotReady: "The owner's contact details have not been set up yet. Your information has not been sent or stored.",
      buttonNotReady: "The owner will set up this contact channel.",
    },
    footer: {
      line: "Move-in-ready quad villa · La Marina Oasis · San Fulgencio",
      private: "Private sale directly from the owner · no agency fees",
      imageNote: "Atmosphere image is illustrative; property photos to follow.",
      top: "Back to top",
    },
    dateLocale: "en-GB",
    unknown: "To be confirmed",
  },
  de: {
    pageTitle: "Quad-Villa zum Verkauf in La Marina | Casa La Marina",
    pageDescription: "Bezugsfertige Quad-Villa zum Verkauf in La Marina, San Fulgencio. 109 m² bebaut, ca. 170 m² Grundstück, 3 Schlafzimmer, Gemeinschaftspool. 292.000 €.",
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    languageSwitch: "Sprache wählen",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    brandTag: "Privatverkauf · direkt vom Eigentümer",
    nav: ["Das Haus", "Fotos", "Eckdaten", "Umgebung", "Kontakt"],
    hero: {
      eyebrow: "ZU VERKAUFEN · LA MARINA, ALICANTE",
      title: "Quad-Villa zum Verkauf in La Marina, San Fulgencio",
      body: "Bezugsfertige Quad-Villa in La Marina Oasis, San Fulgencio, mit 109 m² bebauter Fläche und einem geschätzten Grundstück von 170 m². Das Haus selbst wurde nicht renoviert und lässt sich nach eigenen Wünschen gestalten.",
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
      ownerIntro: "Willkommen auf der Website von Casa La Marina Oasis. Wir verkaufen unser Haus privat und direkt an den nächsten Eigentümer. Wir haben die Angaben, die wir bestätigen können, hier übersichtlich zusammengestellt, damit Sie in Ruhe prüfen können, ob die Immobilie zu Ihnen passt. Das Haus liegt in einer Wohnanlage mit 44 Häusern und Zugang zum Gemeinschaftspool; das Meer ist etwa 6 km entfernt. Unsere Kontaktdaten werden ergänzt, sobald sie verfügbar sind. Danach können Sie eine Besichtigung oder einen Videoanruf anfragen.",
      intro: "Eine bezugsfertige Quad-Villa aus dem Jahr 2010 im Residencial Bungavillas Sol in La Marina Oasis. Das Haus selbst wurde nicht renoviert und kann nach eigenen Wünschen gestaltet werden. Zur Ausstattung gehören Klimaanlage, ein Garten, zwei Schuppen und Solarmodule auf dem Dachsolarium. Bewohner haben Zugang zum Gemeinschaftspool.",
      cards: [{"title": "Baujahr 2010 · bezugsfertig","body": "109 m² bebaute Fläche, separate Küche und helles Wohnzimmer, 3 Schlafzimmer und 3 Badezimmer. Ein Schlafzimmer hat ein eigenes Bad und Zugang zu einer Dachterrasse. Das Haus selbst wurde nicht renoviert und kann nach eigenen Wünschen gestaltet werden."},{"title": "Terrassen und Dachsolarium","body": "Zwei Terrassen im Erdgeschoss: ein Garten mit überdachter Veranda und ein Patio neben der Küche. Das obere Schlafzimmer hat einen Balkon; laut Eigentümer bietet das Dachsolarium den ganzen Tag Sonne, Privatsphäre und freie Aussicht."},{"title": "Eigener Garten, Pool für Bewohner","body": "Ein geschätztes Grundstück von 170 m² mit Garten und zwei Schuppen, Solarmodulen auf dem Dachsolarium sowie Zugang zum Gemeinschaftspool für Bewohner."}],
      note: "Die Angaben zur Immobilie stammen vom Eigentümer. Jahresbeträge für IBI, Basura und Gemeinschaftskosten wurden noch nicht mitgeteilt.",
    },
    gallery: {
      kicker: "02 · EIN BLICK INS HAUS",
      title: "Fotos des Hauses",
      intro: "Unten sehen Sie sieben ausgewählte Fotos der Immobilie. Das Hero-Bild bleibt als Illustration gekennzeichnet, da noch kein Foto der gesamten Fassade vorliegt.",
      filters: ["Alle","Innen","Außen"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "Fotoplätze",
      slotLabel: "Platz für ein Objektfoto",
      slotPending: "Foto-Upload ausstehend",
      later: "Noch zu ergänzen",
      emptyTitle: "Noch kein Objektfoto vorhanden",
      emptyBody: "Dieser Platz bleibt ein Platzhalter, bis das echte Objektfoto hochgeladen ist.",
      close: "Schließen",
      photoNames: ["Garten und Terrasse — Übersicht","Überdachte Veranda und Zugang","Terrassensitzplatz und Esstisch","Zimmer mit blaugrünem Sofa","Badezimmer mit gebogener Duschkabine","Badezimmer mit Eckdusche","Bougainvillea und Sitzplatz im Garten"],
      photoAltSuffix: "[FOTO: Upload ausstehend]",
      photoCount: "Fotos",
      categoryLabels: {"inside": "Innen","outdoor": "Außen"},
      photoHeading: "Objektfoto",
      footnote: "Das Hero-Bild bleibt eine Illustration; keines der gelieferten Fotos zeigt die gesamte Fassade in einer klaren Übersicht.",
    },
    specs: {
      kicker: "03 · KLAR UND TRANSPARENT",
      title: "Eckdaten & Transparenz",
      intro: "Die Angaben unten beruhen auf Informationen des Eigentümers und den Objektunterlagen. Jahresbeträge für IBI, Basura und Gemeinschaftskosten liegen noch nicht vor.",
      homeTitle: "Das Haus",
      costsTitle: "Laufende Kosten",
      docsTitle: "Rechtliche Dokumente",
      addressLabel: "Lage",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Wohnanlage",
      communityValue: "Residencial Bungavillas Sol · 44 Häuser · großer Gemeinschaftspool nur für Bewohner",
      rows: [["Haustyp","Quad-Villa"],["Baujahr","2010"],["Bebaute Fläche","109 m²"],["Grundstücksfläche (geschätzt)","170 m²"],["Katastereintrag","Urbano / Residencial · Sector 4, Parcela 119"],["Raumaufteilung","3 Schlafzimmer · 3 Badezimmer · 1 Ensuite-Schlafzimmer · separate Küche · Wohnzimmer"],["Terrassen im Erdgeschoss","Überdachte Veranda und Patio neben der Küche"],["Balkon","Direkt am oberen Schlafzimmer"],["Dachterrasse am Schlafzimmer","Direkter Zugang vom Schlafzimmer mit Ensuite-Bad"],["Solarium / Dachterrasse","Den ganzen Tag Sonne, Privatsphäre und freie Aussicht (laut Eigentümer)"],["Außenbereich","Geschätzt 170 m² Grundstück mit Garten und 2 Schuppen; Solarmodule auf dem Dachsolarium; Gemeinschaftspool für Bewohner"],["Zustand","Laut Eigentümer sehr gepflegt und bezugsfertig"],["Möbel","Gegebenenfalls nach Absprache zu übernehmen"],["Renovierung und zusätzliche Ausstattung","Das Haus selbst wurde nicht renoviert. Es ist bezugsfertig und kann nach eigenen Wünschen gestaltet werden. Zusätzliche Ausstattung: Klimaanlage, Garten, 2 Schuppen und Solarmodule auf dem Dachsolarium."],["Klimaanlage","3 Geräte zum Heizen und Kühlen"],["Rollläden","An allen Fenstern"],["Deckenventilatoren","Wohnzimmer: 1; 2 Schlafzimmer: je 1"],["Küchenausstattung","Kühl-Gefrierkombination, Geschirrspüler, Waschmaschine, Induktionskochfeld, Backofen und Dunstabzugshaube"]],
      costRows: [["SUMA (2025)","471,42 €"],["IBI (Grundsteuer)", "Nicht angegeben"], ["Basura (Abfallgebühr)", "Nicht angegeben"], ["Comunidad / Gemeinschaftskosten", "Nicht angegeben"]],

      documents: ["Escritura (Eigentumsurkunde)", "Nota Simple", "Licencia de Ocupación (Nutzungsgenehmigung)", "Energieausweis / CEE — Klasse E, in der Nota Simple vermerkt"],
      documentState: "Laut Eigentümer vorhanden",
      note: "Jahresbeträge für IBI, Basura und Gemeinschaftskosten wurden noch nicht mitgeteilt.",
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
      areaBody: "Cafés, Bars, Apotheken und drei große Supermärkte (Lidl, Aldi und Mercadona) sollen laut den Verkaufsunterlagen zu Fuß erreichbar sein.",
      travelTimeTitle: "Fahrzeiten laut Verkaufsunterlagen",
      travelTimes: [["Strände und La Marina Resort","ca. 10 Min."],["Torrevieja","ca. 20 Min."],["Flughafen Alicante","ca. 25–30 Min."]],
      travelTimeNote: "Die Zeiten stammen aus den bereitgestellten Unterlagen; die Verkehrsmittel wurden nicht angegeben.",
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
      emailSetup: "Das Kontaktformular wird freigeschaltet, sobald die E-Mail-Adresse des Eigentümers eingetragen ist.",
      privacyNotice: "Wenn Sie den E-Mail-Entwurf selbst absenden, werden Ihre Angaben mit dem Eigentümer geteilt.",
      mailSubject: "Besichtigungsanfrage — Quadhaus in La Marina",
      mailLabels: { name: "Name", email: "E-Mail", phone: "Telefon", language: "Sprache", date: "Wunschtermin", message: "Nachricht" },
      directTitle: "Lieber direkt Kontakt aufnehmen?",
      whatsapp: "Kontakt per WhatsApp",
      emailButton: "E-Mail senden",
      emailPending: "Noch nicht verfügbar",
      whatsappPending: "Noch nicht verfügbar",
      ownerDirect: "Privatverkauf · direkt von Paul und Michaëla · provisionsfrei",
      formSuccess: "Ihr E-Mail-Entwurf wird geöffnet. Bitte prüfen und über Ihre E-Mail-App senden.",
      formMissing: "Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und eine Nachricht ein.",
      formNotReady: "Die Kontaktdaten des Eigentümers sind noch nicht hinterlegt. Ihre Daten wurden nicht gesendet oder gespeichert.",
      buttonNotReady: "Der Eigentümer richtet diesen Kontaktkanal noch ein.",
    },
    footer: {
      line: "Bezugsfertige Quad-Villa · La Marina Oasis · San Fulgencio",
      private: "Privatverkauf direkt vom Eigentümer · provisionsfrei",
      imageNote: "Stimmungsbild zur Illustration; Objektfotos folgen.",
      top: "Nach oben",
    },
    dateLocale: "de-DE",
    unknown: "Noch zu ergänzen",
  },
  es: {
    pageTitle: "Villa tipo quad en venta en La Marina | Casa La Marina",
    pageDescription: "Villa tipo quad en venta, lista para entrar, en La Marina, San Fulgencio. 109 m² construidos, parcela aprox. 170 m², 3 dormitorios y piscina. 292.000 €.",
    skip: "Ir al contenido",
    navLabel: "Navegación principal",
    languageSwitch: "Elegir idioma",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    brandTag: "Venta particular · directamente de los propietarios",
    nav: ["La vivienda", "Fotos", "Características", "Zona", "Contacto"],
    hero: {
      eyebrow: "EN VENTA · LA MARINA, ALICANTE",
      title: "Villa tipo quad en venta en La Marina, San Fulgencio",
      body: "Villa tipo quad lista para entrar en La Marina Oasis, San Fulgencio, con 109 m² construidos y una parcela estimada de 170 m². La vivienda no se ha reformado y puede adaptarse al gusto de sus próximos propietarios.",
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
      ownerIntro: "Le damos la bienvenida a la web de Casa La Marina Oasis. Somos Paul y Michaëla y vendemos nuestra casa de forma particular, directamente a sus próximos propietarios. Hemos reunido aquí los datos que podemos confirmar para que pueda valorar con calma si la vivienda se ajusta a lo que busca. La casa forma parte de una comunidad de 44 viviendas con acceso a una piscina comunitaria; el mar está a unos 6 km. Los datos de contacto se añadirán cuando estén disponibles. A partir de entonces podrá solicitar una visita o videollamada.",
      intro: "Villa tipo quad lista para entrar, construida en 2010, en el Residencial Bungavillas Sol de La Marina Oasis. La vivienda no se ha reformado y puede adaptarse al gusto de sus próximos propietarios. Cuenta con aire acondicionado, jardín, dos cobertizos y paneles solares en el solárium. Los residentes tienen acceso a la piscina comunitaria.",
      cards: [{"title": "Construida en 2010 · lista para entrar","body": "109 m² construidos, cocina independiente y salón luminoso, 3 dormitorios y 3 baños. Un dormitorio tiene baño en suite y acceso a una terraza en la azotea. La vivienda no se ha reformado y puede personalizarse al gusto de sus próximos propietarios."},{"title": "Terrazas y solárium","body": "Dos terrazas en la planta baja: un jardín con veranda cubierta y un patio junto a la cocina. El dormitorio superior tiene balcón; según los propietarios, el solárium disfruta de sol todo el día, privacidad y vistas despejadas."},{"title": "Jardín propio y piscina para residentes","body": "Parcela estimada de 170 m² con jardín y dos cobertizos, paneles solares en el solárium y acceso a la piscina comunitaria para residentes."}],
      note: "La información de la vivienda ha sido facilitada por los propietarios. Aún no se han indicado los importes anuales de IBI, Basura y comunidad.",
    },
    gallery: {
      kicker: "02 · ECHA UN VISTAZO",
      title: "Fotos de la vivienda",
      intro: "A continuación se muestran siete fotos seleccionadas de la vivienda. La imagen principal sigue identificada como ilustrativa, ya que aún no hay una foto completa de la fachada.",
      filters: ["Todas","Interior","Exterior"],
      all: "all", inside: "inside", outdoor: "outdoor", pool: "pool",
      slotCount: "espacios para fotos",
      slotLabel: "Espacio para una foto de la vivienda",
      slotPending: "Pendiente de subir la foto",
      later: "Pendiente de añadir",
      emptyTitle: "Aún no hay fotos de la vivienda",
      emptyBody: "Este espacio seguirá siendo un marcador de posición hasta que se suba una foto real de la vivienda.",
      close: "Cerrar",
      photoNames: ["Jardín y patio — vista general","Porche cubierto y acceso","Terraza con mesa y zona de estar","Habitación con sofá azul verdoso","Baño con mampara de ducha curva","Baño con ducha esquinera","Bugambilia y zona de estar en el jardín"],
      photoAltSuffix: "[FOTO: pendiente de subir]",
      photoCount: "fotos",
      categoryLabels: {"inside": "Interior","outdoor": "Exterior"},
      photoHeading: "Foto de la vivienda",
      footnote: "La imagen principal sigue siendo ilustrativa; ninguna de las fotos facilitadas muestra claramente toda la fachada.",
    },
    specs: {
      kicker: "03 · CLARIDAD Y TRANSPARENCIA",
      title: "Características y transparencia",
      intro: "Los datos siguientes proceden de los propietarios y de la documentación de la vivienda. Aún no se han facilitado los importes anuales de IBI, Basura y comunidad.",
      homeTitle: "La vivienda",
      costsTitle: "Gastos anuales",
      docsTitle: "Documentos legales",
      addressLabel: "Ubicación",
      addressValue: "Calle Winston Churchill, Urbanización La Marina Oasis, 03177 San Fulgencio (Alicante, Valencia)",
      communityLabel: "Comunidad",
      communityValue: "Residencial Bungavillas Sol · 44 viviendas · amplia piscina comunitaria exclusiva para residentes",
      rows: [["Tipo de vivienda","Villa tipo quad"],["Año de construcción","2010"],["Superficie construida","109 m²"],["Superficie de parcela (estimada)","170 m²"],["Referencia catastral","Urbano / Residencial · Sector 4, Parcela 119"],["Distribución","3 dormitorios · 3 baños · 1 dormitorio con baño en suite · cocina independiente · salón"],["Terrazas en planta baja","Veranda cubierta y patio junto a la cocina"],["Balcón","Junto al dormitorio superior"],["Terraza en la azotea junto al dormitorio","Acceso directo desde el dormitorio con baño en suite"],["Solárium / terraza en la azotea","Sol todo el día, privacidad y vistas despejadas (según los propietarios)"],["Espacio exterior","Parcela estimada de 170 m² con jardín y 2 cobertizos; paneles solares en el solárium; piscina comunitaria para residentes"],["Estado","Muy bien cuidada y lista para entrar a vivir, según los propietarios"],["Mobiliario","Posibilidad de adquirirlo previo acuerdo"],["Reforma y equipamiento adicional","La vivienda no se ha reformado. Está lista para entrar y puede adaptarse al gusto de sus próximos propietarios. Equipamiento adicional: aire acondicionado, jardín, 2 cobertizos y paneles solares en el solárium."],["Aire acondicionado","3 unidades para frío y calor"],["Persianas","En todas las ventanas"],["Ventiladores de techo","Salón: 1; 2 dormitorios: 1 en cada uno"],["Equipamiento de cocina","Frigorífico-congelador, lavavajillas, lavadora, placa de inducción, horno y campana extractora"]],
      costRows: [["SUMA (2025)","471,42 €"],["IBI (impuesto sobre bienes inmuebles)", "No indicado"], ["Basura (tasa de recogida de residuos)", "No indicado"], ["Comunidad / cuota comunitaria", "No indicado" ]],
      documents: ["Escritura", "Nota Simple", "Licencia de Ocupación", "Certificado energético / CEE — clase E, indicado en la Nota Simple"],
      documentState: "Según los propietarios, están disponibles",
      note: "Aún no se han indicado los importes anuales de IBI, Basura y comunidad.",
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
      areaBody: "Según la información de venta, hay cafeterías, bares, farmacias y tres grandes supermercados (Lidl, Aldi y Mercadona) a poca distancia a pie.",
      travelTimeTitle: "Tiempos de viaje según la información de venta",
      travelTimes: [["Playas y La Marina Resort","aprox. 10 min"],["Torrevieja","aprox. 20 min"],["Aeropuerto de Alicante","aprox. 25–30 min"]],
      travelTimeNote: "Tiempos indicados en el documento facilitado; no se especifica el medio de transporte.",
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
      emailSetup: "El formulario de contacto estará disponible cuando se añada el correo electrónico de los propietarios.",
      privacyNotice: "Si envía el borrador del correo, compartirá con los propietarios los datos que haya introducido.",
      mailSubject: "Solicitud de visita — villa en La Marina",
      mailLabels: { name: "Nombre", email: "Correo electrónico", phone: "Teléfono", language: "Idioma", date: "Fecha preferida", message: "Mensaje" },
      directTitle: "¿Prefiere contactar directamente?",
      whatsapp: "Contactar por WhatsApp",
      emailButton: "Enviar un correo electrónico",
      emailPending: "Aún no disponible",
      whatsappPending: "Aún no disponible",
      ownerDirect: "Venta particular · directamente de Paul y Michaëla · sin comisión de agencia",
      formSuccess: "Se abrirá el borrador del correo. Revíselo y envíelo desde su aplicación de correo.",
      formMissing: "Introduzca su nombre, una dirección de correo electrónico válida y un mensaje.",
      formNotReady: "Los datos de contacto de los propietarios aún no están configurados. Sus datos no se han enviado ni guardado.",
      buttonNotReady: "Los propietarios aún tienen que configurar este canal de contacto.",
    },
    footer: {
      line: "Villa tipo quad lista para entrar · La Marina Oasis · San Fulgencio",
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
  const photos = [
    { src: "/images/photo-01-garden-overview.webp", category: "outdoor" },
    { src: "/images/photo-02-covered-veranda.webp", category: "outdoor" },
    { src: "/images/photo-03-terrace-table.webp", category: "outdoor" },
    { src: "/images/photo-04-interior-room.webp", category: "inside" },
    { src: "/images/photo-05-bathroom-shower.webp", category: "inside" },
    { src: "/images/photo-06-bathroom-corner-shower.webp", category: "inside" },
    { src: "/images/photo-07-bougainvillea-garden.webp", category: "outdoor" },
  ];
  return photos.map((photo, index) => ({ ...photo, label: t.gallery.photoNames[index], index }));
}

function photoCards(t, filter = "all") {
  return photoData(t).filter((item) => filter === "all" || item.category === filter).map((item) => `
    <button class="photo-card" type="button" data-photo-index="${item.index}" aria-label="${item.label}">
      <span class="photo-art"><img src="${item.src}" alt="${item.label}" loading="lazy" decoding="async" /></span>
      <span class="photo-caption"><span class="photo-name">${item.label}</span><span class="photo-status">${t.gallery.categoryLabels[item.category]}</span></span>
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
  document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", t.pageTitle);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", t.pageDescription);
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
          <div class="gallery-toolbar"><div class="gallery-filters" role="group" aria-label="${t.gallery.title}">${t.gallery.filters.map((label, i) => { const filter = ["all", "inside", "outdoor"][i]; return `<button class="filter-button ${currentFilter === filter ? "active" : ""}" data-filter="${filter}" type="button" aria-pressed="${currentFilter === filter}">${label}</button>`; }).join("")}</div><span class="gallery-count">${photoCount} ${t.gallery.photoCount}</span></div>
          <div class="gallery-grid">${photoCards(t, currentFilter)}</div>
          <p class="gallery-footnote"><span>${icon("camera", 17)}</span>${t.gallery.footnote}</p>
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
            <h3 class="travel-heading travel-time-heading">${t.location.travelTimeTitle}</h3><dl class="travel-list">${t.location.travelTimes.map(([label, value], i) => `<div class="travel-row"><dt><span class="travel-number">0${i + 1}</span>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
            <p class="travel-note">${t.location.travelTimeNote}</p>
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

    <dialog class="lightbox" id="photo-dialog" aria-labelledby="lightbox-title"><button class="lightbox-close" type="button" aria-label="${t.gallery.close}">${icon("check", 18)}</button><figure class="lightbox-photo"><img id="lightbox-image" src="" alt="" /></figure><p class="eyebrow">${t.gallery.photoHeading}</p><h2 id="lightbox-title"></h2></dialog>`;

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
    const image = dialog.querySelector("#lightbox-image");
    image.src = item.src;
    image.alt = item.label;
    dialog.querySelector("#lightbox-title").textContent = item.label;
    dialog.showModal();
  }));
}

render();
