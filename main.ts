/**
 * 1 Tonos si
 * 
 * 2 gas si
 * 
 * 3 pantalla no
 * 
 * 4 humedad y temperatura no
 * 
 * 5 hola no
 */
input.onButtonPressed(Button.A, function () {
    serial.writeString("Gas concentration:")
    serial.writeLine("" + (Acebott.MQ4_Sensor(AnalogReadPin.P2)))
    if (Acebott.MQ4_Sensor(AnalogReadPin.P2) == 500) {
        music.setBuiltInSpeakerEnabled(true)
        music.changeTempoBy(20)
        music.play(music.tonePlayable(494, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(466, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        music.play(music.stringPlayable("C D E F G A B C5 ", 120), music.PlaybackMode.UntilDone)
    }
    if (Acebott.MQ4_Sensor(AnalogReadPin.P2) == 700) {
        music.changeTempoBy(120)
        music.play(music.stringPlayable("C5 B C5 B C5 B C5 B ", 120), music.PlaybackMode.UntilDone)
        music.setBuiltInSpeakerEnabled(true)
    } else {
        music.changeTempoBy(20)
        music.play(music.stringPlayable("C5 B A G F E D C ", 120), music.PlaybackMode.UntilDone)
    }
})
music.setBuiltInSpeakerEnabled(false)
