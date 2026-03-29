import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SessionService } from '../../services/session.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-sessions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sessions.html',
  styleUrls: ['./sessions.scss']
})
export class SessionsComponent implements OnInit {
  sessions: any[] = [];
  languages: any[] = [];
  showForm = false;
  editingId: string | null = null;
  form: any = { language: '', durationMinutes: '', type: 'Listening', notes: '' };
  types = ['Listening', 'Speaking', 'Reading', 'Writing', 'Vocabulary', 'Grammar'];

  constructor(private sessionService: SessionService, private languageService: LanguageService) {}

  ngOnInit() { this.load(); this.languageService.getAll().subscribe(d => this.languages = d); }

  load() { this.sessionService.getAll().subscribe(data => this.sessions = data); }

  openForm(s?: any) {
    this.showForm = true;
    if (s) {
      this.editingId = s._id;
      this.form = { language: s.language?._id || s.language, durationMinutes: s.durationMinutes, type: s.type, notes: s.notes };
    } else {
      this.editingId = null;
      this.form = { language: '', durationMinutes: '', type: 'Listening', notes: '' };
    }
  }

  save() {
    if (this.editingId) {
      this.sessionService.update(this.editingId, this.form).subscribe(() => { this.load(); this.showForm = false; });
    } else {
      this.sessionService.create(this.form).subscribe(() => { this.load(); this.showForm = false; });
    }
  }

  delete(id: string) {
    if (confirm('Delete this session?')) this.sessionService.delete(id).subscribe(() => this.load());
  }
}
