import { CheckPlatformService } from './../../../Shared/Services/checkPlatform/check-platform.service';
import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
@Injectable({
  providedIn: 'root',
})
export class MyTranslateService {
  translateService: TranslateService = inject(TranslateService);
  checkPlatformService:CheckPlatformService=inject(CheckPlatformService);
  constructor() {
    if(this.checkPlatformService.CheckIsPlatformBrowser()){
 let defaultLang = 'en';

    if (localStorage.getItem('lang') != null) {
      defaultLang = localStorage.getItem('lang')!;
    }
    this.translateService.setFallbackLang(defaultLang);
    this.translateService.use(defaultLang);
    this.changeDirection(defaultLang);

    }
   
  }

  changrLang(lang: string) {
    localStorage.setItem('lang', lang);
    this.translateService.setFallbackLang(lang);
    this.translateService.use(lang);
    this.changeDirection(lang);
  }
  changeDirection(lang: string) {
    if (lang === 'ar') {
      document.dir = 'rtl';
    } else {
      document.dir = 'ltr';
    }
  }
}
