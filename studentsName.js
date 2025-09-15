let firstName = ["bilal", "Alia", "Yahea", "Masa", "Ahmad", "Roaa", "Taha", "Nour ", "Esraa", "Yazan",
    "mahmoud", "Emad ", "Rawan ", "nasrallah ", "Khoder ", "Ibrahim ", "Khoudr ", "Mahmoud ", "Sidra"];

let lastName = ["daadaa", "Al-Gazawi", "Zedan", "Alshamali", "Adi", "Dada", "alkam", "Issa", "Hindauoi", "Kassar",
    "Al Zenbarakji", "hammoud", "Albinni", "Alhalabi", "abo sfeir", "Al-Hamwi", "Haji", "Ibrahim", "ataya"];




let MyNameByFind =
 firstName.find((element) => element == "mahmoud") +
" " +
 lastName.find((element) => element == "alkam")
 ; console.log(MyNameByFind);