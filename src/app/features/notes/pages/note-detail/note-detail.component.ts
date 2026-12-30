import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { LanguageSwitcherComponent } from '../../../../core/components/language-switcher.component';
import { TranslatePipe } from '../../../../core/pipes/translate.pipe';
import { SeoService } from '../../../../core/services/seo.service';
import { ThemeService } from '../../../../core/services/theme.service';
import { TranslationService } from '../../../../core/services/translation.service';
import { NoteMeta } from '../../models/note.model';
import { NotesService, formatNoteDate } from '../../services/notes.service';
import { NOTES_CONTENT } from '../../data/notes-content.generated';

interface NoteView {
  note: NoteMeta;
  html: string;
  displayDate: string;
}

@Component({
  selector: 'app-note-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, LanguageSwitcherComponent, TranslatePipe],
  templateUrl: './note-detail.component.html',
})
export class NoteDetailComponent {
  readonly view$: Observable<NoteView | null>;

  constructor(
    route: ActivatedRoute,
    private translationService: TranslationService,
    private notesService: NotesService,
    private seo: SeoService,
    public theme: ThemeService
  ) {
    this.view$ = combineLatest([route.paramMap, translationService.currentLang$]).pipe(
      map(([params, locale]) => {
        const note = notesService.find(params.get('slug') ?? '', locale);
        this.updateSeo(note, locale);
        if (!note) return null;
        return {
          note,
          html: NOTES_CONTENT[`${note.locale}/${note.slug}`] ?? '',
          displayDate: formatNoteDate(note.date, locale),
        };
      })
    );
  }

  get homeLink(): string {
    return `/${this.translationService.currentLang}`;
  }

  private updateSeo(note: NoteMeta | undefined, locale: string): void {
    if (!note) {
      this.seo.setNotFound(locale);
      return;
    }
    // An untranslated note is shown under both locales: its canonical is the real version.
    this.seo.setPage({
      title: `${note.title} | James ABIB`,
      description: note.summary,
      locale: note.locale,
      locales: this.notesService.locales(note.slug),
      path: `/notes/${note.slug}`,
      type: 'article',
      ...(note.image ? { image: note.image, imageHeight: '627' } : {}),
    });
  }
}
