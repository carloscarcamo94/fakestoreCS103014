import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonListHeader, IonButtons, IonBackButton, IonChip, IonList, IonIcon, IonItem, IonBadge, IonThumbnail } from '@ionic/angular/standalone';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FakeStoreService } from '../../services/fake-store.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.page.html',
  styleUrls: ['./category.page.scss'],
  standalone: true,
  imports: [IonItem, IonBadge, IonItem, IonIcon, IonList, IonChip, IonBackButton, IonButtons, IonListHeader, IonLabel, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonThumbnail, RouterLink]
})
export class CategoryPage implements OnInit {
  private route = inject(ActivatedRoute)
  private fakeStoreService = inject(FakeStoreService)

  products: any[] = [];
  category: string = '';

  constructor() { }

  ngOnInit() {
    this.category = this.route.snapshot.paramMap.get('category')!;
    this.fakeStoreService.getProductByCategory(this.category).subscribe((data) => {
      this.products = data;
    });
  }

}
