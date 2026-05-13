/**
 * 1 Tonos si
 * 
 * 2 gas no
 * 
 * 3 pantalla no
 * 
 * 4 humedad y temperatura no
 * 
 * 5 hola no
 */
input.onButtonPressed(Button.A, function () {
    serial.writeString("Gas concentration:")
})
music.setBuiltInSpeakerEnabled(false)
