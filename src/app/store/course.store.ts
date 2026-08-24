import { inject } from "@angular/core";

import {
  signalStore,
  withMethods,
  withState,
  patchState,
} from "@ngrx/signals";

import {
  withEntities,
  setAllEntities,
  addEntity,
  updateEntity,
  removeEntity,
} from "@ngrx/signals/entities";

import { catchError, EMPTY } from "rxjs";

import { Course } from "../models/course.model";
import { CreateCourseRequest } from "../models/CreateCourseRequest";
import { UpdateCourseRequest } from "../models/update-course-request";
import { CourseService } from "../services/course.service";


type CourseState = {
  loading: boolean;
  error: string | null;
};


export const CourseStore = signalStore(

  { providedIn: "root" },

  // =========================================
  // STATE
  // =========================================
  withState<CourseState>({
    loading: false,
    error: null,
  }),

  // =========================================
  // COURSE ENTITIES
  // =========================================
  withEntities<Course>(),


  // =========================================
  // METHODS
  // =========================================
  withMethods(
    (
      store,
      courseService = inject(CourseService)
    ) => ({


      // =========================================
      // LOAD COURSES
      // =========================================
      loadCourses() {

        patchState(store, {
          loading: true,
          error: null,
        });


        courseService
          .getAll()
          .pipe(

            catchError((err) => {

              const detail =
                err.error?.detail ??
                "Failed to load courses.";


              patchState(store, {
                loading: false,
                error: detail,
              });


              console.error(
                "Load courses failed:",
                detail
              );


              return EMPTY;
            })

          )
          .subscribe((courses) => {

            patchState(
              store,
              setAllEntities(courses)
            );


            patchState(store, {
              loading: false,
            });

          });
      },


      // =========================================
      // CREATE COURSE
      // =========================================
      createCourse(
        request: CreateCourseRequest
      ) {

        patchState(store, {
          loading: true,
          error: null,
        });


        courseService
          .create(request)
          .pipe(

            catchError((err) => {

              const detail =
                err.error?.detail ??
                "Failed to create course.";


              patchState(store, {
                loading: false,
                error: detail,
              });


              console.error(
                "Create course failed:",
                detail
              );


              return EMPTY;
            })

          )
          .subscribe((course) => {

            // Server successfully created course
            patchState(
              store,
              addEntity(course)
            );


            patchState(store, {
              loading: false,
            });

          });
      },


      // =========================================
      // UPDATE COURSE
      // =========================================
      updateCourse(
        id: number,
        request: UpdateCourseRequest
      ) {

        patchState(store, {
          loading: true,
          error: null,
        });


        courseService
          .update(id, request)
          .pipe(

            catchError((err) => {

              const detail =
                err.error?.detail ??
                "Failed to update course.";


              patchState(store, {
                loading: false,
                error: detail,
              });


              console.error(
                "Update course failed:",
                detail
              );


              return EMPTY;
            })

          )
          .subscribe(() => {

            /*
             * Backend returns 204 No Content.
             *
             * Therefore we fetch the updated
             * course after successful PUT.
             */
            courseService
              .getById(id.toString())
              .pipe(

                catchError((err) => {

                  const detail =
                    err.error?.detail ??
                    "Course updated, but failed to refresh.";


                  patchState(store, {
                    loading: false,
                    error: detail,
                  });


                  console.error(
                    "Refresh course failed:",
                    detail
                  );


                  return EMPTY;
                })

              )
              .subscribe((course) => {

                patchState(
                  store,

                  updateEntity({
                    id,
                    changes: course,
                  })
                );


                patchState(store, {
                  loading: false,
                });

              });

          });
      },


      // =========================================
      // DELETE COURSE - OPTIMISTIC UI
      // =========================================
      deleteCourse(id: number) {

        /*
         * STEP 1
         *
         * Take a snapshot BEFORE changing
         * the local store.
         */
        const previousSnapshot =
          store.entities();


        /*
         * STEP 2
         *
         * Remove immediately from the UI.
         *
         * The user does not wait for the API.
         */
        patchState(
          store,
          removeEntity(id)
        );


        /*
         * STEP 3
         *
         * Send DELETE request to backend.
         */
        courseService
          .delete(id)
          .pipe(

            catchError((err) => {

              /*
               * STEP 4
               *
               * Server rejected the deletion.
               *
               * Restore the exact previous state.
               */
              patchState(
                store,
                setAllEntities(
                  previousSnapshot
                )
              );


              /*
               * STEP 5
               *
               * Read RFC 7807 ProblemDetails.
               */
              const detail =
                err.error?.detail ??
                "Cannot delete course.";


              patchState(store, {
                error: detail,
              });


              console.error(
                "Delete course failed:",
                detail
              );


              /*
               * Do not emit another value.
               */
              return EMPTY;
            })

          )
          .subscribe();
      },


    })
  )

);