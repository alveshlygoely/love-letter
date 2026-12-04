
document.addEventListener("DOMContentLoaded", () => {
  // =====================================
  // 1. ELEMENTS
  // =====================================

  const envelope = document.getElementById("envelope");
  const scrollCue = document.getElementById("scrollCue");
  const letterSection = document.getElementById("chat");
  const letterContent = document.querySelector(".letter-content");

  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // =====================================
  // 2. LOVE LETTER
  // =====================================

  const letterParagraphs = [
    `Dari someone yang hancur harapannya`,

    `Lea, ini gw Rehan... Gw ngasih ini semoga lu doang yang baca dan siapa-siapa nggak ada yang tahu soal ini, just you and me.`,

    `Mau tahu dapet nomor lu dari mana?? Gw ceritain dari awal, gimana gw bisa berani minta SV lu. Pertama komunikasi tuh pas lu minta tolong ambilin kardus yang di ruangan Bang Tiar, kan?… Itu gw anggap hanya minta tolong doang, kalau kata lu mintol..., terus hari di mana gw bisa nerima ajakan ngobrol cewek, waktu lu dekor panel, terus gw bucket es sama si Elsa. Itu lu tiba-tiba dateng, muka melas, keringetan 😭, minta tukeran job. Gatau ya, lu ngomong gitu gw ngerasa dibutuhin sama orang lain, apalagi cewek. Gw juga kasihan katanya lu ada penyakit gatau apaan, yaudah tuker aja. Itu first time gw bisa ngerasain semangat PKL.`,

    `Btw, kalau lu belum tahu, awal sampai gw nolong lu ambilin kardus itu, hidup gw lagi berantakan. PKL tuh males banget, sumpah. Gatau ya, abis komunikasi sama lu gw jadi semangat PKL. Entah kenapa ya, kenapa harus lu wkwkw. Oke, lanjut.`,

    `Lanjut hari pas gw packing L R RR RL. Pas gw gerah, kan gw ngadem ya di kipas deket lu yang lagi anuin kabel. Kok bisa lu nanya, "Nganggur gaa?"… Terus gw ngerasa lu butuh banget bantuan gw wkwkw. Rasanya kayak dari semua cowok gw yang ditanya (di penglihatan gw), itu gw nambah semangat jir PKL-nya. Apalagi pas di konfayer, ITU DAY 1 DEKET BANGET POSISINYA SAMA CEWE YANG BELUM GW KENAL. Anjir, hati gw berbunga-bunga 😭, itu deket banget anjir dan anehnya gw seneng. Pas ngambil fom, deket banget, mana lu berani naro fom di tangan gw dan gw terima. Itu kayak… behh. Terus ya gw denger lu pas di konfayer ketawa terus ngomong tuh, dari ketawa sama cara lu ngomong candu didenger anjir. EH DISCLAIMER, ini bukan maksudnya body shaming ya, gw takut lu ngiranya gitu. Gw mengagumi penglihatan gw melihat luu. Oke, lanjut. Kalau lu ketawa, langsung terlintas di pikiran gw... Kalau denger ketawa gini setiap saat pasti buat gw bahagia setiap saat, dan gw harus buat lu bahagia dan gw juga merasakannya. But ya itu..... lu udah punya, tapi di posisi itu gw belum tahu lu punya cowok.`,

    `Semenjak hari-hari itu, tahu nggak?? Gatau kan, gw jadi sering bikin fake skenario jir. Whattt if kalau lu jadi pacar gw (maaf, nggak bermaksud lantam), just fake skenario. Kalau pacaran gw bakal usahain sebulan sekali atau dua bulan tiga kali main ke Serang, ke rumah lu atau jalan-jalan. Itu fake skenario yang bikin gw semangat PKL, jadi kebayang-bayang mulu.`,

    `And one day, gw punya niat mau chat lu biar chatingan dan semakin akrab. Ya lagian, di PKL kita akrab banget jir (yang gw rasa). Apalagi noh pas gw ke gudang ngambil plastik box dan lu ngambil box panjang buat Assy bawah, kita berdua anjir walau nggak berdua banget. Dan di hari itu gw ada niatan beraniin minta nomor lu ke si Elsa. Gw basa-basi minta SV, terus gw minta nomor anak cewek yang lain padahal yang pengen gw SV nomor lu doang. Dan gw sempet minta ke pria Anyer, cuma nomor lu nggak punya. Malah di konfayer diledekin anjir sama lu, minta SV Elsa padahal gw ngetik P SV itu nggak bakal gw SV nomornya. Dan akhirnya gw minta ke si Yoga karena paling akrab. Gw chat tuh pas gw tanya, "Punya nomor Lea nggak?" Dia bilang, "Kenapa Han? Lu suka kah? Dia udah punya cowok cok." And siiinkkkkkkkkkkk, tersayat my little heart 💔. Anjir, dari hari itu gw udah mulai ke mana-mana mikirnya.`,

    `Dan besoknya gw disuruh konfayer sama Bang siapa kali terus sama Bang Dede. Itu hari terburuk, gw mengetahui semuanya. Gw denger sendiri pakai telinga gw dari semuanya. Lu ke Gacoan sama cowok lu? Rangkulan? Atau gw salah denger? Yang gw denger itu... dan his name Riyan?… Dan lu banggain dia. Beh, udah, gw di situ udah ngerasa kalah. Cuma aneh aja gw ngerasa perlakuan lu ke gw beda banget, kayak beda dari yang lain gitu, tahu nggak sih..., cara penyampaiannya, cara ngomongnya, dan prioritas (anggapan gw). Dan gw di situ cuma ngerasa, "Udahlah, udah punya lu-nya, mending mundur aja...." Dan dapet perlakuan gitu dari lu, gw Alhamdulillah banget. Dan pas gw beraniin chat lu, respon lu gitu ke cowok lain. Masya Allah, salut banget. Lu sama kayak gw yang dulu, nggak ada nomor cewek sama sekali kecuali orang penting dan saudara. Sumpah, mirip sama gw yang dulu, jadi gw liat diri gw yang dulu versi cewek. Beruntung banget si Riyan-Riyan itu atau siapa lah namanya...`,

    `Jumat, 4 Desember 2026, gw menyadarinya. Gw perhatiin luu, ngeliatin lu aja. Dan ada kejadian pas lu sama PKL yang lain ternyata sama akrabnya kayak ke gw. Dan di situ gw sadar, gw yang baper, yang terlalu bawa perasaan ke semua hal yang berkaitan tentang lu. Di situ gw sadar gw nggak se-special itu ternyata. Emang lu orangnya ramah, baik, dan merespons seseorang sewajarnya. Haha, gw di hari itu down banget. Eye contact sama lu rasanya seneng, cuma gimana yaa... gw "jealous" ✌🏻✌🏻. Akhirnya gw menyadari hal ini, dan gw harus mundur.`,

    `Gw lebih suka nyebut lu Lea. Pernah gw ngomong ke karyawan, "Jalan di mana?" Gw jawab, "Di te Lea, dih teh Ella." Entah napa lu yang gw pikirin, hehe maaf ya Lea, atau Soleh 😭. Gw baper sama sikap lu ke gw, dan gw udah ganggu lu belakangan ini. Gw ngasih long text ini bukan buat confess, cuma pengen ngasih tahu hal yang gw alamin selama ada lu di Hasura. Makasih udah buat gw semangat PKL beberapa hari/minggu. Sekarang gw udah nggak bisa liat lu lagi nulis tanggal di plunger 🗿, dan nggak bisa denger suara candu lu lagi yang berbunyi, "Mintol dong, mintol."`,

    `Udah balik ke Serang ya? Udah sekolah lagi ya? Long text ini buat nunjukin kagumnya gw sama lu. Maaf kalau ada penyampaian kata dan karena apa gw kagum ke lu itu bikin lu jadi tersinggung. Maaf ya gw nyampein ini, maaf banget gw mengagumi lu sebagai Aud ke agit wkwkw. Makasih, Lea. Bukan karena lo ngasih harapan, tapi karena adanya lu bikin gw ngerasain semangat PKL untuk beberapa minggu. Itu sudah lebih dari cukup.`,

    `Btw, sekolah lu di tengah hutan?? 😭`,

    `#ngetikdarihasilapaygadadihatibuatlu`,
  ];

  // =====================================
  // 3. INSERT LETTER
  // =====================================

  if (letterContent && !letterContent.dataset.loaded) {
    letterParagraphs.forEach((paragraph, index) => {
      const p = document.createElement("p");

      p.classList.add("letter-paragraph");
      p.textContent = paragraph;

      if (index === 0) {
        p.classList.add("letter-opening");
      }

      if (index === letterParagraphs.length - 1) {
        p.classList.add("letter-ending");
      }

      letterContent.appendChild(p);
    });

    letterContent.dataset.loaded = "true";
  }

  // =====================================
  // 4. OPEN ENVELOPE
  // =====================================

  if (envelope) {
    envelope.setAttribute("aria-expanded", "false");

    envelope.addEventListener("click", () => {
      if (envelope.classList.contains("open")) return;

      envelope.classList.add("open");

      envelope.setAttribute("aria-expanded", "true");
      envelope.setAttribute("aria-label", "Amplop telah dibuka");

      if (scrollCue) {
        scrollCue.classList.add("visible");
      }
    });
  }

  // =====================================
  // 5. SCROLL TO LETTER
  // =====================================

  if (scrollCue && letterSection) {
    scrollCue.style.cursor = "pointer";
    scrollCue.setAttribute("role", "button");
    scrollCue.setAttribute("tabindex", "0");
    scrollCue.setAttribute("aria-label", "Baca surat");

    const goToLetter = () => {
      if (!envelope || !envelope.classList.contains("open")) {
        return;
      }

      letterSection.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    };

    scrollCue.addEventListener("click", goToLetter);

    scrollCue.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        goToLetter();
      }
    });
  }

  // =====================================
  // 6. BACKGROUND MUSIC
  // =====================================

  if (bgMusic && musicToggle) {
    let musicPlaying = false;

    musicToggle.textContent = "♫ Play Music";
    musicToggle.setAttribute("aria-label", "Putar musik");
    musicToggle.setAttribute("aria-pressed", "false");

    musicToggle.addEventListener("click", async () => {
      if (!musicPlaying) {
        try {
          await bgMusic.play();

          musicPlaying = true;
          musicToggle.textContent = "♫ Pause Music";
          musicToggle.classList.add("playing");
          musicToggle.setAttribute("aria-label", "Jeda musik");
          musicToggle.setAttribute("aria-pressed", "true");
        } catch (error) {
          console.error("Musik gagal diputar:", error);

          musicToggle.textContent = "♫ Try Again";
          musicToggle.classList.remove("playing");
          musicToggle.setAttribute("aria-pressed", "false");
        }
      } else {
        bgMusic.pause();

        musicPlaying = false;
        musicToggle.textContent = "♫ Play Music";
        musicToggle.classList.remove("playing");
        musicToggle.setAttribute("aria-label", "Putar musik");
        musicToggle.setAttribute("aria-pressed", "false");
      }
    });

    bgMusic.addEventListener("ended", () => {
      musicPlaying = false;
      musicToggle.textContent = "♫ Play Music";
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-pressed", "false");
    });
  }
});
