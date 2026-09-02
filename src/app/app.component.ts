import { Component, OnDestroy, OnInit } from '@angular/core';
import './training';
import { Color } from '../enums/color';
import { Collection } from './collection';
import { IOffer } from '../interfaces/IOffer';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { IDestination } from '../interfaces/IDestination';
import { IBlog } from '../interfaces/IBlog';
import { MessageType } from '../enums/message-type.enum';
import { MessageService } from './services/message.service';
import { NgTemplateOutlet } from '@angular/common';
import { LocalStorageService } from './services/local-storage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, DatePipe, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  private static readonly LAST_VISIT_KEY = 'lastVisitDate';
  private static readonly VISIT_COUNT_KEY = 'visitCount';
  protected readonly MessageType = MessageType;

  showSuccess(): void {
    this.messageService.addMessage('Сообщение успешно отправлено!', MessageType.Success);
  }

  showError(): void {
    this.messageService.addMessage('Произошла ошибка!', MessageType.Error);
  }

  showWarning(): void {
    this.messageService.addMessage('Внимание! Проверьте данные.', MessageType.Warning);
  }

  showInfo(): void {
    this.messageService.addMessage('Это информационное сообщение.', MessageType.Info);
  }

  companyName: string = 'РУМТИБЕТ';
  selectedOfferId: number = 2;
  date: string = '';
  people: string = '';
  location: string = '';
  currentDate: Date = new Date();
  text: string = '';
  isLoading: boolean = true;
  offers: IOffer[] = [
    {
      id: 1,
      image: '/images/guides.svg',
      subtitle: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      id: 2,
      image: '/images/safety.svg',
      subtitle: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      id: 3,
      image: '/images/price.svg',
      subtitle: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
  ];
  destinations: IDestination[] = [
    {
      id: 1,
      nameCard: 'Озеро возле гор',
      descriptionCard: 'романтическое приключение',
      priceCard: 480,
      imgCard: '/images/destination-img1.png',
      ratingCard: 4.9,
    },
    {
      id: 2,
      nameCard: 'Ночь в горах',
      descriptionCard: 'в компании друзей',
      priceCard: 500,
      imgCard: '/images/destination-img2.png',
      ratingCard: 4.5,
    },
    {
      id: 3,
      nameCard: 'Растяжка в горах',
      descriptionCard: 'для тех, кто забоится о себе',
      priceCard: 230,
      imgCard: '/images/destination-img3.png',
      ratingCard: 5.0,
    },
  ];
  blogs: IBlog[] = [
    {
      id: 1,
      blogName: 'Красивая Италия, какая она в реальности?',
      blogDescription:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      blogImg: '/images/blog-img1.png',
    },
    {
      id: 2,
      blogName: 'Долой сомнения! Весь мир открыт для вас!',
      blogDescription:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
      blogImg: '/images/blog-img2.png',
    },
    {
      id: 3,
      blogName: 'Как подготовиться к путешествию в одиночку?',
      blogDescription: 'Для современного мира базовый вектор развития предполагает.',
      blogImg: '/images/blog-img3.png',
    },
    {
      id: 4,
      blogName: 'Индия ... летим?',
      blogDescription: 'Для современного мира базовый.',
      blogImg: '/images/blog-img4.png',
    },
  ];

  timerId!: number;
  private readonly primaryColors: Color[] = [Color.Red, Color.Green, Color.Blue];

  constructor(
    protected readonly messageService: MessageService,
    private readonly storage: LocalStorageService,
  ) {
    this.saveLastVisitDate();
    this.saveVisitCount();

    // 1-я коллекция: цвета
    const colorsCollection = new Collection<Color>([Color.Red, Color.Green, Color.Blue]);
    console.log('Коллекция цветов:', colorsCollection.getAll());
    console.log('working', this.people, this.date, this.location);

    // 2-я коллекция: числа
    const numbersCollection = new Collection<number>([10, 20, 30, 40]);
    console.log('Коллекция чисел:', numbersCollection.getAll());

    numbersCollection.removeItem(1);
  }

  // Проверяет, является ли переданный цвет основным (Red, Green, Blue).
  isPrimaryColor(color: Color): boolean {
    return this.primaryColors.includes(color);
  }

  saveLastVisitDate(): void {
    const now = new Date().toISOString();
    this.storage.set(AppComponent.LAST_VISIT_KEY, now);
  }

  saveVisitCount(): void {
    const currentCount = this.storage.get<number>(AppComponent.VISIT_COUNT_KEY) || 0;

    const newCount = currentCount + 1;

    this.storage.set(AppComponent.VISIT_COUNT_KEY, newCount);

    console.log('Текущее количество заходов (до):', currentCount);
    console.log('Новое количество заходов (после):', newCount);
  }

  selectOffer(offerId: number): void {
    this.selectedOfferId = offerId;
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
    this.timerId = window.setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.timerId);
  }
  count = 0;
  inCreaseCount(): void {
    this.count++;
  }
  deCreaseCount(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  showTimer = true;
  toggleContent() {
    this.showTimer = !this.showTimer;
  }
}
