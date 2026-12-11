import type { DialogueLine } from '../components/DialogueBox';

export const tutorialDialogue: DialogueLine[] = [
  {
    speaker: 'Кадыр',
    text: 'Хэй! Ты наш новичок? Давай я покажу тебе, как тут всё устроено.'
  },

  {
    speaker: 'Кадыр',
    text: 'Смотри.',
    highlight: 'order'
  },

  {
    speaker: 'Кадыр',
    text: 'Это наши заказчики — проекты которых ты будешь брать.',
    highlight: 'order'
  },

  {
    speaker: 'Кадыр',
    text: 'А здесь наша база знаний.',
    highlight: 'knowledge'
  },

  {
    speaker: 'Кадыр',
    text: 'Короткие и понятные описания новых терминов, которые могут тебе встретиться и быть полезными.',
    highlight: 'knowledge'
  },

  {
    speaker: 'Кадыр',
    text: 'Ты сможешь вернуться к ним в любой момент времени.'
  }
];