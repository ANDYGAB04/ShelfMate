import {Component, inject, OnInit} from '@angular/core';
import {PageResponseBorrowedBookResponse} from '../../../../services/models/page-response-borrowed-book-response';
import {BorrowedBookResponse} from '../../../../services/models/borrowed-book-response';
import {BookService} from '../../../../services/services/book.service';
import {FeedbackRequest} from '../../../../services/models/feedback-request';
import {FormsModule} from '@angular/forms';
import {RatingComponent} from '../../components/rating/rating.component';
import {FeedbackService} from '../../../../services/services/feedback.service';

@Component({
  selector: 'app-borrowed-book-list',
  imports: [
    FormsModule,
    RatingComponent,
  ],
  templateUrl: './borrowed-book-list.component.html',
  styleUrl: './borrowed-book-list.component.scss'
})
export class BorrowedBookListComponent implements OnInit {

  page = 0
  size = 5
  feedbackRequest: FeedbackRequest = {bookId: 0, comment: "", note: 0}
  borrowedBooks: PageResponseBorrowedBookResponse = {};

  private bookService = inject(BookService)
  private feedbackService = inject(FeedbackService)
  selectedBook: BorrowedBookResponse | undefined = undefined;

  ngOnInit(): void {
    this.findAllBorrowedBooks();
  }

  protected returnBorrowedBook(book: BorrowedBookResponse) {
    this.selectedBook = book;
    this.feedbackRequest.bookId = book.id as number;
  }

  private findAllBorrowedBooks() {
    this.bookService.findAllBorrowedBooks({
      page: this.page,
      size: this.size
    }).subscribe({
      next: (resp) => {
        this.borrowedBooks = resp
      }
    })
  }

  protected goToFirstPage() {
    this.page = 0;
    this.findAllBorrowedBooks();
  }

  protected goToPreviousPage() {
    this.page--;
    this.findAllBorrowedBooks();
  }

  protected gotToPage(pageIndex: number) {
    this.page = pageIndex;
    this.findAllBorrowedBooks();
  }

  protected goToNextPage() {
    this.page++;
    this.findAllBorrowedBooks();
  }

  protected goToLastPage() {
    this.page = this.borrowedBooks.totalPages as number - 1;
    this.findAllBorrowedBooks();
  }

  get isLastPage(): boolean {
    return this.page == this.borrowedBooks.totalPages as number - 1;
  }

  protected returnBook(withFeedback: boolean) {
    this.bookService.returnBorrowBook({
      "book-id": this.selectedBook?.id as number
    }).subscribe({
      next: () => {
        if (withFeedback) {
          this.giveFeedback()
        }
        this.selectedBook = undefined
        this.findAllBorrowedBooks()
      }
    })
  }

  private giveFeedback() {
    this.feedbackService.saveFeedback({
      body: this.feedbackRequest
    }).subscribe({
      next: () => {
      }
    })
  }
}
