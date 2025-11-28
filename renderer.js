var Omx = require('node-omxplayer');
var player = Omx('test.mp4');
 
player.pause();
player.volUp();
player.quit();