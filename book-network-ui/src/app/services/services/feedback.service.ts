import { inject, Injectable } from '@angular/core';
import { from } from 'rxjs';
import { Api } from '../api';
import { findAllFeedbackByBook, FindAllFeedbackByBook$Params } from '../fn/feedback/find-all-feedback-by-book';
import { saveFeedback, SaveFeedback$Params } from '../fn/feedback/save-feedback';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private api = inject(Api);

  findAllFeedbackByBook(params: FindAllFeedbackByBook$Params) {
    return from(this.api.invoke(findAllFeedbackByBook, params));
  }

  saveFeedback(params: SaveFeedback$Params) {
    return from(this.api.invoke(saveFeedback, params));
  }
}
