const dane = {
    2000: { price: 3.12, salary: 1924 },
    2001: { price: 3.18, salary: 2062 },
    2002: { price: 3.10, salary: 2133 },
    2003: { price: 3.29, salary: 2201 },
    2004: { price: 3.69, salary: 2290 },
    2005: { price: 3.92, salary: 2361 },
    2006: { price: 4.05, salary: 2477 },
    2007: { price: 4.16, salary: 2691 },
    2008: { price: 4.37, salary: 2944 },
    2009: { price: 3.93, salary: 3103 },
    2010: { price: 4.58, salary: 3225 },
    2011: { price: 5.13, salary: 3400 },
    2012: { price: 5.71, salary: 3522 },
    2013: { price: 5.49, salary: 3650 },
    2014: { price: 5.26, salary: 3783 },
    2015: { price: 4.63, salary: 3900 },
    2016: { price: 4.34, salary: 4047 },
    2017: { price: 4.59, salary: 4272 },
    2018: { price: 4.92, salary: 4585 },
    2019: { price: 4.97, salary: 4918 },
    2020: { price: 4.42, salary: 5167 },
    2021: { price: 5.45, salary: 5663 },
    2022: { price: 6.65, salary: 6346 },
    2023: { price: 6.55, salary: 7155 },
    2024: { price: 6.48, salary: 8147 },
    2025: { price: 6.12, salary: 8673 },
    2026: { price: 5.95, salary: 9420 }
};

let suwak = document.getElementById("suwak");
let rokTekst = document.getElementById("rok");
let wynik1 = document.getElementById("wynik1");
let form = document.getElementById("form");
let czas = document.getElementById("czas");

let aktualny = 2026;

suwak.addEventListener("input", function() {
    let r = this.value;
    rokTekst.innerText = r;
    pokaz(r);
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let dystans = document.getElementById("dystans").value;
    let spalanie = document.getElementById("spalanie").value;

    let cena = dane[aktualny].price;

    let litry = (dystans * spalanie) / 100;
    let koszt = (litry * cena).toFixed(2);

    document.getElementById("wynik2").innerHTML =
        "Litry: " + litry.toFixed(1) + "<br>Koszt: " + koszt + " zł";
});

function pokaz(r) {
    aktualny = r;

    let d = dane[r];
    let ile = Math.floor(d.salary / d.price);

    wynik1.innerHTML =
        "Cena:                 " + d.price + " zł<br>" +
        "Pensja (brutto):      " + d.salary + " zł<br>" +
        "Litry za 1 pensje:    " + ile;

    localStorage.setItem("rok", r);
    localStorage.setItem("czas", new Date().toLocaleTimeString());

    pokazCzas();
}

function pokazCzas() {
    let t = localStorage.getItem("czas");
    if (t) czas.innerText = t;
}


let zapis = localStorage.getItem("rok");

if (zapis) {
    suwak.value = zapis;
    rokTekst.innerText = zapis;
    pokaz(zapis);
} else {
    pokaz(aktualny);
}

pokazCzas();