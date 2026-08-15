import { Component, inject } from '@angular/core';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { Subject, exhaustMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {GradePayload,GradeService} from '../../services/grade.service';

@Component({
  selector: 'tms-grade-submission',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './grade-submission.component.html'
})
export class GradeSubmissionComponent {

  private api = inject(GradeService);
  private fb = inject(FormBuilder);

  // Reactive form
  gradeForm = this.fb.group({
    studentId: [101,[ Validators.required, Validators.min(1)]],

    courseId: [302,[Validators.required,Validators.min(1)]],

    score: [ 88,[Validators.required,Validators.min(0),Validators.max(100)] ]});

  isSubmitting = false;

  submissionStatus = '';

  // Manual event stream for submit events
  private submitClick$ = new Subject<GradePayload>();

  constructor() {

    this.submitClick$
      .pipe(

        // Ignore new clicks while the current request is running
        exhaustMap(payload => {

          this.isSubmitting = true;

          this.submissionStatus =
            'Submitting grade to server...';

          return this.api.postGrade(payload);
        }),

        // Automatically unsubscribe when component is destroyed
        takeUntilDestroyed()

      )
      .subscribe({

        next: result => {

          this.isSubmitting = false;

          this.submissionStatus =
            `Grade saved successfully! Record ID: ${result.id}`;
        },

        error: err => {

          this.isSubmitting = false;

          this.submissionStatus =
            `Submission failed: ${
              err.message || 'Server error'
            }`;
        }

      });
  }


  onSubmit(): void {

    if (this.gradeForm.invalid) {

      this.gradeForm.markAllAsTouched();

      return;
    }

    const rawValue = this.gradeForm.getRawValue();

    const payload: GradePayload = {

      studentId: Number(rawValue.studentId),

      courseId: Number(rawValue.courseId),

      score: Number(rawValue.score)

    };

    this.submitClick$.next(payload);
  }
}