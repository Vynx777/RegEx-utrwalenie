//cw1
const testDates = [
  "12-05-2023",
  "01-12-1999",
  "5-05-2023",
  "12-5-2023",
  "12/05/2023",
  "12-05-23"
];

function isDate(date) {
    const regex = /\d{2}-\d{2}-\d{4}/;

    return regex.test(date);
};

testDates.forEach(date => {
  const isMatch = isDate(date);
  console.log(`Czy "${date}" to poprawny format? ${isMatch}`);
});

//cw2
const testCodes = [
  "00-999",
  "12-345",
  "1-2345",
  "12345",
  "A2-345",
  " 12-345",
  "Kod: 12-345",
  "12-3456"
];

function isPostalCode(code) {
    const regex = /^\d{2}-\d{3}$/;

    return regex.test(code);
};

testCodes.forEach(code => {
  const isMatch = isPostalCode(code);
  console.log(`Czy "${code}" to poprawny kod pocztowy? ${isMatch}`);
});

//cw3
const text = `
  Tutaj mamy piękny czerwony: #FF0000, a tu krótki biały: #fff.
  Ten kod jest błędny bo ma 4 znaki: #1234, ten ma złe litery: #GHI123.
  Z kolei ten to klasyczny czarny: #000000 i krótki szary: #abc.
  Pomiń też zbyt długi kod: #aabbccdd.
`;

function findAllHex(text) {
    const regex = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;

    return text.match(regex);
};

console.log(findAllHex(text));

//cw4
const testEmails = [
  "jan.kowalski@firma.pl",
  "kasia_123@domena.com",
  "admin.root_01@serwer.net",
  "niepoprawny_email.pl"
];

function findName(text) {
    const regex = /^([\w.]+)@/;

    return text.match(regex);
};

testEmails.forEach(email => {
  const match = findName(email);
  
  if (match) {
    console.log(`Z adresu: ${email} wyciągnięto -> ${match[1]}`);
  } else {
    console.log(`Z adresu: ${email} -> Brak dopasowania (nie znaleziono @)`);
  }
});

// Zadanie Praktyczne
function sprawdzDane() {
    // Pobieraa wartosci z pól w forumlarzu
    const haslo = document.getElementById('haslo').value;
    const telefon = document.getElementById('telefon').value;
    const opis = document.getElementById('opis').value;
    const log = document.getElementById('log').value;

    // Sprawdza czy hasło jest poprawne
    const regexHaslo = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const isHaslo = regexHaslo.test(haslo);

    // Sprawdza numer telefonu np. 111-222-333 lub 111222333
    const regexTelefon = /^(?:\+48\s\d{3}\s\d{3}\s\d{3}|\d{3}-\d{3}-\d{3}|\d{9})$/;
    const isTelefon = regexTelefon.test(telefon);

    // Podmienia słowo regex na [ZAKRYTO]
    const cenzuraRegex = /regex/gi;
    document.getElementById('opis').value = opis.replace(cenzuraRegex, "[ZAKRYTO]");

    // wyciąga logi
    const regexLog = /^([A-Z]+)\s\[(\d{4}-\d{2}-\d{2})\]/;
    const match = log.match(regexLog);
    let logWynik = "Brak lub zły format logu";
    
    if (match) {
        logWynik = "Typ: " + match[1] + ", Data: " + match[2];
    }

    // Wyświetla wyniki na stronie
    const divWyniki = document.getElementById('wyniki');
    divWyniki.innerHTML = `
        <p><strong>Hasło poprawne?</strong> ${isHaslo ? "TAK" : "NIE"}</p>
        <p><strong>Telefon poprawny?</strong> ${isTelefon ? "TAK" : "NIE"}</p>
        <p><strong>Log:</strong> ${logWynik}</p>
    `;
}