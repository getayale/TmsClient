import { computed, inject } from '@angular/core';

import {signalStore,withComputed,withMethods,patchState,withState} from '@ngrx/signals';

import {withEntities,setAllEntities,updateEntity} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';

import {pipe,concatMap,switchMap,tap,catchError,EMPTY} from 'rxjs';

import { Enrollment } from '../models/enrollment.model';
import { EnrollmentService } from '../services/enrollment.service';
import { LiveSyncService } from '../services/live-sync.service';


export const EnrollmentStore = signalStore(

  {
    providedIn: 'root'
  },


  // Application state
  withState({

    isLoading: false,

    error: null as string | null

  }),


  // Enrollment collection
  withEntities<Enrollment>(),


  // Derived state
  withComputed((store) => ({

    pendingCount: computed(() =>

      store.entities()
        .filter(e => e.status === 'Pending')
        .length

    ),


    approvedCount: computed(() =>

      store.entities()
        .filter(e => e.status === 'Approved')
        .length

    ),


    rejectedCount: computed(() =>

      store.entities()
        .filter(e => e.status === 'Rejected')
        .length

    )

  })),


  // Store methods
  withMethods(

    (
      store,
      api = inject(EnrollmentService),
      sync = inject(LiveSyncService)

    ) => ({


   

      listenForLiveUpdates: rxMethod<void>(

        pipe(

          // Start SignalR connection
          tap(() => {

            sync.connect();

          }),


          // Listen continuously for SignalR events
          switchMap(() => sync.events$),


          // Update store when server broadcasts
          tap(event => {

            console.log(
              'Live enrollment update:',
              event
            );


            patchState(

              store,

              updateEntity({

                id: Number(event.id),

                changes: {

                  status: event.status

                }

              })

            );

          })

        )

      ),



  
  
      loadEnrollments: rxMethod<number>(

        pipe(

          tap(() =>

            patchState(store, {

              isLoading: true,

              error: null

            })

          ),


          concatMap(studentId =>

            api.getMyEnrollments()

              .pipe(

                tap(enrollments => {

                  console.log(
                    'Enrollments loaded:',
                    enrollments
                  );


                  patchState(

                    store,

                    setAllEntities(enrollments),

                    {

                      isLoading: false

                    }

                  );

                }),


                catchError(error => {

                  console.error(
                    'Loading enrollments failed:',
                    error
                  );


                  patchState(store, {

                    isLoading: false,

                    error: error.message

                  });


                  return EMPTY;

                })

              )

          )

        )

      ),



   

      approveEnrollment: rxMethod<number>(

        pipe(

          // Optimistic update
          tap(id => {

            patchState(

              store,

              updateEntity({

                id,

                changes: {

                  status: 'Approved'

                }

              })

            );

          }),


          // Send approval to server
          concatMap(id =>

            api.approve(id)

              .pipe(

                catchError(error => {

                  console.error(
                    'Approval failed:',
                    error
                  );


                  // Rollback optimistic update
                  patchState(

                    store,

                    updateEntity({

                      id,

                      changes: {

                        status: 'Pending'

                      }

                    })

                  );


                  patchState(store, {

                    error:
                      'Server rejected the approval. Check enrollment constraints.'

                  });


                  return EMPTY;

                })

              )

          )

        )

      )

    })

  )

);