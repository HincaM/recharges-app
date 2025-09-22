import { inject, Injectable } from "@angular/core";
import { RechargesHttpService } from "../../../application/services/recharges-http.service";
import { AddRecharge } from "../../models/recharge.model";
import { Observable } from "rxjs";

@Injectable()
export class AddRechargeUseCase {
    private readonly rechargesHttpSvc: RechargesHttpService = inject(RechargesHttpService);

    execute = (recharge: AddRecharge): Observable<boolean> => this.rechargesHttpSvc.addRecharge(recharge);
}