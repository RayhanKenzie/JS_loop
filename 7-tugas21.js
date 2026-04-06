// Star loop
function bintang(jumlahBintang) {
    for (let jumlah=1; jumlah<=jumlahBintang; jumlah++) {
        let bintang=""
        for (let nextRow=1; nextRow<=jumlah; nextRow++) {
            bintang+="*"
        }
        console.log(bintang)
    }
}
// change here for the row
// ganti disini utk barisannya
bintang(5)

// declare angka genap
let angka=[1,2,3,4,5,6,7,8]

for(let item of angka) {
    if (item % 2 === 0) {
        console.log(`${item}`)
    }
}

// loop faktorial
function faktorial(n) {
    let number = 1
    
    for (let perkalian = 1; perkalian <= n; perkalian++){
        number *= perkalian
    }
    console.log(number)
}
faktorial(4)