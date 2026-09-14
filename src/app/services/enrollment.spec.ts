import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from 'vitest';
import { firstValueFrom } from 'rxjs';

import { EnrollmentService } from './enrollment.service';

describe('EnrollmentService', () => {
  let httpMock: HttpTestingController;
  let service: EnrollmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(EnrollmentService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getMyEnrollments() issues GET /api/v2/enrollments', async () => {
    const result = firstValueFrom(
      service.getMyEnrollments()
    );

    const req = httpMock.expectOne(request =>
      request.url.endsWith('/api/v2/enrollments')
    );

    expect(req.request.method).toBe('GET');

    req.flush([
      {
        id: 1,
        studentId: 11,
        studentName: 'Abeba',
        courseId: 101,
        courseCode: 'CSE-101',
        courseTitle: 'Intro to CS',
        status: 'Pending',
        enrolledAt: '2026-08-12T10:00:00Z'
      },
      {
        id: 2,
        studentId: 12,
        studentName: 'Kebede',
        courseId: 102,
        courseCode: 'CSE-102',
        courseTitle: 'Data Structures',
        status: 'Approved',
        enrolledAt: '2026-08-12T10:05:00Z'
      }
    ]);

    const enrollments = await result;

    expect(enrollments).toHaveLength(2);
    expect(enrollments[0].courseTitle).toBe('Intro to CS');
    expect(enrollments[0].courseCode).toBe('CSE-101');
    expect(enrollments[1].status).toBe('Approved');
  });

  it('approve(id) issues POST /api/v2/enrollments/{id}/approve', async () => {
    const result = firstValueFrom(
      service.approve(42)
    );

    const req = httpMock.expectOne(request =>
      request.url.endsWith('/api/v2/enrollments/42/approve')
    );

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({});

    req.flush(null);

    await result;
  });
});