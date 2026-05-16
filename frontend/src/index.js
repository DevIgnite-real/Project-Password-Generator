const characters = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",

    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",

    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",

    "!", "@", "#", "$", "%", "^", "&", "*", "(", ")",
    "-", "_", "=", "+",

    "[", "]", "{", "}", "|",

    ";", ":",
    "'", '"',

    ",", ".", "<", ">",
    "/", "?",

    "`", "~"
]

let generatePasswordBtn = document.querySelector("#btn-generate-password")

let passwordOneBox = document.querySelector("#password-box-one")

let passwordTwoBox = document.querySelector("#password-box-two")

function generatePasswords() {

    let storePasswordOne = ""
    let storePasswordTwo = ""

    for (let i = 0; i < 15; i++) {

        let randomChoiceOne = Math.floor(Math.random() * characters.length)

        let randomChoiceTwo = Math.floor(Math.random() * characters.length)

        storePasswordOne += characters[randomChoiceOne]
        storePasswordTwo += characters[randomChoiceTwo]
    }

    passwordOneBox.textContent = storePasswordOne
    passwordTwoBox.textContent = storePasswordTwo
}