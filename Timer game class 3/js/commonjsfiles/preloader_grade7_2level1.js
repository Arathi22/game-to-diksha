Game.preloader_grade7_2level1 = function (game) {
        this.preloadBar = null;
};

var chime, clockTick;
Game.preloader_grade7_2level1.prototype = {
        preload: function () {
                this.load.image('prgressbarOutLine', 'assets/commonAssets/prgressbarOutLine.png');
                this.load.image('preloadBar', 'assets/commonAssets/prgressbar.png');
                this.load.image('Level42C_Topbar', 'assets/commonAssets/Topbar.png');
                this.load.image('Level42C_timer', 'assets/commonAssets/timer.png');
                this.load.atlas('starAnim1', 'assets/commonAssets/starAnim.png', 'assets/commonAssets/starAnim.json');
                this.load.audio('clocktick', 'sounds/clocktick.mp3');
                this.load.atlas('newCommonBackBtnForAll', 'assets/commonAssets/newBackBtn.png', 'assets/commonAssets/newBackBtn.json');
                this.load.atlas('Level42A_CommonSpeakerBtn', 'assets/gradeAssets/7.2/speaker.png', 'assets/gradeAssets/7.2/speaker.json');
                this.load.audio('waudio', 'sounds/WrongCelebrationSound.mp3');
                this.load.audio('ClickSound', 'sounds/ClickSound.mp3');
                this.load.audio('celebr', 'sounds/celebration.mp3');
                this.load.audio('snapSound', 'sounds/snapSound.mp3');
                this.load.audio('buzzSound', 'sounds/buzzsound.mp3');
                this.load.audio('click', 'sounds/chime.mp3');
                
        },

        create: function () {

                this.state.start('grade7_2level1');
        },
}