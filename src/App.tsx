import { useState } from "react";

type Dish = {
  id: number;
  name: string;
  image: string;
  recipe: string;
};

const dishes: Dish[] = [
  { id: 1, name: "Plăcinte", image: "mancare1_imagine.jpg", 
    recipe: `Ingrediente pentru aluat (aprox. 8–10 plăcinte mari):

- 1 kg făină albă
- 500 ml apă călduță
- 1 linguriță sare
- 2 linguri ulei (pentru frământat)
- 1 linguriță zahăr
- 25 g drojdie proaspătă (sau 7 g drojdie uscată)
- puțin ulei pentru uns foile

Pentru umplutură (poți alege una sau le poți combina):

1. Cu brânză și verdeață:
- 500 g brânză de vaci
- 1 ou
- sare după gust
- mărar sau ceapă verde tocată mărunt

2. Cu cartofi:
- 4–5 cartofi mari fierți
- 1 ceapă mare, călită ușor
- sare, piper după gust
- 1 lingură ulei

3. Cu varză:
- 1/2 varză mică (cca 500 g)
- 1 ceapă
- 2 linguri ulei
- sare, piper

Mod de preparare:

1. Pregătirea aluatului

- Dizolvă drojdia și zahărul în apa călduță. Lasă 10 minute până începe să se formeze spumă.
- Într-un vas mare, pune făina și sarea.
- Toarnă treptat apa cu drojdia și frământă până obții un aluat moale, elastic, care nu se lipește de mâini.
- Adaugă 2 linguri de ulei și frământă încă 2–3 minute.
- Acoperă vasul cu un prosop curat și lasă-l la dospit 40–60 minute, până își dublează volumul.

2. Pregătirea umpluturii

a. Brânză: amestecă brânza cu oul, verdeața și sarea.
b. Cartofi: pasează cartofii fierți, amestecă cu ceapa călită, condimentează.
c. Varză: călește varza tocată mărunt cu ceapa până se înmoaie și se rumenește ușor.

3. Modelarea plăcintelor

- După ce aluatul a crescut, rupe bucăți cât un pumn mic.
- Întinde fiecare bucată într-o foaie subțire, rotundă, unsă ușor cu ulei.
- Pune o lingură de umplutură în mijloc.
- Adună marginile spre centru (ca o pungă) și aplatizează ușor.
- Poți coace în tigaie sau la cuptor (vezi mai jos).

4. Coacerea / prăjirea:

a. la tigaie
- Încinge puțin ulei într-o tigaie.
- Pune plăcinta cu îmbinarea în jos.
- Prăjește la foc mediu pe ambele părți până devine aurie (2–3 min/parte).
- Scoate pe șervețel ca să absoarbă uleiul.

b. la cuptor
- Așază plăcintele pe tavă cu hârtie de copt.
- Unge-le cu puțin ou bătut sau ulei.
- Coace-le 25–30 min la 180°C, până se rumenesc frumos.

Sfaturi:

- Dacă vrei plăcinte mai moi, acoperă-le cu un prosop curat imediat după coacere.
- Poți adăuga și alte umpluturi: mere rase cu scorțișoară, dovleac, vișine, urdă, varză murată.
- Pentru gust deosebit, frământă aluatul cu chefir sau lapte în loc de apă.` },
  { id: 2, name: "Mămăligă", image: "mancare2_imagine.jpg", 
    recipe: `Ingrediente (pentru 4 persoane):

- 1 litru apă
- 250–300 g făină de porumb (mălai măcinat mai grosier, „de țară”)
- 1 linguriță sare
- 1 lingură ulei sau o bucată mică de unt (opțional, pentru luciu și gust mai bogat)

Mod de preparare:

1. Fierberea apei

- Pune apa într-un ceaun sau o cratiță cu fund gros (ceaunul de fontă e cel mai bun).
- Adaugă sarea și adu apa la fierbere.
- Când apa clocotește, toarnă un pumn mic de mălai „în ploaie” — adică puțin câte puțin, amestecând continuu cu un tel sau o lingură de lemn.
- Acest prim pas „leagă” apa și previne formarea cocoloașelor.

2. Turnarea restului de mălai:

- După ce apa fierbe 2–3 minute cu mălaiul inițial, redu focul la mediu.
- Începe să adaugi restul de mălai, puțin câte puțin, amestecând mereu în aceeași direcție.
- Când mămăliga începe să se îngroașe, folosește mămăligarul (lingură lungă de lemn) sau o spatulă solidă.
- Continuă să amesteci timp de 10–15 minute, ca să nu se prindă de fundul ceaunului.

3. Fierberea și închegarea:

- Când mămăliga „bolborosește” și se desprinde ușor de pe margini, este aproape gata.
- Dacă o vrei mai moale, mai adaugă puțină apă fierbinte.
- Dacă o vrei mai tare, las-o să fiarbă încă 2–3 minute fără capac.
- Poți adăuga 1 lingură de ulei sau o bucățică de unt pentru luciu și gust.

4. Răsturnarea:

- Umezește o farfurie sau o scândură curată cu puțină apă rece.
- Prinde ceaunul de toarte și răstoarnă mămăliga dintr-o mișcare.
- Cu o ață curată sau cu un fir de sfoară, taie mămăliga în felii (niciodată cu cuțitul — așa e tradiția!).

Sfaturi:

- Pentru gust autentic, fierbe mămăliga în ceaun de fontă sau de aramă.
- Raportul ideal apă–mălai:
- 1 L apă / 250 g mălai → mămăligă moale
- 1 L apă / 300–350 g mălai → mămăligă tare, „de tăiat cu ața”
- Pentru aromă bogată, poți adăuga în apă un strop de lapte sau un cub mic de unt.
- Dacă folosești mălai foarte fin, mămăliga va ieși mai cremoasă, aproape ca o cremă.`
  },
  { id: 3, name: "Prăjiței", image: "mancare3_imagine.jpg", 
    recipe: `Ingrediente (aprox. 12–15 prăjitei):

- 500 g făină albă
- 250 ml lapte călduț
- 1 ou
- 1 lingură zahăr
- 1/2 linguriță sare
- 25 g drojdie proaspătă (sau 7 g drojdie uscată)
- 2 linguri ulei (pentru frământat)
- ulei pentru prăjit (cca 200 ml)

Opțional (pentru aromă)
- 1 plic zahăr vanilat
- coajă rasă de lămâie

Mod de preparare:

1. Pregătirea aluatului

- Într-un bol, amestecă drojdia cu zahărul și 2 linguri de lapte călduț. Las-o 10 minute până face spumă.
- Într-un castron mare, pune făina, sarea, oul, restul de lapte și drojdia activată.
- Frământă bine până obții un aluat moale și elastic (poți adăuga puțin ulei la final).
- Acoperă vasul și lasă aluatul la crescut 45–60 minute, până își dublează volumul.

2. Modelarea prăjiteilor

- Când aluatul a crescut, presară făină pe masă.
- Întinde aluatul într-o foaie groasă de 0,5–1 cm.
- Taie rondele cu un pahar sau forme (poți face și triunghiuri ori dreptunghiuri).
- Dacă vrei prăjitei umpluți, pune o linguriță de brânză sau dulceață pe jumătate din rondele, apoi acoperă cu altă rondea și lipește marginile.

3. Prăjirea

- Încinge uleiul într-o tigaie mai adâncă (foc mediu).
- Pune câte 3–4 prăjitei odată și prăjește-i pe ambele părți până devin aurii (cca 2 min/parte).
- Scoate-i pe un șervețel pentru a absorbi excesul de ulei.

4. Servirea

- Se servesc calzi, pudrați cu zahăr simplu sau vanilat.
- Pentru o variantă de post, poți înlocui laptele cu apă minerală călduță și nu pui ou.

Sfaturi:

- Dacă vrei prăjitei mai pufoși, lasă-i să se odihnească 10 minute înainte de prăjire.
- Nu prăji la foc mare — se rumenesc repede la exterior și rămân cruzi în interior.
- Poți adăuga și 1 lingură de smântână în aluat pentru un gust mai bogat.` },
  { id: 4, name: "Babă neagră", image: "mancare4_imagine.jpg", 
    recipe: `Ingrediente (pentru o tavă medie):

- 8 ouă
- 300 g zahăr
- 250 g făină
- 200 g unt topit sau untură
- 500 ml lapte fierbinte
- 1 linguriță bicarbonat de sodiu stins cu oțet sau zeamă de lămâie
- 1 praf de sare
- opțional 1 plic zahăr vanilat sau esență de rom
- opțional coajă rasă de lămâie sau portocală

Mod de preparare:

1. Pregătirea compoziției

- separă albușurile de gălbenușuri
- bate albușurile spumă cu un praf de sare până se formează o spumă tare
- adaugă treptat zahărul și continuă să bați până se topește
- în alt vas freacă gălbenușurile cu untul topit
- toarnă peste ele laptele fierbinte puțin câte puțin amestecând continuu
- adaugă bicarbonatul stins și omogenizează
- pune treptat făina cernută și amestecă până obții un aluat moale ca de clătite mai groase
- încorporează ușor albușurile bătute în compoziție cu o lingură de lemn

2. Coacerea

- unge o tavă cu unt sau ulei și tapetează cu făină
- toarnă compoziția în tavă
- dă tava la cuptorul preîncălzit la 180°C
- coace aproximativ 50–60 minute până prăjitura capătă culoare brună și miros de caramel
- baba neagră trebuie să se coacă încet ca să se înnegrească uniform fără să se ardă

3. După coacere

- lasă baba neagră să se răcorească în tavă
- taie-o în pătrate sau romburi după gust
- poți pudra ușor cu zahăr vanilat sau o poți unge cu puțin sirop de caramel pentru luciu

Sfaturi:

- secretul babei negre este laptele fierbinte care dă culoarea aceea închisă și gustul caramelizat
- nu amesteca prea tare compoziția după ce ai pus laptele ca să nu pierzi aerul din albușuri
- dacă vrei o aromă deosebită poți adăuga o lingură de miere sau un strop de rom
- pentru o textură mai densă adaugă 1–2 linguri de mămăligă rece pasată fin (truc vechi moldovenesc)` },
  { id: 5, name: "Borș scăzut", image: "mancare5_imagine.jpg", 
    recipe: `Ingrediente (pentru 6 porții):

- 500 g carne de porc sau vită sau pui după preferință (opțional se poate face și de post)
- 2 cepe mari
- 2 morcovi
- 1 ardei gras
- 1 bucată mică de țelină
- 2 cartofi
- 200 g varză tocată (opțional)
- 2 linguri pastă de roșii sau 3 roșii coapte tocate
- 1 pahar de borș acru de casă (sau 2 linguri zeamă de lămâie)
- 3 linguri ulei
- 1 frunză de dafin
- sare după gust
- piper după gust
- leuștean sau pătrunjel tocat pentru final

Mod de preparare:

1. Pregătirea ingredientelor

- taie carnea în bucăți potrivite dacă folosești carne
- curăță și taie legumele cubulețe mici
- varza se toacă subțire dacă o adaugi

2. Călirea legumelor

- pune uleiul într-o cratiță mare și lasă-l să se încingă
- adaugă ceapa morcovul și ardeiul
- călește 5–7 minute până se înmoaie legumele
- adaugă pasta de roșii și amestecă bine ca să capete culoare

3. Fierberea borșului

- adaugă carnea dacă folosești și toarnă aproximativ 2 litri de apă fierbinte
- lasă să fiarbă până carnea devine fragedă
- adaugă apoi cartofii și varza
- condimentează cu sare piper și frunza de dafin
- fierbe la foc mic 30–40 minute până scade și se leagă zeama

4. Acrirea

- adaugă borșul acru fiert separat ca să nu taie fierberea
- mai lasă să clocotească 5 minute
- oprește focul și presară leuștean sau pătrunjel proaspăt
- acoperă cu capacul 10 minute ca să se îmbine aromele

Sfaturi:

- dacă vrei un borș mai gros adaugă o lingură de orez sau puțin mălai când fierbi legumele
- borșul scăzut se servește de obicei fără prea multă zeamă aproape ca o tocăniță
- poți înlocui borșul cu moare de varză pentru un gust mai acrișor și rustic` },
  { id: 6, name: "Zeamă de pui", image: "mancare6_imagine.jpg", 
    recipe: `Ingrediente (pentru 6–8 porții):

- 1 pui de casă (sau 1 kg carne de pui: spate, aripi, pulpe)
- 3 litri apă
- 2 cepe
- 2 morcovi
- 1 rădăcină mică de pătrunjel
- 1 bucată mică de țelină
- 1 ardei gras
- 2 cartofi (opțional)
- 1 roșie sau 1 lingură pastă de roșii (opțional)
- 1 pahar borș acru de casă (sau 2 linguri zeamă de lămâie)
- 1 lingură ulei
- sare după gust
- piper boabe (3–4 boabe)
- 1 frunză de dafin
- leuștean și pătrunjel verde tocat
- tăiței de casă sau fideu

Mod de preparare:

1. Fierberea cărnii

- Pune puiul spălat bine într-o oală mare și toarnă 3 litri de apă rece.
- Adaugă o linguriță de sare și pune oala la foc mic.
- Când începe să se formeze spuma, îndepărteaz-o cu o spumieră ca zeama să rămână limpede.
- Lasă carnea să fiarbă încet aproximativ o oră, până devine moale.

2. Adăugarea legumelor

- Curăță și taie legumele bucăți potrivite.
- Adaugă în oală ceapa, morcovii, pătrunjelul, țelina și ardeiul.
- Lasă să fiarbă la foc mic 20–25 minute, până se înmoaie toate legumele.
- Dacă vrei, poți adăuga și cartofii tăiați cuburi.

3. Acrirea zemei

- Separat, fierbe borșul acru 2–3 minute ca să se limpezească.
- Toarnă-l în zeamă și amestecă ușor.
- Lasă să mai fiarbă împreună 5–10 minute.
- Adaugă frunza de dafin, piperul boabe și verifică gustul de sare.

4. Finalul

- Scoate carnea și legumele mari din oală (dacă vrei zeamă limpede).
- Adaugă tăițeii sau fideaua și fierbe încă 5 minute.
- Presară leuștean și pătrunjel verde din belșug.
- Stinge focul și acoperă oala 10 minute ca să se aromeze.

Sfaturi:

- Pentru o zeamă limpede, fierbe totul la foc mic și nu amesteca des.
- Dacă ai pui de casă, zeama va avea o culoare galbenă și gust bogat.
- Dacă vrei o variantă mai ușoară, scoate grăsimea de la suprafață după fierbere.
- Zeama se poate acri și cu roșii sau un pic de oțet, dacă nu ai borș.` },
  { id: 7, name: "Frigărui", image: "mancare7_imagine.jpg", 
    recipe: `Ingrediente (pentru 6 frigărui):

- 500 g carne (porc, pui sau vită — după gust)
- 1 ardei gras roșu
- 1 ardei gras verde
- 1 ceapă mare
- 8 ciuperci (opțional)
- 8 roșii cherry (opțional)
- 2 linguri ulei
- 1 linguriță sare
- 1/2 linguriță piper negru măcinat
- 1 linguriță boia dulce
- 1/2 linguriță cimbru sau oregano
- 2 căței de usturoi pisați
- 1 lingură zeamă de lămâie sau oțet
- bețe pentru frigărui (lemn sau metal)

Mod de preparare:

1. Pregătirea cărnii

- Taie carnea în cuburi egale, de aproximativ 2–3 cm.
- Pune carnea într-un bol și adaugă sarea, piperul, boiaua, usturoiul, cimbrul, zeama de lămâie și uleiul.
- Amestecă bine, acoperă bolul și lasă la frigider cel puțin 2 ore (ideal peste noapte) ca să se pătrundă aromele.

2. Pregătirea legumelor

- Curăță și taie ceapa și ardeii în bucăți mari, cam de mărimea cuburilor de carne.
- Dacă folosești ciuperci sau roșii cherry, spală-le și lasă-le întregi.

3. Asamblarea frigăruilor

- Înfige pe fiecare băț de frigăruie, alternativ: bucăți de carne, ardei, ceapă, ciuperci și roșii.
- Lasă puțin spațiu între bucăți ca să se rumenească uniform.

4. Gătirea

a. Pe grătar:
- Pune frigăruile pe grătarul încins și coace-le la foc mediu 15–20 minute, întorcându-le pe toate părțile.
b. În tigaie:
- Toarnă puțin ulei într-o tigaie grill și prăjește frigăruile 10–12 minute, până carnea devine rumenă și suculentă.
c. În cuptor:
- Așază frigăruile într-o tavă tapetată cu hârtie de copt și coace-le 25 minute la 200°C, întorcându-le la jumătate.

Sfaturi:

- Dacă folosești bețe de lemn, ține-le 15 minute în apă rece înainte de asamblare, ca să nu se ardă.
- Pentru gust mai bogat, poți adăuga în marinadă puțin vin alb sau sos de soia.
- Frigăruile de pui se gătesc mai repede, cele de porc sau vită au nevoie de 5–10 minute în plus.` },
  { id: 8, name: "Cușma lui Guguță", image: "mancare8_imagine.jpg", 
    recipe: `Ingrediente:

1. Pentru clătite

- 4 ouă
- 500 ml lapte
- 250 g făină
- 2 linguri zahăr
- 1 plic zahăr vanilat
- 1 praf de sare
- 2 linguri ulei (pentru aluat)
- ulei sau unt pentru prăjit

2. Pentru umplutură

- 300–400 g vișine fără sâmburi (proaspete sau din compot, bine scurse)
- 2 linguri zahăr (dacă vișinele sunt prea acre)

3. Pentru cremă

- 500 ml smântână pentru frișcă (sau frișcă lichidă 30–35% grăsime)
- 2 linguri zahăr pudră
- 1 plic întăritor de frișcă (opțional)
- 1 plic zahăr vanilat

4. Pentru decor

- 100 g ciocolată neagră rasă sau cacao

Mod de preparare:

1. Clătitele

- Bate ouăle cu zahărul, zahărul vanilat și sarea.
- Adaugă treptat laptele și făina, amestecând până obții un aluat subțire și omogen.
- Adaugă uleiul și amestecă din nou.
- Coace clătitele una câte una într-o tigaie unsă ușor cu ulei, până devin aurii.
- Trebuie să iasă aproximativ 10–12 clătite.

2. Umplerea clătitelor

- Pe fiecare clătită, așază un șir de vișine și rulează strâns, ca un rulou.
- Repetă până termini toate clătitele.

3. Asamblarea prăjiturii

- Pe un platou, așază un rând de 5 clătite rulou una lângă alta.
- Peste ele pune un strat subțire de frișcă bătută.
- Apoi așază 4 clătite peste cele 5, formând un strat mai îngust, apoi 3, 2 și 1 — ca un acoperiș.
- Prăjitura trebuie să semene cu o „cușmă” (căciulă) triunghiulară.
- Acoperă totul cu frișcă, nivelând bine marginile.

4. Decorarea

- Rade ciocolata neagră peste toată prăjitura sau presară cacao cernută.
- Las-o la frigider minimum 5–6 ore (ideal peste noapte) ca să se întărească și să se așeze frumos straturile.

Sfaturi:

- Pentru o aromă mai intensă, poți stropi vișinele cu puțin coniac sau lichior.
- Clătitele trebuie să fie subțiri și elastice, ca să se ruleze frumos.
- Dacă vrei o cremă mai fină, poți amesteca frișca cu puțină cremă de brânză mascarpone.
- La servire, taie prăjitura oblic, ca să se vadă perfect straturile de clătite și vișine.` },
  { id: 9, name: "Sarmale", image: "mancare9_imagine.jpg", 
    recipe: `Ingrediente (pentru 30–35 de sarmale):

1. Pentru umplutură

- 700 g carne tocată (porc sau amestec porc–vită)
- 150 g orez
- 2 cepe mari
- 2 morcovi (opțional)
- 2 linguri pastă de roșii
- 3 linguri ulei
- 1 legătură mărar și pătrunjel verde
- sare și piper după gust
- 1/2 linguriță cimbru uscat
- 1/2 linguriță boia dulce

2. Pentru învelit

- 1 varză murată mare sau frunze de viță de vie (în sezonul cald se pot folosi frunze de viță opărite sau frunze de varză dulce)

3. Pentru fiert

- 2–3 linguri pastă de roșii
- 3 linguri ulei
- 1 crenguță mică de cimbru
- 1 frunză de dafin
- 300 ml borș acru (sau apă + zeamă de lămâie)
- apă cât să acopere sarmalele

Mod de preparare:

1. Pregătirea frunzelor

- Desfă varza foaie cu foaie și taie nervurile groase.
- Dacă varza e prea acră sau prea sărată, ține foile 10 minute în apă rece.
- Dacă folosești frunze de viță, opărește-le 2–3 minute în apă clocotită, apoi scurge-le.

2. Pregătirea umpluturii

- Călește ceapa tocată mărunt în ulei până devine sticloasă.
- Adaugă morcovii rași și pasta de roșii, amestecă și lasă 2 minute.
- Adaugă orezul spălat și lasă-l 1 minut la foc mic, doar cât să absoarbă aromele.
- Ia tigaia de pe foc și lasă puțin să se răcească.
- Amestecă într-un bol carnea tocată cu orezul, verdeața, condimentele, sarea și piperul.

3. Împachetarea sarmalelor

- Ia o frunză de varză, pune o lingură de umplutură la un capăt și rulează strâns.
- Bagă marginile laterale în interior ca să nu se desfacă.
- Repetă până termini toată compoziția.
- Dacă rămân bucăți mici de varză, le poți pune pe fundul oalei.

4. Aranjarea și fierberea

- Tapetează fundul oalei cu foi de varză și puțin morcov ras.
- Așază sarmalele strâns, în cercuri, pe mai multe rânduri.
- Între straturi poți presăra puțin cimbru, foi de dafin și pastă de roșii.
- Când ai terminat, acoperă cu un strat de foi de varză și toarnă borșul și apă cât să le acopere complet.
- Pune un capac (sau o farfurie de ceramică peste sarmale) și fierbe-le la foc mic 2–3 ore.

Sfaturi:

- Pentru sarmale fragede, fierbe-le încet și nu amesteca în ele.
- Dacă le faci la cuptor, coace-le 2 ore la 180°C, apoi lasă-le acoperite încă 30 minute.
- Dacă varza este prea acră, combin-o cu câteva frunze de varză dulce.
- Poți adăuga și puțin afumătură printre sarmale pentru gust mai bogat.
- Orezul trebuie doar opărit sau călit scurt, nu fiert, ca să nu se umfle prea tare.` }
];

function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false); 

  const filteredDishes = dishes.filter((dish) =>
    dish.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        fontFamily: "verdana",
        color: "#331200",
        padding: "20px 60px",
        boxSizing: "border-box",
        overflowY: "auto",
        position: "relative",
        background: "#BA6150",
      }}
    >
      {!selectedDish && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {}
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <h1 style={{ margin: 0, color: "#331200", fontWeight: "bold", fontSize: "60px" }}>
              GUST MOLDOVENESC
            </h1>
            <input
              type="text"
              placeholder="Caută"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={{
                marginTop: "10px",
                padding: "10px",
                width: "300px",
                borderRadius: "8px",
                height: "15px",
                border: isFocused ? "2px solid #CC7F70" : "1px solid #913721",
                backgroundColor: isFocused ? "#913721": "#CC7F70",
                outline: "none",
              }}
            />
          </div>

          {}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              boxSizing: "border-box",
            }}
          >
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                onClick={() => setSelectedDish(dish)}
                style={{
                  border: "1px solid #913721",
                  borderRadius: "12px",
                  cursor: "pointer",
                  boxShadow: "0 2px 8px #913721",
                  background: "#CC7F70",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
                <h3
                  style={{
                    margin: "10px 0",
                    fontWeight: "bold",
                    textAlign: "center",
                    fontSize: "24px",
                  }}
                >
                  {dish.name}
                </h3>
              </div>
            ))}
          </div>

          {}
<div style={{ textAlign: "center", marginTop: "30px" }}>
  <h2 style={{ color: "#331200", fontWeight: "bold" }}>Ai o rețetă moldovenească pe care nu o regăsești aici? Scrie-ne și o adăugăm!</h2>
  <textarea
              placeholder=":)"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={{
                marginTop: "10px",
                padding: "10px",
                width: "300px",
                borderRadius: "8px",
                height: "15px",
                border: isFocused ? "2px solid #CC7F70" : "1px solid #913721",
                backgroundColor: isFocused ? "#913721": "#CC7F70",
                outline: "none",
                resize: "none",
                color: "#331200",
    }}
  />
  <br />
  <button
  onClick={() => alert("Mulțumim pentru sugestie!")}
    style={{
      marginTop: "15px",
      padding: "10px 20px",
      border: "none",
      borderRadius: "6px",
      background: "#913721",
      color: "white",
      fontFamily: "verdana", 
    }}
  >
    Trimite
  </button>
</div>

        </div>
      )}

      {}
      {selectedDish && (
        <div
          style={{
            minHeight: "100vh",
            width: "100%",
            padding: "1px 30px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <h2 style={{ 
            marginBottom: "30px",
            marginTop: "10px",
            textAlign: "center", color: "#331200", fontWeight: "bold", fontSize: "55px" }}>
            {selectedDish.name}
          </h2>
          <img
            src={selectedDish.image}
            alt={selectedDish.name}
            style={{
               width: "100%",
               height: "150px",
               objectFit: "cover",
               borderRadius: "12px",
               marginBottom: "20px",
               display: "block",
            }}
          /> 
          <pre 
            style={{
              whiteSpace: "pre-wrap",
              background: "#CC7F70",
              padding: "20px",
              fontFamily: "verdana",
              borderRadius: "8px",
              lineHeight: 1.6,
              fontSize: "20px",
              width: "100%",  
              maxHeight: "70vh",
              overflowY: "auto",
            }}
          >
            {selectedDish.recipe}
          </pre>
          <button
            onClick={() => setSelectedDish(null)}
            style={{
              outline: "none",
              marginTop: "15px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              background: "#913721",
              color: "white",
              cursor: "pointer",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
              width: "100px",
              height: "60px"

            }}
          >
            Înapoi
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
