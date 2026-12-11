import Phaser from 'phaser';

import {
  clientIntro,
  clientQuestions,
  type ClientQuestion
} from '../data/bookingBriefing';

export default class BriefingScene extends Phaser.Scene {
  private dialogueText!: Phaser.GameObjects.Text;
  private speakerText!: Phaser.GameObjects.Text;
  private continueButton!: Phaser.GameObjects.Text;

  private questionContainer!: Phaser.GameObjects.Container;

  private introIndex = 0;
  private currentQuestion: ClientQuestion | null = null;

  private isTyping = false;
  private typingTimer?: Phaser.Time.TimerEvent;

  constructor() {
    super({ key: 'BriefingScene' });
  }

  create(): void {
    // Затемнение офиса
    this.add.rectangle(
      400,
      300,
      800,
      600,
      0x000000,
      0.8
    );

    // Основное окно
    this.add.rectangle(
      400,
      300,
      720,
      500,
      0x2f2f2f
    ).setStrokeStyle(2, 0xffffff);

    // Имя заказчика
    this.speakerText = this.add.text(
      180,
      110,
      'Ваня',
      {
        fontSize: '20px',
        color: '#ffffff',
        fontFamily: 'monospace',
        fontStyle: 'bold'
      }
    );

    // Роль
    this.add.text(
      180,
      140,
      'Заказчик',
      {
        fontSize: '12px',
        color: '#aaaaaa',
        fontFamily: 'monospace'
      }
    );

    // Пока вместо фотографии
    this.add.circle(
      120,
      150,
      45,
      0xffa500
    ).setStrokeStyle(2, 0xffffff);

    // Текст
    this.dialogueText = this.add.text(
      180,
      190,
      '',
      {
        fontSize: '16px',
        color: '#ffffff',
        fontFamily: 'monospace',
        wordWrap: {
          width: 500
        },
        lineSpacing: 8
      }
    );

    // Кнопка
    this.continueButton = this.add.text(
      650,
      480,
      'Продолжить →',
      {
        fontSize: '14px',
        color: '#ffffff',
        fontFamily: 'monospace'
      }
    ).setOrigin(1, 0.5);

    this.continueButton.setInteractive({
      useHandCursor: true
    });

    this.continueButton.on(
      'pointerdown',
      () => this.nextIntro()
    );

    // Контейнер вопросов
    this.questionContainer =
      this.add.container(400, 0);

    this.questionContainer.setVisible(false);

    this.startIntro();
  }

  private startIntro(): void {
    this.introIndex = 0;

    this.showIntroLine();
  }

  private showIntroLine(): void {
    if (this.introIndex >= clientIntro.length) {
      this.showQuestions();
      return;
    }

    const text = clientIntro[this.introIndex];

    this.typeText(text);
  }

  private nextIntro(): void {
    if (this.isTyping) {
      this.typingTimer?.remove();

      this.dialogueText.setText(
        clientIntro[this.introIndex]
      );

      this.isTyping = false;

      return;
    }

    this.introIndex += 1;

    this.showIntroLine();
  }

  private typeText(text: string): void {
    this.isTyping = true;

    this.dialogueText.setText('');

    let index = 0;

    this.typingTimer =
      this.time.addEvent({
        delay: 25,
        repeat: text.length - 1,

        callback: () => {
          index += 1;

          this.dialogueText.setText(
            text.substring(0, index)
          );

          if (index >= text.length) {
            this.isTyping = false;
          }
        }
      });
  }

  private showQuestions(): void {
    this.continueButton.setVisible(false);

    this.dialogueText.setText(
      'Хорошо, теперь задавай вопросы. Я постараюсь рассказать всё, что знаю.'
    );

    this.questionContainer.setVisible(true);

    clientQuestions.forEach(
      (question, index) => {
        this.createQuestionButton(
          question,
          index
        );
      }
    );
  }

  private createQuestionButton(
    question: ClientQuestion,
    index: number
  ): void {
    const y = 120 + index * 55;

    const background =
      this.add.rectangle(
        0,
        y,
        600,
        42,
        0x444444
      );

    background.setStrokeStyle(
      1,
      0xffffff
    );

    background.setInteractive({
      useHandCursor: true
    });

    const text = this.add.text(
      0,
      y,
      question.question,
      {
        fontSize: '13px',
        color: '#ffffff',
        fontFamily: 'monospace',
        wordWrap: {
          width: 560
        },
        align: 'center'
      }
    ).setOrigin(0.5);

    this.questionContainer.add([
      background,
      text
    ]);

    background.on(
      'pointerover',
      () => {
        background.setFillStyle(
          0x555555
        );
      }
    );

    background.on(
      'pointerout',
      () => {
        background.setFillStyle(
          0x444444
        );
      }
    );

    background.on(
      'pointerdown',
      () => {
        this.showAnswer(question);
      }
    );
  }

  private showAnswer(
    question: ClientQuestion
  ): void {
    this.currentQuestion = question;

    this.questionContainer.setVisible(false);

    this.continueButton.setVisible(true);

    this.continueButton.setText(
      'К вопросам →'
    );

    this.continueButton.removeAllListeners(
      'pointerdown'
    );

    this.continueButton.on(
      'pointerdown',
      () => {
        this.showQuestions();
      }
    );

    this.typeAnswer(question.answer);
  }

  private typeAnswer(text: string): void {
    this.isTyping = true;

    this.dialogueText.setText('');

    let index = 0;

    this.typingTimer =
      this.time.addEvent({
        delay: 25,
        repeat: text.length - 1,

        callback: () => {
          index += 1;

          this.dialogueText.setText(
            text.substring(0, index)
          );

          if (index >= text.length) {
            this.isTyping = false;
          }
        }
      });
  }
}