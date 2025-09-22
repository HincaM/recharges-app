import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { ENVIRONMENT } from "../../../config/environment.token";
import { inject } from "@angular/core";

export function HttpInterceptor(req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> {

    const environment = inject(ENVIRONMENT);

    const reqWithBaseUrl = req.clone({
        headers: req.headers.set('Content-Type', 'application/json'),
        url: `${environment.apiUrl.endsWith('/') ? environment.apiUrl : environment.apiUrl + '/'}${req.url}`,
    });
    return next(reqWithBaseUrl);
}