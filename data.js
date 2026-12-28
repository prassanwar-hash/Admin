// Isi situs. Kosakata: "kanji|kana|romaji|arti". Kuis: [soal, jawaban benar, salah, salah, penjelasan]
const MODULES = [
{id:'bahasa',n:'Bahasa Jepang kerja',j:'日本語',d:'Dasar yang dipakai di semua bidang: salam, laporan, rambu, dan keadaan darurat.',
 exam:[['Tes','JFT-Basic atau JLPT N4'],['Soal','sekitar 50'],['Waktu','60 menit'],['Lulus JFT','200 poin']],
 note:'JFT-Basic punya empat bagian: huruf dan kosakata, percakapan dan ungkapan, mendengar, serta membaca. Semuanya di komputer, tanpa tes bicara dan tanpa menulis esai. Angka soal dan waktu di atas untuk JFT-Basic.',
 l:[
 ['Salam yang wajib otomatis',['<b>おはようございます</b> (ohayō gozaimasu): dipakai saat baru datang kerja. Di banyak tempat tetap dipakai walaupun shift mulai sore.','<b>お疲れさまです</b> (otsukaresama desu): sapaan ke rekan selama dan sesudah kerja.','<b>お先に失礼します</b> (osaki ni shitsurei shimasu): diucapkan saat kamu pulang lebih dulu.','<b>よろしくお願いします</b> (yoroshiku onegai shimasu): saat minta bantuan, memulai kerja, atau berkenalan.']],
 ['Hō-ren-sō: lapor, kabari, konsultasi',['<b>報告</b> (hōkoku): laporkan hasil atau masalah ke atasan. Kabar buruk justru dilaporkan paling dulu.','<b>連絡</b> (renraku): sampaikan informasi ke orang yang terkait, misalnya kamu akan terlambat.','<b>相談</b> (sōdan): tanya dulu sebelum memutuskan sendiri kalau ragu.','Pola aman kalau belum paham: <b>すみません、もう一度お願いします</b> (sumimasen, mō ichido onegai shimasu), “maaf, tolong sekali lagi”.']],
 ['Pola instruksi di tempat kerja',['<b>〜てください</b>: tolong lakukan. 手を洗ってください = tolong cuci tangan.','<b>〜ないでください</b>: jangan lakukan. 触らないでください = jangan disentuh.','<b>〜てもいいですか</b>: bolehkah? 休んでもいいですか = boleh saya istirahat?','<b>〜なければなりません</b>: wajib. ヘルメットをかぶらなければなりません = wajib pakai helm.','<b>〜てから</b>: urutan. 電源を切ってから、掃除します = matikan listrik dulu, baru bersihkan.']],
 ['Partikel yang paling sering tertukar',['<b>に</b> untuk waktu dan tujuan: 8時に会社に行きます = pergi ke kantor jam 8.','<b>で</b> untuk tempat kegiatan dan alat: 工場で働きます = bekerja di pabrik.','<b>を</b> untuk objek: 薬を飲みます = minum obat.','<b>が</b> dengan suka, bisa, sakit: 頭が痛いです = kepala saya sakit.']],
 ['Darurat',['Telepon <b>119</b> untuk ambulans dan kebakaran, <b>110</b> untuk polisi.','<b>火事です</b> (kaji desu) = kebakaran. <b>救急です</b> (kyūkyū desu) = darurat medis.','<b>助けてください</b> (tasukete kudasai) = tolong saya.','Saat gempa: lindungi kepala, menjauh dari rak dan kaca, tunggu guncangan berhenti, lalu ikuti petugas ke tempat evakuasi (避難所, hinanjo).']]],
 v:`危険|きけん|kiken|bahaya
注意|ちゅうい|chūi|hati-hati, perhatian
禁止|きんし|kinshi|dilarang
立入禁止|たちいりきんし|tachiiri kinshi|dilarang masuk
火気厳禁|かきげんきん|kaki genkin|dilarang keras ada api
非常口|ひじょうぐち|hijōguchi|pintu darurat
故障中|こしょうちゅう|koshōchū|sedang rusak
足元注意|あしもとちゅうい|ashimoto chūi|awas langkah
頭上注意|ずじょうちゅうい|zujō chūi|awas kepala
報告|ほうこく|hōkoku|laporan
連絡|れんらく|renraku|memberi kabar
相談|そうだん|sōdan|konsultasi
残業|ざんぎょう|zangyō|lembur
休憩|きゅうけい|kyūkei|istirahat
給料|きゅうりょう|kyūryō|gaji
遅刻|ちこく|chikoku|terlambat
避難所|ひなんじょ|hinanjo|tempat evakuasi`,
 q:[['Rambu 「立入禁止」 artinya apa?','Dilarang masuk','Dilarang merokok','Pintu darurat','立入 = masuk, 禁止 = dilarang.'],
 ['Kamu pulang lebih dulu dari rekan kerja. Apa yang kamu ucapkan?','お先に失礼します','いらっしゃいませ','いただきます','Osaki ni shitsurei shimasu: permisi, saya duluan.'],
 ['Kamu tidak sengaja merusak alat. Tindakan pertama?','Segera lapor ke atasan','Memperbaikinya diam-diam','Menunggu ditanya','Ini hōkoku. Masalah dilaporkan secepatnya supaya tidak membesar.'],
 ['Nomor untuk memanggil ambulans di Jepang?','119','110','112','119 untuk ambulans dan pemadam kebakaran, 110 untuk polisi.'],
 ['工場（　）働きます。','で','を','が','で menandai tempat berlangsungnya kegiatan.'],
 ['「触らないでください」 artinya?','Jangan disentuh','Silakan disentuh','Harus disentuh','Pola 〜ないでください adalah larangan yang sopan.'],
 ['頭（　）痛いです。','が','を','で','Bagian tubuh yang sakit memakai が.'],
 ['「電源を切ってから、掃除します」. Mana yang dilakukan dulu?','Mematikan listrik','Membersihkan','Keduanya bersamaan','〜てから berarti setelah melakukan A, baru B.']]},
{id:'gudang',n:'Gudang logistik',j:'物流倉庫',d:'Alur barang, picking, menumpuk di palet, hitungan, dan keselamatan forklift.',
 exam:[['Teori','30 soal, 40 menit'],['Lulus teori','18 benar'],['Praktik','20 soal, 40 menit'],['Lulus praktik','12 benar']],
 note:'Dua bagian harus lulus dua-duanya. Soalnya pilihan ganda berbahasa Jepang dengan furigana, dan praktiknya berupa gambar, bukan mengoperasikan alat. Pelajaran di bawah mengikuti lingkup ujian resmi, tapi isinya ringkasan umum. Untuk persiapan, pakai <a style="color:inherit" href="https://www.jarw.or.jp/wp/wp-content/uploads/2026/10/specified_skilled_worker_textbook_202607.pdf">buku teks resminya (PDF, Jepang)</a> dan cek jadwal di <a style="color:inherit" href="https://sswt-portal.classnk.or.jp/area?tab=6-2">ClassNK</a>.',
 l:[
 ['Alur barang di gudang',['<b>入荷・入庫</b> (nyūka, nyūko): barang datang, lalu dimasukkan ke gudang.','<b>検品</b> (kenpin): cocokkan jenis, jumlah, dan kondisi dengan dokumen.','<b>保管</b> (hokan): simpan di lokasi yang ditentukan.','<b>ピッキング</b> (pikkingu): ambil barang sesuai daftar pesanan.','<b>流通加工</b> (ryūtsū kakō): pasang label, set barang, dan kemas (梱包, konpō).','<b>出庫・出荷</b> (shukko, shukka): keluarkan barang dan kirim.']],
 ['Picking dan lokasi',['<b>ロケーション</b> (rokēshon): alamat rak, misalnya A-03-2 untuk lorong, rak, dan tingkat. Arti kodenya berbeda di tiap gudang.','<b>摘み取り方式</b> (tsumitori): ambil barang per pesanan. Cocok untuk banyak jenis dan pesanan kecil.','<b>種まき方式</b> (tanemaki): ambil total semua pesanan dulu, lalu bagi per tujuan.','<b>先入先出</b> (sakiire sakidashi, FIFO): yang masuk duluan keluar duluan.','<b>棚卸</b> (tanaoroshi): hitung stok nyata dan cocokkan dengan data. Kalau beda, lapor; jangan mengubah angka sendiri.']],
 ['Menumpuk di palet',['Yang berat di bawah, yang ringan di atas. Jangan melewati tepi palet.','<b>棒積み</b> (bōzumi): semua lapis arahnya sama. Mudah, tapi gampang roboh.','<b>交互列積み</b> (kōgo retsuzumi): arah tiap lapis diputar 90 derajat, jadi lebih stabil.','<b>レンガ積み</b> (rengazumi): disusun seperti bata, saling mengunci.','Ikat dengan plastik stretch supaya tidak runtuh (<b>荷崩れ</b>, nikuzure).']],
 ['Tanda pada kardus (ケアマーク)',['<b>天地無用</b> (tenchi muyō): jangan dibalik. Sering salah dikira “boleh dibalik”.','<b>われもの注意</b> (waremono chūi): barang pecah belah.','<b>水濡れ注意</b> (mizunure chūi): jangan kena air, bergambar payung.','<b>取扱注意</b> (toriatsukai chūi): tangani dengan hati-hati.','<b>上積み厳禁</b> (uwazumi genkin): dilarang ditumpuk di atasnya.']],
 ['Hitungan yang perlu lancar',['Volume: panjang × lebar × tinggi dalam meter. Kardus 50 × 40 × 30 cm = 0,5 × 0,4 × 0,3 = <b>0,06 m³</b>.','Isi palet: jumlah per lapis × jumlah lapis. 8 kardus × 5 lapis = 40 kardus.','Berat: 40 kardus × 12 kg = 480 kg. Bandingkan dengan batas beban rak dan alat.','1 ton = 1.000 kg. 1 lusin (ダース) = 12 buah.']],
 ['Forklift dan alat angkut',['Forklift 1 ton ke atas butuh <b>技能講習</b> (ginō kōshū). Di bawah 1 ton butuh <b>特別教育</b> (tokubetsu kyōiku). Lisensi dari Indonesia tidak berlaku. Cara mengambilnya ada di bawah.','Satu ton di sini adalah beban maksimum forkliftnya, bukan berat barang hari itu.','Jangan berdiri di bawah garpu yang terangkat atau menumpang di garpu.','Kalau muatan menutupi pandangan, forklift jalan mundur. Saat parkir: garpu turun, mesin mati, kunci dicabut.','<b>カゴ台車</b> (kago daisha): dorong dengan dua tangan, jangan ditarik, dan awas kaki serta tangan terjepit.']],
 ['Keselamatan dan keadaan darurat',['Pakai helm, sepatu pengaman, dan rompi sesuai aturan. Lewat hanya di jalur pejalan kaki.','Tumpukan barang setinggi 2 meter atau lebih (はい) termasuk pekerjaan berbahaya: pakai helm dan ikuti penanggung jawabnya.','Jangan menaruh barang di depan pintu darurat, alat pemadam, atau jalur evakuasi.','<b>指差呼称</b> (shisa koshō): tunjuk, sebutkan, dan pastikan, misalnya “右よし、左よし”.','Jaga barang dari hujan bocor, tikus, dan api. Laporkan segera kalau ada tanda.']]],
 x:`<section class="band soft" id="sim-forklift"><h2>Cara mengambil SIM forklift di Jepang</h2><p style="margin-top:12px">Yang disebut “SIM forklift” sebenarnya sertifikat kursus. Jenisnya ditentukan oleh <b>最大荷重</b> (saidai kajū, beban maksimum) yang tertulis di forklift, bukan berat barang yang diangkat.</p>
<div class="cols"><div><h3>Di bawah 1 ton: 特別教育</h3><dl class="facts"><div><dt>Lama</dt><dd>12 jam, sekitar 2 hari</dd></div><div><dt>Ujian akhir</dt><dd>Tidak ada</dd></div></dl><ol><li>Tanya perusahaanmu dulu. Pelatihan ini tanggung jawab perusahaan yang menyuruhmu memakai forklift, dan bisa diadakan di tempat kerja.</li><li>Kalau daftar sendiri, cari pusat pelatihan yang membuka フォークリフト特別教育.</li><li>Ikuti teori 6 jam dan praktik 6 jam.</li><li>Terima 修了証 (sertifikat) dan simpan baik-baik.</li></ol><p class="mut">Contoh biaya: sekitar 8.200 yen ditambah buku 2.000 yen di satu kursus milik Prefektur Osaka. Tempat lain bisa berbeda.</p></div>
<div><h3>1 ton ke atas: 技能講習</h3><dl class="facts"><div><dt>Lama</dt><dd>11 sampai 35 jam</dd></div><div><dt>Ujian akhir</dt><dd>Teori dan praktik</dd></div></dl><ol><li>Cari 登録教習機関 (tempat kursus terdaftar) di prefekturmu.</li><li>Tanya apakah menerima orang asing, dan apakah ada bahasa Indonesia atau furigana.</li><li>Daftar dengan kartu residen, foto, dan SIM Jepang kalau punya.</li><li>Ikuti teori 11 jam, lalu ujian tertulis.</li><li>Ikuti praktik sampai 24 jam, lalu ujian mengemudi.</li><li>Terima 技能講習修了証. Sertifikat ini juga berlaku untuk forklift di bawah 1 ton.</li></ol></div></div></section>
<section class="band"><h2>Pilih kursus 1 ton ke atas sesuai kondisimu</h2><div style="margin-top:20px"><table><thead><tr><th>Kondisimu</th><th>Lama</th><th>Kisaran biaya</th></tr></thead><tbody><tr><td>Tidak punya SIM mobil Jepang dan belum pernah pakai forklift</td><td>35 jam</td><td>¥37.000–45.000</td></tr><tr><td>Punya SIM mobil Jepang</td><td>31 jam</td><td>¥33.000–42.000</td></tr><tr><td>Tidak punya SIM, tapi sudah 特別教育 dan kerja forklift di bawah 1 ton minimal 6 bulan</td><td>15 jam</td><td>Tanya</td></tr><tr><td>Punya SIM mobil Jepang, sudah 特別教育, dan kerja forklift minimal 3 bulan; atau punya SIM 大型特殊</td><td>11 jam</td><td>¥14.000–23.000</td></tr></tbody></table></div><p class="mut" style="margin-top:14px">Biaya berasal dari ringkasan pihak ketiga dan bisa sudah naik. Syarat kelas 11 dan 15 jam sedikit berbeda antar tempat, biasanya perlu surat pengalaman dari perusahaan. SIM Indonesia dan SIM internasional umumnya dihitung sebagai tidak punya SIM.</p>
<div class="cols"><div><h3>Kursus yang ramah orang Indonesia</h3><ul><li><a href="https://www.tsukinowa.co.jp/course/fork_indonesia/">Tsukinowa</a>: materi terjemahan, penerjemah, dan ujian teori dalam bahasa Indonesia.</li><li><a href="https://anzen.jac-skill.or.jp/ginou/forklift/">JAC</a>: kursus untuk pekerja bidang konstruksi. Cek siapa yang boleh ikut.</li><li><a href="https://jc-forklift.com/foreign-nationality/">JC Forklift</a>: ada panduan khusus pendaftar asing.</li><li>Kementerian Tenaga Kerja Jepang punya buku bantu berbahasa Indonesia. Minta ke tempat kursus.</li></ul></div><div><h3>Yang sering bikin salah</h3><ul><li>Umumnya harus berusia 18 tahun ke atas.</li><li>Sertifikat dari Indonesia tidak berlaku di Jepang.</li><li>Sertifikat ini untuk area kerja. Membawa forklift di jalan umum butuh SIM kendaraan yang sesuai.</li><li>Reach forklift (リーチ) dan counter (カウンター) memakai sertifikat yang sama, tapi cara mengemudinya beda. Minta latihan dulu.</li></ul></div><div><h3>Kalau kamu masih magang</h3><ul><li>Bicarakan dulu dengan perusahaan dan 監理団体 (kumiai), termasuk jadwal liburnya.</li><li>Punya sertifikat tidak berarti boleh kerja sampingan membawa forklift.</li><li>Sertifikat tetap berlaku setelah kamu pindah ke SSW.</li></ul></div></div></section>
<section class="band soft"><h2>Kalimat untuk menelepon tempat kursus</h2><ul><li><b lang="ja">フォークリフトの技能講習を受けたいです。</b><br>Saya ingin ikut kursus forklift (1 ton ke atas).</li><li><b lang="ja">外国人でも受けられますか。</b><br>Apakah orang asing bisa ikut?</li><li><b lang="ja">インドネシア語のテキストはありますか。</b><br>Apakah ada buku berbahasa Indonesia?</li><li><b lang="ja">日本の運転免許は持っていません。何時間のコースですか。</b><br>Saya tidak punya SIM Jepang. Saya ikut kelas berapa jam?</li><li><b lang="ja">費用と必要な書類を教えてください。</b><br>Tolong beri tahu biaya dan dokumen yang diperlukan.</li></ul></section>`,
 v:`倉庫|そうこ|sōko|gudang
荷物|にもつ|nimotsu|barang, muatan
入庫|にゅうこ|nyūko|barang masuk gudang
出庫|しゅっこ|shukko|barang keluar gudang
検品|けんぴん|kenpin|pemeriksaan barang
保管|ほかん|hokan|penyimpanan
在庫|ざいこ|zaiko|stok
棚|たな|tana|rak
棚卸|たなおろし|tanaoroshi|stok opname
梱包|こんぽう|konpō|pengemasan
伝票|でんぴょう|denpyō|slip, dokumen barang
数量|すうりょう|sūryō|jumlah
荷役|にやく|niyaku|bongkar muat
積む|つむ|tsumu|memuat, menumpuk
降ろす|おろす|orosu|menurunkan
台車|だいしゃ|daisha|troli
荷崩れ|にくずれ|nikuzure|muatan runtuh
天地無用|てんちむよう|tenchi muyō|jangan dibalik
破損|はそん|hason|rusak, pecah
安全靴|あんぜんぐつ|anzengutsu|sepatu pengaman`,
 q:[['「天地無用」 pada kardus artinya?','Jangan dibalik','Boleh dibalik','Jangan kena air','Jebakan klasik: 無用 di sini bermakna larangan.'],
 ['Kardus 50 × 40 × 30 cm. Berapa volumenya?','0,06 m³','0,6 m³','6 m³','0,5 × 0,4 × 0,3 = 0,06 m³.'],
 ['Satu lapis 8 kardus, 5 lapis, 12 kg per kardus. Berat totalnya?','480 kg','400 kg','96 kg','8 × 5 = 40 kardus, 40 × 12 = 480 kg.'],
 ['Untuk mengemudikan forklift berkapasitas 1,5 ton, kamu butuh?','技能講習','特別教育','Lisensi Indonesia','1 ton ke atas butuh ginō kōshū di Jepang.'],
 ['Forklift bertuliskan 最大荷重 900 kg. Pelatihan minimal yang kamu butuhkan?','特別教育','技能講習','Tidak perlu pelatihan','Di bawah 1 ton cukup tokubetsu kyōiku. Yang dilihat adalah beban maksimum forkliftnya.'],
 ['Saat 検品 jumlahnya kurang 2 dari dokumen. Kamu?','Lapor ke penanggung jawab','Mengubah angka di dokumen','Lanjut saja','Selisih harus dicatat dan dilaporkan sebelum barang disimpan.'],
 ['Susunan yang tiap lapisnya diputar 90 derajat disebut?','交互列積み','棒積み','上積み厳禁','Kōgo retsuzumi lebih stabil daripada bōzumi.'],
 ['Muatan forklift tinggi dan menutupi pandangan depan. Cara jalannya?','Mundur','Maju lebih cepat','Maju dengan garpu diangkat tinggi','Pandangan harus bebas dan muatan tetap rendah.'],
 ['Mengambil total semua pesanan dulu, lalu membaginya per tujuan, disebut?','種まき方式','摘み取り方式','先入先出','Seperti menabur benih (種まき) ke tiap tujuan.']]},
{id:'kaigo',n:'Kaigo (perawatan lansia)',j:'介護',d:'Prinsip perawatan, tubuh dan pikiran lansia, komunikasi, dan bantuan sehari-hari.',
 exam:[['Tes keterampilan','45 soal, 60 menit'],['Lulus keterampilan','60%'],['Bahasa Jepang kaigo','15 soal, 30 menit'],['Lulus bahasa kaigo','73%']],
 note:'Kaigo punya ujian tambahan: tes bahasa Jepang kaigo, di luar JFT-Basic atau N4. Tes keterampilan terdiri dari 40 soal teori dan 5 soal praktik, dan pilihan bahasanya bisa dicek saat mendaftar. Batas lulus ditetapkan per tahun; angka ini untuk tahun fiskal 2026 (April 2026 sampai Maret 2027).',
 l:[
 ['Prinsip dasar perawatan',['<b>尊厳の保持</b> (songen no hoji): menjaga martabat. Panggil dengan nama, bukan seperti anak kecil.','<b>自立支援</b> (jiritsu shien): mendukung kemandirian. Yang masih bisa dilakukan sendiri jangan diambil alih.','<b>自己決定</b> (jiko kettei): pengguna layanan memilih sendiri. Tawarkan pilihan baju, makanan, dan kegiatan.','Jaga privasi. Informasi pengguna tidak dibicarakan di luar tempat kerja dan tidak diunggah ke media sosial.']],
 ['Tubuh lansia dan tanda vital',['Tanda vital: suhu tubuh, denyut nadi, tekanan darah, dan pernapasan. Kalau berbeda dari biasanya, lapor ke perawat.','Lansia kurang merasa haus, jadi mudah <b>脱水</b> (dehidrasi). Tawarkan minum secara rutin.','<b>褥瘡</b> (jokusō, luka tekan) sering muncul di tulang ekor, tumit, dan pinggul. Cegah dengan mengubah posisi, umumnya sekitar tiap 2 jam, dan menjaga kulit tetap bersih dan kering.','<b>誤嚥</b> (goen): makanan atau cairan masuk ke saluran napas. Bisa menyebabkan pneumonia.']],
 ['Demensia dan komunikasi',['<b>認知症</b> (ninchishō): yang terganggu bukan hanya ingatan, tapi juga orientasi waktu, tempat, dan orang.','Jangan membantah atau memarahi. Terima dulu perasaannya, lalu alihkan dengan tenang.','Bicara dari depan, sejajar mata, dengan kalimat pendek dan pelan.','<b>傾聴</b> (keichō): mendengarkan dengan sungguh-sungguh, termasuk ekspresi dan nada suara.']],
 ['Berpindah dan berjalan pada kelumpuhan satu sisi',['Jelaskan dan minta persetujuan sebelum menyentuh atau memindahkan.','Dari ranjang ke kursi roda: letakkan kursi roda di sisi yang <b>sehat</b> (健側), kunci rem, dan angkat pijakan kaki.','Saat berjalan, pendamping berdiri di sisi yang <b>lumpuh</b> (患側), sedikit di belakang.','Naik tangga dengan tongkat: tongkat, kaki sehat, kaki lumpuh. Turun: tongkat, kaki lumpuh, kaki sehat.','Menuruni jalan miring yang curam dengan kursi roda: jalan mundur perlahan.']],
 ['Makan, berpakaian, mandi, dan toilet',['Makan: duduk tegak dengan dagu sedikit menunduk. Mulai dengan minum atau yang basah, beri suapan kecil, dan pastikan sudah ditelan.','Berpakaian: <b>脱健着患</b> (dakken chakkan). Lepas dari sisi sehat, pakai dari sisi lumpuh.','Mandi: air sekitar 38 sampai 40°C. Pendamping mengecek suhu lebih dulu, lalu siram mulai dari kaki.','Toilet: jaga privasi dan jangan membuat terburu-buru. Seka dari depan ke belakang untuk mencegah infeksi.','Cuci tangan sebelum dan sesudah setiap tindakan. Pakai sarung tangan saat menyentuh cairan tubuh.']]],
 v:`介護|かいご|kaigo|perawatan, pengasuhan
利用者|りようしゃ|riyōsha|pengguna layanan
車椅子|くるまいす|kurumaisu|kursi roda
杖|つえ|tsue|tongkat
移乗|いじょう|ijō|pemindahan (ranjang ke kursi)
入浴|にゅうよく|nyūyoku|mandi
排泄|はいせつ|haisetsu|buang air
着替え|きがえ|kigae|ganti baju
食事介助|しょくじかいじょ|shokuji kaijo|bantuan makan
体温|たいおん|taion|suhu tubuh
血圧|けつあつ|ketsuatsu|tekanan darah
脈拍|みゃくはく|myakuhaku|denyut nadi
認知症|にんちしょう|ninchishō|demensia
麻痺|まひ|mahi|kelumpuhan
褥瘡|じょくそう|jokusō|luka tekan
誤嚥|ごえん|goen|tersedak ke saluran napas
転倒|てんとう|tentō|jatuh
脱水|だっすい|dassui|dehidrasi`,
 q:[['Pengguna lumpuh di sisi kiri. Saat memakaikan baju, mulai dari mana?','Lengan kiri','Lengan kanan','Kedua lengan bersamaan','Dakken chakkan: lepas dari sisi sehat, pakai dari sisi lumpuh.'],
 ['Pengguna lumpuh sisi kanan akan pindah ke kursi roda. Kursi roda diletakkan di mana?','Di sisi kiri pengguna','Di sisi kanan pengguna','Di belakang ranjang','Kursi roda di sisi sehat supaya ia bisa bertumpu dengan tenaganya sendiri.'],
 ['Posisi makan yang aman untuk mencegah goen?','Duduk tegak, dagu sedikit menunduk','Berbaring telentang','Kepala mendongak','Dagu menunduk membantu makanan masuk ke kerongkongan, bukan saluran napas.'],
 ['Pengguna dengan demensia berkata, “Saya mau pulang”, padahal ini rumahnya. Sikap terbaik?','Terima perasaannya dan tanyakan dengan tenang','Tegaskan bahwa ia salah','Abaikan','Membantah menambah cemas. Dengarkan dulu, lalu alihkan perlahan.'],
 ['Pengguna bisa mengancingkan baju sendiri, tapi lambat. Kamu sebaiknya?','Menunggu dan membantu yang tidak bisa saja','Mengancingkan semuanya supaya cepat','Mengganti dengan baju tanpa kancing','Inilah jiritsu shien, mendukung kemandirian.'],
 ['Naik tangga dengan tongkat, urutan yang benar?','Tongkat, kaki sehat, kaki lumpuh','Tongkat, kaki lumpuh, kaki sehat','Kaki lumpuh, tongkat, kaki sehat','Naik didahului kaki sehat, turun didahului kaki lumpuh.'],
 ['Tempat yang sering terkena jokusō saat berbaring telentang?','Tulang ekor','Perut','Lutut bagian depan','Bagian tulang yang menonjol dan tertekan paling berisiko.'],
 ['Kamu melihat kulit pengguna memerah tidak seperti biasa. Tindakanmu?','Lapor ke perawat atau atasan','Memberi salep sendiri','Menunggu besok','Pengobatan bukan wewenang staf kaigo. Amati, lalu laporkan.']]},
{id:'makanan',n:'Pengolahan makanan',j:'飲食料品製造業',d:'Kebersihan pangan, HACCP, dan keselamatan kerja di pabrik makanan.',
 exam:[['Bentuk','Teori dan praktik'],['Waktu','80 menit'],['Lulus','65%'],['Bahasa','JFT-Basic atau N4']],
 note:'Waktu dan batas lulus berasal dari ringkasan pihak ketiga. Cek panduan terbaru di situs penyelenggara, OTAFF.',
 l:[
 ['Tiga prinsip mencegah keracunan makanan',['<b>つけない</b> (tsukenai): jangan menempelkan. Cuci tangan, pisahkan alat untuk bahan mentah dan matang.','<b>増やさない</b> (fuyasanai): jangan membiarkan berkembang. Simpan dingin dan cepat.','<b>やっつける</b> (yattsukeru): basmi. Panaskan dan disinfeksi.','Patokan pemanasan: bagian tengah <b>75°C selama 1 menit</b> atau lebih. Untuk risiko norovirus, <b>85 sampai 90°C selama 90 detik</b> atau lebih.','Patokan penyimpanan: kulkas 10°C atau kurang, freezer −15°C atau kurang.']],
 ['Penyebab keracunan yang sering keluar',['<b>Salmonella</b>: telur dan daging.','<b>Campylobacter</b>: ayam kurang matang.','<b>Vibrio parahaemolyticus</b> (腸炎ビブリオ): ikan laut dan kerang. Lemah terhadap air tawar.','<b>Staphylococcus aureus</b> (黄色ブドウ球菌): luka di tangan. Racunnya tahan panas, jadi yang tangannya luka jangan menyentuh makanan.','<b>Norovirus</b>: kerang dan orang yang terinfeksi, banyak di musim dingin. Alkohol kurang ampuh; pakai klorin (次亜塩素酸ナトリウム).']],
 ['HACCP',['Sistem mengendalikan bahaya di setiap tahap proses, bukan hanya memeriksa produk akhir.','Tiga jenis bahaya: <b>biologis</b> (bakteri, virus), <b>kimia</b> (deterjen, alergen), <b>fisik</b> (logam, kaca, rambut).','Tujuh prinsip: analisis bahaya, tentukan titik kendali kritis (CCP), tetapkan batas kritis, pantau, tindakan perbaikan, verifikasi, dan catat.','Contoh CCP: pemanasan dan detektor logam.']],
 ['Kebersihan diri dan 5S',['Urutan masuk: baju kerja dan penutup rambut, roller debu, cuci tangan, disinfeksi, lalu sarung tangan. Ikuti urutan di pabrikmu.','Lepas cincin, jam tangan, dan aksesori. Kuku pendek tanpa cat.','Kalau diare, muntah, demam, atau tangan luka, lapor sebelum mulai kerja.','5S: <b>整理</b> seiri (pilah), <b>整頓</b> seiton (tata), <b>清掃</b> seisō (bersihkan), <b>清潔</b> seiketsu (jaga bersih), <b>しつけ</b> shitsuke (disiplin). Di industri makanan sering ditambah cuci dan disinfeksi menjadi 7S.']],
 ['Keselamatan kerja',['Matikan mesin dan pastikan benar-benar berhenti sebelum membersihkan atau mengambil barang yang tersangkut.','Jangan pernah melepas pelindung mesin.','Lantai basah menyebabkan terpeleset, salah satu kecelakaan paling sering. Keringkan segera.','Angkat barang berat dengan menekuk lutut, punggung lurus, barang dekat ke badan.','<b>ヒヤリハット</b> (hiyari hatto): kejadian nyaris celaka. Tetap dilaporkan walaupun tidak ada yang terluka.']]],
 v:`衛生|えいせい|eisei|kebersihan, higiene
食中毒|しょくちゅうどく|shokuchūdoku|keracunan makanan
手洗い|てあらい|tearai|cuci tangan
消毒|しょうどく|shōdoku|disinfeksi
殺菌|さっきん|sakkin|membunuh kuman
加熱|かねつ|kanetsu|pemanasan
冷蔵|れいぞう|reizō|penyimpanan dingin
冷凍|れいとう|reitō|pembekuan
異物混入|いぶつこんにゅう|ibutsu konnyū|kemasukan benda asing
原材料|げんざいりょう|genzairyō|bahan baku
賞味期限|しょうみきげん|shōmi kigen|baik sebelum (kualitas)
消費期限|しょうひきげん|shōhi kigen|batas aman dikonsumsi
手袋|てぶくろ|tebukuro|sarung tangan
包装|ほうそう|hōsō|pengemasan
金属探知機|きんぞくたんちき|kinzoku tanchiki|detektor logam
清掃|せいそう|seisō|pembersihan
整理|せいり|seiri|memilah
整頓|せいとん|seiton|menata`,
 q:[['Suhu dan waktu pemanasan bagian tengah makanan yang jadi patokan umum?','75°C selama 1 menit atau lebih','50°C selama 1 menit','60°C selama 10 detik','Untuk risiko norovirus dipakai 85 sampai 90°C selama 90 detik atau lebih.'],
 ['Rambut masuk ke produk. Ini bahaya jenis apa?','Fisik','Biologis','Kimia','Benda asing seperti rambut, logam, dan kaca adalah bahaya fisik.'],
 ['Tanganmu terluka. Apa yang harus dilakukan?','Lapor sebelum mulai kerja','Tetap kerja seperti biasa','Cukup pakai cincin','Luka bisa membawa Staphylococcus aureus, yang racunnya tahan panas.'],
 ['Disinfektan yang efektif untuk norovirus?','Natrium hipoklorit (klorin)','Air dingin','Alkohol saja','Norovirus relatif tahan alkohol.'],
 ['「消費期限」 berarti?','Batas aman dikonsumsi','Baik sebelum, soal kualitas','Tanggal produksi','賞味期限 bicara soal kualitas; 消費期限 soal keamanan.'],
 ['Barang tersangkut di mesin. Langkah pertama?','Matikan mesin','Ambil cepat dengan tangan','Dorong dengan tongkat saat mesin jalan','Pastikan mesin benar-benar berhenti sebelum disentuh.'],
 ['Apa itu CCP dalam HACCP?','Titik kendali kritis','Catatan kebersihan pribadi','Cara pengemasan','Tahap yang wajib dikendalikan supaya bahaya hilang atau turun ke batas aman.'],
 ['整頓 (seiton) artinya?','Menata supaya mudah ditemukan','Membuang yang tidak perlu','Mengepel lantai','Memilah dan membuang yang tak perlu adalah 整理 (seiri).']]},
{id:'pertanian',n:'Pertanian dan peternakan',j:'農業',d:'Tanah, pupuk, pestisida, ternak, dan keselamatan alat pertanian.',
 exam:[['Pilihan','Tanaman atau ternak'],['Metode','Komputer (CBT)'],['Bahasa ujian','Lokal dan Jepang'],['Bahasa Jepang','JFT-Basic atau N4']],
 note:'Pilih salah satu ujian: budidaya tanaman umum (耕種農業全般) atau peternakan umum (畜産農業全般). Buku teks resminya tersedia gratis dalam bahasa Indonesia dari National Chamber of Agriculture Jepang.',
 l:[
 ['Tanah yang baik',['<b>団粒構造</b> (danryū kōzō): butiran tanah menggumpal, sehingga air mengalir baik tapi kelembapan tetap terjaga.','Tanah Jepang cenderung asam karena curah hujan. Kapur (石灰, sekkai) dipakai untuk menaikkan pH.','Banyak sayuran cocok di pH sekitar 6,0 sampai 6,5. Blueberry dan teh suka tanah asam.','<b>連作障害</b> (rensaku shōgai): gangguan karena menanam jenis yang sama terus-menerus. Atasi dengan rotasi tanaman.']],
 ['Pupuk',['<b>窒素</b> (N, nitrogen): pertumbuhan daun dan batang.','<b>リン酸</b> (P, fosfat): bunga dan buah.','<b>カリ</b> (K, kalium): akar dan ketahanan tanaman.','<b>元肥</b> (motogoe): pupuk dasar sebelum tanam. <b>追肥</b> (tsuihi): pupuk susulan selama pertumbuhan.']],
 ['Menanam dan merawat',['Benih umumnya butuh tiga hal untuk berkecambah: air, suhu yang sesuai, dan oksigen.','<b>マルチ</b> (maruchi): lembar penutup tanah untuk menekan gulma, menjaga lembap, dan mengatur suhu.','<b>間引き</b> (mabiki): mencabut sebagian bibit supaya jaraknya pas.','<b>摘心</b> (tekishin): memotong pucuk untuk mengatur pertumbuhan.','<b>接ぎ木</b> (tsugiki): sambung tanaman, antara lain untuk menghindari penyakit tanah.']],
 ['Pestisida dengan aman',['Ikuti label: tanaman yang boleh, takaran, jumlah pemakaian, dan jeda sebelum panen.','Hitung pengenceran: <b>volume larutan ÷ kelipatan</b>. Untuk 10 L larutan 1.000 kali, pakai 10 mL pestisida.','Pakai masker, kacamata, sarung tangan, dan baju lengan panjang. Semprot dengan angin dari belakangmu dan hindari jam panas.','Jangan pindahkan pestisida ke botol minuman. Simpan di lemari terkunci dan catat setiap pemakaian.']],
 ['Peternakan',['Masa bunting: sapi sekitar 280 hari, babi sekitar 114 hari. Telur ayam menetas sekitar 21 hari.','Siklus birahi sapi dan babi sekitar 21 hari.','Sapi adalah hewan pemamah biak dengan empat lambung.','Cegah penyakit: disinfeksi sepatu bot dan kendaraan di pintu masuk, dan batasi orang luar.','Dekati sapi dengan tenang, beri suara dulu, dan jangan berdiri tepat di belakangnya.']],
 ['Keselamatan alat',['Kecelakaan fatal paling banyak dari traktor terguling. Pakai yang berangka pengaman (安全フレーム) dan kenakan sabuk pengaman.','Matikan mesin sebelum mengisi bahan bakar, membersihkan, atau mengambil yang tersangkut.','Jangan memakai sarung tangan kain di dekat bagian yang berputar.','Musim panas: minum air dan garam secara rutin untuk mencegah <b>熱中症</b> (serangan panas).']]],
 v:`畑|はたけ|hatake|ladang
田んぼ|たんぼ|tanbo|sawah
土|つち|tsuchi|tanah
肥料|ひりょう|hiryō|pupuk
農薬|のうやく|nōyaku|pestisida
種|たね|tane|benih
苗|なえ|nae|bibit
収穫|しゅうかく|shūkaku|panen
雑草|ざっそう|zassō|gulma
害虫|がいちゅう|gaichū|hama serangga
水やり|みずやり|mizuyari|menyiram
温室|おんしつ|onshitsu|rumah kaca
牛|うし|ushi|sapi
豚|ぶた|buta|babi
鶏|にわとり|niwatori|ayam
餌|えさ|esa|pakan
搾乳|さくにゅう|sakunyū|pemerahan susu
熱中症|ねっちゅうしょう|necchūshō|serangan panas`,
 q:[['Unsur pupuk yang terutama menumbuhkan daun?','Nitrogen','Fosfat','Kalium','N untuk daun dan batang, P untuk bunga dan buah, K untuk akar.'],
 ['Membuat 10 L larutan pestisida pengenceran 1.000 kali butuh berapa pestisida?','10 mL','1 mL','100 mL','10.000 mL ÷ 1.000 = 10 mL.'],
 ['Tanah terlalu asam. Apa yang ditambahkan?','Kapur','Garam','Pestisida','Kapur (石灰) menaikkan pH tanah.'],
 ['Gangguan karena menanam jenis tanaman yang sama terus-menerus disebut?','連作障害','接ぎ木','元肥','Rensaku shōgai. Cegah dengan rotasi tanaman.'],
 ['Masa bunting sapi sekitar?','280 hari','114 hari','21 hari','114 hari itu babi; 21 hari itu telur ayam.'],
 ['Fungsi マルチ (mulsa) adalah?','Menekan gulma dan menjaga kelembapan','Mengusir burung','Memberi nitrogen','Mulsa juga membantu mengatur suhu tanah.'],
 ['Arah menyemprot pestisida yang benar?','Angin datang dari belakangmu','Menghadap angin','Arah bebas','Supaya semprotan tidak kembali mengenai tubuhmu.'],
 ['追肥 (tsuihi) adalah?','Pupuk susulan saat tanaman tumbuh','Pupuk dasar sebelum tanam','Tanah sawah','Pupuk dasar disebut 元肥 (motogoe).']]},
{id:'kebersihan',n:'Kebersihan gedung',j:'ビルクリーニング',d:'Jenis deterjen, urutan kerja, alat, dan keselamatan saat membersihkan gedung.',
 exam:[['Bentuk','Penilaian dan praktik'],['Isi praktik','Membersihkan gedung'],['Bahasa','JFT-Basic atau N4'],['Cek detail','Asosiasi penyelenggara']],
 note:'Jumlah soal, waktu, dan batas lulus bidang ini belum kami pastikan dari sumber resmi. Cek panduan penyelenggara sebelum mendaftar.',
 l:[
 ['Urutan kerja',['Dari atas ke bawah, supaya debu yang jatuh ikut dibersihkan.','Dari dalam ke arah pintu keluar, supaya lantai bersih tidak terinjak lagi.','Buang sampah dan bersihkan debu kering dulu, baru pel basah.','Bedakan alat menurut area. Kain untuk toilet tidak dipakai di kantor atau dapur; biasanya dibedakan dengan warna.']],
 ['Memilih deterjen',['<b>中性</b> (netral): kotoran ringan sehari-hari, aman untuk kebanyakan bahan.','<b>アルカリ性</b> (basa): minyak dan kotoran membandel, juga mengelupas wax.','<b>酸性</b> (asam): kerak air dan kerak urine di toilet. Merusak marmer dan logam.','Encerkan sesuai label, coba dulu di bagian yang tidak mencolok, lalu bilas.']],
 ['Bahaya campuran kimia',['<b>まぜるな危険</b> (mazeru na kiken): jangan dicampur, berbahaya.','Pembersih klorin yang bercampur asam menghasilkan gas klorin beracun, bisa mematikan.','Buka ventilasi dan pakai sarung tangan karet serta kacamata.','Kalau kena mata: segera bilas dengan air mengalir lama, lalu ke dokter.']],
 ['Lantai, kaca, dan toilet',['Pasang papan <b>清掃中</b> (seisōchū) sebelum mulai mengepel.','Lantai lentur seperti PVC dilapisi wax. Oleskan tipis dan rata, keringkan, baru lapisi lagi.','Kaca: basahi dengan pencuci, tarik dengan squeegee, lalu lap tepinya.','Toilet: beri tanda, ventilasi, bersihkan dari yang kurang kotor ke yang paling kotor, isi ulang tisu dan sabun.']],
 ['Keselamatan dan sikap',['Tangga lipat: buka penuh, kunci, dan jangan berdiri di anak tangga paling atas.','Mesin poles: cek kabel, jangan sampai terlindas, dan cabut dari steker, bukan menarik kabelnya.','Beri salam ke penghuni gedung dan beri jalan.','Barang yang tampak tertinggal jangan dibuang. Serahkan ke penanggung jawab.']]],
 v:`掃除|そうじ|sōji|bersih-bersih
清掃中|せいそうちゅう|seisōchū|sedang dibersihkan
床|ゆか|yuka|lantai
窓|まど|mado|jendela
洗剤|せんざい|senzai|deterjen
中性|ちゅうせい|chūsei|netral
酸性|さんせい|sansei|asam
雑巾|ぞうきん|zōkin|kain lap
掃除機|そうじき|sōjiki|penyedot debu
脚立|きゃたつ|kyatatsu|tangga lipat
汚れ|よごれ|yogore|kotoran
水垢|みずあか|mizuaka|kerak air
換気|かんき|kanki|ventilasi
燃えるゴミ|もえるゴミ|moeru gomi|sampah bakar
忘れ物|わすれもの|wasuremono|barang tertinggal
滑りやすい|すべりやすい|suberiyasui|licin`,
 q:[['Deterjen untuk kerak urine di toilet?','Asam','Basa','Netral','Asam melarutkan kerak mineral.'],
 ['Pembersih klorin tidak boleh dicampur dengan?','Pembersih asam','Air','Kain lap','Campurannya menghasilkan gas klorin beracun.'],
 ['Urutan membersihkan ruangan yang benar?','Dari atas ke bawah','Dari bawah ke atas','Lantai dulu, lalu rak','Debu jatuh ke bawah, jadi lantai paling akhir.'],
 ['Sebelum mengepel lobi, pasang papan apa?','清掃中','非常口','故障中','Seisōchū: sedang dibersihkan, supaya orang tidak terpeleset.'],
 ['Deterjen untuk noda minyak?','Basa','Asam','Air saja','Basa mengurai minyak dan lemak.'],
 ['Ada barang mirip sampah di atas meja. Kamu?','Tanya atau lapor dulu','Langsung buang','Bawa pulang','Bisa jadi barang penting milik penghuni.'],
 ['Lantai marmer tidak boleh terkena?','Deterjen asam','Deterjen netral','Air bersih','Asam mengikis marmer.']]},
{id:'restoran',n:'Restoran',j:'外食業',d:'Kebersihan dapur, memasak, dan melayani tamu.',warn:1,
 exam:[['Isi ujian','Higiene, masak, layanan'],['Waktu','80 menit'],['Lulus','65%'],['Usia ujian','17 tahun ke atas']],
 note:'Waktu dan batas lulus berasal dari ringkasan pihak ketiga. Cek panduan OTAFF; versi bahasa Indonesianya tersedia.',
 l:[
 ['Melayani tamu',['Tamu datang: <b>いらっしゃいませ。何名様ですか</b> (irasshaimase, nan-mei-sama desu ka), “selamat datang, untuk berapa orang?”','Mencatat pesanan: <b>ご注文はお決まりですか</b> (go-chūmon wa okimari desu ka). Selalu ulangi pesanan.','Menerima: <b>かしこまりました</b> (kashikomarimashita).','Meminta tunggu: <b>少々お待ちください</b> (shōshō omachi kudasai).','Tamu pulang: <b>ありがとうございました</b> (arigatō gozaimashita).']],
 ['Menangani keluhan dan alergi',['Keluhan: minta maaf dulu (<b>申し訳ございません</b>), dengarkan sampai selesai, lalu panggil penanggung jawab.','Alergi: jangan menjawab dengan kira-kira. Pastikan ke dapur.','Alergen utama antara lain udang, kepiting, kenari, gandum, soba, telur, susu, dan kacang tanah. Daftar resminya bisa bertambah.','Jumlah sangat sedikit pun bisa fatal, jadi alat masak harus dipisah.']],
 ['Istilah memasak',['<b>焼く</b> yaku (panggang), <b>煮る</b> niru (rebus berbumbu), <b>蒸す</b> musu (kukus), <b>揚げる</b> ageru (goreng rendam), <b>炒める</b> itameru (tumis), <b>茹でる</b> yuderu (rebus air).','Potongan: <b>千切り</b> sengiri (halus panjang), <b>みじん切り</b> mijingiri (cincang), <b>輪切り</b> wagiri (bulat).','Pisahkan talenan daging, ikan, dan sayur.','Cairkan bahan beku di kulkas, bukan di suhu ruang.']],
 ['Higiene dapur',['Pegang tiga prinsip: jangan menempelkan, jangan membiarkan berkembang, basmi.','<b>先入先出</b> (sakiire sakidashi, FIFO): yang masuk duluan dipakai duluan.','Bahan mentah di rak bawah kulkas, yang siap makan di atas, supaya tetesan tidak mencemari.','Cuci tangan setelah menyentuh daging mentah, uang, sampah, dan dari toilet.']],
 ['Keselamatan dapur',['Minyak terbakar: <b>jangan disiram air</b>. Matikan api kalau aman, lalu pakai alat pemadam.','Luka bakar: dinginkan segera dengan air mengalir.','Jangan meletakkan pisau di dalam bak cuci yang berisi air.','Alat pemadam: cabut pin, arahkan selang ke dasar api, tekan tuas.']]],
 v:`注文|ちゅうもん|chūmon|pesanan
お客様|おきゃくさま|okyakusama|tamu
会計|かいけい|kaikei|pembayaran
予約|よやく|yoyaku|reservasi
満席|まんせき|manseki|penuh
厨房|ちゅうぼう|chūbō|dapur
包丁|ほうちょう|hōchō|pisau dapur
まな板|まないた|manaita|talenan
焼く|やく|yaku|memanggang
煮る|にる|niru|merebus dengan bumbu
揚げる|あげる|ageru|menggoreng rendam
炒める|いためる|itameru|menumis
蒸す|むす|musu|mengukus
千切り|せんぎり|sengiri|iris halus panjang
皿洗い|さらあらい|saraarai|cuci piring
禁煙|きんえん|kin'en|bebas rokok
食券|しょっけん|shokken|kupon makan`,
 q:[['Minyak di wajan terbakar. Yang dilarang?','Menyiram air','Mematikan kompor','Memakai alat pemadam','Air membuat minyak menyembur dan api membesar.'],
 ['Tamu bertanya apakah menu mengandung kacang, dan kamu tidak yakin. Kamu?','Memastikan ke dapur','Menjawab “sepertinya tidak”','Menyuruh tamu mencoba','Alergi bisa fatal; jangan mengira-ngira.'],
 ['Ucapan sopan saat menerima pesanan?','かしこまりました','お先に失礼します','いただきます','Kashikomarimashita: baik, saya mengerti.'],
 ['Bahan mana yang disimpan di rak paling bawah kulkas?','Daging mentah','Salad siap makan','Kue','Supaya tetesannya tidak mencemari makanan siap makan.'],
 ['「揚げる」 artinya?','Menggoreng rendam','Mengukus','Memanggang','Tempura dan karaage dibuat dengan cara ageru.'],
 ['Apa itu FIFO (先入先出)?','Yang masuk duluan dipakai duluan','Yang baru dipakai duluan','Yang besar dipakai duluan','Supaya tidak ada bahan yang kedaluwarsa.'],
 ['Cara mencairkan daging beku yang aman?','Di dalam kulkas','Di atas meja semalaman','Dijemur','Suhu ruang membuat bakteri cepat berkembang.']]}
];
const FIELDS = [['Perawatan lansia (kaigo)','介護','kaigo'],['Kebersihan gedung','ビルクリーニング','kebersihan'],['Manufaktur produk industri','工業製品製造業','manufaktur'],['Konstruksi','建設','konstruksi'],['Galangan kapal','造船・舶用工業','galangan'],['Perawatan mobil','自動車整備','mobil'],['Penerbangan','航空','bandara'],['Perhotelan','宿泊','hotel'],['Angkutan mobil (sopir)','自動車運送業','sopir'],['Kereta api','鉄道','kereta'],['Pertanian','農業','pertanian'],['Perikanan','漁業','perikanan'],['Pengolahan makanan','飲食料品製造業','makanan'],['Restoran','外食業','restoran'],['Kehutanan','林業','kehutanan'],['Industri kayu','木材産業','kayu'],['Linen supply','リネンサプライ','linen',1],['Gudang logistik','物流倉庫','gudang',1],['Daur ulang sumber daya','資源循環','daurulang',1]];
