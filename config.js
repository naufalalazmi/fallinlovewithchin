/* ============================================================
   EDIT ONLY THIS FILE to change the invitation content.
   ============================================================ */
window.WEDDING = {
  groom: "Naufal",  groomTitle: "", groomFull: "Naufal Feno Al Azmi", groomDegree: "S.Kom.",  groomChildOrder: "Putra Pertama dari",
  bride: "Chintia", brideTitle: "Ns.", brideFull: "Chintia Paulina", brideDegree: "S. Kep",  brideChildOrder: "Putri Pertama dari",
  groomFather: "Saino",           groomMother: "Febrialis Marni",
  brideFather: "Muhammad Yulia",  brideMother: "Rela Hati Altha",
  groomInstagram: "@naufal_alazmi",
  brideInstagram: "@chintiapaulina_",
  hashtag: "#NauFallInLoveWithChintia",
  

  // dateTime = ISO 8601 + zona waktu WIB (+07:00). durationHours dipakai untuk Google Calendar (perkiraan).
  // mapUrl = link Google Maps (jika diisi, peta tersemat tidak ditampilkan). venueName boleh kosong.
  countdownTo: "2027-01-02T10:00:00+07:00", // = tanggal Resepsi Pria (hitungan mundur + tombol Save The Date)
  events: [
    { title: "Akad Nikah",     dateTime: "2026-12-30T13:00:00+07:00", durationHours: 3, venueName: "",
      venueAddress: "Jl. Abdul Muis, Kelurahan Jalan Kereta Api, Kecamatan Pariaman Tengah, Kota Pariaman",
      mapUrl: "https://maps.app.goo.gl/hQjHYfRNnL9WP4sF6?g_st=ic" },
    { title: "Resepsi Wanita", dateTime: "2026-12-31T10:00:00+07:00", durationHours: 7, venueName: "",
      venueAddress: "Jl. Abdul Muis, Kelurahan Jalan Kereta Api, Kecamatan Pariaman Tengah, Kota Pariaman",
      mapUrl: "https://maps.app.goo.gl/hQjHYfRNnL9WP4sF6?g_st=ic" },
    { title: "Resepsi Pria",   dateTime: "2027-01-02T10:00:00+07:00", durationHours: 7, venueName: "",
      venueAddress: "Padang Marapalam, Kel. Lakitan Utara, Kec. Lengayang, Kab. Pesisir Selatan",
      mapUrl: "https://maps.app.goo.gl/c4ubYGsdb9y4JVT36?g_st=ac" }
  ],

  banks: [
    { bank: "BCA",         account: "0322372904",     holder: "Naufal Feno Al Azmi" },
    { bank: "Mandiri",     account: "1220015661831",  holder: "Naufal Feno Al Azmi" },
  ],
  giftAddress: "", // kosongkan jika tidak dipakai

  // Tempel URL Web App Apps Script (berakhir /exec) setelah deploy
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbzy2Nt8axo3vWdgH1OAIIxJYjMTCpVIpYgXDxQtO0WqrgZ8F7rrprrPRlLJJr61EQ8e/exec",

  story: [
    "Segalanya bermula dari hal sederhana yang mungkin tak pernah kami sangka akan membawa sejauh ini. Sebuah balasan pada Instagram Story, percakapan singkat yang perlahan menjadi awal dari cerita yang begitu berarti.",
    "Dari pesan demi pesan, bertukar nomor telepon, hingga obrolan yang menemani malam-malam kami, tumbuh keinginan untuk saling mengenal lebih jauh. Hingga akhirnya, sebuah pertemuan mempertemukan kami bukan lagi sekadar melalui layar, melainkan untuk mengenal satu sama lain lebih dekat. Dari sana, kami mulai menemukan kenyamanan dalam sikap, kelembutan, dan penerimaan yang membuat hati perlahan yakin.",
    "Semakin hari, kami memahami bahwa cinta bukan hanya tentang menemukan seseorang yang membuat hati berbunga-bunga, melainkan seseorang yang membuat kami ingin menetap, bertumbuh, dan menjalani kehidupan bersama. Seseorang yang mampu menerima segala kekurangan dan kelebihan, hadir dalam senang maupun susah, serta menjadi alasan untuk terus saling memperjuangkan.",
    "Kami sadar bahwa perjalanan ke depan tidak selalu mudah. Akan ada perbedaan, ujian, dan berbagai musim kehidupan yang harus dilalui. Namun, kami ingin terus belajar untuk saling memahami, menguatkan, dan menerima. Sebab bagi kami, cinta bukan tentang dua manusia yang selalu sempurna, melainkan tentang dua hati yang tidak pernah lelah untuk kembali memilih satu sama lain.",
    "Siapa yang pernah menyangka, dari sebuah balasan sederhana di Instagram, Tuhan justru menuntun dua hati untuk saling menemukan. Seseorang yang dahulu hanya ingin kami kenal lebih jauh, kini menjadi sosok yang ingin kami genggam tangannya dan jadikan teman perjalanan sepanjang usia.",
    "Dengan penuh cinta, doa, dan restu dari kedua keluarga, kami memilih melangkah bersama menuju ikatan suci pernikahan. Bukan semata-mata untuk menyatukan dua hati, melainkan memulai perjalanan ibadah terpanjang dalam hidup. Saling mencintai karena-Nya, menjaga dalam setiap keadaan, dan menuntun satu sama lain menuju rida-Nya. Semoga rumah yang kami bangun senantiasa dipenuhi kasih sayang, keberkahan, dan menjadi tempat untuk pulang hingga kelak dipertemukan kembali dalam keabadian-Nya."
  ],

  // File di folder /assets (file yang tidak ada dilewati otomatis)
  heroPhoto: "assets/photos/hero.jpg",
  groomPhoto: "assets/photos/groom.jpg",
  bridePhoto: "assets/photos/bride.jpg",
  storyPhoto: "assets/photos/story.jpg",
  eventPhoto: "assets/photos/event.jpg",
  gallery: ["assets/photos/1.jpg", "assets/photos/2.jpg", "assets/photos/3.jpg", "assets/photos/4.jpg", "assets/photos/5.jpg", "assets/photos/6.jpg", "assets/photos/7.jpg", "assets/photos/8.jpg", "assets/photos/9.jpg",],
  music: "assets/music/minang.mp3"
};
