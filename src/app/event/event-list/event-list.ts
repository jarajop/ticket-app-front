// event-list.ts
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { EventService } from '../event_service';
import { EventInterface } from './event-model';

@Component({
  selector: 'app-event-list',
  imports: [
    DatePipe, DecimalPipe, FormsModule, RouterLink,
    ButtonModule, TagModule, DialogModule, InputTextModule,
    IconFieldModule, InputIconModule, SkeletonModule, MessageModule,
  ],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  private readonly eventService = inject(EventService);

  events = signal<EventInterface[]>([]);
  loading = signal(true);
  error = signal(false);

  search = signal('');
  category = signal<string | null>(null);

  dialogVisible = signal(false);
  selected = signal<EventInterface | null>(null);

  categories = computed(() => [...new Set(this.events().map(e => e.event_cat))]);

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    const cat = this.category();
    return this.events().filter(e =>
      (!cat || e.event_cat === cat) &&
      (!q || e.name.toLowerCase().includes(q) || e.lieux.toLowerCase().includes(q))
    );
  });

  skeletons = Array.from({ length: 6 });

  ngOnInit(): void {
    console.log("test")
    this.eventService.getList().subscribe({
      next: (data: EventInterface[]) => {
        this.events.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  openDetails(event: EventInterface) {
    this.selected.set(event);
    this.dialogVisible.set(true);
  }
}