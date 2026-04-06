import { savollar } from "./malumotlar.js";

let joriySavolIdx = 0;
let umumiyBall = 0;
let bolimBoshlanishi = 0;
const bolimHajmi = 10;
let javoblar = {};

const savolMatni = document.getElementById("savol-matni");
const variantlarKonteyneri = document.getElementById("variantlar");
const harakatTugmasi = document.getElementById("action-btn");
const oldingiTugma = document.getElementById("prev-btn");
const quizKonteyner = document.getElementById("quiz");
const natijaEkrani = document.getElementById("natija-ekrani");
const ballMatni = document.getElementById("ball");
const keyingiBolimTugma = document.getElementById("next-section-btn");

function testniYuklash() {
	variantlarKonteyneri.innerHTML = "";
	let joriyData = savollar[joriySavolIdx];

	savolMatni.innerText = `${joriySavolIdx + 1}. ${joriyData.savol}`;

	// Oldingi tugmasini faqat bo'lim ichida orqaga qaytish uchun ko'rsatamiz
	oldingiTugma.style.visibility = joriySavolIdx > bolimBoshlanishi ? "visible" : "hidden";

	harakatTugmasiniYangila();

	Object.entries(joriyData.variantlar).forEach(([kalit, matn]) => {
		const tugma = document.createElement("button");
		tugma.innerText = matn;
		tugma.classList.add("variant-btn");
		tugma.dataset.key = kalit;

		if (javoblar[joriySavolIdx]) {
			if (kalit === joriyData.togriJavob) tugma.classList.add("correct");
			if (kalit === javoblar[joriySavolIdx] && kalit !== joriyData.togriJavob) tugma.classList.add("wrong");
			tugma.disabled = true;
		} else {
			tugma.onclick = () => tanlash(kalit, tugma);
		}
		variantlarKonteyneri.appendChild(tugma);
	});
}

function harakatTugmasiniYangila() {
	const oxirgiIdx = Math.min(bolimBoshlanishi + bolimHajmi - 1, savollar.length - 1);
	const isLastInSection = joriySavolIdx === oxirgiIdx;

	if (javoblar[joriySavolIdx]) {
		harakatTugmasi.innerText = isLastInSection ? "Natijani ko'rish" : "Keyingi";
		harakatTugmasi.className = "next-style";
	} else {
		harakatTugmasi.innerText = "O'tkazib yuborish";
		harakatTugmasi.className = "skip-style";
	}
}

function tanlash(tanlanganKalit, tugma) {
	let joriyData = savollar[joriySavolIdx];
	javoblar[joriySavolIdx] = tanlanganKalit;

	if (tanlanganKalit === joriyData.togriJavob) umumiyBall++;

	document.querySelectorAll(".variant-btn").forEach((btn) => {
		if (btn.dataset.key === joriyData.togriJavob) btn.classList.add("correct");
		else if (btn.dataset.key === tanlanganKalit) btn.classList.add("wrong");
		btn.disabled = true;
	});

	harakatTugmasiniYangila();
}

harakatTugmasi.onclick = () => {
	if (!javoblar[joriySavolIdx]) javoblar[joriySavolIdx] = "skipped";

	const oxirgiIdx = Math.min(bolimBoshlanishi + bolimHajmi - 1, savollar.length - 1);
	if (joriySavolIdx < oxirgiIdx) {
		joriySavolIdx++;
		testniYuklash();
	} else {
		bolimNatijasiniKorsat();
	}
};

oldingiTugma.onclick = () => {
	if (joriySavolIdx > bolimBoshlanishi) {
		joriySavolIdx--;
		testniYuklash();
	}
};

function bolimNatijasiniKorsat() {
	quizKonteyner.style.display = "none";
	natijaEkrani.style.display = "block";

	let bolimBall = 0;
	const oxirgiIdx = Math.min(bolimBoshlanishi + bolimHajmi - 1, savollar.length - 1);
	for (let i = bolimBoshlanishi; i <= oxirgiIdx; i++) {
		if (javoblar[i] === savollar[i].togriJavob) bolimBall++;
	}

	ballMatni.innerHTML = `Ushbu bo'limda: <strong>${bolimBall}</strong>/10<br>Umumiy to'plangan ball: <strong>${umumiyBall}</strong>`;
	keyingiBolimTugma.style.display = oxirgiIdx < savollar.length - 1 ? "inline-block" : "none";
}

keyingiBolimTugma.onclick = () => {
	bolimBoshlanishi += bolimHajmi;
	joriySavolIdx = bolimBoshlanishi;
	natijaEkrani.style.display = "none";
	quizKonteyner.style.display = "block";
	testniYuklash();
};

testniYuklash();
