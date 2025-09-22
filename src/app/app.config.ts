import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { RechargesHttpImplService } from './core/infrastructure/services/recharges-http.impl.service';
import { RechargesHttpService } from './core/application/services/recharges-http.service';
import { OperatorsHttpImplService } from './core/infrastructure/services/operators-http.impl.service';
import { OperatorsHttpService } from './core/application/services/operators-http.service';
import { CreateOperatorUseCase } from './core/domain/use-cases/operators/create-operator.usecase';
import { AddRechargeUseCase } from './core/domain/use-cases/recharges/add-recharge.usecase';
import { GetOperatorsUseCase } from './core/domain/use-cases/operators/get-operators.usecase';
import { ENVIRONMENT } from './config/environment.token';
import { environment } from '../environments/environment';
import { HttpInterceptor } from './core/infrastructure/interceptors/http.interceptor';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { GetResumeRechargesUseCase } from './core/domain/use-cases/recharges/get-resume-recharges.usecase';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([HttpInterceptor])),

    {
      provide: ENVIRONMENT,
      useValue: environment,
    },

    {
      provide: RechargesHttpService,
      useClass: RechargesHttpImplService,
    },
    {
      provide: OperatorsHttpService,
      useClass: OperatorsHttpImplService,
    },

    CreateOperatorUseCase,
    AddRechargeUseCase,
    GetOperatorsUseCase,
    GetResumeRechargesUseCase,
  ]
};
