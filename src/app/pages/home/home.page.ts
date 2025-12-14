import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonListHeader, IonLabel, IonChip, IonIcon, IonItem, IonThumbnail, IonBadge, IonList, IonAvatar } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { FakeStoreService } from 'src/app/services/fake-store.service';
import { addIcons } from 'ionicons';
import { diamond, flash, man, woman } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonBadge, IonIcon, IonList, IonBadge, IonItem, IonIcon, IonChip, IonLabel, IonListHeader, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonThumbnail, RouterLink, CommonModule, IonThumbnail, IonAvatar],
})
export class HomePage implements OnInit {
  private fakeStoreService = inject(FakeStoreService);

  products: any[] = [];
  categories = [
    {name: 'electronics', icon: 'flash'},
    {name: 'jewelery', icon: 'diamond'},
    {name: "men's clothing", icon: 'man'},
    {name: "women's clothing", icon: 'woman'},
  ];
  constructor() { 
    addIcons({ diamond, flash, man, woman});
  }

  ngOnInit() {
    this.fakeStoreService.getProducts().subscribe((data) => {
      this.products = data;
    });
  }

}
