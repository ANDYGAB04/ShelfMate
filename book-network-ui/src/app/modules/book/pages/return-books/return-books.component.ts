import {Component, inject, OnInit} from '@angular/core';
import {PageResponseBorrowedBookResponse} from '../../../../services/models/page-response-borrowed-book-response';
import {BookService} from '../../../../services/services/book.service';
import {BorrowedBookResponse} from '../../../../services/models/borrowed-book-response';

@Component({
  selector: 'app-return-books',
  imports: [],
  templateUrl: './return-books.component.html',
  styleUrl: './return-books.component.scss'
})
export class ReturnBooksComponent implements OnInit {

  page = 0
  size = 5
  returnedBooks: PageResponseBorrowedBookResponse = {};
  message = ""
  level = 'success'

  private bookService = inject(BookService)

  ngOnInit(): void {
    this.findAllReturnedBooks();
  }

  private findAllReturnedBooks() {
    this.bookService.findAllReturnedBooks({
      page: this.page,
      size: this.size
    }).subscribe({
      next: (resp) => {
        this.returnedBooks = resp
      }
    })
  }

  protected goToFirstPage() {
    this.page = 0;
    this.findAllReturnedBooks();
  }

  protected goToPreviousPage() {
    this.page--;
    this.findAllReturnedBooks();
  }

  protected gotToPage(pageIndex: number) {
    this.page = pageIndex;
    this.findAllReturnedBooks();
  }

  protected goToNextPage() {
    this.page++;
    this.findAllReturnedBooks();
  }

  protected goToLastPage() {
    this.page = this.returnedBooks.totalPages as number - 1;
    this.findAllReturnedBooks();
  }

  get isLastPage(): boolean {
    return this.page == this.returnedBooks.totalPages as number - 1;
  }

  protected approveBookReturn(book: BorrowedBookResponse) {
    if (!book.returned) {
      this.level = 'error'
      this.message = 'The book is not yet returned'
      return;
    }
    this.bookService.approveReturnBorrowBook({
      'book-id': book.id as number
    }).subscribe({
      next: () => {
        this.level = 'success';
        this.message = 'Book returned approved'
        this.findAllReturnedBooks();
      }
    })
  }
}
