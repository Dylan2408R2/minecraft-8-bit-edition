namespace SpriteKind {
    export const comienzo = SpriteKind.create()
    export const creepermob = SpriteKind.create()
}
info.onCountdownEnd(function () {
    music.play(music.createSong(assets.song`venciendocreeper`), music.PlaybackMode.UntilDone)
    game.showLongText("Creeper: no pude explotar", DialogLayout.Bottom)
    music.play(music.createSong(assets.song`venciendocreeper0`), music.PlaybackMode.UntilDone)
    game.showLongText("Creeper: la proxima vez voy a intentar de nuevo", DialogLayout.Bottom)
    music.play(music.createSong(assets.song`creeper1`), music.PlaybackMode.UntilDone)
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.creepermob, SpriteKind.Player, function (sprite, otherSprite) {
    animation.runImageAnimation(
    creeper,
    assets.animation`myAnim0`,
    200,
    false
    )
    game.gameOver(false)
})
let creeper: Sprite = null
let inicio = sprites.create(assets.image`myImage0`, SpriteKind.comienzo)
inicio.changeScale(10, ScaleAnchor.Middle)
music.play(music.createSong(hex`0078000408020501001c000f05001202c102c20100040500280000006400280003140006020004120008000c0001290c001000012510001400012c05001c000f0a006400f4010a0000040000000000000000000000000000000002120008000c0001290c001000012510001400012c06001c00010a006400f401640000040000000000000000000000000000000002120008000c0001250c001000011e10001400012507001c00020a006400f401640000040000000000000000000000000000000003120008000c00012c0c001000012210001800012909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c80012000800090001020c000d000102100011000102`), music.PlaybackMode.UntilDone)
sprites.destroy(inicio)
scene.setBackgroundImage(assets.image`nivel 1`)
info.startCountdown(60)
game.splash("Presiona A para comenzar")
music.play(music.createSong(assets.song`mySong2`), music.PlaybackMode.UntilDone)
scroller.setLayerImage(scroller.BackgroundLayer.Layer0, assets.image`invisible`)
let dylan = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
animation.runImageAnimation(
dylan,
assets.animation`Dylangamer2345`,
200,
true
)
controller.moveSprite(dylan)
creeper = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.creepermob)
creeper.follow(dylan, 35)
creeper.setPosition(0, 0)
animation.runImageAnimation(
creeper,
assets.animation`myAnim`,
200,
true
)
