let _1 = 0
input.onGesture(Gesture.Shake, function () {
    if (_1 > 50) {
        basic.showIcon(IconNames.Sad)
    } else {
        basic.showIcon(IconNames.Happy)
    }
})
basic.forever(function () {
    _1 = randint(0, 100)
})
