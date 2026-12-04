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

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =====================================
  // 2. ORIGINAL LOVE LETTER
  // Teks customer dipertahankan
  // =====================================

  const letterParagraphs = [
    `Dari someone yang hancur harapan nya`,

    `leha, ini gw rehan... gw ngasi ini semoga lu doang yang baca dan siapa² ga ada yang tau soal ini, just you and me.`,

    `mau tau dapet no lu dari mana?? gw critain dari awall, gimana gw bisa brani minta SV luu, pertama komunikasi tuhh pas lu minta tolong ambilin kardus yang di ruangan bang Tiar kan?… itu gw anggep hanya minta tolong doang, kalo kata lu mintol..., teruss hari dimana gw bisa nrima ajakan ngobrol cewek, waktu lu dekor panel, terus gw bucket es sama si elsa, itu lu tiba² Dateng, muka melas kringetan😭, minta tukeran job, gatau ya lu ngomong gitu gw ngerasa di butuhin sama orng lain apalagi cewekk, gw juga kasian katanya lu ada penyakit gatau apaan yaudah tuker aja, itu frist time gw bisa ngerasain semangat PKL`,

    `btw kalo lu belom tau, awal sampe gw nolong lu ambilin kardus itu, hidup gw lagi brantakan, PKL tuh males banget sumpahh, gatau ya abis komunikasi sama lu gw jadi inn semangatt PKL, ntah kenapa yaa kenapa harus lu wkwkw, oke lanjut`,

    `lanjut hari pas gw packing L R RR RL,  pas gw gerah kan gw ngadem ya di kipas Deket lu yang lagi anuin kabel, ko bisaa lu nanya nganggur gaa?… terus gw ngerasa lu butuh banget bantuan gw wkwkw, rasanya kaya dari smua cowo gw yang di tanyaa(di penglihatan gw), ituu gw nambah smangat jir PKL nya, apalagi pass di Konfayer, ITU DAY 1 DEKET BNGT POSISINYA SAMA CEWE YG BELUM GW KENAL, anjir hati gw berbunga²😭, itu Deket bgt anjir Dan aneh nya gw seneng, pas ngambil fom Deket bgttt, mana lu brani naro fom di tangan gw dan gw trima, itu kaya…behh, terus ya gw denger lu pas di konfayer ketawa terus ngomong tuh, dari ketawa sama cara lu ngomong candu di denger anjir, EH DISCLAIMER ini bukan maksud nya body shaming ya, gw takut lu ngira nya gitu, gw mengagumi penglihatan gw menglihat luu, oke lanjut, kalo lu ketawa, langsung terlintas di pikiran gw... kalo denger ketawa gini stiap saat pasti buat gw bahagia stiap saat, dan gw harus buat lu bahagia dan gw juga merasakan nya, but ya ituu..... lu dah punya, tapi di posisi itu gw belum tau lu punyaa cwoo`,

    `semenjak hari² itu tauu ga?? gatau kann, gw jadi sering bikin fake skenario jir, whattt if kalo lu jadi pacar gw, (maaf ga bermaksud lantam), just fake skenario, kalo pacaran gw bakal usahain sebulan sekali atau 2 bulan 3x main ke serang ke rumah lu atau jalan², itu fake skenario yang bikin gw smangat PKL jadi kebayang² Mulu`,

    `and one day, gw punya niat mau chat lu biar chatan dan smakin akrab, ya lagian ya di PKL kita akrab banget jir (yg gw rasa) apalagi noh pas gw ke gudang ngambil plastik box dan lu ngambil box panjang buat Assy bawah kita berdua anjir walau ga berdua bgt, dan di hari itu gw ada niatan braniin minta no lu kesi si elsa gw p in basa basi minta SV terus gw minta no anak cewek yang lain padahal yg pengen gw SV no lu doang, dan gw sempet minta ke pria anyer cuma no lu ga punya, malah di konfayer di ledekin anjir sama lu minta SV Elsa padahal gw ngetik p SV itu ga bakal gw SV no nya, dan akhirnya gw minta ke si yoga karena paling akrab yoga, gw chat tuh pas gw tanya, punya no leha ga, dia bilang, "kenapa Han? lu suka kah? dia udah punya cowo cok". and siiinkkkkkkkkkkk, tersayat my little heart 💔, anjir dari hari itu gw udah mulai kemana mana mikir nya.`,

    `dan besok nyaa gw di suru konfayer sama bang siapa kali terus sama bang Dede, itu hari terburuk, gw mengetahui semuanya, gw denger sndiri pake telinga gw dari smuanya, lu ke gacoan sama cwo lu? rangkulan? atau gw salah denger? yang gw denger itu... dan him name Riyan?… dan lu banggain dia, beh dah gw di situ udah ngerasa kalaahh, cuma aneh aja gw ngerasa perlakuan lu ke gw beda bgt kata beda dari yg lain gitu tau ga si..., cara penyampaiannya, cara ngomong nya, dan prioritas (anggapan gw).  dan gw di situ cuma ngerasa Uda la udah punya lu nya, mending mundur aja dan dapet perlakuan gitu dari lu gw Alhamdulillah banget, dsn pas gw braniin chat lu, respon lu gitu ke cowo lain, Masya Allah salut bgt, lu sama kaya gw yang dulu, no cewe gada sama skali kecuali org penting dan sodara, sumpah mirip sama gw yang dulu, jadi gw liat diri gw yang dulu versi cewek, bruntung bgt si riyan² itu atau siapa lah namanya...`,

    `Jumat 4 Desember 2026 gw menyadari nya, gw perhatiin luu, ngeliatin lu aja, dan ada kejadian pas lu sama PKL yg lain ternyata sama akrab nya kaya ke gw, dan di situ gw sadar, gw yang baper, yang yang terlalu bawa perasaan ke smua hal yg berkaitan tentang lu, di situ gw sadar gw ga SE special itu ternyata, emang lu orang nya rsmahh baik dan merespons seseorang sewajarnya, haha gw di hari itu down bgt, eye contact sama lu rasanya sneneg cuma gimana yaa... gw "jealous"✌🏻✌🏻, akhir nya gw menyadari hal ini, dan gw harus mundur`,

    `gw lebih suka nyebut lu Lea, pernah gw ngomong ke karyawan, "jalan di mana" gw jawab "di te Lea, dih teh Ella" ntah Napa lu yang gw pikirin, hehe maaf ya Lea, atau soleh😭, gw baper sama sikap lu ke gw, dan gw udah ganggu lu belakangan ini, gw ngasi long teks ini, bukan buat confess, cuma pengen ngasih tau hal yang gw alamin selama ada lu di hasura, makasih udah buat gw smangat PKL beberapa hari/ Minggu, skrng gw udah ga bisa liat lu lagi nuling tanggal di plunger🗿, dan ga bisa denger suara candu lu lagi yg berbunyi, "mintol dong mintol"`,

    `udah balik ke serang ya? udah skolah lagi ya, long teks ini buat nunjukin kagum nya gw sama lu, maaf kalo ada penyampaian kata dan karena apa gw kagum ke lu iitu lu jadi tersinggung, maaf ya gw nyampein ini maaf bgt gw mengagumi lu sebagai Aud ke agit wkwkw, makasih Lea, bukan karena Lo ngasi harapan, tapi karena adanya lu bikin gw ngerasain smangat PKL untuk beberapa Minggu, itu sudah lebih dari cukup`,

    `btw skolah lu di tengah hutan??😭`,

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

    // Sinkronisasi jika musik berhenti dari luar tombol
    bgMusic.addEventListener("ended", () => {
      musicPlaying = false;
      musicToggle.textContent = "♫ Play Music";
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-pressed", "false");
    });
  }
});
