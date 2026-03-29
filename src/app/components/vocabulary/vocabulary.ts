import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VocabularyService } from '../../services/vocabulary.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-vocabulary',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vocabulary.html',
  styleUrls: ['./vocabulary.scss']
})
export class VocabularyComponent implements OnInit {
  vocab: any[] = [];
  languages: any[] = [];
  showForm = false;
  editingId: string | null = null;
  form: any = { language: '', word: '', translation: '', exampleSentence: '', mastered: false };

  constructor(private vocabService: VocabularyService, private languageService: LanguageService) {}

  ngOnInit() { this.load(); this.languageService.getAll().subscribe(d => this.languages = d); }

  load() { this.vocabService.getAll().subscribe(data => this.vocab = data); }

  openForm(v?: any) {
    this.showForm = true;
    if (v) {
      this.editingId = v._id;
      this.form = { language: v.language?._id || v.language, word: v.word, translation: v.translation, exampleSentence: v.exampleSentence, mastered: v.mastered };
    } else {
      this.editingId = null;
      this.form = { language: '', word: '', translation: '', exampleSentence: '', mastered: false };
    }
  }

  save() {
    if (this.editingId) {
      this.vocabService.update(this.editingId, this.form).subscribe(() => { this.load(); this.showForm = false; });
    } else {
      this.vocabService.create(this.form).subscribe(() => { this.load(); this.showForm = false; });
    }
  }

  delete(id: string) {
    if (confirm('Delete this word?')) this.vocabService.delete(id).subscribe(() => this.load());
  }

  toggleMastered(v: any) {
    this.vocabService.update(v._id, { ...v, mastered: !v.mastered }).subscribe(() => this.load());
  }
}
