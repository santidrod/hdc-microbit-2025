input.onButtonPressed(Button.A, function () {
    intensidad += -100
    if (intensidad < 0) {
        intensidad = 0
    }
})
input.onGesture(Gesture.Shake, function () {
    music.play(music.tonePlayable(698, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    intensidad += 100
    if (intensidad > 1000) {
        intensidad = 1000
    }
})
let intensidad = 0
intensidad = 0
basic.forever(function () {
    pins.analogWritePin(AnalogPin.P0, intensidad)
    led.plotBarGraph(
    input.soundLevel(),
    255
    )
    if (input.lightLevel() < 50) {
        music.play(music.tonePlayable(988, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
    }
})
