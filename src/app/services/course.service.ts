import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs/operators";

import { environment } from "../../environments/environment";

import {Course,CourseDetail,PagedResponse} from "../models/course.model";

import { CreateCourseRequest } from "../models/CreateCourseRequest";
import { UpdateCourseRequest } from "../models/update-course-request";


@Injectable({
  providedIn: "root",
})
export class CourseService {

  private http = inject(HttpClient);

  private readonly base =
    `${environment.apiUrl}/Courses`;


 
  // GET ALL
 
  getAll() {

    return this.http
      .get<PagedResponse<Course>>(this.base, {
        params: {
          page: "1",
          pageSize: "50",
        },
      })
      .pipe(
        map((p) => p.items)
      );
  }


  
  // GET BY ID
 
  getById(id: string) {

    return this.http.get<CourseDetail>(
      `${this.base}/${id}`
    );
  }


 
  // CREATE
  
  create(
    request: CreateCourseRequest
  ) {

    return this.http.post<Course>(
      this.base,
      request
    );
  }


 
  // UPDATE
 
  update(
    id: number,
    request: UpdateCourseRequest
  ) {

    return this.http.put<void>(
      `${this.base}/${id}`,
      request
    );
  }


  
  // DELETE
  
  delete(id: number) {

    return this.http.delete<void>(
      `${this.base}/${id}`
    );
  }
}