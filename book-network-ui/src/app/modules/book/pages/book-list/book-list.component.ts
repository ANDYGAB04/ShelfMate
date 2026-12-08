import {afterNextRender, Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {BookService} from '../../../../services/services/book.service';
import {PageResponseBookResponse} from '../../../../services/models/page-response-book-response';
import {BookCardComponent} from '../../components/book-card/book-card.component';

@Component({
  selector: 'app-book-list',
  imports: [
    BookCardComponent
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent {

  page: number = 0;
  size: number = 5;
  bookResponse: PageResponseBookResponse = {};

  private bookService = inject(BookService);
  private router = inject(Router);

  constructor() {
    afterNextRender(() => this.findAllBooks());
  }

  private findAllBooks() {
    this.bookService.findAllBooks({
      page: this.page,
      size: this.size
    }).subscribe({
      next: (books) => {
        this.bookResponse = books;
      },
      error: (err) => console.error(err)
    });
  }

  protected goToFirstPage() {
    this.page = 0;
    this.findAllBooks();
  }

  protected goToPreviousPage() {
    this.page--;
    this.findAllBooks();
  }

  protected gotToPage(pageIndex: number) {
    this.page = pageIndex;
    this.findAllBooks();
  }

  protected goToNextPage() {
    this.page++;
    this.findAllBooks();
  }

  protected goToLastPage() {
    this.page = this.bookResponse.totalPages as number - 1;
    this.findAllBooks();
  }

  get isLastPage(): boolean {
    return this.page == this.bookResponse.totalPages as number - 1;
  }
}
