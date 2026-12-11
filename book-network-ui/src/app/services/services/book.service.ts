import { inject, Injectable } from '@angular/core';
import { from } from 'rxjs';
import { Api } from '../api';
import { approveReturnBorrowBook, ApproveReturnBorrowBook$Params } from '../fn/book/approve-return-borrow-book';
import { borrowBook, BorrowBook$Params } from '../fn/book/borrow-book';
import { findAllBooks, FindAllBooks$Params } from '../fn/book/find-all-books';
import { findAllBooksByOwner, FindAllBooksByOwner$Params } from '../fn/book/find-all-books-by-owner';
import { findAllBorrowedBooks, FindAllBorrowedBooks$Params } from '../fn/book/find-all-borrowed-books';
import { findAllReturnedBooks, FindAllReturnedBooks$Params } from '../fn/book/find-all-returned-books';
import { findBookById, FindBookById$Params } from '../fn/book/find-book-by-id';
import { returnBorrowBook, ReturnBorrowBook$Params } from '../fn/book/return-borrow-book';
import { saveBook, SaveBook$Params } from '../fn/book/save-book';
import { updateArchivedStatus, UpdateArchivedStatus$Params } from '../fn/book/update-archived-status';
import { updateShareableStatus, UpdateShareableStatus$Params } from '../fn/book/update-shareable-status';
import { uploadBookCoverPicture, UploadBookCoverPicture$Params } from '../fn/book/upload-book-cover-picture';

@Injectable({ providedIn: 'root' })
export class BookService {
  private api = inject(Api);

  findAllBooks(params: FindAllBooks$Params) {
    return from(this.api.invoke(findAllBooks, params));
  }

  findAllBooksByOwner(params: FindAllBooksByOwner$Params) {
    return from(this.api.invoke(findAllBooksByOwner, params));
  }

  findAllBorrowedBooks(params: FindAllBorrowedBooks$Params) {
    return from(this.api.invoke(findAllBorrowedBooks, params));
  }

  findAllReturnedBooks(params: FindAllReturnedBooks$Params) {
    return from(this.api.invoke(findAllReturnedBooks, params));
  }

  findBookById(params: FindBookById$Params) {
    return from(this.api.invoke(findBookById, params));
  }

  saveBook(params: SaveBook$Params) {
    return from(this.api.invoke(saveBook, params));
  }

  borrowBook(params: BorrowBook$Params) {
    return from(this.api.invoke(borrowBook, params));
  }

  returnBorrowBook(params: ReturnBorrowBook$Params) {
    return from(this.api.invoke(returnBorrowBook, params));
  }

  approveReturnBorrowBook(params: ApproveReturnBorrowBook$Params) {
    return from(this.api.invoke(approveReturnBorrowBook, params));
  }

  updateArchivedStatus(params: UpdateArchivedStatus$Params) {
    return from(this.api.invoke(updateArchivedStatus, params));
  }

  updateShareableStatus(params: UpdateShareableStatus$Params) {
    return from(this.api.invoke(updateShareableStatus, params));
  }

  uploadBookCoverPicture(params: UploadBookCoverPicture$Params) {
    return from(this.api.invoke(uploadBookCoverPicture, params));
  }
}
