const groups = [
    {
        title: "Znajomość skrótów 📋", desc: "12 pytań • maksymalnie 36 pkt", items: [
            ["Co oznacza skrót RP?", "Role Play – realistyczne odgrywanie swojej postaci."],
            ["Co oznacza skrót IC?", "In Character – wszystko, co dzieje się z perspektywy postaci."],
            ["Co oznacza skrót OOC?", "Out Of Character – informacje spoza świata gry."],
            ["Co oznacza skrót CB?", "Cop Baiting – prowokowanie policji bez sensu RP."],
            ["Co oznacza skrót CL?", "Combat Log – wyjście z gry podczas akcji RP."],
            ["Co oznacza skrót MG?", "Metagaming – wykorzystywanie informacji zdobytych poza grą."],
            ["Co oznacza skrót CK?", "Character Kill – trwałe uśmiercenie postaci zgodnie z regulaminem."],
            ["Co oznacza skrót BH?", "Bunny Hop – skakanie w celu szybszego poruszania się."],
            ["Co oznacza skrót FRP?", "Fail Role Play – nierealistyczne odgrywanie postaci."],
            ["Co oznacza skrót RDM?", "Random Death Match – zabijanie bez powodu RP."],
            ["Co oznacza skrót VDM?", "Vehicle Death Match – rozjeżdżanie pojazdem bez powodu RP."],
            ["Co oznacza skrót PG?", "PowerGaming – wymuszanie akcji na drugim graczu bez możliwości reakcji."]
        ]
    },
    {
        title: "Znajomość regulaminu 📜", desc: "6 pytań • maksymalnie 18 pkt", items: [
            ["Czy medyk może przebywać na remizie strażackiej?", "Nie. Medyk powinien znajdować się głównie w szpitalu lub wykonywać swoje obowiązki służbowe."],
            ["Gdzie znajdują się Green Zone? Wymień przynajmniej trzy miejsca.", "W miejscach wskazanych w regulaminie serwera, np. szpital, komisariat i urząd."],
            ["Czy można posiadać nierealistyczne skiny, np. wiewiórkę?", "Nie. Dozwolone są wyłącznie realistyczne skiny."],
            ["Jaka jest kara za FRP?", "Według obowiązującego taryfikatora serwera."],
            ["Jaka jest kara za RDM na Green Zone?", "Według obowiązującego taryfikatora serwera — od 6 do 15 dni."],
            ["Jaka jest kara za VDM?", "Według obowiązującego taryfikatora serwera."]
        ]
    },
    {
        title: "Sytuacje administracyjne 🚨", desc: "20 pytań • maksymalnie 60 pkt", items: [
            ["Co zrobisz, gdy administrator nadużywa permisji?", "Zbiorę dowody, np. nagrania lub screeny, i zgłoszę sprawę wyższej administracji lub Zarządowi Głównemu."],
            ["Co zrobisz, gdy na serwerze znajduje się cheater latający autem i nie widzisz jego rejestracji?", "Spróbuję ustalić jego nick za pomocą dostępnych narzędzi administracyjnych. Po znalezieniu gracza i potwierdzeniu sytuacji ukarzę go zgodnie z taryfikatorem."],
            ["Co zrobisz, gdy gracz obraża innego gracza lub administratora na Robloxie?", "Upomnę go. Jeżeli będzie kontynuował, ukarzę go zgodnie z obowiązującym taryfikatorem."],
            ["Co zrobisz, gdy zauważysz osobę planującą zrobić „nuka” na Discordzie?", "Zbiorę jak najszybciej dowody i powiadomię Zarząd Główny o zaistniałej sytuacji."],
            ["Czy administrator może wykorzystywać swoje uprawnienia do prywatnych celów?", "Nie. Administrator nie może wykorzystywać swoich uprawnień dla własnych korzyści."],
            ["Co zrobisz, gdy przypadkowo ukarasz niewłaściwego gracza?", "Niezwłocznie przeproszę, cofnę karę, jeśli mam taką możliwość, oraz zgłoszę sytuację wyższej administracji."],
            ["Co zrobisz, gdy gracz zgłosi błąd serwera?", "Sprawdzę zgłoszenie, zbiorę informacje i przekażę je Zarządowi Głównemu."],
            ["Czy administrator powinien brać udział w kłótniach z graczami?", "Nie. Administrator powinien zachować kulturę, spokój i profesjonalizm."],
            ["Czy administrator może karać gracza bez dowodów?", "Nie. Kara powinna być oparta na odpowiednich dowodach."],
            ["Gracz zgłasza RDM, ale nie posiada żadnych dowodów. Co robisz?", "Sprawdzam dostępne informacje. Jeżeli nie ma podstaw ani dowodów do ukarania gracza, nie nakładam kary."],
            ["Twój znajomy złamał regulamin. Czy możesz potraktować go łagodniej?", "Nie. Każdy gracz powinien być traktowany tak samo."],
            ["Dwóch graczy zaczyna się kłócić i wzajemnie obrażać. Co robisz?", "Próbuję uspokoić sytuację, sprawdzam dowody i podejmuję odpowiednie działania wobec osób, które złamały regulamin."],
            ["Inny administrator każe ci ukarać gracza, ale nie widziałeś sytuacji i nie masz dowodów. Co robisz?", "Proszę o przedstawienie dowodów lub sam sprawdzam sytuację. Nie nakładam kary bez podstaw."],
            ["Gracz próbuje przekupić administratora, aby uniknąć kary. Co robisz?", "Odmawiam, zabezpieczam dowody i zgłaszam sytuację wyższej administracji."],
            ["Podczas wykonywania obowiązków administracyjnych gracz zaczyna cię obrażać. Co robisz?", "Zachowuję spokój, nie wdaję się w kłótnię i podejmuję odpowiednie działania zgodnie z regulaminem."],
            ["Zauważasz administratora, który faworyzuje swoich znajomych. Co robisz?", "Zbieram dowody i przekazuję je opiekunowi administracji lub Zarządowi Głównemu."],
            ["Gracz opuszcza grę podczas trwającej akcji RP. Co robisz?", "Sprawdzam, czy doszło do Combat Logu, zabezpieczam dowody i nakładam odpowiednią karę zgodnie z taryfikatorem."],
            ["Gracz twierdzi, że nie znał regulaminu. Czy jest to powód do anulowania kary?", "Nie. Nieznajomość regulaminu nie zwalnia z obowiązku jego przestrzegania."],
            ["Administrator przez pomyłkę daje graczowi zbyt wysoką karę. Co powinien zrobić?", "Powinien poprawić lub cofnąć błędną karę oraz poinformować odpowiednią osobę z administracji."],
            ["Gracz celowo przeszkadza administracji podczas wykonywania obowiązków. Co robisz?", "Zbieram dowody, wydaję polecenie zaprzestania przeszkadzania, a jeżeli gracz nadal łamie zasady — nakładam odpowiednią karę."]
        ]
    }
];
let questionIndex = 0;
const root = document.getElementById("questions");
groups.forEach((g, gi) => {
    const section = document.createElement("section"); section.className = "section";
    section.innerHTML = `<h2>${g.title}</h2><p>${g.desc}</p>`;
    g.items.forEach((item, qi) => {
        const id = questionIndex++;
        const card = document.createElement("article");
        card.className = "question";
        card.id = `question-${id}`;
        card.innerHTML = `<div class="qhead"><div class="qtitle">${id + 1}. ${item[0]}</div><span class="points">Maks. 3 pkt</span></div>
  <details class="answerkey"><summary>Pokaż przykładową odpowiedź</summary><p>${item[1]}</p></details>
  <div class="qcontrols"><div><label for="points${id}">Przyznane punkty</label><select id="points${id}" class="points-select"><option value="">Nie oceniono</option><option value="0">0 pkt</option><option value="1">1 pkt</option><option value="2">2 pkt</option><option value="3">3 pkt</option></select></div></div>`;
        section.appendChild(card);
    }); root.appendChild(section);
});
document.querySelectorAll(".points-select").forEach(el => el.addEventListener("change", update));
function getScore() { let total = 0, done = 0; document.querySelectorAll(".points-select").forEach(s => { if (s.value !== "") { total += Number(s.value); done++ } }); return { total, done } }
function getDecision(score) {
    if (score >= 103) return { status: "Zaliczone – bardzo dobry wynik", rank: "New Support", cls: "good", emoji: "🟣" };
    if (score >= 90) return { status: "Zaliczone", rank: "New Support", cls: "good", emoji: "🟢" };
    if (score >= 75) return { status: "Do decyzji rekrutera", rank: "Test Support", cls: "maybe", emoji: "🟡" };
    return { status: "Niezaliczone", rank: "Obywatel/ka", cls: "bad", emoji: "🔴" };
}

function escapeHtml(v) { return v.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
let summaryGenerated = false;

function update() {
    const s = getScore();
    const p = Math.round(s.total / 114 * 100);

    document.getElementById("score").textContent = s.total;
    document.getElementById("percent").textContent = p + "%";
    document.getElementById("done").textContent = s.done + " / 38";
    document.getElementById("bar").style.width = p + "%";

    document.getElementById("status").textContent =
        s.done === 38 ? getDecision(s.total).status : "W trakcie";

    summaryGenerated = false;
    document.getElementById("copyBtn").disabled = true;
}

function showResult() {
    const selects = [...document.querySelectorAll(".points-select")];

    document.querySelectorAll(".missing-question").forEach(el => {
        el.classList.remove("missing-question");
    });

    const missingIndex = selects.findIndex(s => s.value === "");

    if (missingIndex !== -1) {
        const missingCard = document.getElementById(`question-${missingIndex}`);
        const message = document.getElementById("validationMessage");

        summaryGenerated = false;
        document.getElementById("copyBtn").disabled = true;

        message.textContent =
            `⚠️ Nie oceniono pytania ${missingIndex + 1} z 38! Uzupełnij je, aby kontynuować.`;

        missingCard.classList.add("missing-question");

        missingCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        setTimeout(() => {
            selects[missingIndex].focus();
        }, 500);

        return;
    }

    document.getElementById("validationMessage").textContent = "";

    const s = getScore();

    const name = document.getElementById("candidate").value.trim() || "Nie podano";
    const recruiter = document.getElementById("recruiter").value.trim() || "Nie podano";
    const date = document.getElementById("date").value || "Nie podano";
    const note = document.getElementById("note").value.trim();

    const d = getDecision(s.total);

    document.getElementById("result").innerHTML = `
        <h2>Wynik rekrutacji</h2>
        <div class="big">${s.total} / 114 pkt (${Math.round(s.total / 114 * 100)}%)</div>
        <p><span class="pill ${d.cls}">${d.status}</span></p>
        <p>
            <b>Kandydat:</b> ${escapeHtml(name)}<br>
            <b>Rekruter:</b> ${escapeHtml(recruiter)}<br>
            <b>Data:</b> ${escapeHtml(date)}
        </p>
        <p><b>Proponowana ranga:</b> ${d.rank}</p>
        ${note ? `<p><b>Notatka:</b> ${escapeHtml(note)}</p>` : ""}
        <p class="muted">Wszystkie pytania zostały ocenione.</p>
    `;

    summaryGenerated = true;
    document.getElementById("copyBtn").disabled = false;

    document.getElementById("result").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function copyResult() {
    if (!summaryGenerated) {
        alert("Najpierw podsumuj rekrutację!");
        return;
    }

    const s = getScore();
    const d = getDecision(s.total);

    const recruiter = document.getElementById("recruiter").value.trim() || "—";
    const candidate = document.getElementById("candidate").value.trim() || "—";
    const note = document.getElementById("note").value.trim();

    const resultText = `Wyniki Etapu 2 🥈
Kto Rekrutował: <@${recruiter}>
Komu Zdawał: <@${candidate}>
Ile posiadał/a Punktów: ||${s.total}||

Zdał/a: || ${d.emoji} ${d.status}||

${note ? `Notatka:
${note}

` : ''}---------------------------------------------
• 103-114 pkt 🟣 Zaliczone – bardzo dobry wynik
• 90–102 pkt 🟢 Zaliczone
• 75–89 pkt 🟡 Do decyzji rekrutera
• 0–74 pkt 🔴 Niezaliczone`;

    navigator.clipboard.writeText(resultText)
        .then(() => alert("Wynik skopiowany do schowka!"))
        .catch(() => alert("Nie udało się skopiować."));
}

function resetForm() {
    if (!confirm("Na pewno wyczyścić wszystkie odpowiedzi i oceny?")) return;

    document.querySelectorAll("textarea,input").forEach(e => e.value = "");

    document.querySelectorAll(".points-select").forEach(e => e.value = "");

    document.querySelectorAll(".missing-question").forEach(el => {
        el.classList.remove("missing-question");
    });

    document.getElementById("result").innerHTML = `
        <h2>Podsumowanie</h2>
        <p class="muted">
            Wynik pojawi się tutaj po kliknięciu „Podsumuj rekrutację”.
        </p>
    `;

    document.getElementById("validationMessage").textContent = "";

    summaryGenerated = false;
    document.getElementById("copyBtn").disabled = true;

    update();
}
document.getElementById("date").value = new Date().toISOString().slice(0, 10);
update();

document.querySelectorAll(".points-select").forEach((select, index) => {
    select.addEventListener("change", () => {
        const card = document.getElementById(`question-${index}`);

        card.classList.remove("missing-question");

        document.getElementById("validationMessage").textContent = "";

        summaryGenerated = false;
        document.getElementById("copyBtn").disabled = true;
    });
});
