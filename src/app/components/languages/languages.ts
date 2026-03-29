import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-languages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './languages.html',
  styleUrls: ['./languages.scss']
})
export class LanguagesComponent implements OnInit {
  languages: any[] = [];
  showForm = false;
  editingId: string | null = null;
  form: any = { name: '', nativeName: '', level: 'Beginner', notes: '' };
  levels = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Fluent'];

  constructor(private languageService: LanguageService) {}

  ngOnInit() { this.load(); }

  load() {
    this.languageService.getAll().subscribe(data => this.languages = data);
  }

  openForm(lang?: any) {
    this.showForm = true;
    if (lang) {
      this.editingId = lang._id;
      this.form = { name: lang.name, nativeName: lang.nativeName, level: lang.level, notes: lang.notes };
    } else {
      this.editingId = null;
      this.form = { name: '', nativeName: '', level: 'Beginner', notes: '' };
    }
  }

  save() {
    if (this.editingId) {
      this.languageService.update(this.editingId, this.form).subscribe(() => { this.load(); this.showForm = false; });
    } else {
      this.languageService.create(this.form).subscribe(() => { this.load(); this.showForm = false; });
    }
  }

  delete(id: string) {
    if (confirm('Delete this language?')) {
      this.languageService.delete(id).subscribe(() => this.load());
    }
  }
}
