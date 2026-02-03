let _1 = 0
input.onButtonPressed(Button.A, function () {
    if (_1 > 50) {
        basic.showString("study")
    } else {
        basic.showString("play")
    }
})
basic.forever(function () {
    _1 = randint(0, 100)
})
