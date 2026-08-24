import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { Inject } from "@angular/core";

export const errorInterceptor:HttpInterceptorFn=(req,next)=>{
    const router=Inject(Router);

    return next(req).pipe(
        catchError ((err:HttpErrorResponse)=>{
            const detailMessage=err.error?.detail ?? 'A system error occurred. Please try again.';

            if(err.status==401){
                router.navigate(['/login']);
            }

         else{
            console.error('Api error response:',detailMessage);
         }   
         return throwError(()=>err);
        })
    )
}