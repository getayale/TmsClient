import { computed, inject } from '@angular/core';

import {
  signalStore,
  withComputed,
  withMethods,
  patchState,
  withState
} from '@ngrx/signals';

import {
  withEntities,
  setAllEntities,
  updateEntity
} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';

import {
  pipe,
  concatMap,
  tap,
  catchError,
  EMPTY
} from 'rxjs';

import { Enrollment } from '../models/enrollment.model';
import { EnrollmentService } from '../services/enrollment.service';



export const EnrollmentStore = signalStore(

  {
    providedIn: 'root'
  },


  // Application state
  withState({

    isLoading: false,

    error: null as string | null

  }),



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
      api = inject(EnrollmentService)

    ) => ({



      // Load enrollments for a student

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





      // Approve enrollment
      // Optimistic UI update

      approveEnrollment: rxMethod<number>(

        pipe(



          tap(id => {


            // Update UI immediately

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





          concatMap(id =>


            api.approve(id)

              .pipe(



                catchError(error => {


                  console.error(
                    'Approval failed:',
                    error
                  );



                  // Rollback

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