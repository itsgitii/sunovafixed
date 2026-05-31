/* ═══════════════════════════════════════════════════════════════
   LEGAL POLICIES — modal that shows Privacy / Data Protection /
                    Cookies / Terms (all 2026 GDPR-aligned, Albanian).
                    Triggered by any [data-legal-open] link.
═══════════════════════════════════════════════════════════════ */
(function initLegalPolicies() {
  const modal = document.getElementById('legalModal');
  const title = document.getElementById('legalTitle');
  const body  = document.getElementById('legalBody');
  if (!modal || !title || !body) return;

  const docs = {

    /* ─── PRIVACY POLICY 2026 ──────────────────────────────── */
    privacy: {
      title: 'Privacy Policy 2026',
      html: `
        <p class="legal-note">E fundit e përditësuar: 1 Janar 2026 · Kontrollues i të dhënave: SUNOVA sh.p.k., Tiranë, Shqipëri · Kontakt: info@sunova.al</p>

        <h3>1. Hyrje dhe qëllimi i kësaj politike</h3>
        <p>SUNOVA sh.p.k. (më poshtë "SUNOVA", "ne", "kompania") merr seriozisht privatësinë tuaj dhe angazhohet të trajtojë të dhënat tuaja personale me transparencë, integritet dhe në përputhje me Ligjin Nr. 9887/2008 "Për mbrojtjen e të dhënave personale" dhe ndryshimet e tij, si dhe me Rregulloren e Përgjithshme të Mbrojtjes së të Dhënave (GDPR) të Bashkimit Europian Nr. 2016/679, e cila vlen si standard ndërkombëtar referimi për operacionet tona dixhitale.</p>
        <p>Kjo Politikë e Privatësisë shpjegon se cilat të dhëna personale mbledhim, si i përdorim, kujt mund t'i ndajmë, për sa kohë i ruajmë dhe cilat janë të drejtat tuaja si subjekt i të dhënave. Ju lutemi ta lexoni me kujdes para se të dërgoni ndonjë kërkesë, formular ose komunikim me ne.</p>

        <h3>2. Identiteti dhe kontakti i kontrolluesit</h3>
        <ul>
          <li><strong>Kompania:</strong> SUNOVA sh.p.k.</li>
          <li><strong>Adresa:</strong> Tiranë, Shqipëri</li>
          <li><strong>Email:</strong> info@sunova.al</li>
          <li><strong>Telefon:</strong> +355 00 000 0000</li>
          <li><strong>Orari i punës:</strong> E Hënë – E Shtunë, 08:00–18:00</li>
        </ul>
        <p>Për çdo çështje që lidhet me mbrojtjen e të dhënave personale, mund të na kontaktoni direkt në adresën e emailit të mësipërm, me subjektin: "Kërkesë për Mbrojtjen e të Dhënave".</p>

        <h3>3. Kategoritë e të dhënave personale që mbledhim</h3>
        <p>SUNOVA mbledh vetëm të dhënat minimale të nevojshme për qëllimet e specifikuara më poshtë. Kategoritë kryesore të të dhënave janë:</p>
        <ul>
          <li><strong>Të dhëna identifikuese:</strong> emri dhe mbiemri, numri i telefonit, adresa e emailit.</li>
          <li><strong>Të dhëna kontakti:</strong> adresa fizike e pronës, qyteti/zona, preferencat e komunikimit.</li>
          <li><strong>Të dhëna teknike të pronës:</strong> lloji i pronës, sipërfaqja e çatisë, nevojat energjetike, sistemi aktual i energjisë.</li>
          <li><strong>Të dhëna të porosisë:</strong> produkti i zgjedhur, paketën e interesit, parametrat e instalimit.</li>
          <li><strong>Të dhëna teknike dixhitale:</strong> adresa IP (e anonimizuar ku është e mundur), lloji i pajisjes dhe browser-it, koha dhe data e aksesit, faqet e vizituara brenda domeneve tona, preferencat e gjuhës dhe cookies.</li>
          <li><strong>Të dhëna të komunikimit:</strong> korrespondenca me email ose mesazhe, shënimet e bisedave të shërbimit ndaj klientit.</li>
        </ul>
        <p>SUNOVA nuk mbledh dhe nuk kërkon kurrë të dhëna personale sensitive si numra të kartave të kreditit, numra të ID-së kombëtare, të dhëna shëndetësore, të dhëna biometrike ose informacion mbi bindjet politike apo fetare.</p>

        <h3>4. Baza ligjore për përpunimin e të dhënave</h3>
        <p>Çdo aktivitet përpunimi të të dhënave bazohet në një nga bazat ligjore të mëposhtme sipas nenit 6 të GDPR:</p>
        <ul>
          <li><strong>Ekzekutimi i kontratës (Art. 6(1)(b)):</strong> kur përpunimi është i nevojshëm për të realizuar shërbimin e kërkuar, si p.sh. përgatitja e ofertës, planifikimi i instalimit dhe ofrimi i garanciasë.</li>
          <li><strong>Detyrimi ligjor (Art. 6(1)(c)):</strong> kur ligji shqiptar ose europian kërkon ruajtjen ose raportimin e të dhënave të caktuara (p.sh. fatura, kontrata, dokumenta fiskalë).</li>
          <li><strong>Interesi legjitim (Art. 6(1)(f)):</strong> kur SUNOVA ka interes legjitim dhe proporcional si siguria e sistemit, parandalimi i mashtrimeve dhe përmirësimi i shërbimeve, me kusht që interesat tona të mos tejkalojnë të drejtat dhe liritë tuaja.</li>
          <li><strong>Pëlqimi (Art. 6(1)(a)):</strong> kur keni dhënë pëlqimin tuaj të qartë dhe vullnetar, p.sh. për dërgimin e ofertave promocionale ose për cookies analitike. Mund ta tërhiqni këtë pëlqim në çdo moment.</li>
        </ul>

        <h3>5. Qëllimet e përpunimit</h3>
        <p>Të dhënat tuaja personale përpunohen vetëm për qëllimet e mëposhtme:</p>
        <ul>
          <li>Marrja, shqyrtimi dhe përgatitja e ofertave dhe propozimeve teknike.</li>
          <li>Komunikimi me ju para, gjatë dhe pas shërbimit të instalimit.</li>
          <li>Organizimi i vizitave teknike, matjeve të pronës dhe planifikimit të instalimit.</li>
          <li>Lëshimi i faturave, kontratave dhe dokumenteve të garanciasë.</li>
          <li>Ofrimi i mbështetjes pas shitjes dhe administrimi i ankesave dhe kërkesave të garanciasë.</li>
          <li>Dërgimi i komunikimeve informative, promovuese ose edukative, vetëm nëse keni dhënë pëlqimin tuaj.</li>
          <li>Përmirësimi i faqes sonë të internetit, produkteve dhe shërbimeve bazuar në analizat e anonimizuara të trafikut.</li>
          <li>Pajtueshmëria me detyrimet ligjore, fiskale dhe rregullatore.</li>
          <li>Mbrojtja e të drejtave ligjore të SUNOVA në rast mosmarrëveshjesh.</li>
        </ul>

        <h3>6. Marrësit dhe ndarja me palë të treta</h3>
        <p>SUNOVA nuk shet, nuk jep me qira dhe nuk tregton të dhënat tuaja personale. Të dhënat mund të ndahen vetëm në rastet e mëposhtme dhe me garancitë e duhura:</p>
        <ul>
          <li><strong>Partnerët e instalimit:</strong> teknikët dhe ekipet e instalimit që kryejnë punën fizike në pronën tuaj, me kontratë konfidencialiteti.</li>
          <li><strong>Ofruesit e shërbimeve teknike:</strong> platformat e emailit, shërbimeve cloud dhe CRM të cilat mund të procesojnë të dhëna si nënprocesues, me marrëveshje të procesimit të të dhënave (DPA) të nënshkruar.</li>
          <li><strong>Autoritetet publike:</strong> kur kërkohet nga ligji shqiptar, urdhri gjyqësor ose institucione shtetërore me kompetencë ligjore.</li>
          <li><strong>Auditorë dhe konsulentë ligjorë:</strong> vetëm kur është e nevojshme dhe me detyrim konfidencialiteti.</li>
        </ul>
        <p>Asnjë transferim ndërkombëtar i të dhënave nuk bëhet jashtë Shqipërisë pa masat e duhura mbrojtëse sipas GDPR (Standardklauzolave Kontraktuale ose mekanizmave të tjerë të njohura).</p>

        <h3>7. Periudhat e ruajtjes</h3>
        <ul>
          <li><strong>Kërkesat për ofertë pa blerje:</strong> maksimumi 24 muaj nga data e fundit të kontaktit.</li>
          <li><strong>Të dhënat e klientëve me kontratë:</strong> 10 vjet pas mbarimit të garanciasë ose kontratës, sipas detyrimit fiskal shqiptar.</li>
          <li><strong>Fatura dhe dokumente fiskale:</strong> 5–10 vjet sipas Ligjit të Kontabilitetit.</li>
          <li><strong>Komunikimet e emailit:</strong> 3 vjet nga komunikimi i fundit.</li>
          <li><strong>Cookies analitike:</strong> maksimumi 13 muaj nga data e vendosjes.</li>
          <li><strong>Log-et e aksesit dixhital:</strong> 90 ditë, pastaj fshihen automatikisht.</li>
        </ul>
        <p>Pas skadimit të periudhës së ruajtjes, të dhënat fshihen ose anonimiten në mënyrë të sigurt dhe të pakthyeshme.</p>

        <h3>8. Të drejtat tuaja si subjekt i të dhënave</h3>
        <p>Në pajtim me GDPR dhe ligjin shqiptar, keni të drejtat e mëposhtme, të cilat mund t'i ushtroni duke na dërguar kërkesë me email në info@sunova.al:</p>
        <ul>
          <li><strong>E drejta e aksesit (Art. 15 GDPR):</strong> të merrni konfirmim nëse po përpunohen të dhënat tuaja dhe të merrni një kopje të tyre.</li>
          <li><strong>E drejta e korrigjimit (Art. 16):</strong> të korrigjoni të dhëna të pasakta ose të plotësoni të dhëna të paplota.</li>
          <li><strong>E drejta e fshirjes ("e drejta për t'u harruar") (Art. 17):</strong> të kërkoni fshirjen e të dhënave tuaja kur ato nuk janë më të nevojshme, kur tërhiqni pëlqimin ose kur ka kundërshtim të ligjshëm ndaj përpunimit.</li>
          <li><strong>E drejta e kufizimit të përpunimit (Art. 18):</strong> të kufizoni mënyrën se si përdorim të dhënat tuaja ndërsa shqyrtojmë një kërkesë ose mosmarrëveshje.</li>
          <li><strong>E drejta e transportueshmërisë (Art. 20):</strong> të merrni të dhënat tuaja në format të strukturuar dhe të lexueshëm nga makina, ku përpunimi bazohet në kontratë ose pëlqim.</li>
          <li><strong>E drejta e kundërshtimit (Art. 21):</strong> të kundërshtoni përpunimin e bazuar në interesin tonë legjitim, duke përfshirë marketingun direkt.</li>
          <li><strong>E drejta ndaj vendimeve të automatizuara (Art. 22):</strong> të mos jeni subjekt i vendimeve që bazohen vetëm në përpunim të automatizuar, nëse ato vendime kanë efekte të rëndësishme juridike ose të ngjashme.</li>
          <li><strong>E drejta e tërheqjes së pëlqimit:</strong> ta tërhiqni pëlqimin në çdo moment pa ndikuar mbi ligjshmërinë e përpunimit para tërheqjes.</li>
        </ul>
        <p>Do t'i përgjigjemi çdo kërkese brenda 30 ditëve kalendarike. Nëse kërkesa është komplekse, afati mund të zgjatet me 60 ditë të tjera me njoftim paraprak. Shërbimi i ushtrimit të të drejtave është falas, përveç rasteve kur kërkesat janë tërthorazi të paarsyeshme ose të tepërta.</p>

        <h3>9. E drejta e ankesës ndaj autoritetit mbikëqyrës</h3>
        <p>Nëse besoni se të drejtat tuaja janë shkelur, keni të drejtë të paraqisni ankesë pranë:</p>
        <ul>
          <li><strong>Komisioneri për të Drejtën e Informimit dhe Mbrojtjen e të Dhënave Personale (KDIMDP)</strong>, Tiranë, Shqipëri — <a href="https://www.idp.al" target="_blank" rel="noopener">www.idp.al</a></li>
          <li>Ose autoritetit mbikëqyrës të çdo shteti anëtar të BE-së ku banoni ose punoni, nëse keni ndërveprim me operacionet europiane.</li>
        </ul>

        <h3>10. Siguria e të dhënave</h3>
        <p>SUNOVA zbaton masa të duhura teknike dhe organizative për të mbrojtur të dhënat tuaja personale kundër aksesit të paautorizuar, humbjes aksidentale, ndryshimit ose shkatërrimit. Masat përfshijnë:</p>
        <ul>
          <li>Enkriptim SSL/TLS për të gjitha komunikimet e faqes dhe formularëve.</li>
          <li>Akses i bazuar në role (RBAC) me autentikim të fortë për stafin.</li>
          <li>Backup-e të rregullta dhe të enkriptuara të të dhënave kritike.</li>
          <li>Auditim periodik i aksesit dhe i ngjarjeve të sistemit.</li>
          <li>Trajnim i stafit mbi mbrojtjen e të dhënave dhe protokollet e sigurisë.</li>
          <li>Procedura të dokumentuara për reagimin ndaj incidenteve të sigurisë.</li>
        </ul>
        <p>Në rast të shkeljes së të dhënave personale që paraqet rrezik të lartë për të drejtat dhe liritë tuaja, do t'ju njoftojmë pa vonesë të panevojshme dhe, sipas ligjit, do ta raportojmë tek autoriteti mbikëqyrës brenda 72 orëve.</p>

        <h3>11. Lidhjet me faqe të treta</h3>
        <p>Faqja jonë mund të përmbajë lidhje me faqe të treta si EuroAlba.ae ose platforma sociale. SUNOVA nuk mban përgjegjësi për praktikat e privatësisë të atyre faqeve dhe ju rekomandojmë të lexoni politikat e tyre përkatëse.</p>

        <h3>12. Ndryshimet e kësaj politike</h3>
        <p>SUNOVA rezervon të drejtën të ndryshojë këtë Politikë Privatësie në çdo moment, në radhë të parë për t'u përshtatur me ndryshimet ligjore, teknologjike ose operacionale. Çdo ndryshim material do të njoftohet me email ose me njoftim të dukshëm në faqe. Data e "Fundit të përditësimit" në krye të këtij dokumenti do të ndryshohet me çdo revision.</p>
        <p>Vazhdimi i përdorimit të faqes ose shërbimeve tona pas njoftimit të ndryshimeve konsiderohet pranim i politikës së re.</p>
      `
    },

    /* ─── DATA PROTECTION POLICY 2026 ──────────────────────── */
    protection: {
      title: 'Data Protection Policy 2026',
      html: `
        <p class="legal-note">E fundit e përditësuar: 1 Janar 2026 · SUNOVA sh.p.k., Tiranë, Shqipëri · E vlefshme për të gjitha operacionet e kompanisë dhe nënprocesuesit.</p>

        <h3>1. Qëllimi dhe fusha e zbatimit</h3>
        <p>Kjo Politikë e Mbrojtjes së të Dhënave (PMD) përshkruan kornizën e brendshme të SUNOVA sh.p.k. për sigurimin e përputhshmërisë me Ligjin Nr. 9887/2008 dhe GDPR Europiane. Ajo zbatohet për të gjithë stafin, kontraktorët, partnerët dhe nënprocesuesit që trajtojnë të dhëna personale në emër të SUNOVA.</p>

        <h3>2. Parimet themelore të mbrojtjes</h3>
        <p>Çdo aktivitet i SUNOVA që implikon të dhëna personale duhet të respektojë këto parime të padhunueshme:</p>
        <ul>
          <li><strong>Ligjshmëria, drejtësia dhe transparenca:</strong> të dhënat përpunohen me bazë ligjore të qartë dhe subjekti njoftohet me kohë dhe sinqerisht.</li>
          <li><strong>Kufizimi i qëllimit:</strong> të dhënat mblidhen për qëllime të caktuara, eksplicite dhe legjitimë dhe nuk përpunohen për qëllime të papajtueshme.</li>
          <li><strong>Minimizimi i të dhënave:</strong> mbledhim vetëm atë që është e nevojshme, adekuate dhe relevante për qëllimin.</li>
          <li><strong>Saktësia:</strong> to dhënat mbahen të sakta dhe të përditësuara; ato të pasakta korrigjohen ose fshihen pa vonesë.</li>
          <li><strong>Kufizimi i ruajtjes:</strong> të dhënat ruhen vetëm për aq kohë sa është e nevojshme dhe e justifikuar.</li>
          <li><strong>Integriteti dhe konfidencialiteti:</strong> të dhënat mbrohen nga përpunimi i paautorizuar, i paligjshëm, humbja, shkatërrimi ose dëmtimi aksidental.</li>
          <li><strong>Llogaridhënia:</strong> SUNOVA është në gjendje të demonstrojë pajtueshmërinë me të gjitha parimet e mësipërme.</li>
        </ul>

        <h3>3. Rolet dhe përgjegjësitë</h3>
        <ul>
          <li><strong>Kontrollues i të dhënave:</strong> SUNOVA sh.p.k. përcakton qëllimet dhe mjetet e përpunimit të të dhënave personale.</li>
          <li><strong>Personi përgjegjës për mbrojtjen e të dhënave:</strong> kontakti i brendshëm i caktuar nga drejtoria, i arritshëm në info@sunova.al.</li>
          <li><strong>Stafi:</strong> ka detyrim konfidencialiteti dhe trajnohet rregullisht mbi protokollet e privatësisë dhe sigurisë.</li>
          <li><strong>Nënprocesuesit:</strong> çdo partner i jashtëm që aksesohet ndaj të dhënave personale duhet të nënshkruajë Marrëveshje Procesimi të të Dhënave (DPA) sipas nenit 28 GDPR.</li>
        </ul>

        <h3>4. Masat teknike të mbrojtjes</h3>
        <ul>
          <li>Enkriptim i të dhënave gjatë transferimit (TLS 1.2+) dhe në pushim (AES-256 ku është e aplikueshme).</li>
          <li>Autentikim me dy faktorë (2FA) për sisteme që aksesohen të dhënat e klientëve.</li>
          <li>Kontrolle të aksesit bazuar në role minimale të nevojshme (parimi i privilegjit minimal).</li>
          <li>Menaxhim i centralizuar i pajisjeve dhe politikat e fshirjes së sigurt të të dhënave.</li>
          <li>Skanim periodik për dobësi dhe update-e të rregullta të softuerit dhe sistemeve operative.</li>
          <li>Monitorim i log-eve të aksesit dhe sistemeve të alarmit për aktivitete të pazakonta.</li>
          <li>Backup-e të automatizuara, të enkriptuara dhe të testuara periodikisht.</li>
          <li>Izolim i rrjetit dhe firewall-e për sistemet kritike.</li>
        </ul>

        <h3>5. Masat organizative të mbrojtjes</h3>
        <ul>
          <li>Politika e kompjuterit të pastër (clear desk policy) dhe ekraneve të bllokuara.</li>
          <li>Trajnim i detyruar vjetor i stafit mbi GDPR dhe mbrojtjen e të dhënave.</li>
          <li>Procedura e dokumentuar për menaxhimin e incidenteve dhe shkelje të të dhënave.</li>
          <li>Vlerësim i ndikimit mbi mbrojtjen e të dhënave (DPIA) para çdo ndryshimi të procesit që mund të sjellë rrezik të lartë.</li>
          <li>Regjistrim i aktiviteteve të përpunimit (ROPA) i azhurnuar çdo vit.</li>
          <li>Procedurë e kontrolluar për asgjësimin fizik të dokumentave dhe pajisjeve.</li>
        </ul>

        <h3>6. Vlerësimi i ndikimit mbi mbrojtjen e të dhënave (DPIA)</h3>
        <p>SUNOVA kryen DPIA kur planifikon të ndryshojë ose të nisë procese të reja të përpunimit që mund të rezultojnë në rrezik të lartë për të drejtat dhe liritë e personave fizikë, siç kërkohet nga neni 35 i GDPR. Rezultatet e DPIA-s dokumentohen dhe ruhen nga personi përgjegjës.</p>

        <h3>7. Transferimi ndërkombëtar i të dhënave</h3>
        <p>SUNOVA nuk transferon të dhëna personale jashtë Shqipërisë ose Zonës Ekonomike Europiane (ZEE) pa garancitë e duhura ligjore. Kur përdoret softuer cloud me serverë jashtë ZEE, sigurohet:</p>
        <ul>
          <li>Ekzistenca e një vendimi adekuate nga Komisioni Europian, ose</li>
          <li>Klauzo Standarde Kontraktuale (SCC) të aprovuara nga Komisioni Europian, ose</li>
          <li>Mekanizëm tjetër i ligjshëm i transferimit sipas Kapitullit V GDPR.</li>
        </ul>

        <h3>8. Menaxhimi i incidenteve dhe shkeljeve të të dhënave</h3>
        <p>Në rast dyshimi ose konfirmimi të shkeljes së të dhënave personale:</p>
        <ul>
          <li>Stafi raporton menjëherë tek personi përgjegjës i brendshëm (brenda 4 orësh nga njohja).</li>
          <li>Personi përgjegjës vlerëson rrezikun dhe, nëse ka rrezik të mundshëm, njofton Komisionerin brenda 72 orëve.</li>
          <li>Nëse rreziku është i lartë për individët, ata njoftohen pa vonesë të panevojshme me informacion të qartë dhe këshilla mbrojtëse.</li>
          <li>Çdo incident dokumentohet, analizohet dhe pasojnë masat korrigjuese.</li>
        </ul>

        <h3>9. Regjistri i aktiviteteve të përpunimit (ROPA)</h3>
        <p>SUNOVA mban një regjistër të brendshëm të detajuar (ROPA) të gjitha aktiviteteve të përpunimit sipas nenit 30 GDPR. Ky regjistër aktualizohet rregullisht dhe disponohet për inspektim nga autoriteti mbikëqyrës me kërkesë.</p>

        <h3>10. Rishikimi dhe azhurnimi i kësaj politike</h3>
        <p>Kjo PMD rishikohet të paktën çdo 12 muaj, ose herë të tjera kur ndodhin ndryshime të rëndësishme ligjore, teknologjike ose organizative. Versioni i fundit është gjithmonë i disponueshëm në faqen tonë të internetit.</p>
      `
    },

    /* ─── COOKIES POLICY 2026 ──────────────────────────────── */
    cookies: {
      title: 'Cookies Policy 2026',
      html: `
        <p class="legal-note">E fundit e përditësuar: 1 Janar 2026 · SUNOVA sh.p.k. · Zbatohet për faqen sunova.al dhe të gjitha nënfaqet.</p>

        <h3>1. Çfarë janë cookies dhe teknologjitë e ngjashme</h3>
        <p>Cookies janë skedarë të vegjël teksti që faqja juaj e internetit ruan në pajisjen tuaj (kompjuter, tablet, telefon) kur vizitoni një faqe. Ato ndihmojnë faqen të "kujtojë" informacionin nga vizita juaj e mëparshme dhe ofrojnë funksionalitete të ndryshme.</p>
        <p>Krahas cookies tradicionale, SUNOVA mund të përdorë edhe:</p>
        <ul>
          <li><strong>Web beacons (pixel-e transparentë):</strong> imazhe shumë të vogla të integruara në faqe ose email, që ndihmojnë të maten hapjet dhe klikimeve.</li>
          <li><strong>localStorage / sessionStorage:</strong> mekanizma të ngjashëm me cookies që ruajnë të dhëna brenda browser-it tuaj, si preferencat e gjuhës dhe zgjedhjet e cookies.</li>
          <li><strong>Skriptet e palëve të treta:</strong> kode të integruara nga ofrues si Google Analytics, Meta Pixel ose platforme të tjera (vetëm me pëlqimin tuaj).</li>
        </ul>

        <h3>2. Llojet e cookies që përdorim</h3>

        <h4>2.1 Cookies strictement të nevojshme (Strictly Necessary)</h4>
        <p>Këto cookies janë absolutisht të nevojshme për funksionimin e faqes dhe nuk mund të çaktivizohen. Ato nuk ruajnë informacion personal të identifikueshëm dhe nuk kërkojnë pëlqim.</p>
        <ul>
          <li><strong>sunova_cookie_choice_2026:</strong> ruan zgjedhjen tuaj mbi cookies (pranim/refuzim). Kohëzgjatja: 365 ditë.</li>
          <li><strong>sunova-lang:</strong> ruan preferencën e gjuhës që keni zgjedhur. Kohëzgjatja: sesioni / 365 ditë.</li>
          <li><strong>XSRF-TOKEN / _csrf:</strong> mbron formularët kundër sulmeve CSRF (Cross-Site Request Forgery). Kohëzgjatja: sesioni.</li>
          <li><strong>Cookies të sesionit të serverit:</strong> identifikojnë sesionin tuaj aktiv gjatë vizitës. Fshihen automatikisht kur mbyllni browser-in.</li>
        </ul>

        <h4>2.2 Cookies funksionale / të preferencës</h4>
        <p>Këto cookies kujtojnë zgjedhjet tuaja dhe personalizojnë përvojën. Nuk janë absolutisht të nevojshme, por pa to disa funksione mund të mos funksionojnë siç duhet.</p>
        <ul>
          <li>Preferenca e gjuhës dhe rajonit.</li>
          <li>Zgjedhjet e produkteve ose kategoritë e interesit.</li>
          <li>Parametrat e display-it (madhësia e fontit, tema vizuale).</li>
        </ul>
        <p>Kohëzgjatja: deri 12 muaj. Bazë ligjore: interesi legjitim (UX) ose pëlqimi ku kërkohet.</p>

        <h4>2.3 Cookies analitike / të performancës</h4>
        <p>Këto cookies mbledhin informacion i anonimizuar për mënyrën se si vizitorët përdorin faqen. Na ndihmojnë të kuptojmë cilat faqe janë më të vizituara, ku ndalen vizitorët dhe si mund ta përmirësojmë UX. Të dhënat nuk janë të lidhura me identitetin tuaj personal.</p>
        <ul>
          <li><strong>Google Analytics (_ga, _gid, _gat):</strong> matin numrin e vizitorëve, sesionet, faqet e vizituara, kohëzgjatjen dhe burimet e trafikut. IP-ja është e anonimizuar. Kohëzgjatja: _ga 2 vjet, _gid 24 orë, _gat 1 minutë.</li>
          <li><strong>Hotjar (_hjSession, _hjid):</strong> nëse aktivizohet, regjistron heatmaps dhe sjellje të përgjithshme të vizitorëve (pa të dhëna personale). Kohëzgjatja: deri 365 ditë.</li>
        </ul>
        <p><strong>Këto cookies aktivizohen vetëm kur klikoni "Prano".</strong> Nëse klikoni "Refuzo", nuk vendosen dhe nuk mbledhin asnjë të dhënë.</p>

        <h4>2.4 Cookies marketingu / reklamimi (aktualisht jo aktive)</h4>
        <p>SUNOVA në këtë moment nuk përdor cookies reklamimi ose platforme të retargetingut (si Meta Ads Pixel, Google Ads remarketing etj.) pa pëlqimin tuaj eksplicit. Nëse e aplikojmë në të ardhmen, do t'ju njoftojmë me banner-in e cookies dhe do të kërkojmë pëlqim të ri.</p>

        <h3>3. Cookies të palëve të treta</h3>
        <p>Faqja mund të ngarkojë resurse nga palë të treta si Google Fonts, Unsplash (fotografi) ose CDN-e publike. Këta ofrues mund të vendosin cookies ose të mbledhin adresën IP si pjesë normale e funksionimit të tyre CDN. SUNOVA nuk kontrollon cookies e vendosura nga palë të treta dhe ju rekomandojmë të lexoni politikat e tyre të privatësisë.</p>

        <h3>4. Si të menaxhoni cookies</h3>
        <p>Keni disa mundësi për të kontrolluar cookies:</p>
        <ul>
          <li><strong>Banner-i i cookies SUNOVA:</strong> kur vizitoni faqen për herë të parë, shfaqet banner-i ku mund të pranoni ose refuzoni cookies jo-thelbësore. Zgjedhja ruhet dhe mund ta ndryshoni duke fshirë cookies e browser-it.</li>
          <li><strong>Cilësimet e browser-it:</strong> çdo browser modern ju lejon të menaxhoni, bllokoni ose fshini cookies. Udhëzime specifike:</li>
          <ul>
            <li>Chrome: Cilësimet → Privatësia dhe siguria → Cookies dhe të dhënat e tjera të faqes.</li>
            <li>Firefox: Opsionet → Privatësia dhe siguria → Cookies dhe të dhënat e faqes.</li>
            <li>Safari: Preferencat → Privatësia → Menaxho të dhënat e faqes.</li>
            <li>Edge: Cilësimet → Cookies dhe lejet e faqes → Menaxho dhe fshi cookies.</li>
          </ul>
          <li><strong>Opt-out i Google Analytics:</strong> mund të instaloni <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">shtesat e browser-it të Google</a> për të bllokuar mbledhjen e të dhënave nga Google Analytics.</li>
          <li><strong>Mjetet e industrisë:</strong> platformat si <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">Your Online Choices</a> ofrojnë opt-out kolektiv nga cookies reklamuese.</li>
        </ul>
        <p><strong>Kujdes:</strong> bllokimi ose fshirja e të gjitha cookies mund të ndikojë funksionalitetin e faqes. Cookies thelbësore nuk mund të çaktivizohen pa prishur funksionimin bazë.</p>

        <h3>5. Ruajtja dhe periudhat e skadimit</h3>
        <p>Cookies klasifikohen sipas kohëzgjatjes:</p>
        <ul>
          <li><strong>Cookies të sesionit:</strong> fshihen automatikisht kur mbyllni browser-in ose tab-in.</li>
          <li><strong>Cookies persistente:</strong> ruhen në pajisje deri sa të skadojnë ose t'i fshini manualisht. Periudha varion nga 1 minutë (_gat) deri në 2 vjet (_ga).</li>
        </ul>

        <h3>6. Bazat ligjore për cookies</h3>
        <ul>
          <li>Cookies thelbësore: interesi legjitim i SUNOVA për të operuar faqen dhe nuk kërkojnë pëlqim (Recital 47 GDPR).</li>
          <li>Cookies funksionale dhe analitike: bazuar në pëlqimin e qartë të dhënë nëpërmjet banner-it tonë të cookies (Art. 6(1)(a) GDPR dhe Direktiva e-Privacy 2002/58/EC).</li>
        </ul>

        <h3>7. Ndryshimet e kësaj politike</h3>
        <p>Kjo politikë mund të azhurnohet herë pas here për të reflektuar ndryshimet teknologjike, ligjore ose të shërbimit. Çdo ndryshim material do të njoftohet nëpërmjet banner-it të ri të cookies ose njoftimit në faqe. Data e revizionit do të ndryshohet në krye të dokumentit.</p>

        <h3>8. Kontakti</h3>
        <p>Për çdo pyetje mbi cookies ose privatësinë: <strong>info@sunova.al</strong></p>
      `
    },

    /* ─── TERMS & CONDITIONS 2026 ──────────────────────────── */
    terms: {
      title: 'Termat & Kushtet 2026',
      html: `
        <p class="legal-note">E fundit e përditësuar: 1 Janar 2026 · SUNOVA sh.p.k., Tiranë, Shqipëri · Ligji shqiptar i zbatueshëm.</p>

        <h3>1. Pranimi i kushteve</h3>
        <p>Duke aksesuar dhe përdorur faqen e internetit sunova.al dhe shërbimet e SUNOVA sh.p.k. (më poshtë "SUNOVA" ose "kompania"), deklaroni se keni lexuar, kuptuar dhe pranuar plotësisht këto Terma dhe Kushte (T&K). Nëse nuk pranoni ndonjë prej kushteve, ju lutemi mos e përdorni faqen ose shërbimet tona.</p>
        <p>Këto T&K zbatohen për të gjitha vizitat në faqe, kërkesat për ofertë, kontratat e shërbimit dhe komunikimet e çdo lloji me SUNOVA. Ato lexohen paralelisht me Politikën e Privatësisë dhe Politikën e Cookies.</p>

        <h3>2. Identiteti i kompanisë</h3>
        <ul>
          <li><strong>Emri:</strong> SUNOVA sh.p.k.</li>
          <li><strong>Veprimtaria:</strong> Shpërndarje, instalim dhe servisim i sistemeve fotovoltaike, dusheve diellore dhe produkteve të energjisë së rinovueshme.</li>
          <li><strong>Selia:</strong> Tiranë, Shqipëri</li>
          <li><strong>Email:</strong> info@sunova.al</li>
          <li><strong>Telefon:</strong> +355 00 000 0000</li>
          <li><strong>Partneritet ndërkombëtar:</strong> SUNOVA operon në kuadrin e EuroAlba Holding Group, Abu Dhabi, UAE.</li>
        </ul>

        <h3>3. Shërbimet dhe produktet</h3>
        <p>SUNOVA ofron produktet dhe shërbimet e mëposhtme:</p>
        <ul>
          <li>Sisteme fotovoltaike (panele monokristaline dhe sisteme të plota).</li>
          <li>Dushe diellore inoks AISI 304/316L me kapacitete të ndryshme.</li>
          <li>Ngrohës uji diellor me kolektorë tubularë nën presion.</li>
          <li>Invertorë hibridë dhe inteligjentë me monitorim WiFi.</li>
          <li>Akumulatorë energjie LiFePO4.</li>
          <li>Instalim, montim dhe shërbim pas shitjes.</li>
          <li>Konsultë teknike falas dhe studim fizibiliteti.</li>
        </ul>
        <p>Të gjitha specifikat teknike, çmimet dhe disponueshmëria e produkteve janë subjekt i ndryshimit dhe konfirmohen vetëm nga ekipi teknik i SUNOVA pas vlerësimit të pronës.</p>

        <h3>4. Kërkesat për ofertë dhe porositë</h3>
        <p>4.1 Dërgimi i formularit të kontaktit ose kërkesës për ofertë nëpërmjet faqes nuk krijon asnjë detyrim kontraktual ose financiar për asnjërin prej palëve.</p>
        <p>4.2 Oferta teknike përgatitet pas vizitës fizike ose matjes virtuale të pronës dhe mbetet e vlefshme për 30 ditë kalendarike nga data e lëshimit, përveç nëse specifikohet ndryshe me shkrim.</p>
        <p>4.3 Konfirmimi i porosisë dhe fillimi i procesit të instalimit bëhen ekskluzivisht nëpërmjet kontratës së shkruar dhe nënshkrimit të të dyja palëve.</p>
        <p>4.4 SUNOVA rezervon të drejtën të refuzojë ose modifikojë çdo ofertë nëse gjenden kushte teknike ose strukturore të pronës që e bëjnë instalimin të pamundur, të rrezikshëm ose joeficent.</p>

        <h3>5. Çmimet dhe pagesa</h3>
        <p>5.1 Të gjitha çmimet e publikuara në faqe janë orientuese dhe nuk përfshijnë kostot e instalimit, nëse nuk specifikohet ndryshe.</p>
        <p>5.2 Çmimi final konfirmohet me shkrim në ofertën teknike dhe kontratën e shërbimit.</p>
        <p>5.3 SUNOVA ofron mundësi pagese me këste me interes 0% (nën kushte dhe partneritet bankar specifik, i konfirmueshëm me ekipin e shitjeve).</p>
        <p>5.4 Çmimet janë në Euro (EUR) ose Lekë Shqiptare (ALL) sipas kontratës. SUNOVA nuk mban përgjegjësi për luhatjet e kursit të këmbimit.</p>
        <p>5.5 Çdo ndryshim çmimi pas nënshkrimit të kontratës është i pavlefshëm pa aprovim me shkrim nga të dyja palët.</p>

        <h3>6. Instalimi dhe afatet</h3>
        <p>6.1 SUNOVA synon të kryejë instalimin brenda 48 orëve pune nga data e konfirmimit të plotë të porosisë dhe disponueshmërisë së të gjitha materialeve, megjithatë afate specifike konfirmohen me shkrim.</p>
        <p>6.2 Klienti detyrohet të sigurojë aksesin e nevojshëm në pronë, sipëfaqen e çatisë ose zonës së instalimit, si dhe çdo leje ndërtimi ose administrative të nevojshme nga autoritetet lokale.</p>
        <p>6.3 SUNOVA nuk mban përgjegjësi për vonesa që rezultojnë nga rrethanat jashtë kontrollit tonë, duke përfshirë: mosdhënien e aksesit nga klienti, mungesa e materialeve për shkak të pamundësive të zinxhirit të furnizimit, forza majore ose kushte klimatike ekstreme.</p>
        <p>6.4 Klienti duhet të informojë SUNOVA menjëherë për çdo ndryshim të rrethanave që mund të ndikojë instalimin.</p>

        <h3>7. Garancia dhe shërbimi pas shitjes</h3>
        <p>7.1 Garancia e produkteve SUNOVA ofrohet sipas kushteve specifike të çdo produkti:</p>
        <ul>
          <li>Panele fotovoltaike: garanci lineare 25 vjet për performancën (humbje jo më shumë se 20% e performancës fillestare deri në vitin e 25-të).</li>
          <li>Invertorë dhe pajisje elektronike: garanci 5–10 vjet sipas prodhuesit.</li>
          <li>Dushe dhe ngrohës diellore inoks: garanci strukturore 5 vjet, korozion i garantuar (inoks 316L).</li>
          <li>Akumulatorë: garanci 10 vjet ose 6.000 cikle, cili vjen i pari.</li>
          <li>Punë e instalimit: garanci 2 vjet për punën fizike të montimit.</li>
        </ul>
        <p>7.2 Garancia nuk mbulon dëme të shkaktuara nga: aksidentet, vandalizmi, instalimet e paautorizuara, mospërdorimi sipas manualit, ose forcën madhore.</p>
        <p>7.3 Kërkesat e garanciasë bëhen me email në info@sunova.al ose me telefon dhe do t'u kthehet përgjigje brenda 48 orëve të punës.</p>

        <h3>8. Kufizimi i përgjegjësisë</h3>
        <p>8.1 SUNOVA nuk mban përgjegjësi për dëme indirekte, të humbura fitimi, ndërprerrje biznesi ose dëme pasojë që rrjedhin nga përdorimi ose mosfolosja e produkteve tona, me përjashtim të rasteve kur dëmet shkaktohen nga neglizhenca e rëndë ose qëllimishmëria.</p>
        <p>8.2 Përgjegjësia maksimale totale e SUNOVA ndaj klientit, pavarësisht natyrës së kërkesës, nuk do të kalojë vlerën totale të kontratës specifike.</p>
        <p>8.3 Informacioni i publikuar në faqe është i natyrës informative dhe edukative. Kursimet e energjisë dhe të ardhurave të paraqitura janë estimime bazuar në kushte mesatare dhe mund të ndryshojnë sipas lokacionit, rrezatimit diellor, konsumit aktual dhe faktorëve të tjerë.</p>

        <h3>9. Pronësia intelektuale</h3>
        <p>9.1 Gjithë përmbajtja e faqes sunova.al — duke përfshirë tekstet, imazhet, logon, grafikët, videot, dizajnin dhe kodin burimor — është pronë ekskluzive e SUNOVA sh.p.k. ose e palëve të treta me licencë dhe mbrohet nga ligjet e të drejtës së autorit dhe pronësisë intelektuale.</p>
        <p>9.2 Asnjë pjesë e kësaj faqeje nuk mund të kopjohet, ripublikohet, transferohet ose shpërndahet pa lejen e shkruar paraprakëse të SUNOVA.</p>
        <p>9.3 Logot, emrat e produkteve dhe markat tregtare të SUNOVA dhe EuroAlba Group janë pronë e tyre respektive dhe nuk mund të përdoren pa autorizim.</p>

        <h3>10. Sjellja e përdoruesit</h3>
        <p>Duke përdorur faqen, pajtoheni të mos kryeni:</p>
        <ul>
          <li>Aksese të paautorizuara në sistemet tona ose sulme kibernetike.</li>
          <li>Shpërndarje të informacionit të rremë, mashtrues ose të dëmshëm.</li>
          <li>Kopjim ose ripërdorim të përmbajtjes pa leje.</li>
          <li>Dërgim i spam-it ose mesazheve masive jo të kërkuara.</li>
          <li>Çdo aktivitet që bie ndesh me ligjin shqiptar ose ndërkombëtar.</li>
        </ul>

        <h3>11. Lidhjet me palë të treta</h3>
        <p>Faqja mund të përmbajë lidhje me faqe të palëve të treta si euroalba.ae ose platforma sociale. SUNOVA nuk mban asnjë përgjegjësi për përmbajtjen, privatësinë ose praktikat e atyre faqeve. Aksesi në faqet e treta është plotësisht nën përgjegjësinë tuaj.</p>

        <h3>12. Zgjidhja e mosmarrëveshjeve</h3>
        <p>12.1 Palët do të përpiqen të zgjidhim çdo mosmarrëveshje nëpërmjet negociatave miqësore brenda 30 ditëve nga njoftimi me shkrim.</p>
        <p>12.2 Nëse nuk arrihet marrëveshje, mosmarrëveshja do t'i nënshtrohet juridiksionit ekskluziv të gjykatave të Tiranës, Shqipëri.</p>
        <p>12.3 Klienti si konsumator ka të drejtë t'i drejtohet Autoritetit Shqiptar të Konkurrencës ose organeve të tjera alternative të zgjidhjes së mosmarrëveshjeve (ADR) të njohura nga ligji shqiptar.</p>

        <h3>13. Ligji i zbatueshëm</h3>
        <p>Këto T&K rregullohen dhe interpretohen sipas ligjit të Republikës së Shqipërisë, duke përfshirë Kodin Civil, Ligjin e Mbrojtjes së Konsumatorit dhe rregulloret sektoriale të energjisë. Ligjet europiane të konsumatorëve zbatohen si standard referimi ku ligji shqiptar nuk ofron mbrojtje të mjaftueshme.</p>

        <h3>14. Forza madhore</h3>
        <p>SUNOVA nuk mban përgjegjësi për mosekzekutim ose vonesë në ekzekutim të detyrimeve të shkaktuara nga ngjarje jashtë kontrollit tonë të arsyeshëm, duke përfshirë: tërmete, përmbytje, luftë, embargos, grevë, pandemi, ndryshime ligji, ose çrregullime të rënda të zinxhirit të furnizimit. Në raste forze madhore, SUNOVA do të njoftojë klientin sa më shpejt të jetë e mundur dhe palët do të negociojnë zgjidhje të drejtë.</p>

        <h3>15. Plotësia e marrëveshjes dhe ndarueshmëria</h3>
        <p>Këto T&K, bashkë me Politikën e Privatësisë dhe Politikën e Cookies, formojnë marrëveshjen e plotë midis jush dhe SUNOVA në lidhje me përdorimin e faqes. Nëse ndonjë dispozitë shpallet e pavlefshme ose e pazbatueshme nga gjykata kompetente, dispozitat e tjera mbeten plotësisht në fuqi.</p>

        <h3>16. Ndryshimet e T&K</h3>
        <p>SUNOVA rezervon të drejtën të ndryshojë këto T&K në çdo kohë. Ndryshimet materiale do të njoftohen me email ose njoftim në faqe me të paktën 14 ditë para hyrjes në fuqi. Vazhdimi i përdorimit të faqes pas hyrjes në fuqi të ndryshimeve konsiderohet pranim i T&K-ve të reja. Data e rishikimit në krye të dokumentit azhurnohet me çdo ndryshim.</p>
      `
    }
  };

  function openDoc(type) {
    const doc = docs[type] || docs.privacy;
    title.textContent = doc.title;
    body.innerHTML    = doc.html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDoc() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-legal-open]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      openDoc(link.dataset.legalOpen);
    });
  });

  modal.querySelectorAll('[data-legal-close]').forEach(function(el) {
    el.addEventListener('click', closeDoc);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeDoc();
  });
})();

/* ═══════════════════════════════════════════════════════════════
   COOKIE BANNER — shows once until "Prano"/"Refuzo" is clicked,
                   stores the choice in localStorage.
═══════════════════════════════════════════════════════════════ */
(function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  const key = 'sunova_cookie_choice_2026';
  if (!localStorage.getItem(key)) banner.hidden = false;

  banner.querySelectorAll('[data-cookie-choice]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      localStorage.setItem(key, btn.dataset.cookieChoice);
      banner.hidden = true;
    });
  });
})();
