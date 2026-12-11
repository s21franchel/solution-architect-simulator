import Phaser from 'phaser';

import DialogueBox from '../components/DialogueBox';
import { tutorialDialogue } from '../data/tutorialDialogue';

export default class OfficeScene extends Phaser.Scene {
  private orderButton!: Phaser.GameObjects.Rectangle;
  private knowledgeButton!: Phaser.GameObjects.Rectangle;

  private tutorial!: DialogueBox;

  constructor() {
    super({ key: 'OfficeScene' });
  }

  preload(): void {
    this.load.image(
      'kadyr',
      'assets/kadyr.png'
    );
  }

  create(): void {
    // === ЛАДА ===

    const ladaContainer = this.add.container(
      300,
      200
    );

    const ladaBody = this.add.rectangle(
      0,
      0,
      40,
      40,
      0xff69b4
    );

    ladaBody.setInteractive({
      useHandCursor: true
    });

    const ladaName = this.add.text(
      0,
      30,
      'Лада',
      {
        fontSize: '12px',
        color: '#ffffff'
      }
    ).setOrigin(0.5);

    ladaContainer.add([
      ladaBody,
      ladaName
    ]);

    ladaBody.on('pointerdown', () => {
      console.log(
        'Лада: Дедлайн через 2 недели! 💅'
      );
    });


    // ==========================================
    // ЗАКАЗ
    // ==========================================

    const buttonX = 650;
    const buttonY = 50;

    this.orderButton = this.add.rectangle(
      buttonX,
      buttonY,
      140,
      40,
      0x4a4a4a
    );

    this.orderButton.setStrokeStyle(
      2,
      0xffffff
    );

    this.orderButton.setInteractive({
      useHandCursor: true
    });

    this.add.text(
      buttonX,
      buttonY,
      'ЗАКАЗ',
      {
        fontSize: '14px',
        color: '#ffffff'
      }
    ).setOrigin(0.5);

    this.orderButton.on(
      'pointerover',
      () => {
        this.orderButton.setStrokeStyle(
          2,
          0xffff00
        );
      }
    );

    this.orderButton.on(
      'pointerout',
      () => {
        this.orderButton.setStrokeStyle(
          2,
          0xffffff
        );
      }
    );

    this.orderButton.on(
      'pointerdown',
      () => {
        this.scene.launch(
          'BriefingScene'
        );

        this.scene.pause(
          'OfficeScene'
        );
      }
    );


    // ==========================================
    // БАЗА ЗНАНИЙ
    // ==========================================

    const knowledgeX = 650;
    const knowledgeY = 120;

    this.knowledgeButton =
      this.add.rectangle(
        knowledgeX,
        knowledgeY,
        140,
        40,
        0x2196f3
      );

    this.knowledgeButton.setStrokeStyle(
      2,
      0xffffff
    );

    this.knowledgeButton.setInteractive({
      useHandCursor: true
    });

    this.add.text(
      knowledgeX,
      knowledgeY,
      'БАЗА ЗНАНИЙ',
      {
        fontSize: '12px',
        color: '#ffffff'
      }
    ).setOrigin(0.5);

    this.knowledgeButton.on(
      'pointerover',
      () => {
        this.knowledgeButton.setStrokeStyle(
          2,
          0xffff00
        );
      }
    );

    this.knowledgeButton.on(
      'pointerout',
      () => {
        this.knowledgeButton.setStrokeStyle(
          2,
          0xffffff
        );
      }
    );

    this.knowledgeButton.on(
      'pointerdown',
      () => {
        this.scene.launch(
          'KnowledgeScene'
        );

        this.scene.pause(
          'OfficeScene'
        );
      }
    );


    // ==========================================
    // TUTORIAL КАДЫРА
    // ==========================================

    this.tutorial = new DialogueBox(
      this,
      {
        x: 400,
        y: 430,
        width: 720,
        height: 250,
        portraitKey: 'kadyr',
        typingSpeed: 25
      }
    );

    this.tutorial.setHighlightButtons(
      this.orderButton,
      this.knowledgeButton
    );

    this.tutorial.start(
      tutorialDialogue
    );

    // Когда tutorial закончился
    this.events.once(
      'tutorial-complete',
      () => {
        this.showFirstOrderNotification();
      }
    );
  }


  // ==========================================
  // ПЕРВЫЙ ЗАКАЗ
  // ==========================================

  private showFirstOrderNotification(): void {
    this.add.text(
      650,
      20,
      '🔔',
      {
        fontSize: '20px'
      }
    ).setOrigin(0.5);

    this.tweens.add({
      targets: this.orderButton,
      scaleX: 1.08,
      scaleY: 1.08,
      duration: 500,
      yoyo: true,
      repeat: 2
    });
  }
}

