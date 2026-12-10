import {afterNextRender, Component, inject} from '@angular/core';
import {PageResponseBookResponse} from '../../../../services/models/page-response-book-response';
import {BookService} from '../../../../services/services/book.service';
import {Router} from '@angular/router';
import {BookCardComponent} from '../../components/book-card/book-card.component';
import {BookResponse} from '../../../../services/models/book-response';

@Component({
  selector: 'app-my-books',
  imports: [
    BookCardComponent
  ],
  templateUrl: './my-books.component.html',
  styleUrl: './my-books.component.scss'
})
export class MyBooksComponent {
  page: number = 0;
  size: number = 5;
  bookResponse: PageResponseBookResponse = {};

  private bookService = inject(BookService);
  private router = inject(Router);

  constructor() {
    afterNextRender(() => this.findAllBooks());
  }

  private findAllBooks() {
    this.bookService.findAllBooksByOwner({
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

  archiveBook(book: BookResponse) {
    this.bookService.updateArchivedStatus({
      "book-id": book.id as number
    }).subscribe({
      next: () => {
        book.archived = !book.archived
      }
    })
  }

  shareBook(book: BookResponse) {
    this.bookService.updateShareableStatus({
      "book-id": book.id as number
    }).subscribe({
      next: () => {
        book.shareable = !book.shareable
      }
    })
  }

  editBook(book: BookResponse) {
    this.router.navigate(['books', 'manage', book.id])
  }
}
