import { TestBed } from '@angular/core/testing';

import { App } from './app';
import { LiveSyncService } from './services/live-sync.service';

import {
  describe,
  it,
  expect,
  beforeEach,
  vi
} from 'vitest';

import { EMPTY } from 'rxjs';

describe('App', () => {

  const liveSyncMock = {
    connect: vi.fn(),
    disconnect: vi.fn(),
    events$: EMPTY,
  };

  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({

      imports: [App],

      providers: [
        {
          provide: LiveSyncService,
          useValue: liveSyncMock
        }
      ]

    }).compileComponents();

  });

  it('should create the app', () => {

    const fixture = TestBed.createComponent(App);

    const app = fixture.componentInstance;

    expect(app).toBeTruthy();

  });

  it('should render the app', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    expect(fixture.nativeElement).toBeTruthy();

  });

});