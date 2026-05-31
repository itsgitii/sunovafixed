/* ═══════════════════════════════════════════════════════════════
   I18N DICTIONARY — combined translation table for the 7 languages
                     SQ (Albanian), EN, IT, DE, FR, AR, ES.

   All keys ever referenced by [data-i18n] or [data-i18n-ph] in
   index.html live here. Inline icons use the .ic helper class
   from css/base.css and point at SVGs in assets/svg/.
═══════════════════════════════════════════════════════════════ */

/* ── Icon helpers — produce inline SVG <use> referencing the
   sprite at the top of index.html (see <symbol id="..."> there).
   Color is controlled by CSS `color`. */
function _ico(id) {
  return '<svg class="ic" aria-hidden="true"><use href="#' + id + '"/></svg>';
}
var IC = {
  bolt:    _ico('bolt'),
  shield:  _ico('shield'),
  star:    _ico('star'),
  sun:     _ico('sun'),
  globe:   _ico('globe'),
  home:    _ico('home'),
  green:   _ico('leaf'),
  battery: _ico('battery')
};

window.I18N = {

  /* ═════════════════════════════════════════════════════════ */
  /* SHQIP                                                     */
  /* ═════════════════════════════════════════════════════════ */
  sq: {
    /* Nav */
    'nav.products':'Produktet','nav.whyus':'Pse ne','nav.process':'Procesi','nav.clients':'Klientët','nav.cta':'Bli tani',

    /* Hero */
    'hero.tag':'Nr. 1 në Shqipëri — që nga viti 2024',
    'hero.title':'Energji diellore<br/><span class="gold-word">Premium</span><br/>për familjen tuaj',
    'hero.desc':'Panele fotovoltaike, dushe diellore dhe sisteme të plota me inoks cilësor. Ulni faturën e energjisë deri në 95% që nga dita e parë.',
    'hero.cta1': IC.bolt + ' Shfleto produktet',
    'hero.cta2': 'Na telefono për ofertën',
    'hero.trust1':'Garanci 25 vjet','hero.trust2':'Certifikuar ISO','hero.trust3':'Montim brenda 48 orësh',
    'trust.warranty':'Garanci 25 vjet','trust.iso':'Certifikuar ISO','trust.install':'Montim brenda 48 orësh',
    'badge.projects':'Projekte','badge.satisfaction':'Kënaqësi','badge.warranty':'Garanci',

    /* Services bar */
    'svc1.name':'Energji diellore','svc1.sub':'Panele fotovoltaike',
    'svc2.name':'Dushe diellore','svc2.sub':'Inoks premium',
    'svc3.name':'Energji e pastër','svc3.sub':'Zero emetime',
    'svc4.name':'E ardhme e qëndrueshme','svc4.sub':'Zgjidhje për 25 vjet',

    /* Trust stats */
    'stat.projects':'Projekte','stat.satisfaction':'Kënaqësi',
    'stat.energy':'Energji e instaluar','stat.warranty':'Garanci për panelet',

    /* Products */
    'products.tag':'Koleksioni ynë','products.title':'Zgjidhni produktin<br/><em>ideal</em>','products.viewall':'Shiko të gjitha →',

    /* Why us */
    'why.tag':'Pse SUNOVA','why.title':'Standardi<br/><em>i artë</em>',
    'why.desc':'Çdo produkt SUNOVA kalon kontrolle të rrepta. Teknologji europiane, inoks cilësor dhe montim i certifikuar.',
    'wf1.title':'100% inoks 316L','wf1.desc':'Rezistent ndaj korrozionit, higjienik dhe i qëndrueshëm për dekada, me mirëmbajtje minimale.',
    'wf2.title':'Efikasitet mbi 22%','wf2.desc':'Teknologji monokristaline që prodhon më shumë energji edhe në sipërfaqe më të vogla.',
    'wf3.title':'Garanci 25 vjet','wf3.desc':'Garanci lineare për panelet dhe 5 vjet për sistemin e plotë. Investim i mbrojtur.',
    'wf4.title':'Kursim deri në 95%','wf4.desc':'Ulni ndjeshëm faturën e energjisë që nga dita e parë e instalimit.',

    /* Process */
    'process.tag':'Si funksionon','process.title':'4 hapa drejt<br/><em>energjisë së lirë</em>',
    'step1.title':'Konsultë falas','step1.desc':'Analizojmë nevojat tuaja pa pagesë dhe pa asnjë detyrim.',
    'step2.title':'Ofertë dhe projektim','step2.desc':'Përgatisim planin teknik dhe një ofertë të qartë për pronën tuaj.',
    'step3.title':'Montim profesional','step3.desc':'Instalim brenda 48 orësh nga teknikë të certifikuar.',
    'step4.title':'Kurseni çdo muaj','step4.desc':'Që nga dita e parë ulni faturën deri në 95%. Investimi zakonisht kthehet brenda 3-4 viteve.',

    /* Testimonials & CTA band */
    'testi.tag':'Klientët tanë','testi.title':'500+ familje kursejnë<br/><em>me SUNOVA</em>',
    'cta.tag': IC.sun + ' Ofertë e kufizuar',
    'cta.title':'Filloni sot dhe përfitoni<br/><em>montim falas</em>',
    'cta.cta1': IC.bolt + ' Bli tani dhe kurse','cta.cta2':'Na telefononi falas',

    /* Contact / form */
    'contact.tag':'Porosit tani','contact.title':'Kërkoni ofertën<br/>tuaj <em>falas</em>',
    'contact.desc':'Ekipi ynë ju ndihmon të zgjidhni sistemin e duhur. Konsulta është 100% falas dhe pa asnjë detyrim.',
    'contact.submit': IC.bolt + ' Dërgo kërkesën për ofertë',
    'form.title':'Kërkoni ofertën tuaj','form.sub':'Përgjigjemi brenda 2 orësh',
    'form.name':'Emri','form.name.ph':'Artan Kelmendi',
    'form.phone':'Telefoni','form.email':'Email',
    'form.product':'Produkti','form.select':'Zgjidhni produktin...',
    'form.message':'Mesazhi','form.message.ph':'Na tregoni për pronën tuaj dhe nevojat për energji...',

    /* EuroAlba */
    'euroalba.tag':'Partneri ynë global','euroalba.title':'Pjesë e <em>EuroAlba Holding</em>',
    'euroalba.desc':'SUNOVA operon nën grupin EuroAlba Holding Group, një kompani ndërkombëtare me bazë në Abu Dhabi, Emiratet e Bashkuara Arabe. Me mbi 15 vjet përvojë në projekte presidenciale dhe luksoze, sjellim në Shqipëri standarde të larta ndërkombëtare.',
    'euroalba.link': IC.globe + ' Vizito euroalba.ae',
    'wc1.title':'15+ vjet përvojë','wc1.desc':'Kemi ndërtuar dhe certifikuar projekte presidenciale, hotele me 5 yje dhe universitete ndërkombëtare. Përvoja jonë globale garanton rezultat cilësor.',
    'wc2.title':'Standarde europiane','wc2.desc':'Çdo produkt SUNOVA respekton direktivat CE, ISO 9001 dhe standardet italiane të inoksit AISI 316L.',
    'wc3.title':'Projekte presidenciale','wc3.desc':'EuroAlba ka punuar për Pallatin Presidencial të Abu Dhabit, Qasr Al Watan. Ky standard reflektohet në çdo sistem solar SUNOVA.',
    'ea.stat1':'Vjet përvojë','ea.stat2':'Projekte globale','ea.stat3':'Vende në botë',
    'ea.proj.tag':'Projektet tona kryesore','ea.proj.title':'Punë të kryera në mbarë botën',
    'ea.why.tag':'Pse të na zgjidhni','ea.why.title':'Përvojë presidenciale.<br/>Standarde europiane.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'Hyrje',
    'login.sub':'Vetëm për staf të autorizuar.',
    'login.user':'Përdoruesi',
    'login.pass':'Fjalëkalimi',
    'login.submit':'Hyr',
    'login.err.credentials':'Përdoruesi ose fjalëkalimi është i pasaktë.',
    'login.err.locked':'Ka shumë përpjekje të pasuksesshme për hyrje. Ju lutemi provoni përsëri më vonë.',
    'login.err.config':'Llogaria e administratorit nuk është konfiguruar.',
    'error.rate_limit':'Keni dërguar shumë kërkesa. Ju lutemi provoni përsëri më vonë.'
  },

 /* ═════════════════════════════════════════════════════════ */
  en: {
    'nav.products':'Products','nav.whyus':'Why Us','nav.process':'Process','nav.clients':'Clients','nav.cta':'Buy Now',

    'hero.tag':'No.1 in Albania — Est. 2024',
    'hero.title':'Premium Solar<br/><span class="gold-word">Energy</span><br/>For Your Family',
    'hero.desc':'Photovoltaic panels, solar showers and complete stainless steel systems. Reduce your energy bill by up to 95% — from day one.',
    'hero.cta1': IC.bolt + ' Explore Products',
    'hero.cta2': 'Get Free Quote',
    'hero.trust1':'25-Year Warranty','hero.trust2':'ISO Certified','hero.trust3':'48h Installation',
    'trust.warranty':'25-Year Warranty','trust.iso':'ISO Certified','trust.install':'48h Install',
    'badge.projects':'Projects','badge.satisfaction':'Satisfaction','badge.warranty':'Warranty',

    'svc1.name':'Solar Energy','svc1.sub':'Photovoltaic panels',
    'svc2.name':'Solar Showers','svc2.sub':'Premium stainless',
    'svc3.name':'Clean Energy','svc3.sub':'Zero emissions',
    'svc4.name':'Your Future','svc4.sub':'Sustainable 25 years',

    'stat.projects':'Projects','stat.satisfaction':'Satisfaction',
    'stat.energy':'Energy installed','stat.warranty':'Panel warranty',

    'products.tag':'Our Collection','products.title':'Choose Your<br/><em>Ideal</em> Product','products.viewall':'View all →',

    'why.tag':'Why SUNOVA','why.title':'The Gold<br/><em>Standard</em>',
    'why.desc':'Every SUNOVA product passes rigorous checks. European technology, marine-grade stainless and certified installation.',
    'wf1.title':'100% Grade 316L Stainless','wf1.desc':'Anti-corrosive, hygienic and durable for decades without maintenance.',
    'wf2.title':'Over 22% Efficiency','wf2.desc':'Monocrystalline technology — more energy from a smaller surface.',
    'wf3.title':'25-Year Warranty','wf3.desc':'Linear warranty on panels, 5 years on the full system. Your investment protected.',
    'wf4.title':'Save up to 95%','wf4.desc':'Significantly cut your energy bill from the very first day of installation.',

    'process.tag':'How It Works','process.title':'4 Steps to<br/><em>Free Energy</em>',
    'step1.title':'Free Consultation','step1.desc':'We analyse your needs. No payment, no obligation.',
    'step2.title':'Offer & Design','step2.desc':'We prepare plans and a transparent quote for your property.',
    'step3.title':'Expert Installation','step3.desc':'Installed within 48 hours by certified technicians.',
    'step4.title':'Save & Earn','step4.desc':'From day one, cut your bill by up to 95%. Investment returns within 3–4 years.',

    'testi.tag':'Our Clients','testi.title':'500+ Families Saving<br/><em>with SUNOVA</em>',
    'cta.tag': IC.sun + ' Limited Offer',
    'cta.title':'Start Today — Get<br/><em>Free Installation</em>',
    'cta.cta1': IC.bolt + ' Buy Now & Save Today','cta.cta2':'📞 Call Us Free',

    'contact.tag':'Order Now','contact.title':'Request Your<br/><em>Free Quote</em>',
    'contact.desc':'Our team of experts will help you choose the perfect system. Consultation is 100% free, with no obligation.',
    'contact.submit': IC.bolt + ' Order & Get Free Quote',
    'form.title':'Request Your Quote','form.sub':'We respond within 2 hours',
    'form.name':'Full Name','form.name.ph':'John Smith',
    'form.phone':'Phone','form.email':'Email',
    'form.product':'Product','form.select':'Choose a product...',
    'form.message':'Message','form.message.ph':'Tell us about your property and energy needs...',

    'euroalba.tag':'Our Global Partner','euroalba.title':'Part of <em>EuroAlba Holding</em>',
    'euroalba.desc':'SUNOVA operates under the umbrella of EuroAlba Holding Group — an international company headquartered in Abu Dhabi, UAE, with presence in 15+ countries. We have delivered iconic projects such as Qasr Al Watan — the Presidential Palace of Abu Dhabi — and hundreds of luxury projects worldwide.',
    'euroalba.link': IC.globe + ' Visit euroalba.ae',
    'wc1.title':'15+ Years Experience','wc1.desc':'Founded in 2010 in Abu Dhabi, UAE. Fifteen years delivering iconic luxury projects worldwide.',
    'wc2.title':'European Standards','wc2.desc':'Italian technology, international certifications and processes according to the highest European and UAE standards.',
    'wc3.title':'Presidential Projects','wc3.desc':'We worked on Qasr Al Watan Presidential Palace in Abu Dhabi — the ultimate guarantee of absolute quality.',
    'ea.stat1':'Years Experience','ea.stat2':'Global Projects','ea.stat3':'Countries Worldwide',
    'ea.proj.tag':'Our Distinguished Projects','ea.proj.title':'Work Delivered Worldwide',
    'ea.why.tag':'Why Choose Us','ea.why.title':'Presidential Experience.<br/>European Standards.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'Sign in',
    'login.sub':'Authorized staff only.',
    'login.user':'Username',
    'login.pass':'Password',
    'login.submit':'Sign in',
    'login.err.credentials':'Incorrect username or password.',
    'login.err.locked':'Too many failed login attempts. Please try again later.',
    'login.err.config':'The administrator account is not configured.',
    'error.rate_limit':'Too many requests. Please try again later.'
  },

  /* ═════════════════════════════════════════════════════════ */
  /* ITALIANO                                                  */
  /* ═════════════════════════════════════════════════════════ */
  it: {
    'nav.products':'Prodotti','nav.whyus':'Perché Noi','nav.process':'Processo','nav.clients':'Clienti','nav.cta':'Acquista Ora',

    'hero.tag':'N°1 in Albania — Est. 2024',
    'hero.title':'Energia Solare<br/><span class="gold-word">Premium</span><br/>Per La Tua Famiglia',
    'hero.desc':'Pannelli fotovoltaici, docce solari e sistemi completi in acciaio inox. Riduci la bolletta energetica fino al 95% — dal primo giorno.',
    'hero.cta1': IC.bolt + ' Scopri i Prodotti',
    'hero.cta2': 'Preventivo Gratuito',
    'hero.trust1':'Garanzia 25 anni','hero.trust2':'Certificato ISO','hero.trust3':'Installazione 48h',
    'trust.warranty':'Garanzia 25 anni','trust.iso':'Certificato ISO','trust.install':'Installazione 48h',
    'badge.projects':'Progetti','badge.satisfaction':'Soddisfazione','badge.warranty':'Garanzia',

    'svc1.name':'Energia Solare','svc1.sub':'Pannelli fotovoltaici',
    'svc2.name':'Docce Solari','svc2.sub':'Acciaio inox premium',
    'svc3.name':'Energia Pulita','svc3.sub':'Zero emissioni',
    'svc4.name':'Il Tuo Futuro','svc4.sub':'Sostenibile 25 anni',

    'stat.projects':'Progetti','stat.satisfaction':'Soddisfazione',
    'stat.energy':'Energia installata','stat.warranty':'Garanzia pannelli',

    'products.tag':'La Nostra Collezione','products.title':'Scegli il Prodotto<br/><em>Ideale</em> per Te','products.viewall':'Vedi tutti →',

    'why.tag':'Perché SUNOVA','why.title':'Lo Standard<br/><em>d\'Oro</em>',
    'why.desc':'Ogni prodotto SUNOVA supera controlli rigorosi. Tecnologia europea, inox marino e installazione certificata.',
    'wf1.title':'100% Inox Grado 316L','wf1.desc':'Anticorrosivo, igienico e durevole per decenni senza manutenzione.',
    'wf2.title':'Efficienza oltre il 22%','wf2.desc':'Tecnologia monocristallina — più energia da una superficie minore.',
    'wf3.title':'Garanzia 25 Anni','wf3.desc':'Garanzia lineare sui pannelli, 5 anni sul sistema completo. Investimento protetto.',
    'wf4.title':'Risparmia fino al 95%','wf4.desc':'Riduci sensibilmente la bolletta energetica fin dal primo giorno di installazione.',

    'process.tag':'Come Funziona','process.title':'4 Passi verso<br/><em>Energia Gratuita</em>',
    'step1.title':'Consulenza Gratuita','step1.desc':'Analizziamo le tue esigenze. Nessun pagamento, nessun obbligo.',
    'step2.title':'Offerta & Design','step2.desc':'Prepariamo piani e un preventivo trasparente per la tua proprietà.',
    'step3.title':'Installazione Expert','step3.desc':'Installazione entro 48 ore da tecnici certificati.',
    'step4.title':'Risparmia & Guadagna','step4.desc':'Dal primo giorno, riduci la bolletta fino al 95%. Investimento recuperato in 3–4 anni.',

    'testi.tag':'I Nostri Clienti','testi.title':'500+ Famiglie Risparmiano<br/><em>con SUNOVA</em>',
    'cta.tag': IC.sun + ' Offerta Limitata',
    'cta.title':'Inizia Oggi — Ottieni<br/><em>Installazione Gratuita</em>',
    'cta.cta1': IC.bolt + ' Acquista e Risparmia Oggi','cta.cta2':'📞 Chiamaci Gratis',

    'contact.tag':'Ordina Ora','contact.title':'Richiedi il Tuo<br/><em>Preventivo Gratuito</em>',
    'contact.desc':'Il nostro team di esperti ti aiuterà a scegliere il sistema perfetto. La consulenza è 100% gratuita, senza nessun obbligo.',
    'contact.submit': IC.bolt + ' Ordina & Ottieni Preventivo Gratuito',
    'form.title':'Richiedi il Tuo Preventivo','form.sub':'Rispondiamo entro 2 ore',
    'form.name':'Nome Completo','form.name.ph':'Mario Rossi',
    'form.phone':'Telefono','form.email':'Email',
    'form.product':'Prodotto','form.select':'Scegli un prodotto...',
    'form.message':'Messaggio','form.message.ph':'Raccontaci della tua proprietà e delle esigenze energetiche...',

    'euroalba.tag':'Il Nostro Partner Globale','euroalba.title':'Parte di <em>EuroAlba Holding</em>',
    'euroalba.desc':'SUNOVA opera sotto l\'ombrello di EuroAlba Holding Group — azienda internazionale con sede ad Abu Dhabi, UAE, con presenza in oltre 15 paesi. Abbiamo realizzato progetti iconici come Qasr Al Watan — il Palazzo Presidenziale di Abu Dhabi — e centinaia di progetti di lusso in tutto il mondo.',
    'euroalba.link': IC.globe + ' Visita euroalba.ae',
    'wc1.title':'15+ Anni di Esperienza','wc1.desc':'Fondati nel 2010 ad Abu Dhabi, UAE. Quindici anni a realizzare progetti di lusso internazionali.',
    'wc2.title':'Standard Europei','wc2.desc':'Tecnologia italiana, certificazioni internazionali e processi lavorativi secondo i più alti standard europei e degli EAU.',
    'wc3.title':'Progetti Presidenziali','wc3.desc':'Abbiamo lavorato nel Palazzo Presidenziale Qasr Al Watan di Abu Dhabi — la garanzia assoluta di qualità.',
    'ea.stat1':'Anni di Esperienza','ea.stat2':'Progetti Globali','ea.stat3':'Paesi nel Mondo',
    'ea.proj.tag':'I Nostri Progetti di Eccellenza','ea.proj.title':'Lavori Realizzati in Tutto il Mondo',
    'ea.why.tag':'Perché Scegliere Noi','ea.why.title':'Esperienza Presidenziale.<br/>Standard Europei.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'Accedi',
    'login.sub':'Solo per personale autorizzato.',
    'login.user':'Nome utente',
    'login.pass':'Password',
    'login.submit':'Accedi',
    'login.err.credentials':'Nome utente o password non corretti.',
    'login.err.locked':'Troppi tentativi di accesso falliti. Riprova più tardi.',
    'login.err.config':'L\'account amministratore non è configurato.',
    'error.rate_limit':'Troppe richieste. Riprova più tardi.'
  },

  /* ═════════════════════════════════════════════════════════ */
  /* DEUTSCH                                                   */
  /* ═════════════════════════════════════════════════════════ */
  de: {
    'nav.products':'Produkte','nav.whyus':'Warum Wir','nav.process':'Prozess','nav.clients':'Kunden','nav.cta':'Jetzt Kaufen',

    'hero.tag':'Nr.1 in Albanien — Gegr. 2024',
    'hero.title':'Premium<br/><span class="gold-word">Solarenergie</span><br/>Für Ihre Familie',
    'hero.desc':'Photovoltaikpanele, Solarduschen und komplette Edelstahlsysteme. Senken Sie Ihre Energierechnung um bis zu 95% — ab dem ersten Tag.',
    'hero.cta1': IC.bolt + ' Produkte Entdecken',
    'hero.cta2': 'Kostenloses Angebot',
    'hero.trust1':'25 Jahre Garantie','hero.trust2':'ISO Zertifiziert','hero.trust3':'Installation 48h',
    'trust.warranty':'25 Jahre Garantie','trust.iso':'ISO-Zertifiziert','trust.install':'48h Montage',
    'badge.projects':'Projekte','badge.satisfaction':'Zufriedenheit','badge.warranty':'Garantie',

    'svc1.name':'Solarenergie','svc1.sub':'Photovoltaik-Panels',
    'svc2.name':'Solarduschen','svc2.sub':'Premium Edelstahl',
    'svc3.name':'Saubere Energie','svc3.sub':'Null Emissionen',
    'svc4.name':'Deine Zukunft','svc4.sub':'Nachhaltig 25 Jahre',

    'stat.projects':'Projekte','stat.satisfaction':'Zufriedenheit',
    'stat.energy':'Installierte Energie','stat.warranty':'Panel-Garantie',

    'products.tag':'Unsere Kollektion','products.title':'Wählen Sie Ihr<br/><em>Ideales</em> Produkt','products.viewall':'Alle ansehen →',

    'why.tag':'Warum SUNOVA','why.title':'Der Gold-<br/><em>Standard</em>',
    'why.desc':'Jedes SUNOVA-Produkt besteht strenge Prüfungen. Europäische Technologie, Marinestahl und zertifizierte Installation.',
    'wf1.title':'100% Edelstahl Klasse 316L','wf1.desc':'Korrosionsbeständig, hygienisch und jahrzehntelang wartungsfrei.',
    'wf2.title':'Effizienz über 22%','wf2.desc':'Monokristalline Technologie — mehr Energie auf kleinerer Fläche.',
    'wf3.title':'25 Jahre Garantie','wf3.desc':'Lineare Garantie auf Panels, 5 Jahre auf das Gesamtsystem. Ihre Investition geschützt.',
    'wf4.title':'Bis zu 95% sparen','wf4.desc':'Senken Sie Ihre Energierechnung deutlich — ab dem ersten Tag der Installation.',

    'process.tag':'So Funktioniert Es','process.title':'4 Schritte zur<br/><em>Freien Energie</em>',
    'step1.title':'Kostenlose Beratung','step1.desc':'Wir analysieren Ihre Bedürfnisse. Keine Zahlung, keine Verpflichtung.',
    'step2.title':'Angebot & Design','step2.desc':'Wir erstellen Pläne und ein transparentes Angebot für Ihre Immobilie.',
    'step3.title':'Expertmontage','step3.desc':'Installation innerhalb von 48 Stunden durch zertifizierte Techniker.',
    'step4.title':'Sparen & Verdienen','step4.desc':'Ab dem ersten Tag Rechnung um bis zu 95% senken. Investition in 3–4 Jahren zurück.',

    'testi.tag':'Unsere Kunden','testi.title':'500+ Familien Sparen<br/><em>mit SUNOVA</em>',
    'cta.tag': IC.sun + ' Begrenztes Angebot',
    'cta.title':'Starten Sie Heute — Erhalten Sie<br/><em>Kostenlose Installation</em>',
    'cta.cta1': IC.bolt + ' Jetzt Kaufen & Sparen','cta.cta2':'📞 Kostenlos Anrufen',

    'contact.tag':'Jetzt Bestellen','contact.title':'Kostenloses<br/><em>Angebot Anfragen</em>',
    'contact.desc':'Unser Expertenteam hilft Ihnen, das perfekte System zu wählen. Die Beratung ist 100% kostenlos, ohne jede Verpflichtung.',
    'contact.submit': IC.bolt + ' Bestellen & Kostenloses Angebot',
    'form.title':'Ihr Angebot Anfordern','form.sub':'Wir antworten innerhalb von 2 Stunden',
    'form.name':'Vollständiger Name','form.name.ph':'Max Müller',
    'form.phone':'Telefon','form.email':'E-Mail',
    'form.product':'Produkt','form.select':'Produkt wählen...',
    'form.message':'Nachricht','form.message.ph':'Erzählen Sie uns von Ihrer Immobilie und Ihrem Energiebedarf...',

    'euroalba.tag':'Unser Globaler Partner','euroalba.title':'Teil von <em>EuroAlba Holding</em>',
    'euroalba.desc':'SUNOVA operiert unter dem Dach der EuroAlba Holding Group — einem internationalen Unternehmen mit Sitz in Abu Dhabi, VAE, mit Präsenz in über 15 Ländern. Wir haben ikonische Projekte wie Qasr Al Watan — den Präsidentenpalast von Abu Dhabi — und hunderte Luxusprojekte weltweit realisiert.',
    'euroalba.link': IC.globe + ' euroalba.ae Besuchen',
    'wc1.title':'15+ Jahre Erfahrung','wc1.desc':'Gegründet 2010 in Abu Dhabi, VAE. Fünfzehn Jahre ikonische internationale Luxusprojekte.',
    'wc2.title':'Europäische Standards','wc2.desc':'Italienische Technologie, internationale Zertifizierungen und Arbeitsprozesse nach höchsten europäischen und VAE-Standards.',
    'wc3.title':'Präsidiale Projekte','wc3.desc':'Wir arbeiteten am Präsidentenpalast Qasr Al Watan in Abu Dhabi — die ultimative Garantie absoluter Qualität.',
    'ea.stat1':'Jahre Erfahrung','ea.stat2':'Globale Projekte','ea.stat3':'Länder Weltweit',
    'ea.proj.tag':'Unsere Ausgezeichneten Projekte','ea.proj.title':'Weltweit Realisierte Arbeiten',
    'ea.why.tag':'Warum Uns Wählen','ea.why.title':'Präsidiale Erfahrung.<br/>Europäische Standards.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'Anmelden',
    'login.sub':'Nur für autorisiertes Personal.',
    'login.user':'Benutzername',
    'login.pass':'Passwort',
    'login.submit':'Anmelden',
    'login.err.credentials':'Benutzername oder Passwort ist falsch.',
    'login.err.locked':'Zu viele fehlgeschlagene Anmeldeversuche. Bitte später erneut versuchen.',
    'login.err.config':'Das Administratorkonto ist nicht konfiguriert.',
    'error.rate_limit':'Zu viele Anfragen. Bitte später erneut versuchen.'
  },

  /* ═════════════════════════════════════════════════════════ */
  /* FRANÇAIS                                                  */
  /* ═════════════════════════════════════════════════════════ */
  fr: {
    'nav.products':'Produits','nav.whyus':'Pourquoi Nous','nav.process':'Processus','nav.clients':'Clients','nav.cta':'Acheter',

    'hero.tag':'N°1 en Albanie — Fondé 2024',
    'hero.title':'Énergie Solaire<br/><span class="gold-word">Premium</span><br/>Pour Votre Famille',
    'hero.desc':'Panneaux photovoltaïques, douches solaires et systèmes complets en acier inoxydable. Réduisez votre facture d\'énergie jusqu\'à 95% — dès le premier jour.',
    'hero.cta1': IC.bolt + ' Découvrir les Produits',
    'hero.cta2': 'Devis Gratuit',
    'hero.trust1':'Garantie 25 ans','hero.trust2':'Certifié ISO','hero.trust3':'Installation 48h',
    'trust.warranty':'Garantie 25 ans','trust.iso':'Certifié ISO','trust.install':'Pose en 48h',
    'badge.projects':'Projets','badge.satisfaction':'Satisfaction','badge.warranty':'Garantie',

    'svc1.name':'Énergie Solaire','svc1.sub':'Panneaux photovoltaïques',
    'svc2.name':'Douches Solaires','svc2.sub':'Inox premium',
    'svc3.name':'Énergie Propre','svc3.sub':'Zéro émission',
    'svc4.name':'Votre Avenir','svc4.sub':'Durable 25 ans',

    'stat.projects':'Projets','stat.satisfaction':'Satisfaction',
    'stat.energy':'Énergie installée','stat.warranty':'Garantie panneaux',

    'products.tag':'Notre Collection','products.title':'Choisissez Votre<br/>Produit <em>Idéal</em>','products.viewall':'Voir tout →',

    'why.tag':'Pourquoi SUNOVA','why.title':'L\'<em>Étalon-Or</em><br/>de Qualité',
    'why.desc':'Chaque produit SUNOVA passe des contrôles rigoureux. Technologie européenne, inox marin et installation certifiée.',
    'wf1.title':'100% Inox Grade 316L','wf1.desc':'Anticorrosion, hygiénique et durable des décennies sans entretien.',
    'wf2.title':'Efficacité supérieure à 22%','wf2.desc':'Technologie monocristalline — plus d\'énergie sur une surface réduite.',
    'wf3.title':'Garantie 25 Ans','wf3.desc':'Garantie linéaire sur les panneaux, 5 ans sur le système complet. Investissement protégé.',
    'wf4.title':'Économisez jusqu’à 95%','wf4.desc':'Réduisez fortement votre facture d’énergie dès le premier jour d’installation.',

    'process.tag':'Comment Ça Marche','process.title':'4 Étapes vers<br/><em>l\'Énergie Gratuite</em>',
    'step1.title':'Consultation Gratuite','step1.desc':'Nous analysons vos besoins. Aucun paiement, aucune obligation.',
    'step2.title':'Devis & Design','step2.desc':'Nous préparons des plans et un devis transparent pour votre bien.',
    'step3.title':'Installation Expert','step3.desc':'Installation en 48 heures par des techniciens certifiés.',
    'step4.title':'Économisez & Gagnez','step4.desc':'Dès le premier jour, réduisez votre facture jusqu\'à 95%. Investissement récupéré en 3–4 ans.',

    'testi.tag':'Nos Clients','testi.title':'500+ Familles Économisent<br/><em>avec SUNOVA</em>',
    'cta.tag': IC.sun + ' Offre Limitée',
    'cta.title':'Commencez Aujourd\'hui —<br/><em>Installation Gratuite</em>',
    'cta.cta1': IC.bolt + ' Acheter & Économiser','cta.cta2':'📞 Appelez-Nous',

    'contact.tag':'Commander','contact.title':'Demandez Votre<br/><em>Devis Gratuit</em>',
    'contact.desc':'Notre équipe d\'experts vous aidera à choisir le système parfait. La consultation est 100% gratuite, sans engagement.',
    'contact.submit': IC.bolt + ' Commander & Obtenir Devis Gratuit',
    'form.title':'Demandez Votre Devis','form.sub':'Nous répondons en 2 heures',
    'form.name':'Nom Complet','form.name.ph':'Jean Dupont',
    'form.phone':'Téléphone','form.email':'E-mail',
    'form.product':'Produit','form.select':'Choisir un produit...',
    'form.message':'Message','form.message.ph':'Parlez-nous de votre bien et de vos besoins énergétiques...',

    'euroalba.tag':'Notre Partenaire Mondial','euroalba.title':'Membre de <em>EuroAlba Holding</em>',
    'euroalba.desc':'SUNOVA opère sous l\'égide d\'EuroAlba Holding Group — entreprise internationale dont le siège est à Abou Dhabi, EAU, avec présence dans plus de 15 pays. Nous avons réalisé des projets emblématiques tels que Qasr Al Watan — le Palais Présidentiel d\'Abou Dhabi — et des centaines de projets de luxe dans le monde.',
    'euroalba.link': IC.globe + ' Visiter euroalba.ae',
    'wc1.title':'15+ Ans d\'Expérience','wc1.desc':'Fondé en 2010 à Abou Dhabi, EAU. Quinze ans à réaliser des projets de luxe internationaux iconiques.',
    'wc2.title':'Standards Européens','wc2.desc':'Technologie italienne, certifications internationales et processus de travail selon les plus hauts standards européens.',
    'wc3.title':'Projets Présidentiels','wc3.desc':'Nous avons travaillé au Palais Présidentiel Qasr Al Watan d\'Abou Dhabi — la garantie ultime de qualité absolue.',
    'ea.stat1':'Ans d\'Expérience','ea.stat2':'Projets Mondiaux','ea.stat3':'Pays dans le Monde',
    'ea.proj.tag':'Nos Projets Distingués','ea.proj.title':'Réalisations à Travers le Monde',
    'ea.why.tag':'Pourquoi Nous Choisir','ea.why.title':'Expérience Présidentielle.<br/>Standards Européens.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'Connexion',
    'login.sub':'Réservé au personnel autorisé.',
    'login.user':'Nom d\'utilisateur',
    'login.pass':'Mot de passe',
    'login.submit':'Se connecter',
    'login.err.credentials':'Nom d\'utilisateur ou mot de passe incorrect.',
    'login.err.locked':'Trop de tentatives de connexion échouées. Veuillez réessayer plus tard.',
    'login.err.config':'Le compte administrateur n\'est pas configuré.',
    'error.rate_limit':'Trop de requêtes. Veuillez réessayer plus tard.'
  },

  /* ═════════════════════════════════════════════════════════ */
  /* العربية                                                   */
  /* ═════════════════════════════════════════════════════════ */
  ar: {
    'nav.products':'المنتجات','nav.whyus':'لماذا نحن','nav.process':'العملية','nav.clients':'العملاء','nav.cta':'اشتر الآن',

    'hero.tag':'الأول في ألبانيا — تأسست 2024',
    'hero.title':'طاقة شمسية<br/><span class="gold-word">متميزة</span><br/>لعائلتك',
    'hero.desc':'ألواح كهروضوئية، دشات شمسية وأنظمة كاملة من الفولاذ المقاوم للصدأ. قلل فاتورة الطاقة حتى 95% — منذ اليوم الأول.',
    'hero.cta1': IC.bolt + ' استكشف المنتجات',
    'hero.cta2': 'احصل على عرض مجاني',
    'hero.trust1':'ضمان 25 سنة','hero.trust2':'معتمد ISO','hero.trust3':'تركيب 48 ساعة',
    'trust.warranty':'ضمان 25 سنة','trust.iso':'معتمد ISO','trust.install':'تركيب 48 ساعة',
    'badge.projects':'مشروع','badge.satisfaction':'رضا','badge.warranty':'ضمان',

    'svc1.name':'طاقة شمسية','svc1.sub':'ألواح كهروضوئية',
    'svc2.name':'دشات شمسية','svc2.sub':'ستانلس ستيل فاخر',
    'svc3.name':'طاقة نظيفة','svc3.sub':'صفر انبعاثات',
    'svc4.name':'مستقبلك','svc4.sub':'مستدام 25 عاماً',

    'stat.projects':'مشروع','stat.satisfaction':'رضا العملاء',
    'stat.energy':'طاقة مركبة','stat.warranty':'ضمان الألواح',

    'products.tag':'مجموعتنا','products.title':'اختر منتجك<br/><em>المثالي</em>','products.viewall':'عرض الكل →',

    'why.tag':'لماذا SUNOVA','why.title':'معيار<br/><em>الذهب</em>',
    'why.desc':'كل منتج SUNOVA يجتاز فحوصات صارمة. تكنولوجيا أوروبية وستانلس ستيل بحري وتركيب معتمد.',
    'wf1.title':'100% ستانلس ستيل الدرجة 316L','wf1.desc':'مقاوم للتآكل وصحي ومتين لعقود دون صيانة.',
    'wf2.title':'كفاءة تتجاوز 22%','wf2.desc':'تكنولوجيا أحادية البلورة — طاقة أكثر من مساحة أقل.',
    'wf3.title':'ضمان 25 سنة','wf3.desc':'ضمان خطي على الألواح، 5 سنوات على النظام بالكامل. استثمارك محمي.',
    'wf4.title':'وفّر حتى 95%','wf4.desc':'قلّل فاتورة الطاقة بشكل كبير منذ اليوم الأول للتركيب.',

    'process.tag':'كيف يعمل','process.title':'4 خطوات نحو<br/><em>الطاقة المجانية</em>',
    'step1.title':'استشارة مجانية','step1.desc':'نحلل احتياجاتك. لا دفع، لا التزام.',
    'step2.title':'العرض والتصميم','step2.desc':'نعد خططاً وعرضاً شفافاً لعقارك.',
    'step3.title':'تركيب احترافي','step3.desc':'تركيب خلال 48 ساعة بواسطة فنيين معتمدين.',
    'step4.title':'وفّر واربح','step4.desc':'من اليوم الأول، قلص فاتورتك حتى 95٪. يسترد الاستثمار خلال 3–4 سنوات.',

    'testi.tag':'عملاؤنا','testi.title':'أكثر من 500 عائلة توفر<br/><em>مع SUNOVA</em>',
    'cta.tag': IC.sun + ' عرض محدود',
    'cta.title':'ابدأ اليوم — احصل على<br/><em>تركيب مجاني</em>',
    'cta.cta1': IC.bolt + ' اشتر الآن ووفر اليوم','cta.cta2':'📞 اتصل بنا مجاناً',

    'contact.tag':'اطلب الآن','contact.title':'اطلب عرض<br/><em>أسعارك المجاني</em>',
    'contact.desc':'فريق خبرائنا سيساعدك في اختيار النظام المثالي. الاستشارة مجانية 100% بدون أي التزام.',
    'contact.submit': IC.bolt + ' اطلب واحصل على عرض أسعار مجاني',
    'form.title':'اطلب عرضك الآن','form.sub':'نرد خلال ساعتين',
    'form.name':'الاسم الكامل','form.name.ph':'أحمد محمد',
    'form.phone':'الهاتف','form.email':'البريد الإلكتروني',
    'form.product':'المنتج','form.select':'اختر منتجاً...',
    'form.message':'الرسالة','form.message.ph':'أخبرنا عن عقارك واحتياجاتك من الطاقة...',

    'euroalba.tag':'شريكنا العالمي','euroalba.title':'جزء من <em>EuroAlba Holding</em>',
    'euroalba.desc':'تعمل SUNOVA تحت مظلة مجموعة EuroAlba القابضة — شركة دولية مقرها أبوظبي، الإمارات العربية المتحدة، بحضور في أكثر من 15 دولة. نفذنا مشاريع أيقونية مثل قصر الوطن — القصر الرئاسي لأبوظبي — ومئات المشاريع الفاخرة حول العالم.',
    'euroalba.link': IC.globe + ' زيارة euroalba.ae',
    'wc1.title':'+15 سنة خبرة','wc1.desc':'تأسست عام 2010 في أبوظبي، الإمارات. خمسة عشر عاماً من تنفيذ المشاريع الدولية الفاخرة.',
    'wc2.title':'معايير أوروبية','wc2.desc':'تكنولوجيا إيطالية وشهادات دولية وعمليات عمل وفق أعلى المعايير الأوروبية والإماراتية.',
    'wc3.title':'مشاريع رئاسية','wc3.desc':'عملنا في قصر الوطن الرئاسي بأبوظبي — الضمان الأمثل للجودة المطلقة.',
    'ea.stat1':'سنوات من الخبرة','ea.stat2':'مشروع عالمي','ea.stat3':'دولة حول العالم',
    'ea.proj.tag':'مشاريعنا المتميزة','ea.proj.title':'أعمال منجزة حول العالم',
    'ea.why.tag':'لماذا تختارنا','ea.why.title':'خبرة رئاسية.<br/>معايير أوروبية.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'تسجيل الدخول',
    'login.sub':'للموظفين المصرح لهم فقط.',
    'login.user':'اسم المستخدم',
    'login.pass':'كلمة المرور',
    'login.submit':'دخول',
    'login.err.credentials':'اسم المستخدم أو كلمة المرور غير صحيحة.',
    'login.err.locked':'محاولات دخول فاشلة كثيرة. يرجى المحاولة لاحقاً.',
    'login.err.config':'حساب المسؤول غير مُهيأ.',
    'error.rate_limit':'طلبات كثيرة جداً. يرجى المحاولة لاحقاً.'
  },

  /* ═════════════════════════════════════════════════════════ */
  /* ESPAÑOL                                                   */
  /* ═════════════════════════════════════════════════════════ */
  es: {
    'nav.products':'Productos','nav.whyus':'Por Qué Nosotros','nav.process':'Proceso','nav.clients':'Clientes','nav.cta':'Comprar Ahora',

    'hero.tag':'N°1 en Albania — Est. 2024',
    'hero.title':'Energía Solar<br/><span class="gold-word">Premium</span><br/>Para Su Familia',
    'hero.desc':'Paneles fotovoltaicos, duchas solares y sistemas completos de acero inoxidable. Reduzca su factura de energía hasta un 95% — desde el primer día.',
    'hero.cta1': IC.bolt + ' Explorar Productos',
    'hero.cta2': 'Presupuesto Gratis',
    'hero.trust1':'Garantía 25 años','hero.trust2':'Certificado ISO','hero.trust3':'Instalación 48h',
    'trust.warranty':'Garantía 25 años','trust.iso':'Certificado ISO','trust.install':'Instalación 48h',
    'badge.projects':'Proyectos','badge.satisfaction':'Satisfacción','badge.warranty':'Garantía',

    'svc1.name':'Energía Solar','svc1.sub':'Paneles fotovoltaicos',
    'svc2.name':'Duchas Solares','svc2.sub':'Acero inoxidable premium',
    'svc3.name':'Energía Limpia','svc3.sub':'Cero emisiones',
    'svc4.name':'Tu Futuro','svc4.sub':'Sostenible 25 años',

    'stat.projects':'Proyectos','stat.satisfaction':'Satisfacción',
    'stat.energy':'Energía instalada','stat.warranty':'Garantía paneles',

    'products.tag':'Nuestra Colección','products.title':'Elija Su Producto<br/><em>Ideal</em>','products.viewall':'Ver todos →',

    'why.tag':'Por Qué SUNOVA','why.title':'El Estándar<br/><em>de Oro</em>',
    'why.desc':'Cada producto SUNOVA supera controles rigurosos. Tecnología europea, inoxidable marino e instalación certificada.',
    'wf1.title':'100% Acero Inox Grado 316L','wf1.desc':'Anticorrosivo, higiénico y duradero décadas sin mantenimiento.',
    'wf2.title':'Eficiencia superior al 22%','wf2.desc':'Tecnología monocristalina — más energía en menos superficie.',
    'wf3.title':'Garantía 25 Años','wf3.desc':'Garantía lineal en paneles, 5 años en el sistema completo. Tu inversión protegida.',
    'wf4.title':'Ahorra hasta un 95%','wf4.desc':'Reduce notablemente tu factura de energía desde el primer día de instalación.',

    'process.tag':'Cómo Funciona','process.title':'4 Pasos hacia<br/><em>la Energía Libre</em>',
    'step1.title':'Consulta Gratuita','step1.desc':'Analizamos tus necesidades. Sin pago, sin obligación.',
    'step2.title':'Oferta & Diseño','step2.desc':'Elaboramos planos y una oferta transparente para tu propiedad.',
    'step3.title':'Instalación Experta','step3.desc':'Instalación en 48 horas por técnicos certificados.',
    'step4.title':'Ahorra & Gana','step4.desc':'Desde el primer día, reduce tu factura hasta un 95%. Inversión recuperada en 3–4 años.',

    'testi.tag':'Nuestros Clientes','testi.title':'500+ Familias Ahorran<br/><em>con SUNOVA</em>',
    'cta.tag': IC.sun + ' Oferta Limitada',
    'cta.title':'Empiece Hoy — Obtenga<br/><em>Instalación Gratuita</em>',
    'cta.cta1': IC.bolt + ' Comprar y Ahorrar Hoy','cta.cta2':'📞 Llamarnos Gratis',

    'contact.tag':'Pedir Ahora','contact.title':'Solicite Su<br/><em>Presupuesto Gratis</em>',
    'contact.desc':'Nuestro equipo de expertos le ayudará a elegir el sistema perfecto. La consulta es 100% gratuita, sin ningún compromiso.',
    'contact.submit': IC.bolt + ' Pedir & Obtener Presupuesto Gratis',
    'form.title':'Solicita Tu Presupuesto','form.sub':'Respondemos en 2 horas',
    'form.name':'Nombre Completo','form.name.ph':'Juan García',
    'form.phone':'Teléfono','form.email':'Correo electrónico',
    'form.product':'Producto','form.select':'Elegir producto...',
    'form.message':'Mensaje','form.message.ph':'Cuéntanos sobre tu propiedad y necesidades energéticas...',

    'euroalba.tag':'Nuestro Socio Global','euroalba.title':'Parte de <em>EuroAlba Holding</em>',
    'euroalba.desc':'SUNOVA opera bajo el paraguas de EuroAlba Holding Group — empresa internacional con sede en Abu Dhabi, EAU, con presencia en más de 15 países. Hemos realizado proyectos icónicos como Qasr Al Watan — el Palacio Presidencial de Abu Dhabi — y cientos de proyectos de lujo en todo el mundo.',
    'euroalba.link': IC.globe + ' Visitar euroalba.ae',
    'wc1.title':'15+ Años de Experiencia','wc1.desc':'Fundados en 2010 en Abu Dhabi, EAU. Quince años realizando proyectos de lujo internacionales.',
    'wc2.title':'Estándares Europeos','wc2.desc':'Tecnología italiana, certificaciones internacionales y procesos de trabajo según los más altos estándares europeos.',
    'wc3.title':'Proyectos Presidenciales','wc3.desc':'Trabajamos en el Palacio Presidencial Qasr Al Watan de Abu Dhabi — la garantía definitiva de calidad absoluta.',
    'ea.stat1':'Años de Experiencia','ea.stat2':'Proyectos Globales','ea.stat3':'Países en el Mundo',
    'ea.proj.tag':'Nuestros Proyectos Destacados','ea.proj.title':'Obras Realizadas en Todo el Mundo',
    'ea.why.tag':'Por Qué Elegirnos','ea.why.title':'Experiencia Presidencial.<br/>Estándares Europeos.',

    /* Admin login */
    'login.brand':'SUNOVA · ADMIN',
    'login.title':'Iniciar sesión',
    'login.sub':'Solo para personal autorizado.',
    'login.user':'Usuario',
    'login.pass':'Contraseña',
    'login.submit':'Entrar',
    'login.err.credentials':'Usuario o contraseña incorrectos.',
    'login.err.locked':'Demasiados intentos de acceso fallidos. Inténtelo de nuevo más tarde.',
    'login.err.config':'La cuenta de administrador no está configurada.',
    'error.rate_limit':'Demasiadas solicitudes. Inténtelo de nuevo más tarde.'
  }
};
