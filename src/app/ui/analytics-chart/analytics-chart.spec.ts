import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  describe,
  it,
  expect,
  beforeEach
} from 'vitest';

import { AnalyticsChartComponent } from './analytics-chart';
import { Enrollment } from '../../models/enrollment.model';

describe('AnalyticsChart', () => {
  let component: AnalyticsChartComponent;
  let fixture: ComponentFixture<AnalyticsChartComponent>;

  const testEnrollments: Enrollment[] = [
    {
      id: 1,
      studentId: 101,
      studentName: 'Test Student 1',
      courseId: 1,
      courseCode: 'CS101',
      courseTitle: 'Introduction to Programming',
      status: 'Approved',
      enrolledAt: '2026-01-01T00:00:00Z'
    },
    {
      id: 2,
      studentId: 102,
      studentName: 'Test Student 2',
      courseId: 2,
      courseCode: 'CS102',
      courseTitle: 'Database Systems',
      status: 'Pending',
      enrolledAt: '2026-01-02T00:00:00Z'
    },
    {
      id: 3,
      studentId: 103,
      studentName: 'Test Student 3',
      courseId: 3,
      courseCode: 'CS103',
      courseTitle: 'Web Development',
      status: 'Rejected',
      enrolledAt: '2026-01-03T00:00:00Z'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsChartComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsChartComponent);

    fixture.componentRef.setInput(
      'data',
      testEnrollments
    );

    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});