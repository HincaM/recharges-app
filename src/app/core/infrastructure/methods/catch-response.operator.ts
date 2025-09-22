import { DestroyRef } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { catchError, map, Observable, of } from "rxjs";

export function catchResponse<T>(destroyRef: DestroyRef) {
  return (source: Observable<any>) => source.pipe(
    takeUntilDestroyed(destroyRef),
    map((response: any) => {
      if (response.isError) {
        throw new Error(response.error?.[0] ?? 'Error desconocido');
      }
      return response.value;
    }),
    catchError((error: any) => {
      return of<T>(null as T);
    })
  );
}