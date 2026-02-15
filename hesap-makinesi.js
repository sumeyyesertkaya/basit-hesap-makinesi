/**
 * Basit bir hesap makinesi.
 * Variables, numbers, operators, functions, switch-case kullanıyor.
 * Çalıştırmak için: node hesap-makinesi.js
 */

// Kullanıcıdan veri almak için readline lazım, Node'da başka türlü terminalden okuyamıyoruz
// Terminalden satır satır okuma yapıyor bu modül

const readline = require('readline');

// Terminalle konuşabileceğimiz bir arayüz açıyoruz
// stdin = klavyeden gelen, stdout = ekrana giden
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Kullanıcıya soru sorup cevabı almamızı sağlayan fonksiyon
// Promise kullanıyor çünkü kullanıcı yazana kadar beklememiz gerekiyor

function soru(soruMetni) {
  return new Promise((resolve) => {
    rl.question(soruMetni, (cevap) => {
      resolve(cevap);  // aldığımız cevabı döndürüyoruz
    });
  });
}

async function hesapMakinesi() {
  console.log('\n--- Basit Hesap Makinesi ---\n');

  // Önce iki sayı ve işlem türünü alıyoruz
  // Dikkat: Kullanıcıdan gelen her şey string gelir, sayıya çevirmemiz lazım
  // parseFloat 3.14 gibi ondalıklı sayıları da alıyor

  const sayi1Str = await soru('Sayı 1: ');
  const sayi2Str = await soru('Sayı 2: ');
  const islem = await soru('İşlem (+, -, *, /): ');

  const sayi1 = parseFloat(sayi1Str);
  const sayi2 = parseFloat(sayi2Str);

  // Geçerli sayı girilmiş mi kontrol ediyoruz
  // isNaN = "sayı değil mi?" diye sorar, geçersiz girişte true döner
  
  if (isNaN(sayi1) || isNaN(sayi2)) {
    console.log('\n❌ Hata: Lütfen geçerli sayılar girin!');
    rl.close();
    return;
  }

  // Hangi işlem yapılacak switch ile seçiyoruz
  // case'ler işleme göre dallanıyor, break olmazsa aşağıdakilere de girer
  // default = hiçbiri uymadıysa (geçersiz işlem)

  let sonuc;

  switch (islem.trim()) {  // trim ile boşlukları atıyoruz, + yazarken yanlışlıkla boşluk koyabilir
    case '+':
      sonuc = sayi1 + sayi2;
      break;
    case '-':
      sonuc = sayi1 - sayi2;
      break;
    case '*':
      sonuc = sayi1 * sayi2;
      break;
    case '/':
      // 0'a bölme olursa patlar, önce kontrol edelim
      if (sayi2 === 0) {
        console.log('\n❌ Hata: Bir sayı 0\'a bölünemez!');
        rl.close();
        return;
      }
      sonuc = sayi1 / sayi2;
      break;
    default:
      // +, -, *, / dışında bir şey yazılmışsa
      console.log('\n❌ Hata: Geçersiz işlem! Sadece +, -, *, / kullanın.');
      rl.close();
      return;
  }

  // Sonucu ekrana yazdırıyoruz
  // backtick (`) ile ${} içine değişken koyabiliyoruz, buna template literal deniyor
  console.log('\n--- Sonuç ---');
  console.log(`Sayı 1: ${sayi1}`);
  console.log(`Sayı 2: ${sayi2}`);
  console.log(`İşlem: ${islem}`);
  console.log(`Sonuç: ${sonuc}\n`);

  rl.close();  // işimiz bitti, terminali kapatıyoruz
}

hesapMakinesi();