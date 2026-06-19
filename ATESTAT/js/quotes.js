async function displayRandomQuote() {
    try {
        const quotes = ['„Matematica este, în felul ei, poezia ideilor logice.” – Albert Einstein',
'„Matematica este muzica rațiunii.” – James Joseph Sylvester',
'„Matematica este cea mai frumoasă și mai puternică creație a spiritului uman.” – Stefan Banach',
'„Filmul este unul dintre cele trei limbaje universale, celelalte două: matematică și muzică.” – Frank Capra   ',
'„Este imposibil să fii matematician fără să fii poet în suflet.” – Sofia Kovalevskaya',
'„În matematică, arta de a propune o întrebare trebuie să aibă o valoare mai mare decât rezolvarea ei.” – George Cantor   ',
'„Un matematician care nu este și ceva de poet nu va fi niciodată un matematician complet.” — Karl Weierstrass',
'„De ce le este frică copiilor de matematică? Din cauza abordării greșite. Pentru că este privit ca un subiect.” — Shakuntala Devi',
'„Matematicianul pur, ca și muzicianul, este un creator liber al lumii sale de frumusețe ordonată.” — Bertrand Russell',
'„Fără matematică, nu poți face nimic. Totul în jurul tău este matematică. Totul în jurul tău sunt numere.” – Shakuntala Devi',
'„Matematica nu este despre numere, ecuații, calcule sau algoritmi: este despre înțelegere.” – William Paul Thurston',
'„Matematica compară cele mai diverse fenomene și descoperă analogiile secrete care le unesc.” – Joseph Fourier',
'„Coboară suficient de adânc în orice și vei găsi matematică.” — Dean Schlicter',
'„Matematica este un loc în care poți face lucruri pe care nu le poți face în lumea reală.” — Marcus du Sautoy',
'„Singura modalitate de a învăța matematică este să faci matematică.” – Paul Halmos',
'„Esența matematicii constă în libertatea ei.” — Georg Cantor',
'„Acel moment ciudat în care termeni o problemă de matematică și răspunsul nu este nici măcar una dintre opțiuni.” — Ritu Ghatourey',
'„Unde există un număr, există frumusețe.” — Proclus',
'„Ce este matematica? Este doar un efort sistematic de rezolvare a puzzle-urilor puse de natură.” — Shakuntala Devi',
'„Nu ar trebui să existe așa ceva ca matematică plictisitoare.” — Edsger W. Dijkstra',
'„Este clar că scopul principal al studiului matematic trebuie să fie acela de ai face pe elevi să gândească.” — John Wesley Young',
'„Matematicienii puri le place pur și simplu să încerce probleme nerezolvate – le place o provocare.” — Andrew Wiles',
'„Uneori întrebările sunt complicate și răspunsurile sunt simple.” – Dr. Seuss',
'​​​​„Matematica constă în a demonstra cel mai evident lucru în cel mai puțin evident mod.” – George Póly',
'„Un matematician este un orb într-o cameră întunecată care caută o pisică neagră care nu este acolo.” – Charles Darwin',
'„Matematica este limba cu care Dumnezeu a scris universul.” – Galileo Galilei',
'„Dumnezeu a folosit matematica frumoasă pentru a crea lumea.” – Paul Dirac',
'„Matematica privită corectă posedă nu numai adevăr, ci și frumusețe supremă.” – Bertrand Russell',
'„Matematica exprimă valori care reflectă cosmosul, inclusiv ordinea, echilibrul, armonia, logica și frumusețea abstractă.” – Deepak Chopra',
'„Matematica este știința care folosește cuvinte ușoare pentru idei grele.” – Edward Kasner',
'„Studiul matematicii, la fel ca Nilul, începe în minuțiozitate, dar se termină în măreție.” – Charles Caleb Colton',
'„Matematica nu cunoaște rase sau granițe geografice; pentru matematică, lumea culturală este o singură țară.” — David Hilbert',
'„"Evident" este cel mai periculos cuvânt din matematică.” – Eric Temple Bell',
'„Natura este scrisă în limbaj matematic.” – Galileo Galilei',
'„Definiția unei probleme matematice bune este mai degrabă matematică pe care o generează decât problema în sine.” – Andrew Wiles',
'„La matematică, nu înțelegi lucrurile. Doar te obișnuiești cu ele.” – John von Neumann ',
'„Matematica pură este cel mai bun joc din lume.” – Richard J. Trudeau',
'„Nici o investigație umană nu poate fi numită știință reală dacă nu poate fi demonstrată matematic.” – Leonardo Da Vinci',
'„Matematica este poarta și cheia științei.” – Roger Bacon',
'„Nu trebuie să fii matematician pentru a simți numerele.” – John Forbes Nash, Jr',
'„Matematicianul a atins treapta cea mai înaltă pe scara gândirii umane.” – Havelock Ellis',
'„Dacă există o șansă de cincizeci și cincizeci ca ceva să meargă prost, atunci de nouă ori din zece se va întâmpla.” – Paul Harvey',
'„Cu mine, totul se transformă în matematică.” – Rene Descartes'
]

        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        const quoteEl = document.getElementById('quote');
        if (quoteEl) {
            quoteEl.textContent = randomQuote;
        }
    } catch (error) {
        console.error('Error loading quotes:', error);
    }
}

document.addEventListener('DOMContentLoaded', displayRandomQuote);
