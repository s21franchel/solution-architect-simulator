import Phaser from 'phaser';

export interface DialogueLine {
  speaker: string;
  text: string;
  highlight?: 'order' | 'knowledge';
}

export interface DialogueBoxConfig {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  portraitKey?: string;
  typingSpeed?: number;
}

export default class DialogueBox {
  private scene: Phaser.Scene;

  private container: Phaser.GameObjects.Container;

  private portrait!: Phaser.GameObjects.Image;
  private speakerText!: Phaser.GameObjects.Text;
  private dialogueText!: Phaser.GameObjects.Text;
  private continueText!: Phaser.GameObjects.Text;

  private overlay!: Phaser.GameObjects.Rectangle;

  private lines: DialogueLine[] = [];
  private currentLine = 0;

  private typingTimer?: Phaser.Time.TimerEvent;
  private isTyping = false;

  private readonly typingSpeed: number;

  private orderButton?: Phaser.GameObjects.Rectangle;
  private knowledgeButton?: Phaser.GameObjects.Rectangle;

  constructor(
    scene: Phaser.Scene,
    config: DialogueBoxConfig = {}
  ) {
    this.scene = scene;

    const x = config.x ?? 400;
    const y = config.y ?? 420;
    const width = config.width ?? 700;
    const height = config.height ?? 240;

    this.typingSpeed = config.typingSpeed ?? 25;

    this.container = this.scene.add.container(0, 0);
    this.container.setDepth(100);

    // Затемнение всего офиса
    this.overlay = this.scene.add.rectangle(
      400,
      300,
      800,
      600,
      0x000000,
      0.55
    );

    this.overlay.setInteractive();

    // Окно диалога
    const panel = this.scene.add.rectangle(
      x,
      y,
      width,
      height,
      0x202030
    );

    panel.setStrokeStyle(2, 0xffffff);

    // Портрет Кадыра
    this.portrait = this.scene.add.image(
      x - width / 2 + 100,
      y - 10,
      config.portraitKey ?? 'kadyr'
    );

    this.portrait.setDisplaySize(150, 150);

    // Имя
    this.speakerText = this.scene.add.text(
      x - width / 2 + 190,
      y - height / 2 + 35,
      '',
      {
        fontSize: '20px',
        color: '#ffffff',
        fontFamily: 'monospace',
        fontStyle: 'bold'
      }
    );

    // Текст реплики
    this.dialogueText = this.scene.add.text(
      x - width / 2 + 190,
      y - height / 2 + 75,
      '',
      {
        fontSize: '16px',
        color: '#ffffff',
        fontFamily: 'monospace',
        wordWrap: {
          width: width - 230
        },
        lineSpacing: 8
      }
    );

    // Кнопка продолжения
    this.continueText = this.scene.add.text(
      x + width / 2 - 40,
      y + height / 2 - 30,
      'Продолжить →',
      {
        fontSize: '14px',
        color: '#888888',
        fontFamily: 'monospace'
      }
    ).setOrigin(1, 0.5);

    this.continueText.setInteractive({
      useHandCursor: true
    });

    this.continueText.on('pointerdown', () => {
      this.next();
    });

    // Пока текст не напечатан — кнопка отключена
    this.continueText.disableInteractive();

    this.container.add([
      this.overlay,
      panel,
      this.portrait,
      this.speakerText,
      this.dialogueText,
      this.continueText
    ]);

    this.container.setVisible(false);
  }

  public setHighlightButtons(
    orderButton: Phaser.GameObjects.Rectangle,
    knowledgeButton: Phaser.GameObjects.Rectangle
  ): void {
    this.orderButton = orderButton;
    this.knowledgeButton = knowledgeButton;
  }

  public start(lines: DialogueLine[]): void {
    this.lines = lines;
    this.currentLine = 0;

    this.container.setVisible(true);

    this.showCurrentLine();
  }

  private showCurrentLine(): void {
    const line = this.lines[this.currentLine];

    if (!line) {
      this.finish();
      return;
    }

    this.speakerText.setText(line.speaker);
    this.dialogueText.setText('');

    this.continueText.setColor('#555555');
    this.continueText.disableInteractive();

    this.clearHighlights();

    if (line.highlight) {
      this.showHighlight(line.highlight);
    }

    this.typeText(line.text);
  }

  private typeText(text: string): void {
    this.isTyping = true;

    let currentCharacter = 0;

    this.typingTimer?.remove();

    this.typingTimer = this.scene.time.addEvent({
      delay: this.typingSpeed,
      repeat: text.length - 1,
      callback: () => {
        currentCharacter += 1;

        this.dialogueText.setText(
          text.substring(0, currentCharacter)
        );

        if (currentCharacter >= text.length) {
          this.finishTyping();
        }
      }
    });
  }

  private finishTyping(): void {
    this.isTyping = false;

    this.continueText.setColor('#ffffff');

    this.continueText.setInteractive({
      useHandCursor: true
    });
  }

  private next(): void {
    if (this.isTyping) {
      this.typingTimer?.remove();

      const line = this.lines[this.currentLine];

      if (line) {
        this.dialogueText.setText(line.text);
      }

      this.finishTyping();

      return;
    }

    this.currentLine += 1;

    this.showCurrentLine();
  }

  private showHighlight(
    type: 'order' | 'knowledge'
  ): void {
    const button =
      type === 'order'
        ? this.orderButton
        : this.knowledgeButton;

    if (!button) {
      return;
    }

    button.setStrokeStyle(4, 0xffff00);

    this.scene.tweens.add({
      targets: button,
      alpha: 0.6,
      duration: 500,
      yoyo: true,
      repeat: -1
    });
  }

  private clearHighlights(): void {
    if (this.orderButton) {
      this.orderButton.setStrokeStyle(2, 0xffffff);
      this.orderButton.setAlpha(1);
    }

    if (this.knowledgeButton) {
      this.knowledgeButton.setStrokeStyle(2, 0xffffff);
      this.knowledgeButton.setAlpha(1);
    }

    this.scene.tweens.killTweensOf(this.orderButton);
    this.scene.tweens.killTweensOf(this.knowledgeButton);
  }

  private finish(): void {
    this.clearHighlights();

    this.container.setVisible(false);

    this.typingTimer?.remove();

    this.scene.events.emit('tutorial-complete');
  }
}